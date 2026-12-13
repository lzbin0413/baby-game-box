/**
 * 玩法插件 04 · 击鼓木头人（基于 BabyBox Harness v2.0 + cap-camera-motion v2.1）
 * 训练 2.5~5 岁核心执行功能：抑制控制（听令急停、管住身体冲动）
 */
(function () {
  const { storage, utils, ui } = window.BabyBox;
  const cameraCap = BabyBox.getCapability('camera-motion');
  const STORAGE_KEY = 'baby_drum_freeze_v1';
  const TOTAL_STARS = 3;
  const RING_CIRC = 2 * Math.PI * 98; // ~615.75

  const TOL_THRESHOLDS = {
    easy:   0.075,
    normal: 0.045,
    strict: 0.025
  };

  const saved = storage.get(STORAGE_KEY, {});
  const state = {
    controlMode: saved.controlMode === 'touch' ? 'touch' : 'camera',
    holdSeconds: [2, 3, 5].includes(saved.holdSeconds) ? saved.holdSeconds : 3,
    tolerance: ['easy', 'normal', 'strict'].includes(saved.tolerance) ? saved.tolerance : 'normal',
    muted: !!saved.muted,
    showQuickBar: typeof saved.showQuickBar === 'boolean' ? saved.showQuickBar : true,
    showPip: typeof saved.showPip === 'boolean' ? saved.showPip : true,
    phase: 'ready', // ready | dancing | freezing | round_pass | done
    stars: 0,
    freezeProgress: 0,
    latestEnergy: 0
  };

  const sched = utils.createScheduler();
  SoundEngine.setMuted(state.muted);

  const shellEl = document.getElementById('drumShell');
  const starsHud = document.getElementById('starsHud');
  const lanternSignal = document.getElementById('lanternSignal');
  const freezeRingArc = document.getElementById('freezeRingArc');
  const drumCenterBtn = document.getElementById('drumCenterBtn');
  const freezeSign = document.getElementById('freezeSign');
  const stillMeterLabel = document.getElementById('stillMeterLabel');
  const stillMeterFill = document.getElementById('stillMeterFill');
  const cameraPipBox = document.getElementById('cameraPipBox');
  const pipCanvas = document.getElementById('pipCanvas');
  const pipBadge = document.getElementById('pipBadge');
  const startRoundBtn = document.getElementById('startRoundBtn');
  const nextRoundBtn = document.getElementById('nextRoundBtn');
  const pipToggleBtn = document.getElementById('pipToggleBtn');
  const voiceToggleBtn = document.getElementById('voiceToggleBtn');
  const quickBarToggleBtn = document.getElementById('quickBarToggleBtn');

  let tracker = null;
  let cameraStatus = 'idle';
  let beatTimer = null;
  let freezeTickRaf = null;
  let lastFrameTs = 0;
  let lastMovedRemindTs = 0;

  function saveSettings() {
    storage.set(STORAGE_KEY, {
      controlMode: state.controlMode,
      holdSeconds: state.holdSeconds,
      tolerance: state.tolerance,
      muted: state.muted,
      showQuickBar: state.showQuickBar,
      showPip: state.showPip
    });
  }

  function stopLoops() {
    if (beatTimer) { clearInterval(beatTimer); beatTimer = null; }
    if (freezeTickRaf) { cancelAnimationFrame(freezeTickRaf); freezeTickRaf = null; }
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
      renderControls();
    },
    onQuickBarChange: (visible) => {
      state.showQuickBar = visible;
      saveSettings();
      renderControls();
    },
    onOpenSettings: () => renderControls()
  });

  function setShellState(cls) {
    shellEl.classList.remove('state-ready', 'state-dance', 'state-freeze');
    shellEl.classList.add(cls);
  }

  function setRingProgress(pct) {
    const clamped = Math.max(0, Math.min(1, pct));
    freezeRingArc.style.strokeDashoffset = String(RING_CIRC * (1 - clamped));
  }

  function renderStars() {
    starsHud.innerHTML = '';
    for (let i = 0; i < TOTAL_STARS; i++) {
      const s = document.createElement('span');
      s.className = 'star-slot' + (i < state.stars ? ' lit' : '');
      s.textContent = '⭐';
      starsHud.appendChild(s);
    }
  }

  function syncPipVisibility() {
    const show = state.controlMode === 'camera' && state.showPip && cameraStatus === 'active';
    cameraPipBox.classList.toggle('hidden', !show);
  }

  function initCamera() {
    if (!cameraCap) return;
    if (tracker) tracker.stop();

    tracker = cameraCap.createTracker({
      previewCanvas: pipCanvas,
      onStatus: (status, msg) => {
        cameraStatus = status;
        syncPipVisibility();
        if (status === 'active') {
          pipBadge.textContent = '动静检测中';
        } else if ((status === 'denied' || status === 'unsupported') && state.controlMode === 'camera') {
          ToddlerGuard.showToast(msg + '（已支持触屏敲鼓玩法）');
        }
      },
      onMotion: (m) => {
        state.latestEnergy = m.energy || 0;
        const pct = Math.min(100, Math.round(state.latestEnergy * 900));
        stillMeterFill.style.width = Math.max(6, pct) + '%';
      }
    });

    if (state.controlMode === 'camera') {
      tracker.start();
    }
  }

  function pulseDrum() {
    drumCenterBtn.classList.remove('beat');
    void drumCenterBtn.offsetWidth;
    drumCenterBtn.classList.add('beat');
    setTimeout(() => drumCenterBtn.classList.remove('beat'), 140);
  }

  function startDancePhase() {
    stopLoops();
    const token = sched.nextToken();
    state.phase = 'dancing';
    state.freezeProgress = 0;
    setRingProgress(0);
    setShellState('state-dance');
    freezeSign.classList.add('hidden');
    startRoundBtn.classList.add('hidden');
    nextRoundBtn.classList.add('hidden');

    lanternSignal.textContent = '🟢 绿灯笼 · 动起来！';
    const isCam = state.controlMode === 'camera' && cameraStatus === 'active';
    stillMeterLabel.textContent = isCam ? '鼓声响起，尽情挥手摇摆吧！' : '鼓声响起，快点一点大花鼓一起敲！';
    chrome.setBanner('🥁 咚咚咚，跟着大花鼓一起动起来！', false);

    if (state.stars === 0) {
      SoundEngine.speak('咚咚咚，大花鼓响啦，快跟着一起动起来吧', 'drum_start.mp3');
    }

    let beatIdx = 0;
    const playOneBeat = () => {
      if (state.phase !== 'dancing') return;
      SoundEngine.playDrum(beatIdx % 2 === 0);
      pulseDrum();
      beatIdx += 1;
    };

    sched.schedule(() => {
      playOneBeat();
      beatTimer = setInterval(playOneBeat, 520);
    }, 350);

    // 4.5~6.5 秒随机喊停，保持新鲜惊喜感
    const danceDuration = 4500 + Math.floor(Math.random() * 2000);
    sched.schedule(() => {
      if (token !== sched.currentToken()) return;
      startFreezePhase();
    }, danceDuration);
  }

  function startFreezePhase() {
    stopLoops();
    const token = sched.currentToken();
    state.phase = 'freezing';
    state.freezeProgress = 0;
    setRingProgress(0);
    setShellState('state-freeze');
    freezeSign.classList.remove('hidden');

    lanternSignal.textContent = '🔴 红灯笼 · 定！';
    const isCam = state.controlMode === 'camera' && cameraStatus === 'active';
    stillMeterLabel.textContent = isCam
      ? `像小木头人一样，一动不动保持 ${state.holdSeconds} 秒！`
      : `小手离开大花鼓，不要点屏幕，坚持 ${state.holdSeconds} 秒！`;
    chrome.setBanner('🛑 定！变成小木头人，一动不动哦！', false);

    SoundEngine.playGong();
    SoundEngine.speak('定！变成小木头人，一动不动哦', 'drum_freeze.mp3');

    // 给 700ms 刹车反应缓冲期，再开始严格计静止时长
    sched.schedule(() => {
      if (token !== sched.currentToken() || state.phase !== 'freezing') return;
      lastFrameTs = performance.now();
      const targetMs = state.holdSeconds * 1000;
      const threshold = TOL_THRESHOLDS[state.tolerance] || TOL_THRESHOLDS.normal;

      function tick(now) {
        if (token !== sched.currentToken() || state.phase !== 'freezing') return;
        const dt = Math.min(80, now - lastFrameTs);
        lastFrameTs = now;

        const isCamActive = state.controlMode === 'camera' && cameraStatus === 'active';
        const movedTooMuch = isCamActive && state.latestEnergy > threshold;

        if (movedTooMuch) {
          // 温和回退一点点进度，不清零不惩罚
          state.freezeProgress = Math.max(0, state.freezeProgress - dt * 0.45);
          if (now - lastMovedRemindTs > 1800) {
            lastMovedRemindTs = now;
            SoundEngine.playGentleRemind();
            chrome.setBanner('哎呀动了一点点，深呼吸站稳哦！', false);
          }
        } else {
          state.freezeProgress += dt;
        }

        const pct = Math.min(1, state.freezeProgress / targetMs);
        setRingProgress(pct);

        if (pct >= 1) {
          passFreezeRound();
          return;
        }
        freezeTickRaf = requestAnimationFrame(tick);
      }

      freezeTickRaf = requestAnimationFrame(tick);
    }, 700);
  }

  function passFreezeRound() {
    stopLoops();
    const token = sched.currentToken();
    state.phase = 'round_pass';
    state.stars += 1;
    renderStars();
    setRingProgress(1);
    freezeSign.classList.add('hidden');
    setShellState('state-ready');
    utils.spawnSparkles(drumCenterBtn);

    if (state.stars >= TOTAL_STARS) {
      state.phase = 'done';
      lanternSignal.textContent = '🎉 满星通关！';
      chrome.setBanner('🏆 哇！你是最会管住自己的定身小高手！', false);
      SoundEngine.playCelebration();
      Confetti.burst();
      BabyBox.emit('game:round_complete', { gameId: 'drum-freeze', holdSeconds: state.holdSeconds });
      SoundEngine.speak('哇，你是最会管住自己的定身小高手', 'drum_done.mp3', () => {
        if (token !== sched.currentToken()) return;
        nextRoundBtn.classList.remove('hidden');
      });
      return;
    }

    lanternSignal.textContent = '⭐ 稳稳过关！';
    chrome.setBanner(`太稳啦！已获得 ${state.stars} 颗星星，准备下一轮！`, false);
    SoundEngine.playSuccess();
    SoundEngine.speak('太稳啦，像一棵小青松一样棒', 'drum_pass.mp3', () => {
      if (token !== sched.currentToken()) return;
      sched.schedule(() => startDancePhase(), 650);
    });
  }

  // 点击大花鼓交互（击鼓期敲出鼓点，定身期如果误点则温和提醒）
  drumCenterBtn.addEventListener('click', () => {
    if (state.phase === 'ready') {
      SoundEngine.playDrum(true);
      startDancePhase();
      return;
    }
    if (state.phase === 'dancing') {
      SoundEngine.playDrum(true);
      pulseDrum();
      utils.spawnSparkles(drumCenterBtn);
      stillMeterFill.style.width = '78%';
      setTimeout(() => { if (state.phase === 'dancing') stillMeterFill.style.width = '20%'; }, 220);
      return;
    }
    if (state.phase === 'freezing') {
      state.freezeProgress = Math.max(0, state.freezeProgress - 600);
      SoundEngine.playGentleRemind();
      chrome.setBanner('现在是红灯笼「定！」，小手离开花鼓不要动哦！', false);
    }
  });

  startRoundBtn.addEventListener('click', () => {
    state.stars = 0;
    renderStars();
    startDancePhase();
  });

  nextRoundBtn.addEventListener('click', () => {
    SoundEngine.playPop();
    state.stars = 0;
    renderStars();
    startDancePhase();
  });

  function renderControls() {
    chrome.setQuickBarVisible(state.showQuickBar);
    chrome.syncVoiceIcon(state.muted);
    document.querySelectorAll('#quickCtrlRow .q-chip, #ctrlChips .chip-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.ctrl === state.controlMode);
    });
    document.querySelectorAll('#quickHoldRow .q-chip, #holdChips .chip-btn').forEach((btn) => {
      btn.classList.toggle('active', Number(btn.dataset.hold) === state.holdSeconds);
    });
    document.querySelectorAll('#tolChips .chip-btn').forEach((btn) => {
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
      renderControls();
    });
  });

  document.querySelectorAll('#quickHoldRow .q-chip, #holdChips .chip-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      SoundEngine.playPop();
      state.holdSeconds = Number(btn.dataset.hold);
      saveSettings();
      renderControls();
    });
  });

  document.querySelectorAll('#tolChips .chip-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      SoundEngine.playPop();
      state.tolerance = btn.dataset.tol;
      saveSettings();
      renderControls();
    });
  });

  pipToggleBtn.addEventListener('click', () => {
    state.showPip = !state.showPip;
    saveSettings();
    renderControls();
  });

  voiceToggleBtn.addEventListener('click', () => {
    state.muted = !state.muted;
    SoundEngine.setMuted(state.muted);
    saveSettings();
    renderControls();
  });

  quickBarToggleBtn.addEventListener('click', () => {
    state.showQuickBar = !state.showQuickBar;
    saveSettings();
    renderControls();
  });

  renderStars();
  renderControls();
  initCamera();
})();
