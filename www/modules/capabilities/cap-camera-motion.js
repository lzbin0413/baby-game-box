/**
 * 能力插件：摄像头体感身体/头部锁定追踪（cap-camera-motion v2.9.6）
 * - 纯离线低功耗（96×72 采样，稳跑 25fps），专为 3 岁幼儿体感交互重构：
 *   1. 自适应背景建模 + YCbCr 肤色头部锚点：宝宝一走入镜头即锁定身体与头部，静止站立也能持续跟随
 *   2. 4 层防抖稳速（1:1自然映射 + 死区过滤 + 低通滤波 + 单帧最大位移限幅），彻底解决一动就飞的 Bug
 *   3. 跳跃 / 举高起竿检测：实时追踪头顶高度 topY 相对站立基线 baseTopY 的突变，跳起即触发 onJump / onLift
 *   4. 100% 向下兼容击鼓木头人（输出 energy / active / x / y）
 */
(function (global) {
  const STORAGE_KEY = 'babybox_camera_motion_v2';

  const MOUNT_PRESETS = {
    'top-center': { label: '顶部居中镜头（横屏）', offsetX: 0.0,   offsetY: -0.04 },
    'left-edge':  { label: '左边框镜头（横屏）',   offsetX: -0.10, offsetY: 0.0 },
    'right-edge': { label: '右边框镜头（横屏）',   offsetX: 0.10,  offsetY: 0.0 }
  };

  const SENS_PRESETS = {
    high:   { pixelDiff: 22, fgDiff: 46, minRatio: 0.010, maxStep: 0.024, deadzone: 0.018, jumpDelta: 0.090, burstRatio: 0.14 },
    medium: { pixelDiff: 28, fgDiff: 54, minRatio: 0.015, maxStep: 0.017, deadzone: 0.025, jumpDelta: 0.105, burstRatio: 0.18 },
    low:    { pixelDiff: 36, fgDiff: 64, minRatio: 0.022, maxStep: 0.012, deadzone: 0.032, jumpDelta: 0.125, burstRatio: 0.24 }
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
    const onJump = typeof opts.onJump === 'function' ? opts.onJump : function () {};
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
    let bgR = null;
    let bgG = null;
    let bgB = null;
    let frameIndex = 0;
    let lastSampleTime = 0;

    let rawX = 0.5;
    let rawY = 0.52;
    let smoothX = 0.5;
    let smoothY = 0.52;
    let topY = 0.35;
    let baseTopY = 0.35;
    let prevTopY = 0.35;
    let locked = false;
    let lockMode = 'none';
    let lockBox = { x: 0.35, y: 0.2, w: 0.3, h: 0.6 };
    let lastLiftTime = 0;
    let hasLockSample = false;

    function getEffectiveOffset() {
      const preset = MOUNT_PRESETS[config.mount] || MOUNT_PRESETS['top-center'];
      return {
        x: typeof config.customOffsetX === 'number' ? config.customOffsetX : preset.offsetX,
        y: typeof config.customOffsetY === 'number' ? config.customOffsetY : preset.offsetY
      };
    }

    function getConfig() {
      return Object.assign({}, config, { effectiveOffset: getEffectiveOffset() });
    }

    function updateConfig(patch) {
      config = Object.assign({}, config, patch || {});
      if (patch && patch.mount && patch.customOffsetX === undefined) {
        config.customOffsetX = null;
        config.customOffsetY = null;
      }
      saveConfig(BabyBox, config);
      return getConfig();
    }

    function resetBackground() {
      bgR = null;
      bgG = null;
      bgB = null;
      frameIndex = 0;
    }

    function calibrateCenter() {
      baseTopY = topY;
      if (!hasLockSample) {
        config.customOffsetX = null;
        config.customOffsetY = null;
        saveConfig(BabyBox, config);
        return { mode: 'preset', offset: getEffectiveOffset() };
      }
      config.customOffsetX = clamp(0.5 - rawX, -0.32, 0.32);
      config.customOffsetY = clamp(0.5 - rawY, -0.32, 0.32);
      saveConfig(BabyBox, config);
      return { mode: 'live', offset: getEffectiveOffset() };
    }

    function drawPreview(isLocked, energy) {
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

      if (isLocked && lockBox.w > 0.04) {
        previewCtx.save();
        previewCtx.strokeStyle = '#48C78E';
        previewCtx.lineWidth = 2.5;
        previewCtx.strokeRect(
          lockBox.x * pw,
          lockBox.y * ph,
          lockBox.w * pw,
          lockBox.h * ph
        );
        previewCtx.restore();
      }

      const dotX = smoothX * pw;
      const dotY = smoothY * ph;
      previewCtx.beginPath();
      previewCtx.arc(dotX, dotY, isLocked ? 7.5 : 5, 0, Math.PI * 2);
      previewCtx.fillStyle = isLocked ? 'rgba(72, 199, 142, 0.92)' : 'rgba(255, 183, 77, 0.7)';
      previewCtx.fill();
      previewCtx.lineWidth = 2;
      previewCtx.strokeStyle = '#FFFFFF';
      previewCtx.stroke();

      const barW = clamp(energy * 4.5, 0, 1) * (pw - 12);
      previewCtx.fillStyle = 'rgba(255, 255, 255, 0.3)';
      previewCtx.fillRect(6, ph - 7, pw - 12, 3.5);
      previewCtx.fillStyle = isLocked ? '#48C78E' : '#FFD54F';
      previewCtx.fillRect(6, ph - 7, barW, 3.5);
    }

    function processFrame(now) {
      if (!running) return;
      rafId = requestAnimationFrame(processFrame);
      if (now - lastSampleTime < 40) return;
      lastSampleTime = now;

      if (!videoEl || videoEl.readyState < 2) return;

      try {
        sampleCtx.drawImage(videoEl, 0, 0, SAMPLE_W, SAMPLE_H);
        const frame = sampleCtx.getImageData(0, 0, SAMPLE_W, SAMPLE_H).data;
        const totalPixels = SAMPLE_W * SAMPLE_H;
        const currLuma = new Uint8Array(totalPixels);
        const sens = SENS_PRESETS[config.sensitivity] || SENS_PRESETS.medium;

        if (!bgR) {
          bgR = new Float32Array(totalPixels);
          bgG = new Float32Array(totalPixels);
          bgB = new Float32Array(totalPixels);
          for (let i = 0, p = 0; i < totalPixels; i++, p += 4) {
            bgR[i] = frame[p];
            bgG[i] = frame[p + 1];
            bgB[i] = frame[p + 2];
          }
        }
        frameIndex += 1;

        let changedCount = 0;
        let movSumX = 0, movSumY = 0, movWeight = 0;

        let fgCount = 0;
        let fgSumX = 0, fgSumY = 0;
        let fgMinX = SAMPLE_W, fgMaxX = 0, fgMinY = SAMPLE_H, fgMaxY = 0;
        const fgRowCounts = new Uint16Array(SAMPLE_H);

        let skinCount = 0;
        let skinSumX = 0, skinSumY = 0;
        let skinMinX = SAMPLE_W, skinMaxX = 0, skinMinY = SAMPLE_H, skinMaxY = 0;

        let fgSkinCount = 0;
        let fgSkinSumX = 0, fgSkinSumY = 0;

        for (let i = 0, p = 0; i < totalPixels; i++, p += 4) {
          const r = frame[p];
          const g = frame[p + 1];
          const b = frame[p + 2];
          const luma = (r * 2 + g * 5 + b) >> 3;
          currLuma[i] = luma;

          const px = i % SAMPLE_W;
          const py = (i - px) / SAMPLE_W;
          const mx = config.mirror ? (SAMPLE_W - 1 - px) : px;

          if (prevLuma) {
            const diff = Math.abs(luma - prevLuma[i]);
            if (diff >= sens.pixelDiff) {
              changedCount += 1;
              movSumX += mx * diff;
              movSumY += py * diff;
              movWeight += diff;
            }
          }

          const bgDiff = Math.abs(r - bgR[i]) + Math.abs(g - bgG[i]) + Math.abs(b - bgB[i]);
          const isFg = bgDiff >= sens.fgDiff;
          if (isFg) {
            fgCount += 1;
            fgSumX += mx;
            fgSumY += py;
            fgRowCounts[py] += 1;
            if (mx < fgMinX) fgMinX = mx;
            if (mx > fgMaxX) fgMaxX = mx;
            if (py < fgMinY) fgMinY = py;
            if (py > fgMaxY) fgMaxY = py;
          } else {
            bgR[i] += (r - bgR[i]) * 0.012;
            bgG[i] += (g - bgG[i]) * 0.012;
            bgB[i] += (b - bgB[i]) * 0.012;
          }

          if (py < SAMPLE_H * 0.78 && luma > 42 && luma < 238) {
            const cb = 128 - 0.168736 * r - 0.331264 * g + 0.5 * b;
            const cr = 128 + 0.5 * r - 0.418688 * g - 0.081312 * b;
            if (cb >= 77 && cb <= 127 && cr >= 133 && cr <= 173 && r > g && r > b) {
              skinCount += 1;
              skinSumX += mx;
              skinSumY += py;
              if (mx < skinMinX) skinMinX = mx;
              if (mx > skinMaxX) skinMaxX = mx;
              if (py < skinMinY) skinMinY = py;
              if (py > skinMaxY) skinMaxY = py;
              if (isFg && py < SAMPLE_H * 0.68) {
                fgSkinCount += 1;
                fgSkinSumX += mx;
                fgSkinSumY += py;
              }
            }
          }
        }

        prevLuma = currLuma;
        const energy = changedCount / totalPixels;
        const fgRatio = fgCount / totalPixels;
        const skinRatio = skinCount / totalPixels;
        const isActive = energy >= sens.minRatio && movWeight > 0;

        if (fgRatio > 0.78 && frameIndex > 15) {
          resetBackground();
        }

        let targetRawX = null;
        let targetRawY = null;
        let curTopY = topY;

        if (fgRatio >= 0.035 && fgRatio <= 0.74) {
          locked = true;
          lockMode = 'body';
          const bodyCx = (fgSumX / fgCount) / SAMPLE_W;
          const bodyCy = (fgSumY / fgCount) / SAMPLE_H;

          let robustTopRow = fgMinY;
          for (let row = 0; row < SAMPLE_H; row++) {
            if (fgRowCounts[row] >= 4) {
              robustTopRow = row;
              break;
            }
          }
          curTopY = robustTopRow / SAMPLE_H;

          if (fgSkinCount >= 18) {
            const headCx = (fgSkinSumX / fgSkinCount) / SAMPLE_W;
            const headCy = (fgSkinSumY / fgSkinCount) / SAMPLE_H;
            targetRawX = bodyCx * 0.65 + headCx * 0.35;
            targetRawY = bodyCy * 0.55 + headCy * 0.45;
          } else {
            targetRawX = bodyCx;
            targetRawY = bodyCy;
          }

          lockBox = {
            x: fgMinX / SAMPLE_W,
            y: robustTopRow / SAMPLE_H,
            w: Math.max(0.06, (fgMaxX - fgMinX) / SAMPLE_W),
            h: Math.max(0.10, (fgMaxY - robustTopRow) / SAMPLE_H)
          };
        } else if (skinRatio >= 0.012 && skinRatio <= 0.45) {
          locked = true;
          lockMode = 'head';
          targetRawX = (skinSumX / skinCount) / SAMPLE_W;
          targetRawY = (skinSumY / skinCount) / SAMPLE_H;
          curTopY = skinMinY / SAMPLE_H;
          lockBox = {
            x: skinMinX / SAMPLE_W,
            y: skinMinY / SAMPLE_H,
            w: Math.max(0.08, (skinMaxX - skinMinX) / SAMPLE_W),
            h: Math.max(0.10, (skinMaxY - skinMinY) / SAMPLE_H)
          };
        } else if (isActive) {
          locked = false;
          lockMode = 'motion';
          targetRawX = (movSumX / movWeight) / SAMPLE_W;
          targetRawY = (movSumY / movWeight) / SAMPLE_H;
        } else {
          locked = false;
          lockMode = 'none';
        }

        let movedDelta = 0;

        if (targetRawX !== null && targetRawY !== null) {
          hasLockSample = true;
          rawX = targetRawX;
          rawY = targetRawY;

          const off = getEffectiveOffset();
          const calX = clamp(0.5 + (rawX + off.x - 0.5) * 0.95, 0.06, 0.94);
          const calY = clamp(0.5 + (rawY + off.y - 0.5) * 0.95, 0.08, 0.92);

          const dx = calX - smoothX;
          const dy = calY - smoothY;
          const dist = Math.hypot(dx, dy);

          if (dist > sens.deadzone) {
            const stepX = clamp(dx * 0.14, -sens.maxStep, sens.maxStep);
            const stepY = clamp(dy * 0.14, -sens.maxStep, sens.maxStep);
            smoothX = clamp(smoothX + stepX, 0.06, 0.94);
            smoothY = clamp(smoothY + stepY, 0.08, 0.92);
            movedDelta = Math.hypot(stepX, stepY);
          }

          prevTopY = topY;
          topY += (curTopY - topY) * 0.35;
          if (frameIndex < 15) {
            baseTopY = topY;
          } else if (topY > baseTopY - 0.05) {
            baseTopY += (topY - baseTopY) * 0.025;
          }

          const jumpRise = baseTopY - topY;
          const topVel = topY - prevTopY;
          const isJumpImpulse = (jumpRise >= sens.jumpDelta && topVel <= -0.015) ||
            (jumpRise >= sens.jumpDelta * 1.28) ||
            (energy >= sens.burstRatio && topVel <= -0.025);

          if (isJumpImpulse && (now - lastLiftTime > 900)) {
            lastLiftTime = now;
            const payload = { x: smoothX, y: smoothY, energy, jumpRise, topY, baseTopY };
            onJump(payload);
            onLift(payload);
          }
        }

        drawPreview(locked, energy);
        onMotion({
          x: smoothX,
          y: smoothY,
          rawX,
          rawY,
          energy,
          active: isActive,
          locked,
          lockMode,
          movedDelta,
          topY,
          baseTopY
        });
      } catch (_) {}
    }

    async function start() {
      if (running) return true;
      if (!navigator.mediaDevices || typeof navigator.mediaDevices.getUserMedia !== 'function') {
        onStatus('unsupported', '当前设备不支持摄像头，已自动切换为触屏模式');
        return false;
      }

      onStatus('starting', '正在开启前置摄像头…');
      try {
        stream = await navigator.mediaDevices.getUserMedia({
          video: {
            facingMode: 'user',
            width: { ideal: 320 },
            height: { ideal: 240 },
            frameRate: { ideal: 25, max: 30 }
          },
          audio: false
        });

        videoEl = document.createElement('video');
        videoEl.setAttribute('playsinline', 'true');
        videoEl.muted = true;
        videoEl.srcObject = stream;
        await videoEl.play();

        prevLuma = null;
        resetBackground();
        running = true;
        onStatus('active', '摄像头已锁定');
        rafId = requestAnimationFrame(processFrame);
        return true;
      } catch (err) {
        const msg = err && err.name === 'NotAllowedError'
          ? '未授予摄像头权限，已切换为触屏模式'
          : '无法开启摄像头，已切换为触屏模式';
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
        try { stream.getTracks().forEach((t) => t.stop()); } catch (_) {}
        stream = null;
      }
      if (videoEl) {
        try { videoEl.srcObject = null; } catch (_) {}
        videoEl = null;
      }
      prevLuma = null;
      resetBackground();
      locked = false;
      onStatus('idle', '摄像头已关闭');
    }

    return {
      start,
      stop,
      isRunning: () => running,
      getConfig,
      updateConfig,
      calibrateCenter,
      resetBackground
    };
  }

  const cap = {
    id: 'camera-motion',
    version: '2.9.6',
    title: '摄像头体感身体锁定追踪',
    description: '离线人体前景与头部锚定、强阻尼防抖限速与跳跃起竿识别',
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
