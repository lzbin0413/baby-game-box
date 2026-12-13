/**
 * 玩法插件 03 · 体感小渔夫（v2.9.6 身体锁定 + 跳跃拉鱼 + 强阻尼稳速 + 无限畅钓）
 */
(function () {
  const { storage, utils, ui } = window.BabyBox;
  const cameraCap = BabyBox.getCapability('camera-motion');
  const STORAGE_KEY = 'baby_motion_fishing_v2';
  const BUCKET_GOAL = 5;

  const FISH_SPECIES = [
    { id: 'goldfish',   name: '红色小金鱼',   body: '#FF6B6B', accent: '#FFD54F', speech: '哇，钓到一条红色的小金鱼',       size: 40, speed: 0.62, kind: 'fish' },
    { id: 'bluefish',   name: '蓝色小热带鱼', body: '#42A5F5', accent: '#FFF59D', speech: '哇，钓到一条蓝色的小热带鱼',     size: 42, speed: 0.68, kind: 'fish' },
    { id: 'yellowfish', name: '黄色小丑鱼',   body: '#FFA726', accent: '#FFFFFF', speech: '哇，钓到一条黄色的小丑鱼',       size: 38, speed: 0.65, kind: 'clown' },
    { id: 'crab',       name: '橙色小螃蟹',   body: '#FF7043', accent: '#FFCCBC', speech: '哇，钓到一只挥着钳子的小螃蟹',   size: 40, speed: 0.48, kind: 'crab' },
    { id: 'octopus',    name: '粉色小章鱼',   body: '#FF80AB', accent: '#FCE4EC', speech: '哇，钓到一只八条腿的粉章鱼',     size: 42, speed: 0.54, kind: 'octopus' },
    { id: 'starfish',   name: '黄色小海星',   body: '#FFD54F', accent: '#FFF9C4', speech: '哇，钓到一颗黄色的小海星',       size: 38, speed: 0.42, kind: 'star' },
    { id: 'turtle',     name: '绿色小海龟',   body: '#66BB6A', accent: '#C8E6C9', speech: '哇，钓到一只绿壳小海龟',         size: 44, speed: 0.46, kind: 'turtle' },
    { id: 'whale',      name: '蓝白小鲸鱼',   body: '#29B6F6', accent: '#E1F5FE', speech: '哇，钓到一只蓝白小鲸鱼',         size: 48, speed: 0.58, kind: 'whale' }
  ];

  const saved = storage.get(STORAGE_KEY, {});
  const state = {
    controlMode: saved.controlMode === 'touch' ? 'touch' : 'camera',
    playMode: saved.playMode === 'bucket' ? 'bucket' : 'endless',
    muted: !!saved.muted,
    showQuickBar: typeof saved.showQuickBar === 'boolean' ? saved.showQuickBar : false,
    showPip: typeof saved.showPip === 'boolean' ? saved.showPip : true,
    phase: 'fishing',
    caughtCount: 0,
    caughtColors: []
  };

  const sched = utils.createScheduler();
  SoundEngine.setMuted(state.muted);

  const canvas = document.getElementById('pondCanvas');
  const ctx = canvas.getContext('2d');
  const bucketSlots = document.getElementById('bucketSlots');
  const bucketCountText = document.getElementById('bucketCountText');
  const cameraPipBox = document.getElementById('cameraPipBox');
  const pipCanvas = document.getElementById('pipCanvas');
  const pipBadge = document.getElementById('pipBadge');
  const pullActionBtn = document.getElementById('pullActionBtn');
  const bucketFullOverlay = document.getElementById('bucketFullOverlay');
  const nextBucketBtn = document.getElementById('nextBucketBtn');

  const quickCalibrateBtn = document.getElementById('quickCalibrateBtn');
  const modalCalibrateBtn = document.getElementById('modalCalibrateBtn');
  const pipToggleBtn = document.getElementById('pipToggleBtn');
  const voiceToggleBtn = document.getElementById('voiceToggleBtn');
  const quickBarToggleBtn = document.getElementById('quickBarToggleBtn');

  let viewW = 900;
  let viewH = 540;
  let waterY = 140;
  let animRafId = null;
  let tracker = null;
  let cameraStatus = 'idle';
  let bodyLockedNow = false;

  const hook = { x: 450, y: 300, targetX: 450, targetY: 300, boatX: 450 };
  let lastPlayerMoveTs = 0;
  let moveAccumPx = 0;
  let nibbleFish = null;
  let nibbleStartTs = 0;

  let fishes = [];
  let bubbles = [];
  let splashes = [];
  let bitingFish = null;
  let biteStartTs = 0;
  let reelingFish = null;
  let reelProgress = 0;
  let lastTouchTs = 0;

  function saveSettings() {
    storage.set(STORAGE_KEY, {
      controlMode: state.controlMode,
      playMode: state.playMode,
      muted: state.muted,
      showQuickBar: state.showQuickBar,
      showPip: state.showPip
    });
  }

  const chrome = ui.mountGameChrome({
    gameId: 'motion-fishing',
    rootPrefix: '../../',
    onBeforeExit: () => {
      sched.nextToken();
      if (animRafId) cancelAnimationFrame(animRafId);
      if (tracker) tracker.stop();
    },
    onMuteChange: (isMuted) => {
      state.muted = isMuted;
      saveSettings();
      renderSettingsUI();
    },
    onQuickBarChange: (visible) => {
      state.showQuickBar = visible;
      saveSettings();
      renderSettingsUI();
    },
    onOpenSettings: () => renderSettingsUI()
  });

  function resizeCanvas() {
    const rect = canvas.parentElement.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    viewW = Math.max(320, rect.width);
    viewH = Math.max(240, rect.height);
    waterY = viewH * 0.25;
    canvas.width = Math.round(viewW * dpr);
    canvas.height = Math.round(viewH * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    hook.x = Math.min(Math.max(hook.x, 70), viewW - 70);
    hook.y = Math.min(Math.max(hook.y, waterY + 45), viewH - 55);
    hook.targetX = Math.min(Math.max(hook.targetX, 70), viewW - 70);
    hook.targetY = Math.min(Math.max(hook.targetY, waterY + 45), viewH - 55);
  }

  window.addEventListener('resize', resizeCanvas);
  resizeCanvas();

  function renderBucketHud() {
    bucketSlots.innerHTML = '';
    const cycleCount = state.playMode === 'endless'
      ? (state.caughtCount % BUCKET_GOAL)
      : Math.min(state.caughtCount, BUCKET_GOAL);
    const startIdx = state.caughtCount - cycleCount;

    for (let i = 0; i < BUCKET_GOAL; i++) {
      const dot = document.createElement('span');
      const filled = i < cycleCount || (state.playMode === 'endless' && state.caughtCount > 0 && cycleCount === 0);
      dot.className = 'bucket-dot' + (filled ? ' filled' : '');
      const color = state.caughtColors[startIdx + i] || state.caughtColors[state.caughtColors.length - BUCKET_GOAL + i];
      if (filled && color) dot.style.background = color;
      bucketSlots.appendChild(dot);
    }

    bucketCountText.textContent = state.playMode === 'endless'
      ? `🐟 × ${state.caughtCount}`
      : `${state.caughtCount} / ${BUCKET_GOAL}`;
  }

  function spawnFish(fromEdge) {
    const activeIds = new Set(fishes.map((f) => f.species.id));
    const candidates = FISH_SPECIES.filter((s) => !activeIds.has(s.id));
    const species = utils.shuffle(candidates.length ? candidates : FISH_SPECIES)[0];
    const dir = Math.random() < 0.5 ? 1 : -1;
    const minY = waterY + 72;
    const maxY = viewH - 64;
    const y = minY + Math.random() * Math.max(40, maxY - minY);
    let x = fromEdge
      ? (dir === 1 ? -65 : viewW + 65)
      : (90 + Math.random() * Math.max(120, viewW - 180));
    if (!fromEdge && Math.hypot(x - hook.x, y - hook.y) < 130) {
      x = hook.x < viewW * 0.5 ? viewW - 110 : 110;
    }

    return {
      species,
      x,
      y,
      baseY: y,
      dir,
      vx: dir * species.speed * (0.85 + Math.random() * 0.3),
      phase: Math.random() * Math.PI * 2,
      state: 'swim',
      cooldownUntil: 0
    };
  }

  function initPondEntities() {
    fishes = [];
    for (let i = 0; i < 5; i++) fishes.push(spawnFish(false));
    bubbles = [];
    for (let i = 0; i < 14; i++) {
      bubbles.push({
        x: Math.random() * viewW,
        y: waterY + 20 + Math.random() * (viewH - waterY - 20),
        r: 3 + Math.random() * 6,
        vy: 0.35 + Math.random() * 0.5,
        wobble: Math.random() * Math.PI * 2
      });
    }
  }

  function spawnSplashBurst(x, y, color) {
    for (let i = 0; i < 16; i++) {
      const ang = -Math.PI + Math.random() * Math.PI;
      const spd = 2.2 + Math.random() * 4.5;
      splashes.push({
        x, y,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd - 1.5,
        r: 4 + Math.random() * 5,
        alpha: 1,
        color: i % 3 === 0 ? (color || '#FFD54F') : '#E1F5FE'
      });
    }
  }

  function registerPlayerMovement(deltaPx) {
    if (deltaPx > 1.2) {
      lastPlayerMoveTs = performance.now();
      moveAccumPx = Math.min(220, moveAccumPx + deltaPx);
    }
  }

  function isHookActivelyAimed(now) {
    return (now - lastPlayerMoveTs) < 5200 && moveAccumPx >= 26;
  }

  function triggerPullUp() {
    if (state.phase !== 'biting' || !bitingFish) return;
    state.phase = 'reeling';
    pullActionBtn.classList.add('hidden');
    reelingFish = bitingFish;
    reelingFish.state = 'caught';
    reelingFish.startX = reelingFish.x;
    reelingFish.startY = reelingFish.y;
    bitingFish = null;
    nibbleFish = null;
    reelProgress = 0;

    SoundEngine.playSplash();
    spawnSplashBurst(reelingFish.x, waterY + 8, reelingFish.species.body);
    chrome.setBanner(`🎣 🐟 钓到${reelingFish.species.name}啦！`, false);
  }

  function completeCatch(fish) {
    const sp = fish.species;
    fishes = fishes.filter((f) => f !== fish);
    fishes.push(spawnFish(true));

    state.caughtCount += 1;
    state.caughtColors.push(sp.body);
    moveAccumPx = 0;
    renderBucketHud();

    SoundEngine.playSuccess();
    Confetti.burst();

    const token = sched.currentToken();
    const hitMilestone = state.caughtCount % BUCKET_GOAL === 0;

    if (hitMilestone) {
      BabyBox.emit('game:round_complete', { gameId: 'motion-fishing', fishId: sp.id, count: state.caughtCount });
    }

    if (state.playMode === 'bucket' && state.caughtCount >= BUCKET_GOAL) {
      state.phase = 'celebrated';
      chrome.setBanner(`🎉 🪣 钓满 ${BUCKET_GOAL} 条啦！`, false);
      let s1Done = false;
      SoundEngine.speak(sp.speech, `catch_${sp.id}.mp3`, () => {
        if (token !== sched.currentToken() || s1Done) return;
        s1Done = true;
        sched.schedule(() => {
          SoundEngine.playCelebration();
          Confetti.burst();
          SoundEngine.speak('太棒啦，小水桶装满啦', 'fish_bucket_full.mp3', () => {
            if (token !== sched.currentToken()) return;
            bucketFullOverlay.classList.remove('hidden');
          });
        }, 320);
      });
      return;
    }

    let speechDone = false;
    let minDone = false;
    const resumeFishing = () => {
      if (token !== sched.currentToken() || !speechDone || !minDone) return;
      if (hitMilestone) {
        SoundEngine.playCelebration();
        Confetti.burst();
      }
      state.phase = 'fishing';
      chrome.setBanner('🎣 🐟 移动身体去追下一条小鱼吧！', false);
    };
    sched.schedule(() => { minDone = true; resumeFishing(); }, 950);
    SoundEngine.speak(sp.speech, `catch_${sp.id}.mp3`, () => { speechDone = true; resumeFishing(); });
  }

  function startNewSession(announce) {
    sched.nextToken();
    SoundEngine.stopSpeech();
    state.caughtCount = 0;
    state.caughtColors = [];
    state.phase = 'fishing';
    bitingFish = null;
    nibbleFish = null;
    reelingFish = null;
    moveAccumPx = 0;
    pullActionBtn.classList.add('hidden');
    bucketFullOverlay.classList.add('hidden');
    renderBucketHud();
    initPondEntities();

    chrome.setBanner('🎣 🐟 移动身体靠近小鱼，咬钩就跳起来！', false);
    if (announce) {
      SoundEngine.speak('移动身体靠近小鱼，咬钩了就跳起来拉大鱼哦', 'fish_jump_start.mp3');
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
          pipBadge.textContent = '🟢 身体锁定';
        } else if (status === 'denied' || status === 'unsupported') {
          if (state.controlMode === 'camera') ToddlerGuard.showToast(msg);
        }
      },
      onMotion: (m) => {
        if (state.controlMode !== 'camera') return;
        bodyLockedNow = !!m.locked;
        if (cameraStatus === 'active') {
          pipBadge.textContent = bodyLockedNow ? '🟢 已锁定' : '👀 走入镜头';
        }
        if (!m.locked && !m.active) return;
        if (Date.now() - lastTouchTs < 1400) return;

        if (state.phase === 'fishing') {
          const nextTx = 65 + m.x * (viewW - 130);
          const nextTy = waterY + 55 + m.y * (viewH - waterY - 115);
          const delta = Math.hypot(nextTx - hook.targetX, nextTy - hook.targetY);
          hook.targetX = nextTx;
          hook.targetY = nextTy;
          if (m.movedDelta > 0.002 || delta > 2.2) {
            registerPlayerMovement(Math.max(delta, m.movedDelta * viewW));
          }
        }
      },
      onJump: () => {
        if (state.controlMode !== 'camera') return;
        if (state.phase === 'biting') triggerPullUp();
      }
    });

    if (state.controlMode === 'camera') tracker.start();
  }

  function runCalibration() {
    if (!tracker) return;
    if (typeof tracker.resetBackground === 'function') tracker.resetBackground();
    const res = tracker.calibrateCenter();
    SoundEngine.playSparkle();
    pipBadge.textContent = '🎯 已锁定';
    ToddlerGuard.showToast(
      res.mode === 'live' ? '已重新锁定宝宝当前位置！' : '已重置镜头居中偏置'
    );
  }

  function handlePondPointer(clientX, clientY, isDown) {
    if (state.phase === 'celebrated' || state.phase === 'reeling') return;
    lastTouchTs = Date.now();

    if (state.phase === 'biting' && isDown) {
      triggerPullUp();
      return;
    }

    const rect = canvas.getBoundingClientRect();
    const x = Math.min(Math.max(clientX - rect.left, 60), viewW - 60);
    const y = Math.min(Math.max(clientY - rect.top, waterY + 45), viewH - 50);
    const delta = Math.hypot(x - hook.targetX, y - hook.targetY);
    hook.targetX = x;
    hook.targetY = y;
    registerPlayerMovement(Math.max(delta, isDown ? 32 : 0));
    if (isDown) SoundEngine.playPop();
  }

  let pointerDown = false;
  canvas.addEventListener('pointerdown', (e) => {
    if (e.isPrimary === false) return;
    pointerDown = true;
    handlePondPointer(e.clientX, e.clientY, true);
  });
  canvas.addEventListener('pointermove', (e) => {
    if (!pointerDown || e.isPrimary === false) return;
    handlePondPointer(e.clientX, e.clientY, false);
  });
  window.addEventListener('pointerup', () => { pointerDown = false; });
  window.addEventListener('pointercancel', () => { pointerDown = false; });

  pullActionBtn.addEventListener('click', () => triggerPullUp());
  nextBucketBtn.addEventListener('click', () => {
    SoundEngine.playPop();
    startNewSession(true);
  });

  function drawBackground(t) {
    const skyGrad = ctx.createLinearGradient(0, 0, 0, waterY);
    skyGrad.addColorStop(0, '#FFF8E1');
    skyGrad.addColorStop(1, '#E1F5FE');
    ctx.fillStyle = skyGrad;
    ctx.fillRect(0, 0, viewW, waterY);

    const sunX = viewW - 76;
    const sunY = Math.max(38, waterY * 0.44);
    ctx.beginPath();
    ctx.arc(sunX, sunY, 24, 0, Math.PI * 2);
    ctx.fillStyle = '#FFD54F';
    ctx.fill();
    ctx.lineWidth = 4;
    ctx.strokeStyle = '#FFB300';
    ctx.stroke();

    const cx1 = ((t * 0.012) % (viewW + 140)) - 70;
    drawCloud(cx1, Math.max(32, waterY * 0.38), 0.9);
    const cx2 = (((t * 0.008) + viewW * 0.55) % (viewW + 140)) - 70;
    drawCloud(cx2, Math.max(44, waterY * 0.55), 0.72);

    const waterGrad = ctx.createLinearGradient(0, waterY, 0, viewH);
    waterGrad.addColorStop(0, '#4FC3F7');
    waterGrad.addColorStop(0.55, '#29B6F6');
    waterGrad.addColorStop(1, '#0288D1');
    ctx.fillStyle = waterGrad;
    ctx.fillRect(0, waterY, viewW, viewH - waterY);

    ctx.save();
    ctx.fillStyle = 'rgba(255, 255, 255, 0.08)';
    for (let i = 0; i < 4; i++) {
      const rx = (i + 0.5) * (viewW / 4) + Math.sin(t * 0.001 + i) * 20;
      ctx.beginPath();
      ctx.moveTo(rx - 22, waterY);
      ctx.lineTo(rx + 26, waterY);
      ctx.lineTo(rx + 78, viewH);
      ctx.lineTo(rx - 10, viewH);
      ctx.closePath();
      ctx.fill();
    }
    ctx.restore();

    ctx.fillStyle = '#FFE082';
    ctx.beginPath();
    ctx.moveTo(0, viewH);
    ctx.quadraticCurveTo(viewW * 0.25, viewH - 34, viewW * 0.5, viewH - 18);
    ctx.quadraticCurveTo(viewW * 0.78, viewH - 4, viewW, viewH - 28);
    ctx.lineTo(viewW, viewH);
    ctx.closePath();
    ctx.fill();

    drawSeaweed(viewW * 0.10, viewH - 14, 58, t, '#43A047');
    drawSeaweed(viewW * 0.14, viewH - 12, 42, t + 900, '#66BB6A');
    drawSeaweed(viewW * 0.86, viewH - 16, 54, t + 400, '#43A047');
    drawSeaweed(viewW * 0.90, viewH - 14, 38, t + 1400, '#81C784');

    ctx.beginPath();
    ctx.moveTo(0, waterY);
    for (let x = 0; x <= viewW; x += 24) {
      const wy = waterY + Math.sin(x * 0.025 + t * 0.003) * 5;
      ctx.lineTo(x, wy);
    }
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.85)';
    ctx.lineWidth = 4;
    ctx.stroke();
  }

  function drawCloud(x, y, s) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(s, s);
    ctx.fillStyle = 'rgba(255, 255, 255, 0.92)';
    ctx.beginPath();
    ctx.arc(-18, 4, 14, 0, Math.PI * 2);
    ctx.arc(0, -2, 18, 0, Math.PI * 2);
    ctx.arc(20, 4, 14, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  function drawSeaweed(x, baseY, h, t, color) {
    ctx.save();
    ctx.strokeStyle = color;
    ctx.lineWidth = 9;
    ctx.lineCap = 'round';
    const sway = Math.sin(t * 0.002 + x) * 10;
    ctx.beginPath();
    ctx.moveTo(x, baseY);
    ctx.quadraticCurveTo(x + sway, baseY - h * 0.5, x - sway * 0.6, baseY - h);
    ctx.stroke();
    ctx.restore();
  }

  function drawBoatAndRod(t, activeAim) {
    const bx = hook.boatX;
    const by = waterY + Math.sin(t * 0.004) * 3;

    ctx.save();
    ctx.translate(bx, by);
    ctx.fillStyle = '#FFA726';
    ctx.strokeStyle = '#E65100';
    ctx.lineWidth = 3.5;
    ctx.beginPath();
    ctx.moveTo(-48, -6);
    ctx.lineTo(48, -6);
    ctx.lineTo(34, 16);
    ctx.lineTo(-34, 16);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    if (state.controlMode === 'camera' && bodyLockedNow) {
      ctx.beginPath();
      ctx.arc(0, -18, 22, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(72, 199, 142, 0.72)';
      ctx.lineWidth = 3.5;
      ctx.stroke();
    }

    ctx.fillStyle = '#A16B47';
    ctx.beginPath();
    ctx.arc(-12, -28, 6, 0, Math.PI * 2);
    ctx.arc(12, -28, 6, 0, Math.PI * 2);
    ctx.arc(0, -18, 15, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#FFD54F';
    ctx.strokeStyle = '#F57F17';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.ellipse(0, -28, 18, 5, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#3E2723';
    ctx.beginPath();
    ctx.arc(-5, -18, 2.2, 0, Math.PI * 2);
    ctx.arc(5, -18, 2.2, 0, Math.PI * 2);
    ctx.fill();

    const rodTipX = 34;
    const rodTipY = -44;
    ctx.strokeStyle = '#6D4C41';
    ctx.lineWidth = 4.5;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(8, -12);
    ctx.quadraticCurveTo(24, -36, rodTipX, rodTipY);
    ctx.stroke();
    ctx.restore();

    const lineStartX = bx + 34;
    const lineStartY = by - 44;
    const nibbleShake = nibbleFish ? Math.sin(t * 0.04) * 5 : 0;
    const bobOffset = state.phase === 'biting' ? Math.sin(t * 0.032) * 10 : (Math.sin(t * 0.005) * 3 + nibbleShake);
    const curHookX = state.phase === 'reeling' && reelingFish ? reelingFish.x : hook.x;
    const curHookY = state.phase === 'reeling' && reelingFish ? reelingFish.y : (hook.y + bobOffset);

    ctx.save();
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.9)';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(lineStartX, lineStartY);
    ctx.quadraticCurveTo((lineStartX + curHookX) * 0.5, (lineStartY + curHookY) * 0.5 + 12, curHookX, curHookY - 12);
    ctx.stroke();

    if (state.phase === 'fishing' && activeAim) {
      const rAim = 18 + ((t * 0.035) % 28);
      ctx.strokeStyle = `rgba(255, 245, 157, ${(Math.max(0, 1 - (rAim - 18) / 28) * 0.65).toFixed(2)})`;
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(curHookX, curHookY, rAim, 0, Math.PI * 2);
      ctx.stroke();
    }

    if (state.phase === 'biting') {
      const rPulse = 24 + ((t * 0.07) % 42);
      ctx.strokeStyle = `rgba(255, 235, 59, ${Math.max(0, 1 - (rPulse - 24) / 42).toFixed(2)})`;
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.arc(curHookX, curHookY, rPulse, 0, Math.PI * 2);
      ctx.stroke();
    }

    ctx.beginPath();
    ctx.arc(curHookX, curHookY - 14, 10, 0, Math.PI * 2);
    ctx.fillStyle = '#FF5252';
    ctx.fill();
    ctx.beginPath();
    ctx.arc(curHookX, curHookY - 14, 10, 0, Math.PI);
    ctx.fillStyle = '#FFFFFF';
    ctx.fill();
    ctx.lineWidth = 2.5;
    ctx.strokeStyle = '#D32F2F';
    ctx.beginPath();
    ctx.arc(curHookX, curHookY - 14, 10, 0, Math.PI * 2);
    ctx.stroke();

    ctx.strokeStyle = activeAim || state.phase === 'biting' ? '#FFF59D' : 'rgba(255,255,255,0.75)';
    ctx.lineWidth = 4;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(curHookX, curHookY - 4);
    ctx.lineTo(curHookX, curHookY + 8);
    ctx.arc(curHookX - 6, curHookY + 8, 6, 0, Math.PI);
    ctx.stroke();
    ctx.restore();
  }

  function drawFish(f, t) {
    const sp = f.species;
    const sz = sp.size;
    ctx.save();
    ctx.translate(f.x, f.y);
    if (f.dir < 0 && sp.kind !== 'star' && sp.kind !== 'crab' && sp.kind !== 'octopus') {
      ctx.scale(-1, 1);
    }
    const wag = Math.sin(t * 0.012 + f.phase) * 0.12;
    ctx.rotate(f.state === 'biting' ? Math.sin(t * 0.03) * 0.22 : wag * 0.35);

    if (sp.kind === 'fish' || sp.kind === 'clown') {
      ctx.fillStyle = sp.accent;
      ctx.beginPath();
      ctx.moveTo(-sz * 0.65, 0);
      ctx.lineTo(-sz * 1.15, -sz * 0.45);
      ctx.lineTo(-sz * 1.05, 0);
      ctx.lineTo(-sz * 1.15, sz * 0.45);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = sp.body;
      ctx.strokeStyle = '#FFFFFF';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.ellipse(0, 0, sz * 0.78, sz * 0.52, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.strokeStyle = sp.accent;
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.moveTo(-sz * 0.15, -sz * 0.44);
      ctx.quadraticCurveTo(0, 0, -sz * 0.15, sz * 0.44);
      ctx.stroke();
      ctx.fillStyle = '#FFFFFF';
      ctx.beginPath();
      ctx.arc(sz * 0.36, -sz * 0.10, sz * 0.16, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#263238';
      ctx.beginPath();
      ctx.arc(sz * 0.40, -sz * 0.10, sz * 0.08, 0, Math.PI * 2);
      ctx.fill();
    } else if (sp.kind === 'whale') {
      ctx.fillStyle = sp.body;
      ctx.strokeStyle = '#FFFFFF';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.ellipse(0, 0, sz * 0.85, sz * 0.56, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = sp.accent;
      ctx.beginPath();
      ctx.ellipse(sz * 0.12, sz * 0.24, sz * 0.55, sz * 0.24, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = sp.body;
      ctx.beginPath();
      ctx.moveTo(-sz * 0.72, 0);
      ctx.lineTo(-sz * 1.18, -sz * 0.42);
      ctx.lineTo(-sz * 1.18, sz * 0.36);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = '#263238';
      ctx.beginPath();
      ctx.arc(sz * 0.42, -sz * 0.08, 4.5, 0, Math.PI * 2);
      ctx.fill();
    } else if (sp.kind === 'octopus') {
      ctx.strokeStyle = sp.body;
      ctx.lineWidth = 7;
      ctx.lineCap = 'round';
      for (let i = -2; i <= 2; i++) {
        ctx.beginPath();
        ctx.moveTo(i * 9, sz * 0.18);
        ctx.quadraticCurveTo(i * 11 + Math.sin(t * 0.01 + i) * 6, sz * 0.52, i * 12, sz * 0.72);
        ctx.stroke();
      }
      ctx.fillStyle = sp.body;
      ctx.strokeStyle = '#FFFFFF';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(0, -sz * 0.05, sz * 0.58, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#FFFFFF';
      ctx.beginPath();
      ctx.arc(-10, -4, 6, 0, Math.PI * 2);
      ctx.arc(10, -4, 6, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#263238';
      ctx.beginPath();
      ctx.arc(-10, -4, 3, 0, Math.PI * 2);
      ctx.arc(10, -4, 3, 0, Math.PI * 2);
      ctx.fill();
    } else if (sp.kind === 'crab') {
      ctx.strokeStyle = '#D84315';
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.moveTo(-22, 6); ctx.lineTo(-34, 18);
      ctx.moveTo(22, 6);  ctx.lineTo(34, 18);
      ctx.moveTo(-18, -12); ctx.lineTo(-28, -28);
      ctx.moveTo(18, -12);  ctx.lineTo(28, -28);
      ctx.stroke();
      ctx.fillStyle = sp.body;
      ctx.strokeStyle = '#FFFFFF';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.ellipse(0, 0, sz * 0.72, sz * 0.48, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#FFFFFF';
      ctx.beginPath();
      ctx.arc(-10, -6, 6, 0, Math.PI * 2);
      ctx.arc(10, -6, 6, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#263238';
      ctx.beginPath();
      ctx.arc(-10, -6, 3, 0, Math.PI * 2);
      ctx.arc(10, -6, 3, 0, Math.PI * 2);
      ctx.fill();
    } else if (sp.kind === 'star') {
      ctx.fillStyle = sp.body;
      ctx.strokeStyle = '#FFFFFF';
      ctx.lineWidth = 3;
      ctx.beginPath();
      for (let i = 0; i < 10; i++) {
        const r = i % 2 === 0 ? sz * 0.72 : sz * 0.34;
        const a = (Math.PI * 2 * i) / 10 - Math.PI / 2;
        if (i === 0) ctx.moveTo(Math.cos(a) * r, Math.sin(a) * r);
        else ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r);
      }
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#3E2723';
      ctx.beginPath();
      ctx.arc(-7, -2, 3, 0, Math.PI * 2);
      ctx.arc(7, -2, 3, 0, Math.PI * 2);
      ctx.fill();
    } else if (sp.kind === 'turtle') {
      ctx.fillStyle = '#A5D6A7';
      ctx.beginPath();
      ctx.arc(sz * 0.68, -2, sz * 0.28, 0, Math.PI * 2);
      ctx.ellipse(-sz * 0.28, sz * 0.42, 10, 6, 0, 0, Math.PI * 2);
      ctx.ellipse(sz * 0.25, sz * 0.42, 10, 6, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = sp.body;
      ctx.strokeStyle = '#FFFFFF';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.ellipse(0, 0, sz * 0.66, sz * 0.44, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#1B5E20';
      ctx.beginPath();
      ctx.arc(sz * 0.76, -5, 3, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  function loop(t) {
    animRafId = requestAnimationFrame(loop);

    const maxStepPx = 5.2;
    const dxHook = (hook.targetX - hook.x) * 0.085;
    const dyHook = (hook.targetY - hook.y) * 0.085;
    const stepMag = Math.hypot(dxHook, dyHook);
    if (stepMag > maxStepPx) {
      const k = maxStepPx / stepMag;
      hook.x += dxHook * k;
      hook.y += dyHook * k;
    } else {
      hook.x += dxHook;
      hook.y += dyHook;
    }
    hook.boatX += (Math.min(Math.max(hook.x - 24, 72), viewW - 72) - hook.boatX) * 0.06;

    const activeAim = isHookActivelyAimed(t);

    if (state.phase === 'biting' && bitingFish && (t - biteStartTs > 8500)) {
      bitingFish.state = 'swim';
      bitingFish.cooldownUntil = t + 3200;
      bitingFish.x += bitingFish.dir * 32;
      bitingFish = null;
      state.phase = 'fishing';
      pullActionBtn.classList.add('hidden');
      chrome.setBanner('🎣 🐟 小鱼溜走啦，再去追一条吧！', false);
    }

    let foundNibble = false;
    fishes.forEach((f) => {
      if (f.state === 'caught') return;
      if (f.state === 'biting') {
        f.x = hook.x;
        f.y = hook.y + 16 + Math.sin(t * 0.03) * 8;
        return;
      }

      const distToHook = Math.hypot(f.x - hook.x, f.y - hook.y);

      if (state.phase === 'fishing' && t > (f.cooldownUntil || 0)) {
        if (activeAim && distToHook < 88) {
          const ang = Math.atan2(hook.y + 10 - f.y, hook.x - f.x);
          f.x += Math.cos(ang) * 1.15;
          f.y += Math.sin(ang) * 1.15;
          f.dir = Math.cos(ang) >= 0 ? 1 : -1;

          if (distToHook < 38) {
            foundNibble = true;
            if (nibbleFish !== f) {
              nibbleFish = f;
              nibbleStartTs = t;
              SoundEngine.playPop();
            } else if (t - nibbleStartTs >= 750) {
              state.phase = 'biting';
              bitingFish = f;
              biteStartTs = t;
              nibbleFish = null;
              f.state = 'biting';
              pullActionBtn.classList.remove('hidden');
              SoundEngine.playBite();
              spawnSplashBurst(hook.x, hook.y, '#FFD54F');
              chrome.setBanner('⬆️ 🦘 咬钩啦！快跳起来拉大鱼！', false);
              SoundEngine.speak('咬钩啦，快跳起来拉大鱼', 'fish_jump_pull.mp3');
            }
          }
          return;
        } else if (!activeAim && distToHook < 72) {
          const awayY = f.y < hook.y ? -0.9 : 0.9;
          f.y = Math.min(Math.max(f.y + awayY, waterY + 60), viewH - 55);
          f.baseY = f.y;
        }
      }

      f.x += f.vx;
      f.y = f.baseY + Math.sin(t * 0.0022 + f.phase) * 12;
      if (f.dir > 0 && f.x > viewW + 75) {
        f.x = -70;
        f.baseY = waterY + 68 + Math.random() * Math.max(40, viewH - waterY - 130);
      } else if (f.dir < 0 && f.x < -75) {
        f.x = viewW + 70;
        f.baseY = waterY + 68 + Math.random() * Math.max(40, viewH - waterY - 130);
      }
    });

    if (!foundNibble && state.phase === 'fishing') nibbleFish = null;

    if (state.phase === 'reeling' && reelingFish) {
      reelProgress = Math.min(1, reelProgress + 0.036);
      const ease = 1 - Math.pow(1 - reelProgress, 3);
      reelingFish.x = reelingFish.startX + (90 - reelingFish.startX) * ease;
      reelingFish.y = reelingFish.startY + (52 - reelingFish.startY) * ease - Math.sin(Math.PI * ease) * 90;
      if (reelProgress >= 1) {
        const caught = reelingFish;
        reelingFish = null;
        completeCatch(caught);
      }
    }

    bubbles.forEach((b) => {
      b.y -= b.vy;
      b.x += Math.sin(t * 0.003 + b.wobble) * 0.35;
      if (b.y < waterY + 8) {
        b.y = viewH - 12;
        b.x = Math.random() * viewW;
      }
    });
    splashes = splashes.filter((s) => {
      s.x += s.vx;
      s.y += s.vy;
      s.vy += 0.18;
      s.alpha -= 0.025;
      return s.alpha > 0;
    });

    drawBackground(t);
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.55)';
    ctx.lineWidth = 1.8;
    bubbles.forEach((b) => {
      ctx.beginPath();
      ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2);
      ctx.stroke();
    });

    fishes.forEach((f) => drawFish(f, t));
    if (reelingFish) drawFish(reelingFish, t);

    drawBoatAndRod(t, activeAim);

    splashes.forEach((s) => {
      ctx.save();
      ctx.globalAlpha = Math.max(0, s.alpha);
      ctx.fillStyle = s.color;
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    });
  }

  function syncQuickAndSettings() {
    chrome.setQuickBarVisible(state.showQuickBar);
    chrome.syncVoiceIcon(state.muted);
    chrome.setSettingsBadge(`⚙️ ${BabyBox.getAgeProfile().short}`);
    const camCfg = tracker ? tracker.getConfig() : { mount: 'top-center', sensitivity: 'medium' };

    document.querySelectorAll('#quickPlayRow .q-chip, #playChips .chip-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.play === state.playMode);
    });
    document.querySelectorAll('#quickCtrlRow .q-chip, #ctrlChips .chip-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.ctrl === state.controlMode);
    });
    document.querySelectorAll('#quickMountRow .q-chip, #mountChips .chip-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.mount === camCfg.mount);
    });
    document.querySelectorAll('#sensChips .chip-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.sens === camCfg.sensitivity);
    });

    pipToggleBtn.classList.toggle('active', state.showPip);
    pipToggleBtn.textContent = state.showPip ? '角落镜像小窗：显示' : '角落镜像小窗：隐藏';
    voiceToggleBtn.classList.toggle('active', !state.muted);
    voiceToggleBtn.textContent = state.muted ? '语音与音效：关' : '语音与音效：开';
    quickBarToggleBtn.classList.toggle('active', state.showQuickBar);
    quickBarToggleBtn.textContent = state.showQuickBar ? '顶部快捷栏：显示' : '顶部快捷栏：隐藏';
    syncPipVisibility();
    renderBucketHud();
  }

  function renderSettingsUI() { syncQuickAndSettings(); }

  document.querySelectorAll('#quickPlayRow .q-chip, #playChips .chip-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      SoundEngine.playPop();
      state.playMode = btn.dataset.play;
      saveSettings();
      bucketFullOverlay.classList.add('hidden');
      if (state.phase === 'celebrated') state.phase = 'fishing';
      syncQuickAndSettings();
    });
  });

  document.querySelectorAll('#quickCtrlRow .q-chip, #ctrlChips .chip-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      SoundEngine.playPop();
      state.controlMode = btn.dataset.ctrl;
      saveSettings();
      if (state.controlMode === 'camera') {
        if (tracker) tracker.start();
      } else {
        if (tracker) tracker.stop();
        chrome.setBanner('👆 🐟 划动水面来钓鱼吧！', false);
      }
      syncQuickAndSettings();
    });
  });

  document.querySelectorAll('#quickMountRow .q-chip, #mountChips .chip-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      SoundEngine.playPop();
      if (tracker) tracker.updateConfig({ mount: btn.dataset.mount });
      syncQuickAndSettings();
    });
  });

  document.querySelectorAll('#sensChips .chip-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      SoundEngine.playPop();
      if (tracker) tracker.updateConfig({ sensitivity: btn.dataset.sens });
      syncQuickAndSettings();
    });
  });

  quickCalibrateBtn.addEventListener('click', () => runCalibration());
  modalCalibrateBtn.addEventListener('click', () => {
    runCalibration();
    chrome.closeSettings();
  });

  pipToggleBtn.addEventListener('click', () => {
    state.showPip = !state.showPip;
    saveSettings();
    syncQuickAndSettings();
  });

  voiceToggleBtn.addEventListener('click', () => {
    state.muted = !state.muted;
    SoundEngine.setMuted(state.muted);
    saveSettings();
    syncQuickAndSettings();
  });

  quickBarToggleBtn.addEventListener('click', () => {
    state.showQuickBar = !state.showQuickBar;
    saveSettings();
    syncQuickAndSettings();
  });

  initCameraTracker();
  startNewSession(true);
  syncQuickAndSettings();
  animRafId = requestAnimationFrame(loop);
})();
