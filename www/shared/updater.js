/**
 * 宝宝游戏盒 · 启动自动检查更新模块（支持 GitHub Releases + 国内加速镜像自动回退）
 * - 每次打开大厅静默检查一次；离线/超时静默忽略，绝不打扰宝宝玩耍
 * - 家长可在「家长说明」中开关「国内加速镜像」或填入自定义加速前缀（如 https://ghfast.top/）
 * - 开启加速时：检测更新失败自动回退镜像读取最新版本；下载 APK 自动按节点顺次重试，提高国内成功率
 */
(function (global) {
  const MIRROR_STORAGE_KEY = 'baby_game_box_updater_mirror_v1';
  const BUILTIN_MIRRORS = [
    'https://ghfast.top/',
    'https://gh-proxy.com/',
    'https://ghproxy.net/'
  ];

  let latestInfo = null;
  let checking = false;
  let uiCallbacks = {};
  let downloadQueue = [];
  let downloadIndex = 0;

  // 默认开启国内加速镜像，解决国内平板直连 GitHub 慢或超时的问题
  const mirrorConfig = {
    enabled: true,
    customPrefix: ''
  };

  try {
    const saved = JSON.parse(localStorage.getItem(MIRROR_STORAGE_KEY) || '{}');
    if (typeof saved.enabled === 'boolean') mirrorConfig.enabled = saved.enabled;
    if (typeof saved.customPrefix === 'string') mirrorConfig.customPrefix = saved.customPrefix.trim();
  } catch (_) {}

  function saveMirrorConfig() {
    try {
      localStorage.setItem(MIRROR_STORAGE_KEY, JSON.stringify({
        enabled: mirrorConfig.enabled,
        customPrefix: mirrorConfig.customPrefix
      }));
    } catch (_) {}
  }

  function normalizePrefix(prefix) {
    const raw = String(prefix || '').trim();
    if (!raw) return '';
    const withProto = /^https?:\/\//i.test(raw) ? raw : ('https://' + raw);
    return withProto.endsWith('/') ? withProto : (withProto + '/');
  }

  function getActiveMirrors() {
    const list = [];
    const custom = normalizePrefix(mirrorConfig.customPrefix);
    if (custom) list.push(custom);
    BUILTIN_MIRRORS.forEach((m) => {
      if (!list.includes(m)) list.push(m);
    });
    return list;
  }

  function wrapMirrorUrl(rawUrl, prefix) {
    if (!rawUrl || !prefix) return rawUrl;
    return normalizePrefix(prefix) + rawUrl;
  }

  function getMirrorConfig() {
    return {
      enabled: mirrorConfig.enabled,
      customPrefix: mirrorConfig.customPrefix,
      activePrefix: getActiveMirrors()[0] || ''
    };
  }

  function setMirrorConfig(patch) {
    if (patch && typeof patch.enabled === 'boolean') {
      mirrorConfig.enabled = patch.enabled;
    }
    if (patch && typeof patch.customPrefix === 'string') {
      mirrorConfig.customPrefix = patch.customPrefix.trim();
    }
    saveMirrorConfig();
    return getMirrorConfig();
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

  function getCurrentVersion() {
    if (window.AndroidUpdater && typeof window.AndroidUpdater.getAppVersion === 'function') {
      try {
        const nativeVer = normalizeVersion(window.AndroidUpdater.getAppVersion());
        if (nativeVer) return nativeVer;
      } catch (_) {}
    }
    return normalizeVersion((window.APP_CONFIG && window.APP_CONFIG.version) || '1.0.0');
  }

  function getRepo() {
    return (window.APP_CONFIG && window.APP_CONFIG.repo) || 'lzbin0413/baby-game-box';
  }

  function getApkAssetName() {
    return (window.APP_CONFIG && window.APP_CONFIG.apkAssetName) || 'baby-game-box.apk';
  }

  function isAndroidNative() {
    return !!(window.AndroidUpdater && typeof window.AndroidUpdater.downloadAndInstall === 'function');
  }

  async function fetchJsonWithTimeout(url, timeoutMs, extraHeaders) {
    const controller = typeof AbortController !== 'undefined' ? new AbortController() : null;
    const timer = controller ? setTimeout(() => controller.abort(), timeoutMs) : null;
    try {
      const resp = await fetch(url, {
        headers: extraHeaders || undefined,
        cache: 'no-store',
        signal: controller ? controller.signal : undefined
      });
      if (!resp.ok) throw new Error('HTTP ' + resp.status);
      return await resp.json();
    } finally {
      if (timer) clearTimeout(timer);
    }
  }

  async function checkViaGithubApi(repo, currentVersion, timeoutMs) {
    const data = await fetchJsonWithTimeout(
      `https://api.github.com/repos/${repo}/releases/latest`,
      timeoutMs,
      { Accept: 'application/vnd.github+json' }
    );
    const remoteVersion = normalizeVersion(data.tag_name || data.name || '');
    if (!remoteVersion) return null;
    const assets = Array.isArray(data.assets) ? data.assets : [];
    const apkAsset = assets.find((a) => a && a.name && a.name.toLowerCase().endsWith('.apk'));
    return {
      currentVersion,
      latestVersion: remoteVersion,
      hasUpdate: isNewer(remoteVersion, currentVersion),
      apkUrl: apkAsset
        ? apkAsset.browser_download_url
        : `https://github.com/${repo}/releases/download/v${remoteVersion}/${getApkAssetName()}`,
      htmlUrl: data.html_url || `https://github.com/${repo}/releases/tag/v${remoteVersion}`,
      notes: (data.body || '').trim(),
      source: 'github-api'
    };
  }

  async function checkViaMirrors(repo, currentVersion) {
    const rawPkgUrl = `https://raw.githubusercontent.com/${repo}/main/package.json`;
    const ts = Date.now();
    const candidates = getActiveMirrors().map((p) => wrapMirrorUrl(rawPkgUrl, p) + `?t=${ts}`);
    candidates.push(`https://fastly.jsdelivr.net/gh/${repo}@main/package.json?t=${ts}`);

    for (const url of candidates) {
      try {
        const pkg = await fetchJsonWithTimeout(url, 5500);
        const remoteVersion = normalizeVersion(pkg && pkg.version);
        if (!remoteVersion) continue;
        return {
          currentVersion,
          latestVersion: remoteVersion,
          hasUpdate: isNewer(remoteVersion, currentVersion),
          apkUrl: `https://github.com/${repo}/releases/download/v${remoteVersion}/${getApkAssetName()}`,
          htmlUrl: `https://github.com/${repo}/releases/tag/v${remoteVersion}`,
          notes: '通过国内加速镜像检测到新版本，点击立即下载即可覆盖升级。',
          source: 'mirror'
        };
      } catch (_) {}
    }
    return null;
  }

  async function checkForUpdate(options) {
    const silent = !options || options.silent !== false;
    if (checking) return null;

    const currentVersion = getCurrentVersion();
    if (typeof navigator !== 'undefined' && navigator.onLine === false) {
      if (!silent && uiCallbacks.onStatus) uiCallbacks.onStatus('当前处于离线状态，连网后再检查更新');
      return null;
    }

    checking = true;
    if (!silent && uiCallbacks.onStatus) {
      uiCallbacks.onStatus(mirrorConfig.enabled ? '正在检查新版本（加速通道）…' : '正在检查新版本（直连）…');
    }

    try {
      const repo = getRepo();
      let info = null;

      // 优先请求 GitHub Releases API 获取完整更新日志；开启加速镜像且 API 失败时自动走镜像回退
      try {
        info = await checkViaGithubApi(repo, currentVersion, mirrorConfig.enabled ? 4500 : 6500);
      } catch (_) {
        if (mirrorConfig.enabled) {
          info = await checkViaMirrors(repo, currentVersion);
        }
      }

      if (!info) {
        if (!silent && uiCallbacks.onStatus) {
          uiCallbacks.onStatus(
            mirrorConfig.enabled
              ? '检查更新失败，可尝试填写自定义镜像或稍后再试'
              : '直连 GitHub 失败，建议开启「国内加速镜像」后重试'
          );
        }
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

  function buildDownloadQueue(apkUrl) {
    if (!apkUrl) return [];
    if (!mirrorConfig.enabled) {
      return [{ label: 'GitHub 直连', url: apkUrl }];
    }
    const queue = getActiveMirrors().map((prefix, idx) => ({
      label: idx === 0 && mirrorConfig.customPrefix ? '自定义加速镜像' : `国内加速节点 ${idx + 1}`,
      url: wrapMirrorUrl(apkUrl, prefix)
    }));
    queue.push({ label: 'GitHub 直连兜底', url: apkUrl });
    return queue;
  }

  function launchCurrentDownloadCandidate() {
    const item = downloadQueue[downloadIndex];
    if (!item) return;
    if (uiCallbacks.onDownloadStart) {
      uiCallbacks.onDownloadStart(item.label, downloadIndex + 1, downloadQueue.length);
    }
    window.AndroidUpdater.downloadAndInstall(item.url);
  }

  function startDownload() {
    if (!latestInfo) return;
    const rawApkUrl = latestInfo.apkUrl;
    if (isAndroidNative() && rawApkUrl) {
      downloadQueue = buildDownloadQueue(rawApkUrl);
      downloadIndex = 0;
      launchCurrentDownloadCandidate();
    } else {
      openInBrowser();
    }
  }

  function openInBrowser(url) {
    let target = url;
    if (!target) {
      const rawApk = latestInfo && latestInfo.apkUrl;
      const rawHtml = latestInfo && latestInfo.htmlUrl;
      if (rawApk && mirrorConfig.enabled) {
        target = wrapMirrorUrl(rawApk, getActiveMirrors()[0]);
      } else {
        target = rawApk || rawHtml || `https://github.com/${getRepo()}/releases/latest`;
      }
    }
    if (window.AndroidUpdater && typeof window.AndroidUpdater.openInBrowser === 'function') {
      window.AndroidUpdater.openInBrowser(target);
    } else {
      window.open(target, '_blank', 'noopener');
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

  // 供 Android 原生桥接回调
  function _onProgress(pct) {
    if (uiCallbacks.onProgress) {
      const item = downloadQueue[downloadIndex];
      uiCallbacks.onProgress(pct, item ? item.label : '');
    }
  }
  function _onNeedPermission() {
    if (uiCallbacks.onNeedPermission) uiCallbacks.onNeedPermission();
  }
  function _onInstallLaunched() {
    downloadQueue = [];
    downloadIndex = 0;
    if (uiCallbacks.onInstallLaunched) uiCallbacks.onInstallLaunched();
  }
  function _onError(msg) {
    // 若开启加速镜像且还有备用节点，自动切下一节点重试
    if (downloadQueue.length > 0 && downloadIndex + 1 < downloadQueue.length) {
      downloadIndex += 1;
      setTimeout(launchCurrentDownloadCandidate, 250);
      return;
    }
    downloadQueue = [];
    downloadIndex = 0;
    if (uiCallbacks.onError) uiCallbacks.onError(msg);
  }

  global.AppUpdater = {
    configure,
    getCurrentVersion,
    getLatestInfo: () => latestInfo,
    getMirrorConfig,
    setMirrorConfig,
    isAndroidNative,
    checkForUpdate,
    startDownload,
    openInBrowser,
    openPermissionSettings,
    _onProgress,
    _onNeedPermission,
    _onInstallLaunched,
    _onError
  };
})(window);
