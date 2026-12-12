/**
 * 宝宝游戏盒 · 启动自动检查更新模块（面向 GitHub Releases）
 * - 每次打开大厅静默检查一次；离线/超时静默忽略，绝不打扰宝宝玩耍
 * - 发现新版本时，在顶部显示「长按 1.2 秒解锁」的更新提醒，防宝宝误点
 * - 安卓 APK 内支持应用内直接下载 + 拉起系统安装；浏览器内自动跳转下载页
 */
(function (global) {
  let latestInfo = null;
  let checking = false;
  let uiCallbacks = {};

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

  function isAndroidNative() {
    return !!(window.AndroidUpdater && typeof window.AndroidUpdater.downloadAndInstall === 'function');
  }

  async function fetchWithTimeout(url, timeoutMs) {
    const controller = typeof AbortController !== 'undefined' ? new AbortController() : null;
    const timer = controller ? setTimeout(() => controller.abort(), timeoutMs) : null;
    try {
      const resp = await fetch(url, {
        headers: { Accept: 'application/vnd.github+json' },
        cache: 'no-store',
        signal: controller ? controller.signal : undefined
      });
      if (!resp.ok) throw new Error('HTTP ' + resp.status);
      return await resp.json();
    } finally {
      if (timer) clearTimeout(timer);
    }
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
    if (!silent && uiCallbacks.onStatus) uiCallbacks.onStatus('正在检查新版本…');

    try {
      const repo = getRepo();
      const data = await fetchWithTimeout(`https://api.github.com/repos/${repo}/releases/latest`, 6500);
      const remoteVersion = normalizeVersion(data.tag_name || data.name || '');
      if (!remoteVersion) {
        if (!silent && uiCallbacks.onStatus) uiCallbacks.onStatus(`当前已是最新版本 v${currentVersion}`);
        return null;
      }

      const assets = Array.isArray(data.assets) ? data.assets : [];
      const apkAsset = assets.find((a) => a && a.name && a.name.toLowerCase().endsWith('.apk'));
      const info = {
        currentVersion,
        latestVersion: remoteVersion,
        hasUpdate: isNewer(remoteVersion, currentVersion),
        apkUrl: apkAsset ? apkAsset.browser_download_url : '',
        htmlUrl: data.html_url || `https://github.com/${repo}/releases/latest`,
        notes: (data.body || '').trim()
      };

      if (info.hasUpdate) {
        latestInfo = info;
        if (uiCallbacks.onUpdateFound) uiCallbacks.onUpdateFound(info, !silent);
        if (!silent && uiCallbacks.onStatus) uiCallbacks.onStatus(`发现新版本 v${remoteVersion}`);
      } else {
        if (!silent && uiCallbacks.onStatus) uiCallbacks.onStatus(`当前已是最新版本（v${currentVersion}）`);
      }
      return info;
    } catch (err) {
      if (!silent && uiCallbacks.onStatus) {
        uiCallbacks.onStatus('检查更新失败（可能无法直连 GitHub，可稍后再试）');
      }
      return null;
    } finally {
      checking = false;
    }
  }

  function startDownload() {
    if (!latestInfo) return;
    const url = latestInfo.apkUrl || latestInfo.htmlUrl;
    if (isAndroidNative() && latestInfo.apkUrl) {
      if (uiCallbacks.onDownloadStart) uiCallbacks.onDownloadStart();
      window.AndroidUpdater.downloadAndInstall(latestInfo.apkUrl);
    } else {
      openInBrowser(url);
    }
  }

  function openInBrowser(url) {
    const target = url || (latestInfo && (latestInfo.apkUrl || latestInfo.htmlUrl)) || `https://github.com/${getRepo()}/releases/latest`;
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
    if (uiCallbacks.onProgress) uiCallbacks.onProgress(pct);
  }
  function _onNeedPermission() {
    if (uiCallbacks.onNeedPermission) uiCallbacks.onNeedPermission();
  }
  function _onInstallLaunched() {
    if (uiCallbacks.onInstallLaunched) uiCallbacks.onInstallLaunched();
  }
  function _onError(msg) {
    if (uiCallbacks.onError) uiCallbacks.onError(msg);
  }

  global.AppUpdater = {
    configure,
    getCurrentVersion,
    getLatestInfo: () => latestInfo,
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
