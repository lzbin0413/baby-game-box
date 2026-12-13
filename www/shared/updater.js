/**
 * 宝宝游戏盒 · 商业级静默更新引擎（v2.8.1）
 * - 商业化零配置：优先走自有商业 CDN/OSS（APP_CONFIG.otaBaseUrl / apkBaseUrl）；未配置时后台自动择优国内高速节点
 * - 网页/内容/玩法更新：4 线程 SHA-256 差量热更新，2 秒无感生效，不重装 APK、不丢离线语音
 * - 原生底层更新：HTTP Range 跨节点断点续传 + 低速自动切换 + 后台防误触不断流
 * - 所有对外文案完全消费级，不暴露任何域名、镜像、节点或开发技术细节
 */
(function (global) {
  const FALLBACK_PROXIES = [
    'https://ghfast.top/',
    'https://gh-proxy.com/',
    'https://gh-proxy.org/',
    'https://hk.gh-proxy.com/',
    'https://ghproxy.net/'
  ];

  let latestInfo = null;
  let checking = false;
  let downloadingNow = false;
  let otaRunning = false;
  let uiCallbacks = {};
  let downloadQueue = [];
  let downloadIndex = 0;
  let otaBaseQueue = [];
  let otaBaseIndex = 0;
  let pendingOtaPayload = null;
  let lastProgressState = { pct: 0, downloaded: 0, total: -1, speedKbps: 0 };

  function normalizeBaseUrl(url) {
    const raw = String(url || '').trim();
    if (!raw) return '';
    return raw.endsWith('/') ? raw : (raw + '/');
  }

  function normalizeVersion(v) {
    return String(v || '').trim().replace(/^v/i, '');
  }

  function parseSemver(v) {
    const clean = normalizeVersion(v).split('-')[0];
    const parts = clean.split('.').map((n) => parseInt(n, 10));
    return [
      Number.isFinite(parts[0]) ? parts[0] : 0,
      Number.isFinite(parts[1]) ? parts[1] : 0,
      Number.isFinite(parts[2]) ? parts[2] : 0
    ];
  }

  function isNewer(remoteVer, localVer) {
    const r = parseSemver(remoteVer);
    const l = parseSemver(localVer);
    for (let i = 0; i < 3; i++) {
      if (r[i] > l[i]) return true;
      if (r[i] < l[i]) return false;
    }
    return false;
  }

  function getNativeVersion() {
    if (window.AndroidUpdater && typeof window.AndroidUpdater.getAppVersion === 'function') {
      try {
        const nativeVer = normalizeVersion(window.AndroidUpdater.getAppVersion());
        if (nativeVer) return nativeVer;
      } catch (_) {}
    }
    return normalizeVersion((window.APP_CONFIG && window.APP_CONFIG.version) || '1.0.0');
  }

  function getOtaVersion() {
    if (window.AndroidUpdater && typeof window.AndroidUpdater.getOtaVersion === 'function') {
      try {
        return normalizeVersion(window.AndroidUpdater.getOtaVersion());
      } catch (_) {}
    }
    return '';
  }

  function getCurrentVersion() {
    const nativeVer = getNativeVersion();
    const otaVer = getOtaVersion();
    const cfgVer = normalizeVersion((window.APP_CONFIG && window.APP_CONFIG.version) || '1.0.0');
    let best = nativeVer;
    if (otaVer && isNewer(otaVer, best)) best = otaVer;
    if (cfgVer && isNewer(cfgVer, best)) best = cfgVer;
    return best;
  }

  function getRepo() {
    return (window.APP_CONFIG && window.APP_CONFIG.repo) || 'lzbin0413/baby-game-box';
  }

  function getApkAssetName() {
    return (window.APP_CONFIG && window.APP_CONFIG.apkAssetName) || 'baby-game-box.apk';
  }

  function getCommercialOtaBase() {
    return normalizeBaseUrl(window.APP_CONFIG && window.APP_CONFIG.otaBaseUrl);
  }

  function getCommercialApkBase() {
    return normalizeBaseUrl(window.APP_CONFIG && window.APP_CONFIG.apkBaseUrl);
  }

  function getOtaEndpoints() {
    const list = [];
    const commercial = getCommercialOtaBase();
    if (commercial) {
      list.push(commercial);
      return list;
    }
    const repo = getRepo();
    list.push(`https://fastly.jsdelivr.net/gh/${repo}@main/www/`);
    list.push(`https://gcore.jsdelivr.net/gh/${repo}@main/www/`);
    list.push(`https://testingcf.jsdelivr.net/gh/${repo}@main/www/`);
    list.push(`https://cdn.jsdelivr.net/gh/${repo}@main/www/`);
    FALLBACK_PROXIES.forEach((p) => {
      list.push(p + `https://raw.githubusercontent.com/${repo}/main/www/`);
    });
    return list;
  }

  function buildApkCandidates(version) {
    const asset = getApkAssetName();
    const commercial = getCommercialApkBase();
    if (commercial) {
      return [`${commercial}v${version}/${asset}`, `${commercial}${asset}`];
    }
    const repo = getRepo();
    const rawUrl = `https://github.com/${repo}/releases/download/v${version}/${asset}`;
    const list = FALLBACK_PROXIES.map((p) => p + rawUrl);
    list.push(rawUrl);
    return list;
  }

  function isAndroidNative() {
    return !!(window.AndroidUpdater && typeof window.AndroidUpdater.downloadAndInstall === 'function');
  }

  function isOtaSupported() {
    return !!(window.AndroidUpdater && typeof window.AndroidUpdater.applyWebOta === 'function');
  }

  function confirmOtaBootOk() {
    if (window.AndroidUpdater && typeof window.AndroidUpdater.confirmOtaBootOk === 'function') {
      try { window.AndroidUpdater.confirmOtaBootOk(); } catch (_) {}
    }
  }

  function isDownloading() {
    if (otaRunning) return true;
    if (window.AndroidUpdater && typeof window.AndroidUpdater.isDownloading === 'function') {
      try { return !!window.AndroidUpdater.isDownloading(); } catch (_) {}
    }
    return downloadingNow;
  }

  function getLastProgress() {
    if (window.AndroidUpdater && typeof window.AndroidUpdater.getDownloadStatusJson === 'function') {
      try {
        const parsed = JSON.parse(window.AndroidUpdater.getDownloadStatusJson() || '{}');
        if (parsed && parsed.downloading) {
          return Object.assign({}, lastProgressState, parsed);
        }
      } catch (_) {}
    }
    return Object.assign({}, lastProgressState);
  }

  function formatBytesMB(bytes) {
    if (!bytes || bytes <= 0) return '';
    return (bytes / (1024 * 1024)).toFixed(1) + ' MB';
  }

  function formatSpeed(kbps) {
    if (!kbps || kbps <= 0) return '';
    if (kbps >= 1024) return (kbps / 1024).toFixed(1) + ' MB/s';
    return kbps + ' KB/s';
  }

  function manifestFilesToArray(filesObj) {
    if (!filesObj || typeof filesObj !== 'object') return [];
    return Object.keys(filesObj).map((relPath) => ({
      path: relPath,
      sha256: (filesObj[relPath] && filesObj[relPath].sha256) || '',
      size: (filesObj[relPath] && filesObj[relPath].size) || 0
    }));
  }

  async function fetchJsonWithTimeout(url, timeoutMs) {
    const controller = typeof AbortController !== 'undefined' ? new AbortController() : null;
    const timer = controller ? setTimeout(() => controller.abort(), timeoutMs) : null;
    try {
      const resp = await fetch(url, {
        cache: 'no-store',
        signal: controller ? controller.signal : undefined
      });
      if (!resp.ok) throw new Error('HTTP ' + resp.status);
      return await resp.json();
    } finally {
      if (timer) clearTimeout(timer);
    }
  }

  async function checkViaManifest(currentVersion, nativeVersion) {
    const bases = getOtaEndpoints();
    const ts = Date.now();
    const probes = bases.map((base) =>
      fetchJsonWithTimeout(`${base}ota-manifest.json?t=${ts}`, 4500).then((manifest) => {
        const rv = normalizeVersion(manifest && manifest.version);
        if (!rv || !manifest.files) throw new Error('invalid manifest');
        return { manifest, winnerBase: base, allBases: bases };
      })
    );

    try {
      // 所有镜像全部探测，取版本号最新的结果——CDN 各镜像缓存不同步，
      // Promise.any「谁快信谁」会拿到旧缓存导致检查不到更新。
      const settled = await Promise.allSettled(probes);
      const hits = settled.filter((s) => s.status === 'fulfilled').map((s) => s.value);
      if (!hits.length) return null;
      let best = hits[0];
      for (const h of hits) {
        if (isNewer(normalizeVersion(h.manifest.version), normalizeVersion(best.manifest.version))) best = h;
      }
      const manifest = best.manifest;
      const remoteVersion = normalizeVersion(manifest.version);
      const reqNative = normalizeVersion(manifest.nativeVersion || '1.0.0');
      const needsNativeApk = !isOtaSupported() || isNewer(reqNative, nativeVersion);
      const orderedBases = [best.winnerBase].concat(best.allBases.filter((b) => b !== best.winnerBase));

      return {
        currentVersion,
        latestVersion: remoteVersion,
        hasUpdate: isNewer(remoteVersion, currentVersion),
        updateType: needsNativeApk ? 'apk' : 'ota',
        otaFiles: manifestFilesToArray(manifest.files),
        otaBases: orderedBases,
        apkUrls: buildApkCandidates(remoteVersion),
        notes: (manifest.notes && String(manifest.notes).trim()) || (
          needsNativeApk
            ? `发现新版本 v${remoteVersion}，包含体验优化与功能升级，支持后台断点续传安装。`
            : `发现新内容与体验优化（v${remoteVersion}），无需重新安装，点击即可快速升级。`
        )
      };
    } catch (_) {
      return null;
    }
  }

  async function checkForUpdate(options) {
    const silent = !options || options.silent !== false;
    if (checking) return null;

    const currentVersion = getCurrentVersion();
    const nativeVersion = getNativeVersion();
    if (typeof navigator !== 'undefined' && navigator.onLine === false) {
      if (!silent && uiCallbacks.onStatus) uiCallbacks.onStatus('当前未连接网络');
      return null;
    }

    checking = true;
    if (!silent && uiCallbacks.onStatus) uiCallbacks.onStatus('正在检查新版本…');

    try {
      const info = await checkViaManifest(currentVersion, nativeVersion);
      if (!info) {
        if (!silent && uiCallbacks.onStatus) uiCallbacks.onStatus('检查更新失败，请稍后重试');
        return null;
      }

      if (info.hasUpdate) {
        latestInfo = info;
        if (uiCallbacks.onUpdateFound) uiCallbacks.onUpdateFound(info, !silent);
        if (!silent && uiCallbacks.onStatus) uiCallbacks.onStatus(`发现新版本 v${info.latestVersion}`);
      } else {
        if (!silent && uiCallbacks.onStatus) uiCallbacks.onStatus(`当前已是最新版本（v${currentVersion}）`);
      }
      return info;
    } finally {
      checking = false;
    }
  }

  async function rankApkUrls(urls) {
    if (urls.length <= 1 || getCommercialApkBase()) return urls;
    const repo = getRepo();
    const startTs = Date.now();
    const timed = await Promise.all(urls.map(async (url) => {
      const t0 = Date.now();
      const ctrl = typeof AbortController !== 'undefined' ? new AbortController() : null;
      const timer = ctrl ? setTimeout(() => ctrl.abort(), 2000) : null;
      try {
        const proxyPrefix = FALLBACK_PROXIES.find((p) => url.startsWith(p));
        const probeUrl = proxyPrefix
          ? (proxyPrefix + `https://raw.githubusercontent.com/${repo}/main/package.json?t=${startTs}`)
          : `https://api.github.com/repos/${repo}`;
        const resp = await fetch(probeUrl, { cache: 'no-store', signal: ctrl ? ctrl.signal : undefined });
        return { url, ms: resp.ok ? (Date.now() - t0) : 99999 };
      } catch (_) {
        return { url, ms: 99999 };
      } finally {
        if (timer) clearTimeout(timer);
      }
    }));
    timed.sort((a, b) => a.ms - b.ms);
    return timed.map((x) => x.url);
  }

  function launchCurrentOtaBase() {
    const base = otaBaseQueue[otaBaseIndex];
    if (!base || !pendingOtaPayload) return;
    otaRunning = true;
    if (uiCallbacks.onDownloadStart) uiCallbacks.onDownloadStart('ota');
    window.AndroidUpdater.applyWebOta(
      base,
      pendingOtaPayload.version,
      JSON.stringify(pendingOtaPayload.files)
    );
  }

  function launchCurrentApkUrl() {
    const url = downloadQueue[downloadIndex];
    if (!url) return;
    downloadingNow = true;
    if (uiCallbacks.onDownloadStart) uiCallbacks.onDownloadStart('apk');
    const ver = (latestInfo && latestInfo.latestVersion) || 'latest';
    if (typeof window.AndroidUpdater.downloadAndInstallVersion === 'function') {
      window.AndroidUpdater.downloadAndInstallVersion(url, ver);
    } else {
      window.AndroidUpdater.downloadAndInstall(url);
    }
  }

  async function startUpdate() {
    if (!latestInfo) return;
    if (isDownloading()) {
      const st = getLastProgress();
      if (uiCallbacks.onProgress) uiCallbacks.onProgress(st.pct, st);
      return;
    }

    if (latestInfo.updateType === 'ota' && isOtaSupported() && latestInfo.otaFiles && latestInfo.otaFiles.length) {
      otaBaseQueue = (latestInfo.otaBases && latestInfo.otaBases.length)
        ? latestInfo.otaBases.slice()
        : getOtaEndpoints();
      otaBaseIndex = 0;
      pendingOtaPayload = { version: latestInfo.latestVersion, files: latestInfo.otaFiles };
      launchCurrentOtaBase();
      return;
    }

    if (isAndroidNative() && latestInfo.apkUrls && latestInfo.apkUrls.length) {
      downloadingNow = true;
      if (uiCallbacks.onDownloadStart) uiCallbacks.onDownloadStart('apk');
      downloadQueue = await rankApkUrls(latestInfo.apkUrls);
      downloadIndex = 0;
      launchCurrentApkUrl();
    }
  }

  function openPermissionSettings() {
    if (window.AndroidUpdater && typeof window.AndroidUpdater.openInstallPermissionSettings === 'function') {
      window.AndroidUpdater.openInstallPermissionSettings();
    }
  }

  function configure(callbacks) {
    uiCallbacks = callbacks || {};
  }

  function _onProgress(pct, downloaded, total, speedKbps) {
    lastProgressState = {
      pct: typeof pct === 'number' ? pct : -1,
      downloaded: typeof downloaded === 'number' ? downloaded : 0,
      total: typeof total === 'number' ? total : -1,
      speedKbps: typeof speedKbps === 'number' ? speedKbps : 0
    };
    if (uiCallbacks.onProgress) uiCallbacks.onProgress(lastProgressState.pct, lastProgressState);
  }

  function _onNeedPermission() {
    downloadingNow = false;
    if (uiCallbacks.onNeedPermission) uiCallbacks.onNeedPermission();
  }

  function _onInstallLaunched() {
    downloadingNow = false;
    downloadQueue = [];
    downloadIndex = 0;
    if (uiCallbacks.onInstallLaunched) uiCallbacks.onInstallLaunched();
  }

  function _onError(msg) {
    if (downloadQueue.length > 0 && downloadIndex + 1 < downloadQueue.length) {
      downloadIndex += 1;
      setTimeout(launchCurrentApkUrl, 300);
      return;
    }
    downloadingNow = false;
    downloadQueue = [];
    downloadIndex = 0;
    if (uiCallbacks.onError) uiCallbacks.onError(msg);
  }

  function _onOtaProgress(done, total) {
    const pct = total > 0 ? Math.min(99, Math.round((done * 100) / total)) : 12;
    lastProgressState = { pct, downloaded: 0, total: -1, speedKbps: 0 };
    if (uiCallbacks.onOtaProgress) uiCallbacks.onOtaProgress(pct, done, total);
  }

  function _onOtaDone(version, updatedCount) {
    otaRunning = false;
    otaBaseQueue = [];
    pendingOtaPayload = null;
    if (uiCallbacks.onOtaDone) uiCallbacks.onOtaDone(version, updatedCount);
  }

  function _onOtaError(msg) {
    if (otaBaseQueue.length > 0 && otaBaseIndex + 1 < otaBaseQueue.length) {
      otaBaseIndex += 1;
      setTimeout(launchCurrentOtaBase, 260);
      return;
    }
    otaRunning = false;
    otaBaseQueue = [];
    pendingOtaPayload = null;
    if (uiCallbacks.onError) uiCallbacks.onError(msg);
  }

  global.AppUpdater = {
    configure,
    getCurrentVersion,
    getNativeVersion,
    getOtaVersion,
    getLatestInfo: () => latestInfo,
    isAndroidNative,
    isOtaSupported,
    confirmOtaBootOk,
    isDownloading,
    getLastProgress,
    formatBytesMB,
    formatSpeed,
    checkForUpdate,
    startDownload: startUpdate,
    startUpdate,
    openPermissionSettings,
    _onProgress,
    _onNeedPermission,
    _onInstallLaunched,
    _onError,
    _onOtaProgress,
    _onOtaDone,
    _onOtaError
  };
})(window);
