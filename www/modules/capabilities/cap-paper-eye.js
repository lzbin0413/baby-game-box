/**
 * 能力插件：拟书化护眼显示（cap-paper-eye v2.3）
 * 1. 渲染层：自动注入暖宣纸护眼滤镜 + 纸质微纹理 + 柔光低对比度（三档：宣纸拟书 / 柔和护眼 / 关闭）
 * 2. 硬件层：自动对接 MainActivity 的 AndroidDisplay 桥接，进 App 开启环境光护眼亮度 + 60Hz 平稳刷新率，退出即恢复平板默认
 */
(function (global) {
  const STORAGE_KEY = 'babybox_paper_eye_v1';

  const DEFAULT_CFG = {
    paperMode: 'book',      // 'book'（宣纸拟书，默认）| 'soft'（柔和护眼）| 'off'（关闭）
    autoBrightness: true,   // 环境光自动柔光亮度（安卓端生效）
    lock60Hz: true          // 平稳 60Hz 绘本刷新率（安卓端生效）
  };

  let cfg = Object.assign({}, DEFAULT_CFG);

  function loadCfg(BabyBox) {
    const saved = BabyBox ? BabyBox.storage.get(STORAGE_KEY, DEFAULT_CFG) : DEFAULT_CFG;
    cfg = {
      paperMode: ['book', 'soft', 'off'].includes(saved.paperMode) ? saved.paperMode : 'book',
      autoBrightness: typeof saved.autoBrightness === 'boolean' ? saved.autoBrightness : true,
      lock60Hz: typeof saved.lock60Hz === 'boolean' ? saved.lock60Hz : true
    };
  }

  function ensureVeil() {
    if (!document.body) return;
    let veil = document.getElementById('babybox-paper-veil');
    if (!veil) {
      veil = document.createElement('div');
      veil.id = 'babybox-paper-veil';
      veil.setAttribute('aria-hidden', 'true');
      document.body.appendChild(veil);
    }
  }

  function applyVisual() {
    const root = document.documentElement;
    root.classList.remove('paper-mode-book', 'paper-mode-soft', 'paper-mode-off');
    root.classList.add('paper-mode-' + cfg.paperMode);
    ensureVeil();
  }

  function applyHardware() {
    if (global.AndroidDisplay && typeof global.AndroidDisplay.setEyeCare === 'function') {
      try {
        if (!cfg.autoBrightness && !cfg.lock60Hz) {
          global.AndroidDisplay.restoreSystemDefaults();
        } else {
          // 柔和默认亮度 0.42，若开启环境光自动调节则由原生光感动态平滑覆盖
          global.AndroidDisplay.setEyeCare(!!cfg.autoBrightness, cfg.autoBrightness ? 0.42 : -1.0, !!cfg.lock60Hz);
        }
      } catch (_) {}
    }
  }

  function applyAll() {
    applyVisual();
    applyHardware();
  }

  const cap = {
    id: 'paper-eye',
    version: '2.3.0',
    title: '拟书化护眼显示',
    description: '暖宣纸质感滤镜 + 安卓环境光自动护眼亮度 + 60Hz 平稳刷新率',
    tier: 'free',
    getConfig() {
      return Object.assign({}, cfg);
    },
    setConfig(patch) {
      cfg = Object.assign({}, cfg, patch || {});
      if (global.BabyBox) global.BabyBox.storage.set(STORAGE_KEY, cfg);
      applyAll();
      if (global.BabyBox) global.BabyBox.emit('papereye:changed', Object.assign({}, cfg));
      return Object.assign({}, cfg);
    },
    hasNativeDisplay() {
      return !!(global.AndroidDisplay && typeof global.AndroidDisplay.isAvailable === 'function' && global.AndroidDisplay.isAvailable());
    },
    getAmbientLux() {
      if (global.AndroidDisplay && typeof global.AndroidDisplay.getAmbientLux === 'function') {
        try { return Number(global.AndroidDisplay.getAmbientLux()); } catch (_) {}
      }
      return -1;
    },
    init(BabyBox) {
      loadCfg(BabyBox);
      if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', applyAll, { once: true });
      } else {
        applyAll();
      }
      BabyBox.on('game:mounted', applyAll);
    }
  };

  if (global.BabyBox && typeof global.BabyBox.registerCapability === 'function') {
    global.BabyBox.registerCapability(cap);
  } else {
    global.__BABYBOX_PENDING_CAPS__ = global.__BABYBOX_PENDING_CAPS__ || [];
    global.__BABYBOX_PENDING_CAPS__.push(cap);
  }
})(window);
