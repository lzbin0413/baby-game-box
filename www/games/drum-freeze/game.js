/**
 * 玩法插件 04 · 击鼓木头人（基于 BabyBox Harness v2.4 + cap-camera-motion）
 * 锻炼 2.5~5 岁最核心的「抑制控制（听令急停自控力）」：
 * - 摄像头体感定身：绿灯鼓响自由跳舞，红灯喊「定！」静止坚持 2~4 秒通关
 * - 拍鼓停手模式（无镜头/暗光兜底）：绿灯猛拍大花鼓，红灯管住小手不碰鼓坚持 2~4 秒通关
 */
(function () {
  const { storage, utils, ui } = window.BabyBox;
  const cameraCap = BabyBox.getCapability('camera-motion');
  const STORAGE_KEY = 'baby_drum_freeze_v1';
  const RING_CIRCUMFERENCE = 2 * Math.PI * 116; // ~728.85

  const TOLERANCE_ENERGY = {
    relaxed: 0.048,
    normal:  0.030,
    strict:  0.018
  };

  const ageProfile = BabyBox.getAgeProfile();
  const saved = storage.get(STORAGE_KEY, {});
  const ageChanged = saved.lastAge !== ageProfile.age;

  const state = {
    controlMode: saved.controlMode === 'touch' ? 'touch' : 'camera',
    holdSecs: (!ageChanged && [2, 3, 4].includes(saved.holdSecs))
      ? saved.holdSecs
      : (ageProfile.drumFreeze ? ageProfile.drumFreeze.holdSecs : 3),
    roundsGoal: (ageProfile.drumFreeze ? ageProfile.drumFreeze.rounds : 4),
    tolerance: ['relaxed', 'normal', 'strict'].includes(saved.tolerance) ? saved.tolerance : 'relaxed',
    muted: !!saved.muted,
    showQuickBar: typeof saved.showQuickBar === 'boolean' ? saved.showQuickBar : true,
    showPip: typeof saved.showPip === 'boolean' ? saved.showPip : true,
    phase: 'idle', // idle | dance | freeze | round_pass | done
    passedCount: 0
  };

  const sched = utils.createScheduler();
  SoundEngine.setMuted(state.muted);

  const shellEl = document.getElementById('freezeShell');
  const roundLanterns = document.getElementById('roundLanterns');
  const roundCountText = document.getElementById('roundCountText');
  const signalLantern = document.getElementById('signalLantern');
  const lanternWord = document.getElementById('lanternWord');
  const lanternSub = document.getElementById('lanternSub');
  const holdRingFill = document.getElementById('holdRingFill');
  const bigDrumBtn = document.getElementById('bigDrumBtn');
  const drumCenterLabel = document.getElementById('drumCenterLabel');
  const mascotBox = document.getElementById('mascotBox');
  const mascotEmoji = document.getElementById('mascotEmoji');
  const motionMeterFill = document.getElementById('motionMeterFill');
  const motionMeterText = document.getElementById('motionMeterText');
  const cameraPipBox = document.getElementById('cameraPipBox');
  const pipCanvas = document.getElementById('pipCanvas');
  const pipBadge = document.getElementById('pipBadge');

  const startBtn = document.getElementById('startBtn');
  const manualFreezeBtn = document.getElementById('manualFreezeBtn');
  const replayBtn = document.getElementById('replayBtn');
  const pipToggleBtn = document.getElementById('pipToggleBtn');
  const voiceToggleBtn = document.getElementById('voiceToggleBtn');
  const quickBarToggleBtn = document.getElementById('quickBarToggleBtn');

  let tracker = null;
  let cameraStatus = 'idle';
  let latestEnergy = 0;
  let beatInterval = null;
  let freezeRafId = null;
  let freezeStartTs = 0;
  let lastFrameTs = 0;
  let heldMs = 0;
  let lastWarnTs = 0;
  let beatStep = 0;

  function saveSettings() {
    storage.set(STORAGE_KEY, {
      lastAge: BabyBox.getAgeLevel(),
      controlMode: state.controlMode,
      holdSecs: state.holdSecs,
      tolerance: state.tolerance,
      muted: state.muted,
      showQuickBar: state.showQuickBar,
      showPip: state.showPip
    });
  }

  function stopLoops() {
    if (beatInterval) {
      clearInterval(beatInterval);
      beatInterval = null;
    }
    if (freezeRafId) {
      cancelAnimationFrame(freezeRafId);
      freezeRafId = null;
    }
  }

  const chrome = ui.mountGameChrome({
    gameId: 'drum-freeze',
    rootPrefix: '../../',
    onBeforeExit: () => {
      sched.nextToken();
      stopLoops();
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

  function setRingProgress(ratio) {
    const r = Math.max(0, Math.min(1, ratio));
    holdRingFill.style.strokeDashoffset = String((RING_CIRCUMFERENCE * (1 - r)).toFixed(1));
  }

  function spawnMusicNote(anchorEl) {
    const rect = (anchorEl || bigDrumBtn).getBoundingClientRect();
    const note = document.createElement('span');
    note.className = 'float-note';
    note.textContent = Math.random() < 0.5 ? '♪' : '♫';
    note.style.left = `${rect.left + rect.width * (0.3 + Math.random() * 0.4)}px`;
    note.style.top = `${rect.top + rect.height * 0.25}px`;
    note.style.setProperty('--dx', `${(Math.random() - 0.5) * 64}px`);
    document.body.appendChild(note);
    setTimeout(() => note.remove(), 820);
  }

  function pulseDrumVisual() {
    bigDrumBtn.classList.remove('beat');
    void bigDrumBtn.offsetWidth;
    bigDrumBtn.classList.add('beat');
    setTimeout(() => bigDrumBtn.classList.remove('beat'), 140);
  }

  function renderLanternHud() {
    roundLanterns.innerHTML = '';
    for (let i = 0; i < state.roundsGoal; i++) {
      const dot = document.createElement('span');
      dot.className = 'mini-lantern' + (i < state.passedCount ? ' lit' : '');
      roundLanterns.appendChild(dot);
    }
    roundCountText.textContent = `${state.passedCount} / ${state.roundsGoal}`;
  }

  function setPhaseClass(phase) {
    state.phase = phase;
    shellEl.classList.remove('phase-idle', 'phase-dance', 'phase-freeze', 'phase-done');
    shellEl.classList.add('phase-' + (phase === 'round_pass' ? 'idle' : phase));

    signalLantern.classList.remove('is-idle', 'is-dance', 'is-freeze');
    mascotBox.classList.remove('is-dancing', 'is-frozen');

    if (phase === 'dance') {
      signalLantern.classList.add('is-dance');
      lanternWord.textContent = '动';
      lanternSub.textContent = state.controlMode === 'camera' ? '挥手跳舞' : '快敲大鼓';
      mascotBox.classList.add('is-dancing');
      mascotEmoji.textContent = '🐻';
      drumCenterLabel.textContent = state.controlMode === 'camera' ? '咚咚咚！' : '快拍大鼓！';
    } else if (phase === 'freeze') {
      signalLantern.classList.add('is-freeze');
      lanternWord.textContent = '定';
      lanternSub.textContent = `稳住 ${state.holdSecs} 秒`;
      mascotBox.classList.add('is-frozen');
      mascotEmoji.textContent = '🗿';
      drumCenterLabel.textContent = '别动哦！';
    } else if (phase === 'done') {
      signalLantern.classList.add('is-dance');
      lanternWord.textContent = '赞';
      lanternSub.textContent = '定身达人';
      mascotEmoji.textContent = '🎉';
      drumCenterLabel.textContent = '太棒啦！';
    } else {
      signalLantern.classList.add('is-idle');
      lanternWord.textContent = '备';
      lanternSub.textContent = '准备开始';
      mascotEmoji.textContent = '🐻';
      drumCenterLabel.textContent = '点我开始';
    }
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
      onStatus: (status, msg) => {
        cameraStatus = status;
        syncPipVisibility();
        if (status === 'active') {
          pipBadge.textContent = '动静监测中';
        } else if ((status === 'denied' || status === 'unsupported') && state.controlMode === 'camera') {
          state.controlMode = 'touch';
          syncUI();
          ToddlerGuard.showToast('未开启摄像头，已自动切为「拍鼓停手」模式');
        }
      },
      onMotion: (m) => {
        latestEnergy = m ? (m.energy || 0) : 0;
        const pct = Math.min(100, Math.round(latestEnergy * 950));
        motionMeterFill.style.width = pct + '%';

        if (state.phase === 'dance') {
          motionMeterText.textContent = m.active ? '跳得真开心！' : '挥挥小手动起来';
          if (m.active && Math.random() < 0.22) spawnMusicNote(mascotBox);
        } else if (state.phase === 'freeze') {
          const thr = TOLERANCE_ENERGY[state.tolerance] || TOLERANCE_ENERGY.relaxed;
          motionMeterText.textContent = latestEnergy <= thr ? '稳稳的，真棒！' : '哎呀动了一下下';
        }
      }
    });

    if (state.controlMode === 'camera') {
      tracker.start();
    }
  }

  // ---------------- 核心节奏循环：鼓响动 -> 锣响定！ ----------------
  function startDancePhase() {
    const token = sched.nextToken();
    stopLoops();
    setRingProgress(0);
    setPhaseClass('dance');
    startBtn.classList.add('hidden');
    replayBtn.classList.add('hidden');
    manualFreezeBtn.classList.remove('hidden');

    const tip = state.controlMode === 'camera'
      ? '🥁 咚咚咚！鼓声响起来，挥挥小手跳舞吧！'
      : '🥁 咚咚咚！快拍大花鼓，等红灯亮起立刻停手！';
    chrome.setBanner(tip, false);
    SoundEngine.speak('咚咚咚，花鼓响起来，挥挥小手跳跳舞', 'freeze_start.mp3');

    beatStep = 0;
    beatInterval = setInterval(() => {
      if (token !== sched.currentToken() || state.phase !== 'dance') return;
      const isAccent = beatStep % 2 === 0;
      beatStep += 1;
      SoundEngine.playDrumBeat(isAccent);
      pulseDrumVisual();
      if (isAccent) spawnMusicNote(bigDrumBtn);
    }, 520);

    // 4.5s ~ 7.5s 随机进入「定！」时刻，锻炼宝宝听指令急停
    const danceDuration = 4500 + Math.floor(Math.random() * 3000);
    sched.schedule(() => {
      if (state.phase === 'dance') enterFreezePhase();
    }, danceDuration);
  }

  function handleFreezeWiggle(reasonText) {
    const now = Date.now();
    // 轻微回退一点进度（绝不残酷清零），温和提醒
    heldMs = Math.max(0, heldMs - 380);
    bigDrumBtn.classList.remove('wiggle-warn');
    void bigDrumBtn.offsetWidth;
    bigDrumBtn.classList.add('wiggle-warn');

    if (now - lastWarnTs > 1500) {
      lastWarnTs = now;
      SoundEngine.playGentleRemind();
      chrome.setBanner(reasonText || '哎呀动了一下下，再稳住站好哦！', false);
      SoundEngine.speak('动了一下下，再稳住站好哦', 'freeze_move.mp3');
    }
  }

  function enterFreezePhase() {
    const token = sched.nextToken();
    stopLoops();
    setPhaseClass('freeze');
    manualFreezeBtn.classList.add('hidden');
    heldMs = 0;
    freezeStartTs = performance.now();
    lastFrameTs = freezeStartTs;
    setRingProgress(0);

    SoundEngine.playGong();
    chrome.setBanner(
      state.controlMode === 'camera'
        ? `🏮 定！变成小木头人，一动不动 ${state.holdSecs} 秒！`
        : `🏮 定！小手离开大花鼓，忍住 ${state.holdSecs} 秒别碰！`,
      false
    );
    SoundEngine.speak('定！变成小木头人，一动不动哦', 'freeze_stop.mp3');

    const goalMs = state.holdSecs * 1000;
    const graceMs = 680; // 给 3 岁幼儿 0.68 秒刹车反应缓冲，不误判惯性动作
    const thr = TOLERANCE_ENERGY[state.tolerance] || TOLERANCE_ENERGY.relaxed;

    function tickFreeze(now) {
      if (token !== sched.currentToken() || state.phase !== 'freeze') return;
      const dt = Math.min(120, Math.max(0, now - lastFrameTs));
      lastFrameTs = now;
      const elapsedSinceStop = now - freezeStartTs;

      if (elapsedSinceStop >= graceMs) {
        const isStill = state.controlMode === 'camera' ? (latestEnergy <= thr) : true;
        if (isStill) {
          heldMs += dt;
        } else {
          handleFreezeWiggle('哎呀动了一下下，快稳住站好哦！');
        }
      }

      const ratio = Math.min(1, heldMs / goalMs);
      setRingProgress(ratio);

      if (heldMs >= goalMs) {
        onFreezeRoundPass();
        return;
      }
      freezeRafId = requestAnimationFrame(tickFreeze);
    }

    freezeRafId = requestAnimationFrame(tickFreeze);
  }

  function onFreezeRoundPass() {
    const token = sched.nextToken();
    stopLoops();
    setRingProgress(1);
    state.phase = 'round_pass';
    state.passedCount += 1;
    renderLanternHud();

    SoundEngine.playSuccess();
    utils.spawnSparkles(bigDrumBtn);
    Confetti.burst();
    BabyBox.emit('game:round_complete', { gameId: 'drum-freeze', passed: state.passedCount });

    if (state.passedCount >= state.roundsGoal) {
      setPhaseClass('done');
      chrome.setBanner('🎉 太棒啦！你是小小定身达人！', false);
      replayBtn.classList.remove('hidden');
      SoundEngine.playCelebration();
      SoundEngine.speak('太棒啦，你是定身小达人', 'freeze_done.mp3');
      return;
    }

    chrome.setBanner(`🎉 真厉害！第 ${state.passedCount} 次稳稳定住啦！`, false);
    let sDone = false, mDone = false;
    const goNext = () => {
      if (token !== sched.currentToken() || !sDone || !mDone) return;
      sched.schedule(() => startDancePhase(), 420);
    };
    sched.schedule(() => { mDone = true; goNext(); }, 1100);
    SoundEngine.speak('真厉害，稳稳定住啦', 'freeze_pass.mp3', () => { sDone = true; goNext(); });
  }

  function startNewGame() {
    sched.nextToken();
    stopLoops();
    state.passedCount = 0;
    renderLanternHud();
    startDancePhase();
  }

  // 点击大花鼓交互
  bigDrumBtn.addEventListener('click', () => {
    if (state.phase === 'idle' || state.phase === 'done') {
      SoundEngine.playDrumBeat(true);
      startNewGame();
      return;
    }
    if (state.phase === 'dance') {
      SoundEngine.playDrumBeat(true);
      pulseDrumVisual();
      spawnMusicNote(bigDrumBtn);
      utils.spawnSparkles(bigDrumBtn);
      motionMeterFill.style.width = '88%';
      motionMeterText.textContent = '敲得真带劲！';
      setTimeout(() => {
        if (state.phase === 'dance' && state.controlMode === 'touch') {
          motionMeterFill.style.width = '18%';
        }
      }, 240);
      return;
    }
    if (state.phase === 'freeze') {
      // 拍鼓停手模式：红灯时忍不住碰鼓 -> 温和提醒并回退少量进度
      handleFreezeWiggle('🏮 红灯定住啦，小手先不要拍大鼓哦！');
    }
  });

  startBtn.addEventListener('click', () => startNewGame());
  replayBtn.addEventListener('click', () => startNewGame());
  manualFreezeBtn.addEventListener('click', () => {
    if (state.phase === 'dance') enterFreezePhase();
  });

  // 快捷栏 & 家长设置联动
  function syncUI() {
    chrome.setQuickBarVisible(state.showQuickBar);
    chrome.syncVoiceIcon(state.muted);
    chrome.setSettingsBadge(`⚙️ ${BabyBox.getAgeProfile().short}`);

    document.querySelectorAll('#quickCtrlRow .q-chip, #ctrlChips .chip-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.ctrl === state.controlMode);
    });
    document.querySelectorAll('#quickHoldRow .q-chip, #holdChips .chip-btn').forEach((btn) => {
      btn.classList.toggle('active', Number(btn.dataset.hold) === state.holdSecs);
    });
    document.querySelectorAll('#quickTolRow .q-chip, #tolChips .chip-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.tol === state.tolerance);
    });

    pipToggleBtn.classList.toggle('active', state.showPip);
    pipToggleBtn.textContent = state.showPip ? '角落镜像小窗：显示' : '角落镜像小窗：隐藏';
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

  document.querySelectorAll('#quickHoldRow .q-chip, #holdChips .chip-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      SoundEngine.playPop();
      state.holdSecs = Number(btn.dataset.hold);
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

  renderLanternHud();
  setPhaseClass('idle');
  setRingProgress(0);
  initCameraTracker();
  syncUI();
})();
