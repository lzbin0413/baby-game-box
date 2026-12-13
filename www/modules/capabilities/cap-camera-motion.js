/**
 * 能力插件：摄像头体感动作追踪（cap-camera-motion v2.1）
 * 遵循《万物皆插件总图纸 v2.0》：
 * - 纯离线低功耗帧差质心追踪（96×72 离屏采样，老旧平板亦可稳定 30fps）
 * - 专为平板横屏设计：支持「顶部居中 / 左边框 / 右边框」镜头位置自动偏置补偿 + 一键「居中校准」
 * - 输出平滑归一化坐标 (x, y) 与提手/大幅挥动触发信号（lift），供体感钓鱼及后续体感游戏复用
 * - 镜头不可用或未授权时静默回退，绝不阻塞游戏触屏游玩
 */
(function (global) {
  const STORAGE_KEY = 'babybox_camera_motion_v1';

  // 不同平板镜头物理安装位置在横屏时的默认偏置补偿
  const MOUNT_PRESETS = {
    'top-center': { label: '顶部居中镜头（横屏）', offsetX: 0.0,   offsetY: -0.08 },
    'left-edge':  { label: '左边框镜头（横屏）',   offsetX: -0.14, offsetY: -0.02 },
    'right-edge': { label: '右边框镜头（横屏）',   offsetX: 0.14,  offsetY: -0.02 }
  };

  const SENS_PRESETS = {
    high:   { pixelDiff: 22, minRatio: 0.008, liftVel: -0.055, burstRatio: 0.11 },
    medium: { pixelDiff: 30, minRatio: 0.014, liftVel: -0.070, burstRatio: 0.15 },
    low:    { pixelDiff: 40, minRatio: 0.024, liftVel: -0.090, burstRatio: 0.21 }
  };

  function clamp(v, min, max) {
    return v < min ? min : (v > max ? max : v);
  }

  function loadConfig(BabyBox) {
    const def = {
      mount: 'top-center',
      sensitivity: 'medium',
      mirror: true,
      showPreview: true,
      customOffsetX: null,
      customOffsetY: null
    };
    return BabyBox ? BabyBox.storage.get(STORAGE_KEY, def) : def;
  }

  function saveConfig(BabyBox, cfg) {
    if (BabyBox) BabyBox.storage.set(STORAGE_KEY, cfg);
  }

  function createTracker(options) {
    const BabyBox = global.BabyBox;
    const opts = options || {};
    const onMotion = typeof opts.onMotion === 'function' ? opts.onMotion : function () {};
    const onLift = typeof opts.onLift === 'function' ? opts.onLift : function () {};
    const onStatus = typeof opts.onStatus === 'function' ? opts.onStatus : function () {};
    const previewCanvas = opts.previewCanvas || null;
    const previewCtx = previewCanvas ? previewCanvas.getContext('2d') : null;

    const SAMPLE_W = 96;
    const SAMPLE_H = 72;
    const sampleCanvas = document.createElement('canvas');
    sampleCanvas.width = SAMPLE_W;
    sampleCanvas.height = SAMPLE_H;
    const sampleCtx = sampleCanvas.getContext('2d', { willReadFrequently: true });

    let config = loadConfig(BabyBox);
    let videoEl = null;
    let stream = null;
    let running = false;
    let rafId = null;
    let prevLuma = null;
    let lastSampleTime = 0;

    let rawX = 0.5;
    let rawY = 0.5;
    let smoothX = 0.5;
    let smoothY = 0.52;
    let prevSmoothY = 0.52;
    let lastLiftTime = 0;
    let hasMotionSample = false;

    function getEffectiveOffset() {
      const preset = MOUNT_PRESETS[config.mount] || MOUNT_PRESETS['top-center'];
      return {
        x: typeof config.customOffsetX === 'number' ? config.customOffsetX : preset.offsetX,
        y: typeof config.customOffsetY === 'number' ? config.customOffsetY : preset.offsetY
      };
    }

    function getConfig() {
      return Object.assign({}, config, {
        effectiveOffset: getEffectiveOffset()
      });
    }

    function updateConfig(patch) {
      config = Object.assign({}, config, patch || {});
      if (patch && patch.mount && patch.customOffsetX === undefined) {
        // 切换镜头安装位置预设时清掉旧手动偏移，立即应用预设偏置
        config.customOffsetX = null;
        config.customOffsetY = null;
      }
      saveConfig(BabyBox, config);
      return getConfig();
    }

    function calibrateCenter() {
      if (!hasMotionSample) {
        // 未检测到当前挥手位置时，回到所选镜头预设的偏置
        config.customOffsetX = null;
        config.customOffsetY = null;
        saveConfig(BabyBox, config);
        return { mode: 'preset', offset: getEffectiveOffset() };
      }
      // 把宝宝当前挥手舒适区直接映射为画面中心 (0.5, 0.5)
      config.customOffsetX = clamp(0.5 - rawX, -0.35, 0.35);
      config.customOffsetY = clamp(0.5 - rawY, -0.35, 0.35);
      saveConfig(BabyBox, config);
      return { mode: 'live', offset: getEffectiveOffset() };
    }

    function drawPreview(isActive, energy) {
      if (!previewCanvas || !previewCtx || !videoEl || !config.showPreview) return;
      const pw = previewCanvas.width;
      const ph = previewCanvas.height;
      previewCtx.save();
      previewCtx.clearRect(0, 0, pw, ph);
      if (config.mirror) {
        previewCtx.translate(pw, 0);
        previewCtx.scale(-1, 1);
      }
      previewCtx.drawImage(videoEl, 0, 0, pw, ph);
      previewCtx.restore();

      // 中心细十字准星
      previewCtx.strokeStyle = 'rgba(255, 255, 255, 0.45)';
      previewCtx.lineWidth = 1;
      previewCtx.beginPath();
      previewCtx.moveTo(pw / 2 - 8, ph / 2);
      previewCtx.lineTo(pw / 2 + 8, ph / 2);
      previewCtx.moveTo(pw / 2, ph / 2 - 8);
      previewCtx.lineTo(pw / 2, ph / 2 + 8);
      previewCtx.stroke();

      // 绘制跟踪光点（映射后的真实控制位置）
      const dotX = smoothX * pw;
      const dotY = smoothY * ph;
      previewCtx.beginPath();
      previewCtx.arc(dotX, dotY, isActive ? 9 : 6, 0, Math.PI * 2);
      previewCtx.fillStyle = isActive ? 'rgba(255, 159, 67, 0.9)' : 'rgba(72, 199, 142, 0.7)';
      previewCtx.fill();
      previewCtx.lineWidth = 2;
      previewCtx.strokeStyle = '#FFFFFF';
      previewCtx.stroke();

      // 底部能量条
      const barW = clamp(energy * 4.5, 0, 1) * (pw - 12);
      previewCtx.fillStyle = 'rgba(255, 255, 255, 0.35)';
      previewCtx.fillRect(6, ph - 8, pw - 12, 4);
      previewCtx.fillStyle = '#FFD54F';
      previewCtx.fillRect(6, ph - 8, barW, 4);
    }

    function processFrame(now) {
      if (!running) return;
      rafId = requestAnimationFrame(processFrame);

      // 限频 ~25fps，节省平板电量且保持极顺滑
      if (now - lastSampleTime < 38) return;
      lastSampleTime = now;

      if (!videoEl || videoEl.readyState < 2) return;

      try {
        sampleCtx.drawImage(videoEl, 0, 0, SAMPLE_W, SAMPLE_H);
        const frame = sampleCtx.getImageData(0, 0, SAMPLE_W, SAMPLE_H).data;
        const totalPixels = SAMPLE_W * SAMPLE_H;
        const currLuma = new Uint8Array(totalPixels);

        const sens = SENS_PRESETS[config.sensitivity] || SENS_PRESETS.medium;
        let sumX = 0;
        let sumY = 0;
        let weightSum = 0;
        let changedCount = 0;

        for (let i = 0, p = 0; i < totalPixels; i++, p += 4) {
          // 快速亮度近似：(R*2 + G*5 + B) >> 3
          const luma = (frame[p] * 2 + frame[p + 1] * 5 + frame[p + 2]) >> 3;
          currLuma[i] = luma;

          if (prevLuma) {
            const diff = Math.abs(luma - prevLuma[i]);
            if (diff >= sens.pixelDiff) {
              changedCount += 1;
              const px = i % SAMPLE_W;
              const py = (i - px) / SAMPLE_W;
              const mx = config.mirror ? (SAMPLE_W - 1 - px) : px;
              sumX += mx * diff;
              sumY += py * diff;
              weightSum += diff;
            }
          }
        }

        prevLuma = currLuma;
        const energy = changedCount / totalPixels;
        const isActive = energy >= sens.minRatio && weightSum > 0;

        if (isActive) {
          hasMotionSample = true;
          rawX = (sumX / weightSum) / SAMPLE_W;
          rawY = (sumY / weightSum) / SAMPLE_H;

          const off = getEffectiveOffset();
          // 适度放大中心附近有效行程 (1.38x)，让 3 岁宝宝坐着轻松够到屏幕两侧
          const calX = clamp(0.5 + (rawX + off.x - 0.5) * 1.38, 0.05, 0.95);
          const calY = clamp(0.5 + (rawY + off.y - 0.5) * 1.35, 0.08, 0.94);

          prevSmoothY = smoothY;
          smoothX += (calX - smoothX) * 0.28;
          smoothY += (calY - smoothY) * 0.28;

          const vy = smoothY - prevSmoothY;
          if ((vy <= sens.liftVel || energy >= sens.burstRatio) && (now - lastLiftTime > 780)) {
            lastLiftTime = now;
            onLift({ x: smoothX, y: smoothY, energy, vy });
          }
        }

        drawPreview(isActive, energy);
        onMotion({
          x: smoothX,
          y: smoothY,
          rawX,
          rawY,
          energy,
          active: isActive
        });
      } catch (_) {}
    }

    async function start() {
      if (running) return true;
      if (!navigator.mediaDevices || typeof navigator.mediaDevices.getUserMedia !== 'function') {
        onStatus('unsupported', '当前设备不支持摄像头，已自动切换为触屏钓鱼');
        return false;
      }

      onStatus('starting', '正在开启前置摄像头…');
      try {
        stream = await navigator.mediaDevices.getUserMedia({
          video: {
            facingMode: 'user',
            width: { ideal: 320 },
            height: { ideal: 240 },
            frameRate: { ideal: 30, max: 30 }
          },
          audio: false
        });

        videoEl = document.createElement('video');
        videoEl.setAttribute('playsinline', 'true');
        videoEl.muted = true;
        videoEl.srcObject = stream;
        await videoEl.play();

        prevLuma = null;
        running = true;
        onStatus('active', '摄像头体感已就绪');
        rafId = requestAnimationFrame(processFrame);
        return true;
      } catch (err) {
        const msg = err && err.name === 'NotAllowedError'
          ? '未授予摄像头权限，已切换为触屏钓鱼'
          : '无法开启摄像头，已切换为触屏钓鱼';
        onStatus('denied', msg);
        stop();
        return false;
      }
    }

    function stop() {
      running = false;
      if (rafId !== null) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
      if (stream) {
        try {
          stream.getTracks().forEach((t) => t.stop());
        } catch (_) {}
        stream = null;
      }
      if (videoEl) {
        try { videoEl.srcObject = null; } catch (_) {}
        videoEl = null;
      }
      prevLuma = null;
      onStatus('idle', '摄像头已关闭');
    }

    return {
      start,
      stop,
      isRunning: () => running,
      getConfig,
      updateConfig,
      calibrateCenter
    };
  }

  const cap = {
    id: 'camera-motion',
    version: '2.1.0',
    title: '摄像头体感动作追踪',
    description: '离线轻量光流挥手与抬手识别，适配平板顶部居中/边框镜头横屏偏置校准',
    tier: 'free',
    MOUNT_PRESETS,
    createTracker,
    init() {}
  };

  if (global.BabyBox && typeof global.BabyBox.registerCapability === 'function') {
    global.BabyBox.registerCapability(cap);
  } else {
    global.__BABYBOX_PENDING_CAPS__ = global.__BABYBOX_PENDING_CAPS__ || [];
    global.__BABYBOX_PENDING_CAPS__.push(cap);
  }
})(window);
