/**
 * 玩法插件 13 · 乖乖睡觉啦（v2.9.8）
 * 睡前静躺自控游戏：
 * - 利用摄像头捕捉宝宝动作（支持暗光/无镜头自动切换「不碰屏幕安睡」兜底）
 * - 天黑闭眼躺好不动：星光进度条稳步增长，小老虎在树林远处打哈欠走开
 * - 一旦乱动：小老虎竖耳朵发现声音/动作，分 4 步慢慢逼近床边（远树林 -> 栅栏 -> 窗台 -> 床边挠痒痒！）
 * - 立刻躺好不动 2.6 秒，小老虎以为睡着了乖乖退回一步；安睡倒计时满格播放温柔八音盒摇篮曲庆祝！
 */
(function () {
  const { storage, utils, ui } = window.BabyBox;
  const cameraCap = BabyBox.getCapability('camera-motion');
  const STORAGE_KEY = 'baby_sleep_tiger_v1';

  // 睡前动作容忍阈值（宽容允许正常呼吸与轻微眨眼，翻身/乱踢/挥手立即触发）
  const TOLERANCE_ENERGY = {
    relaxed: 0.042,
    normal:  0.026,
    strict:  0.015
  };

  const ageProfile = BabyBox.getAgeProfile();
  const defDur = ageProfile.age <= 2 ? 15 : (ageProfile.age === 3 ? 20 : 30);
  const saved = storage.get(STORAGE_KEY, {});
  const ageChanged = saved.lastAge !== ageProfile.age;

  const state = {
    controlMode: saved.controlMode === 'touch' ? 'touch' : 'camera',
    durationSecs: (!ageChanged && [15, 20, 30, 60].includes(saved.durationSecs)) ? saved.durationSecs : defDur,
    tolerance: ['relaxed', 'normal', 'strict'].includes(saved.tolerance) ? saved.tolerance : 'relaxed',
    muted: !!saved.muted,
    showQuickBar: saved.qbV298 ? !!saved.showQuickBar : false,
    showPip: typeof saved.showPip === 'boolean' ? saved.showPip : true,

    phase: 'idle', // idle | sleeping | done
    tigerStage: 0  // 0远树林 | 1栅栏 | 2窗台 | 3床边挠痒痒
  };

  const sched = utils.createScheduler();
  SoundEngine.setMuted(state.muted);

  const sleepShell = document.getElementById('sleepShell');
  const sleepProgressFill = document.getElementById('sleepProgressFill');
  const starRow = document.getElementById('starRow');
  const tigerActor = document.getElementById('tigerActor');
  const tigerBubble = document.getElementById('tigerBubble');
  const bedActionBtn = document.getElementById('bedActionBtn');
  const zzzFloat = document.getElementById('zzzFloat');
  const calmMeterFill = document.getElementById('calmMeterFill');
  const cameraPipBox = document.getElementById('cameraPipBox');
  const pipCanvas = document.getElementById('pipCanvas');
  const pipBadge = document.getElementById('pipBadge');
  const startSleepBtn = document.getElementById('startSleepBtn');
  const replaySleepBtn = document.getElementById('replaySleepBtn');
  const pipToggleBtn = document.getElementById('pipToggleBtn');
  const voiceToggleBtn = document.getElementById('voiceToggleBtn');
  const quickBarToggleBtn = document.getElementById('quickBarToggleBtn');

  let tracker = null;
  let cameraStatus = 'idle';
  let latestEnergy = 0;
  let rafId = null;

  let startTs = 0;
  let lastFrameTs = 0;
  let calmAccumMs = 0;
  let stillStreakMs = 0;
  let moveStreakMs = 0;
  let lastStepAdvanceTs = 0;

  function saveSettings() {
    storage.set(STORAGE_KEY, {
      lastAge: BabyBox.getAgeLevel(),
      controlMode: state.controlMode,
      durationSecs: state.durationSecs,
      tolerance: state.tolerance,
      muted: state.muted,
      showQuickBar: state.showQuickBar,
      qbV298: true,
      showPip: state.showPip
    });
  }

  function stopLoop() {
    if (rafId) {
      cancelAnimationFrame(rafId);
      rafId = null;
    }
  }

  const chrome = ui.mountGameChrome({
    gameId: 'sleep-tiger',
    rootPrefix: '../../',
    onBeforeExit: () => {
      sched.nextToken();
      stopLoop();
      if (tracker) tracker.stop();
    },
    onMuteChange: (isMuted) => {
      state.muted = isMuted;
      saveSettings();
      syncUI();
    },
    onQuickBarChange: (visible) => {
      state.showQuickBar = visible;
      saveSettings();
      syncUI();
    },
    onOpenSettings: () => syncUI()
  });

  // 合成轻柔的老虎脚步声（柔和低音咚咚，绝不吓哭宝宝）
  function playSoftFootstep() {
    if (SoundEngine.isMuted()) return;
    try {
      const ac = SoundEngine.ensureCtx();
      if (!ac) return;
      const now = ac.currentTime;
      [0, 0.22].forEach((offset) => {
        const osc = ac.createOscillator();
        const g = ac.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(145, now + offset);
        osc.frequency.exponentialRampToValueAtTime(75, now + offset + 0.14);
        g.gain.setValueAtTime(0.001, now + offset);
        g.gain.linearRampToValueAtTime(0.18, now + offset + 0.02);
        g.gain.exponentialRampToValueAtTime(0.001, now + offset + 0.16);
        osc.connect(g);
        g.connect(ac.destination);
        osc.start(now + offset);
        osc.stop(now + offset + 0.17);
      });
    } catch (_) {
      SoundEngine.playGentleRemind();
    }
  }

  // 合成温柔《小星星》八音盒睡前摇篮曲片段
  function playLullabyChime() {
    if (SoundEngine.isMuted()) return;
    const notes = [0, 0, 3, 3, 4, 4, 3]; // 宫宫徵徵羽羽徵（五音小星星！）
    notes.forEach((nIdx, i) => {
      sched.schedule(() => {
        SoundEngine.playPentatonicNote(nIdx, 'bell');
      }, i * 320);
    });
  }

  function updateTigerVisual(stage, bubbleIcon) {
    state.tigerStage = stage;
    tigerActor.classList.remove('stage-0', 'stage-1', 'stage-2', 'stage-3', 'is-leaving');
    tigerActor.classList.add(`stage-${stage}`);

    if (bubbleIcon) {
      tigerBubble.textContent = bubbleIcon;
      tigerBubble.classList.remove('hidden');
    } else {
      tigerBubble.classList.add('hidden');
    }

    sleepShell.classList.toggle('phase-alert', state.phase === 'sleeping' && stage >= 2);
  }

  function renderProgress(ratio) {
    const r = Math.max(0, Math.min(1, ratio));
    sleepProgressFill.style.width = `${(r * 100).toFixed(1)}%`;
    const litCount = Math.floor(r * 5 + 0.001);
    starRow.querySelectorAll('.sleep-star').forEach((el, idx) => {
      el.classList.toggle('lit', idx < litCount);
    });
  }

  function syncPipVisibility() {
    const show = state.controlMode === 'camera' && state.showPip && cameraStatus === 'active';
    cameraPipBox.classList.toggle('hidden', !show);
  }

  function initCameraTracker() {
    if (!cameraCap) return;
    if (tracker) tracker.stop();

    tracker = cameraCap.createTracker({
      previewCanvas: pipCanvas,
      onStatus: (status) => {
        cameraStatus = status;
        syncPipVisibility();
        if (status === 'active') {
          pipBadge.textContent = '🌙 守护中';
        } else if ((status === 'denied' || status === 'unsupported') && state.controlMode === 'camera') {
          state.controlMode = 'touch';
          syncUI();
          ToddlerGuard.showToast('未开启摄像头，已切换为「关灯防触屏」模式');
        }
      },
      onMotion: (m) => {
        latestEnergy = m ? (m.energy || 0) : 0;
        const pct = Math.min(100, Math.round(latestEnergy * 950));
        calmMeterFill.style.width = pct + '%';
        if (cameraStatus === 'active') {
          const thr = TOLERANCE_ENERGY[state.tolerance] || TOLERANCE_ENERGY.relaxed;
          pipBadge.textContent = latestEnergy <= thr ? '😴 乖乖睡' : '🐯 动啦!';
        }
      }
    });

    if (state.controlMode === 'camera') {
      tracker.start();
    }
  }

  function onMovementDetected(now) {
    if (now - lastStepAdvanceTs < 1550) return;
    lastStepAdvanceTs = now;
    stillStreakMs = 0;

    bedActionBtn.classList.remove('is-calm', 'is-wiggle');
    void bedActionBtn.offsetWidth;
    bedActionBtn.classList.add('is-wiggle');
    zzzFloat.classList.add('hidden');
    playSoftFootstep();

    const nextStage = Math.min(3, state.tigerStage + 1);
    if (nextStage === 1) {
      updateTigerVisual(1, '👂 咦?');
      chrome.setBanner('🐯 👂 嘘！小老虎听见动静啦，快躺好别动哦！', false);
      SoundEngine.speak('嘘！小老虎听见动静走过来啦，快躺好别动哦', 'sleep_tiger_step1.mp3');
    } else if (nextStage === 2) {
      updateTigerVisual(2, '👀 谁没睡?');
      chrome.setBanner('🐯 👀 小老虎走到窗台啦！快闭上眼睛一动不动！', false);
      SoundEngine.speak('小老虎走到窗台看啦，快闭上眼睛不要动', 'sleep_tiger_step2.mp3');
    } else {
      // 第 3 步：贴近床边俏皮挠痒痒，温和提醒后退回栅栏重新躺好
      updateTigerVisual(3, '🐾 挠痒痒!');
      calmAccumMs = Math.max(0, calmAccumMs - 2500);
      chrome.setBanner('🐯 🐾 嗷呜！抓到一只没睡着的小调皮，快躺好重新睡！', false);
      SoundEngine.speak('嗷呜，抓到一只没睡觉的小调皮，挠挠痒痒，快躺好别动哦', 'sleep_tiger_catch.mp3');

      const token = sched.currentToken();
      sched.schedule(() => {
        if (token !== sched.currentToken() || state.phase !== 'sleeping') return;
        updateTigerVisual(1, '👀');
      }, 2200);
    }
  }

  function finishSleepSuccess() {
    const token = sched.nextToken();
    stopLoop();
    state.phase = 'done';
    sleepShell.classList.remove('phase-idle', 'phase-sleeping', 'phase-alert');
    sleepShell.classList.add('phase-done');

    renderProgress(1);
    bedActionBtn.classList.add('is-calm');
    zzzFloat.classList.remove('hidden');
    tigerActor.classList.add('is-leaving');
    tigerBubble.textContent = '🤫 晚安';
    tigerBubble.classList.remove('hidden');
    replaySleepBtn.classList.remove('hidden');

    playLullabyChime();
    Confetti.burst();
    chrome.setBanner('🌙 ⭐ 宝宝真乖，安安静静睡着啦，晚安！', false);
    BabyBox.emit('game:round_complete', { gameId: 'sleep-tiger', durationSecs: state.durationSecs });

    sched.schedule(() => {
      if (token !== sched.currentToken()) return;
      SoundEngine.speak('宝宝真乖，已经安安静静睡着啦，晚安', 'sleep_done.mp3');
    }, 900);
  }

  function startSleepSession() {
    const token = sched.nextToken();
    stopLoop();
    SoundEngine.stopSpeech();

    state.phase = 'sleeping';
    sleepShell.classList.remove('phase-idle', 'phase-done', 'phase-alert');
    sleepShell.classList.add('phase-sleeping');
    startSleepBtn.classList.add('hidden');
    replaySleepBtn.classList.add('hidden');

    calmAccumMs = 0;
    stillStreakMs = 0;
    moveStreakMs = 0;
    lastStepAdvanceTs = 0;
    startTs = performance.now();
    lastFrameTs = startTs;

    renderProgress(0);
    updateTigerVisual(0, '🌙');
    bedActionBtn.classList.add('is-calm');
    zzzFloat.classList.remove('hidden');

    chrome.setBanner('🌙 😴 天黑闭眼别乱动，小老虎正在巡逻哦！', false);
    SoundEngine.speak('天黑啦，快盖好被子闭上眼睛不要动，不然小老虎会听见哦', 'sleep_start.mp3');

    const goalMs = state.durationSecs * 1000;
    const graceMs = 1500; // 1.5 秒让宝宝躺平准备

    function tick(now) {
      if (token !== sched.currentToken() || state.phase !== 'sleeping') return;
      const dt = Math.min(120, Math.max(0, now - lastFrameTs));
      lastFrameTs = now;

      if (now - startTs >= graceMs) {
        const thr = TOLERANCE_ENERGY[state.tolerance] || TOLERANCE_ENERGY.relaxed;
        const isMoving = state.controlMode === 'camera' && latestEnergy > thr;

        if (isMoving) {
          moveStreakMs += dt;
          stillStreakMs = 0;
          // 持续明显动作 > 220ms 才算真正乱动，过滤摄像头偶发噪点
          if (moveStreakMs >= 220) {
            moveStreakMs = 0;
            onMovementDetected(now);
          }
        } else {
          moveStreakMs = Math.max(0, moveStreakMs - dt * 1.5);
          stillStreakMs += dt;
          calmAccumMs += dt;
          bedActionBtn.classList.add('is-calm');
          zzzFloat.classList.remove('hidden');

          // 宝宝安静躺好满 2.6 秒，小老虎以为睡着了乖乖退回一步！
          if (state.tigerStage > 0 && state.tigerStage < 3 && stillStreakMs >= 2600) {
            stillStreakMs = 0;
            const prevStage = Math.max(0, state.tigerStage - 1);
            updateTigerVisual(prevStage, prevStage === 0 ? '😴' : '🤫');
            chrome.setBanner('🌙 😴 嘘…宝宝躺得真稳，小老虎走远啦！', false);
          }
        }
      }

      const ratio = Math.min(1, calmAccumMs / goalMs);
      renderProgress(ratio);
      if (calmAccumMs >= goalMs) {
        finishSleepSuccess();
        return;
      }
      rafId = requestAnimationFrame(tick);
    }

    rafId = requestAnimationFrame(tick);
  }

  // 点击小床：未开始时立即关灯入睡；入睡中若乱点屏幕，同样触发小老虎警觉
  bedActionBtn.addEventListener('click', () => {
    if (state.phase === 'idle' || state.phase === 'done') {
      SoundEngine.playPop();
      startSleepSession();
      return;
    }
    if (state.phase === 'sleeping') {
      calmMeterFill.style.width = '88%';
      setTimeout(() => { if (state.controlMode === 'touch') calmMeterFill.style.width = '8%'; }, 320);
      onMovementDetected(performance.now());
    }
  });

  startSleepBtn.addEventListener('click', () => {
    SoundEngine.playPop();
    startSleepSession();
  });

  replaySleepBtn.addEventListener('click', () => {
    SoundEngine.playPop();
    startSleepSession();
  });

  function syncUI() {
    chrome.setQuickBarVisible(state.showQuickBar);
    chrome.syncVoiceIcon(state.muted);
    chrome.setSettingsBadge(`⚙️ ${BabyBox.getAgeProfile().short}`);

    document.querySelectorAll('#quickCtrlRow .q-chip, #ctrlChips .chip-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.ctrl === state.controlMode);
    });
    document.querySelectorAll('#quickDurRow .q-chip, #durChips .chip-btn').forEach((btn) => {
      btn.classList.toggle('active', Number(btn.dataset.dur) === state.durationSecs);
    });
    document.querySelectorAll('#quickTolRow .q-chip, #tolChips .chip-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.tol === state.tolerance);
    });

    pipToggleBtn.classList.toggle('active', state.showPip);
    pipToggleBtn.textContent = state.showPip ? '角落监测小窗：显示' : '角落监测小窗：隐藏';
    voiceToggleBtn.classList.toggle('active', !state.muted);
    voiceToggleBtn.textContent = state.muted ? '语音与音效：关' : '语音与音效：开';
    quickBarToggleBtn.classList.toggle('active', state.showQuickBar);
    quickBarToggleBtn.textContent = state.showQuickBar ? '顶部快捷栏：显示' : '顶部快捷栏：隐藏';
    syncPipVisibility();
  }

  document.querySelectorAll('#quickCtrlRow .q-chip, #ctrlChips .chip-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      SoundEngine.playPop();
      state.controlMode = btn.dataset.ctrl;
      saveSettings();
      if (state.controlMode === 'camera') {
        if (tracker) tracker.start();
      } else {
        if (tracker) tracker.stop();
      }
      syncUI();
    });
  });

  document.querySelectorAll('#quickDurRow .q-chip, #durChips .chip-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      SoundEngine.playPop();
      state.durationSecs = Number(btn.dataset.dur);
      saveSettings();
      syncUI();
    });
  });

  document.querySelectorAll('#quickTolRow .q-chip, #tolChips .chip-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      SoundEngine.playPop();
      state.tolerance = btn.dataset.tol;
      saveSettings();
      syncUI();
    });
  });

  pipToggleBtn.addEventListener('click', () => {
    state.showPip = !state.showPip;
    saveSettings();
    syncUI();
  });

  voiceToggleBtn.addEventListener('click', () => {
    state.muted = !state.muted;
    SoundEngine.setMuted(state.muted);
    saveSettings();
    syncUI();
  });

  quickBarToggleBtn.addEventListener('click', () => {
    state.showQuickBar = !state.showQuickBar;
    saveSettings();
    syncUI();
  });

  renderProgress(0);
  updateTigerVisual(0, '🌙');
  initCameraTracker();
  syncUI();
})();
