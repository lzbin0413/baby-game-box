/**
 * 玩法插件 12 · 戳泡泡学数字（v2.9.7）
 * 双阶段 30 秒爽感启蒙闭环：
 * - 阶段 1（泡泡点数）：浮出刚好 N 个慢飘七彩肥皂泡（严格锁在安全区内绝不飘出屏），每戳破 1 个清脆「啵！」+ 水珠彩珠飞溅 + 语音报数；戳完最后一个彩珠飞聚中央变身空心大数字！
 * - 阶段 2（防挫败磁吸涂鸦）：超粗中空数字管道 + source-atop 界内防涂脏裁剪 + 发光星点递增五音；覆盖达 78% 自动「叮！」补全满色欢呼过关！4~5 岁档自动出现领跑小蜜蜂 🐝 引导正确笔顺。
 */
(function () {
  const { storage, utils, ui } = window.BabyBox;
  const STORAGE_KEY = 'baby_bubble_numbers_v1';
  const CN_NUM = ['', '一', '二', '三', '四', '五', '六', '七', '八', '九', '十'];

  const BUBBLE_COLORS = [
    { fill: '#FF8A80', rim: '#FF5252', solid: '#FF5252' },
    { fill: '#FFD54F', rim: '#FFA000', solid: '#FFB300' },
    { fill: '#81D4FA', rim: '#29B6F6', solid: '#29B6F6' },
    { fill: '#A5D6A7', rim: '#48C78E', solid: '#48C78E' },
    { fill: '#F48FB1', rim: '#EC407A', solid: '#EC407A' },
    { fill: '#CE93D8', rim: '#AB47BC', solid: '#AB47BC' }
  ];

  const PAINT_STYLES = {
    red:     { mode: 'solid', color: '#FF5252' },
    yellow:  { mode: 'solid', color: '#FFB300' },
    blue:    { mode: 'solid', color: '#29B6F6' },
    rainbow: { mode: 'rainbow' }
  };

  // 0~9 标准化圆润矢量笔画（归一化坐标 [0, 1] x [0, 1]，遵循儿童规范笔顺）
  const DIGIT_STROKES = {
    '0': [
      [[0.50, 0.10], [0.28, 0.16], [0.18, 0.36], [0.18, 0.64], [0.28, 0.84], [0.50, 0.90], [0.72, 0.84], [0.82, 0.64], [0.82, 0.36], [0.72, 0.16], [0.50, 0.10]]
    ],
    '1': [
      [[0.36, 0.24], [0.52, 0.12], [0.52, 0.88]]
    ],
    '2': [
      [[0.22, 0.30], [0.34, 0.14], [0.56, 0.12], [0.76, 0.22], [0.78, 0.40], [0.62, 0.56], [0.36, 0.74], [0.20, 0.88], [0.82, 0.88]]
    ],
    '3': [
      [[0.24, 0.22], [0.46, 0.12], [0.70, 0.16], [0.78, 0.30], [0.68, 0.44], [0.44, 0.49], [0.70, 0.54], [0.80, 0.70], [0.68, 0.86], [0.44, 0.90], [0.22, 0.80]]
    ],
    '4': [
      [[0.64, 0.12], [0.42, 0.42], [0.20, 0.66], [0.84, 0.66]],
      [[0.66, 0.14], [0.66, 0.88]]
    ],
    '5': [
      [[0.76, 0.14], [0.30, 0.14], [0.26, 0.48], [0.50, 0.42], [0.74, 0.50], [0.80, 0.68], [0.68, 0.86], [0.44, 0.90], [0.22, 0.80]]
    ],
    '6': [
      [[0.68, 0.14], [0.44, 0.18], [0.24, 0.38], [0.20, 0.66], [0.32, 0.86], [0.56, 0.90], [0.78, 0.78], [0.78, 0.58], [0.58, 0.46], [0.32, 0.50], [0.22, 0.64]]
    ],
    '7': [
      [[0.20, 0.16], [0.80, 0.16], [0.60, 0.52], [0.44, 0.88]]
    ],
    '8': [
      [[0.50, 0.48], [0.30, 0.40], [0.24, 0.24], [0.40, 0.12], [0.60, 0.12], [0.76, 0.24], [0.70, 0.40], [0.50, 0.48], [0.26, 0.58], [0.20, 0.76], [0.38, 0.90], [0.62, 0.90], [0.80, 0.76], [0.74, 0.58], [0.50, 0.48]]
    ],
    '9': [
      [[0.76, 0.36], [0.68, 0.16], [0.44, 0.12], [0.24, 0.24], [0.24, 0.44], [0.44, 0.54], [0.68, 0.48], [0.78, 0.34], [0.72, 0.64], [0.56, 0.84], [0.34, 0.90]]
    ]
  };

  const ageProfile = BabyBox.getAgeProfile();
  const bnDef = ageProfile.bubbleNumbers || { maxNum: ageProfile.age <= 2 ? 3 : (ageProfile.age === 3 ? 5 : 10), traceGuide: ageProfile.age >= 4 };
  const saved = storage.get(STORAGE_KEY, {});
  const ageChanged = saved.lastAge !== ageProfile.age;

  const state = {
    maxNum: (!ageChanged && [3, 5, 10].includes(saved.maxNum)) ? saved.maxNum : bnDef.maxNum,
    orderMode: saved.orderMode === 'random' ? 'random' : 'seq',
    guideMode: (!ageChanged && ['free', 'bee'].includes(saved.guideMode))
      ? saved.guideMode
      : (bnDef.traceGuide ? 'bee' : 'free'),
    autoNext: typeof saved.autoNext === 'boolean' ? saved.autoNext : true,
    muted: !!saved.muted,
    showQuickBar: saved.qbV297 ? !!saved.showQuickBar : false,
    paintKey: 'rainbow',

    targetNum: 1,
    seqCursor: 1,
    phase: 'bubbles', // bubbles | morph | paint | done
    poppedCount: 0,
    poppedColors: []
  };

  const sched = utils.createScheduler();
  SoundEngine.setMuted(state.muted);

  const canvas = document.getElementById('bubbleCanvas');
  const ctx = canvas.getContext('2d');
  const bubbleSlots = document.getElementById('bubbleSlots');
  const bubbleCountBadge = document.getElementById('bubbleCountBadge');
  const paintPalette = document.getElementById('paintPalette');
  const clearPaintBtn = document.getElementById('clearPaintBtn');
  const manualNextBar = document.getElementById('manualNextBar');
  const nextRoundBtn = document.getElementById('nextRoundBtn');
  const autoNextToggleBtn = document.getElementById('autoNextToggleBtn');
  const voiceToggleBtn = document.getElementById('voiceToggleBtn');
  const quickBarToggleBtn = document.getElementById('quickBarToggleBtn');

  // 离屏涂鸦图层（用于 source-atop 磁吸裁剪：涂出界外绝不脏！）
  const paintLayer = document.createElement('canvas');
  const paintCtx = paintLayer.getContext('2d');

  let viewW = 900;
  let viewH = 520;
  let dpr = 1;
  let rafId = null;

  let bubbles = [];
  let droplets = [];
  let flyingOrbs = [];
  let morphStartTs = 0;

  // 阶段二数字路径与星点进度
  let screenStrokes = [];
  let checkPoints = [];
  let pipeWidth = 76;
  let rainbowHue = 0;
  let celebrateBounceStart = 0;
  let lastPaintPos = null;
  let isPainting = false;
  let paintNoteStep = 0;

  function saveSettings() {
    storage.set(STORAGE_KEY, {
      lastAge: BabyBox.getAgeLevel(),
      maxNum: state.maxNum,
      orderMode: state.orderMode,
      guideMode: state.guideMode,
      autoNext: state.autoNext,
      muted: state.muted,
      showQuickBar: state.showQuickBar,
      qbV297: true
    });
  }

  const chrome = ui.mountGameChrome({
    gameId: 'bubble-numbers',
    rootPrefix: '../../',
    onBeforeExit: () => {
      sched.nextToken();
      if (rafId) cancelAnimationFrame(rafId);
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

  // 实时合成清脆肥皂泡「啵！」水泡音 + 递增五音反馈
  function playBubblePopSound(orderIdx) {
    if (SoundEngine.isMuted()) return;
    try {
      const ac = SoundEngine.ensureCtx();
      if (ac) {
        const now = ac.currentTime;
        const osc = ac.createOscillator();
        const gain = ac.createGain();
        osc.type = 'sine';
        const baseFreq = 360 + (orderIdx % 6) * 55;
        osc.frequency.setValueAtTime(baseFreq, now);
        osc.frequency.exponentialRampToValueAtTime(baseFreq * 2.35, now + 0.085);
        gain.gain.setValueAtTime(0.001, now);
        gain.gain.linearRampToValueAtTime(0.24, now + 0.014);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.11);
        osc.connect(gain);
        gain.connect(ac.destination);
        osc.start(now);
        osc.stop(now + 0.12);
      }
    } catch (_) {
      SoundEngine.playPop();
    }
  }

  function resizeCanvas() {
    const rect = canvas.parentElement.getBoundingClientRect();
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    viewW = Math.max(300, rect.width);
    viewH = Math.max(240, rect.height);
    canvas.width = Math.round(viewW * dpr);
    canvas.height = Math.round(viewH * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    paintLayer.width = canvas.width;
    paintLayer.height = canvas.height;
    paintCtx.setTransform(dpr, 0, 0, dpr, 0, 0);

    if (state.phase === 'paint' || state.phase === 'done') {
      buildNumberGeometry(state.targetNum);
      if (state.phase === 'done') fillFullNumberPaint();
      else resetPaintLayerMask();
    }
  }

  window.addEventListener('resize', resizeCanvas);
  resizeCanvas();

  function renderBubbleHud() {
    bubbleSlots.innerHTML = '';
    for (let i = 0; i < state.targetNum; i++) {
      const el = document.createElement('span');
      el.className = 'b-slot' + (i < state.poppedCount ? ' popped' : '');
      if (state.poppedColors[i]) {
        el.style.setProperty('--slot-color', state.poppedColors[i]);
      }
      bubbleSlots.appendChild(el);
    }
    bubbleCountBadge.textContent = String(state.poppedCount);
  }

  // ---------------- 阶段一：生成慢飘且永不跑出屏的七彩肥皂泡 ----------------
  function spawnRoundBubbles(count) {
    bubbles = [];
    const safeMinX = Math.max(76, viewW * 0.13);
    const safeMaxX = Math.min(viewW - 76, viewW * 0.87);
    const safeMinY = Math.max(66, viewH * 0.14);
    const safeMaxY = Math.min(viewH - 76, viewH * 0.84);

    // 泡泡直径随数量和屏幕尺寸自适应：2~3岁 1~3 个时超大好戳
    const baseR = Math.min(viewW, viewH) * (count <= 3 ? 0.155 : (count <= 5 ? 0.125 : 0.095));
    const r = Math.max(38, Math.min(72, baseR));
    const palette = utils.shuffle(BUBBLE_COLORS);

    for (let i = 0; i < count; i++) {
      let bx = safeMinX + Math.random() * Math.max(20, safeMaxX - safeMinX);
      let by = safeMinY + Math.random() * Math.max(20, safeMaxY - safeMinY);

      // 尝试分散初始位置，尽量不重叠
      for (let tries = 0; tries < 28; tries++) {
        const tx = safeMinX + Math.random() * Math.max(20, safeMaxX - safeMinX);
        const ty = safeMinY + Math.random() * Math.max(20, safeMaxY - safeMinY);
        const ok = bubbles.every((other) => Math.hypot(tx - other.x, ty - other.y) >= r * 2.05);
        if (ok) { bx = tx; by = ty; break; }
      }

      const col = palette[i % palette.length];
      bubbles.push({
        id: i,
        x: bx,
        y: viewH + r + i * 24, // 从底部温柔浮出
        targetY: by,
        vx: (Math.random() - 0.5) * 0.75,
        vy: -0.35 - Math.random() * 0.35,
        r,
        color: col,
        wobble: Math.random() * Math.PI * 2,
        entering: true,
        popped: false
      });
    }
  }

  function spawnSplashDroplets(x, y, color) {
    for (let i = 0; i < 16; i++) {
      const ang = (Math.PI * 2 * i) / 16 + (Math.random() - 0.5) * 0.3;
      const spd = 2.0 + Math.random() * 4.2;
      droplets.push({
        x, y,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd,
        r: 4 + Math.random() * 6,
        alpha: 1,
        color: i % 3 === 0 ? '#FFFFFF' : color
      });
    }
  }

  function handleBubbleTap(px, py) {
    if (state.phase !== 'bubbles') return;
    // 优先命中离手指最近的未戳破泡泡（额外 +14px 容错半径照顾 2~3 岁小手！）
    let hit = null;
    let bestD = Infinity;
    for (const b of bubbles) {
      if (b.popped) continue;
      const d = Math.hypot(px - b.x, py - b.y);
      if (d <= b.r + 14 && d < bestD) {
        hit = b;
        bestD = d;
      }
    }
    if (!hit) return;

    hit.popped = true;
    state.poppedCount += 1;
    state.poppedColors.push(hit.color.solid);
    renderBubbleHud();

    playBubblePopSound(state.poppedCount);
    spawnSplashDroplets(hit.x, hit.y, hit.color.solid);

    // 放出一颗彩珠先飘向画布中心蓄能
    flyingOrbs.push({
      sx: hit.x,
      sy: hit.y,
      x: hit.x,
      y: hit.y,
      tx: viewW * 0.5 + (Math.random() - 0.5) * 36,
      ty: viewH * 0.44 + (Math.random() - 0.5) * 36,
      p: 0,
      color: hit.color.solid
    });

    const curN = state.poppedCount;
    const cn = CN_NUM[curN] || String(curN);
    chrome.setBanner(`🫧 ${curN}！`, true);
    SoundEngine.speak(cn, `num_${curN}.mp3`);

    if (state.poppedCount >= state.targetNum) {
      // 全部戳完！彩珠汇聚变身空心大数字
      const token = sched.currentToken();
      state.phase = 'morph';
      morphStartTs = performance.now();
      sched.schedule(() => {
        if (token !== sched.currentToken()) return;
        enterPaintPhase();
      }, 680);
    }
  }

  // ---------------- 阶段二：构造大数字空心管道与星点 ----------------
  function buildNumberGeometry(num) {
    const str = String(num);
    const digits = str.split('');
    const usableH = Math.max(180, viewH - 122); // 给底部颜料球留足空间
    const digitH = Math.min(usableH * 0.80, viewW * (digits.length > 1 ? 0.42 : 0.62));
    const digitW = digitH * 0.72;
    const gap = digits.length > 1 ? digitW * 0.14 : 0;
    const totalW = digits.length * digitW + gap;
    const startX = (viewW - totalW) * 0.5;
    const startY = Math.max(22, (usableH - digitH) * 0.52);

    pipeWidth = Math.max(46, Math.min(82, digitH * (digits.length > 1 ? 0.24 : 0.27)));
    screenStrokes = [];
    checkPoints = [];

    digits.forEach((ch, dIdx) => {
      const ox = startX + dIdx * (digitW + gap);
      const oy = startY;
      const strokes = DIGIT_STROKES[ch] || DIGIT_STROKES['1'];

      strokes.forEach((pts) => {
        const mapped = pts.map(([nx, ny]) => [ox + nx * digitW, oy + ny * digitH]);
        screenStrokes.push(mapped);

        // 按弧长均匀采样星点（每 ~30px 一颗星点，保证任意数字都有顺滑的涂色反馈）
        const stepLen = Math.max(24, pipeWidth * 0.48);
        for (let i = 0; i < mapped.length - 1; i++) {
          const [x0, y0] = mapped[i];
          const [x1, y1] = mapped[i + 1];
          const segLen = Math.hypot(x1 - x0, y1 - y0);
          const steps = Math.max(1, Math.round(segLen / stepLen));
          for (let s = 0; s < steps; s++) {
            const t = s / steps;
            checkPoints.push({
              x: x0 + (x1 - x0) * t,
              y: y0 + (y1 - y0) * t,
              lit: false,
              popAnim: 0
            });
          }
        }
        const last = mapped[mapped.length - 1];
        checkPoints.push({ x: last[0], y: last[1], lit: false, popAnim: 0 });
      });
    });
  }

  function traceNumberPath(targetCtx) {
    screenStrokes.forEach((pts) => {
      if (!pts.length) return;
      targetCtx.beginPath();
      targetCtx.moveTo(pts[0][0], pts[0][1]);
      for (let i = 1; i < pts.length; i++) {
        targetCtx.lineTo(pts[i][0], pts[i][1]);
      }
      targetCtx.stroke();
    });
  }

  // 在离屏图层先铺满浅奶油数字底管，后续用 source-atop 裁剪涂鸦，彻底防涂出界外！
  function resetPaintLayerMask() {
    paintCtx.save();
    paintCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
    paintCtx.globalCompositeOperation = 'source-over';
    paintCtx.clearRect(0, 0, viewW, viewH);
    paintCtx.lineCap = 'round';
    paintCtx.lineJoin = 'round';
    paintCtx.lineWidth = pipeWidth;
    paintCtx.strokeStyle = '#FFFDF9';
    traceNumberPath(paintCtx);
    paintCtx.restore();
  }

  function fillFullNumberPaint() {
    paintCtx.save();
    paintCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
    paintCtx.globalCompositeOperation = 'source-atop';
    const style = PAINT_STYLES[state.paintKey] || PAINT_STYLES.rainbow;
    if (style.mode === 'rainbow') {
      const grad = paintCtx.createLinearGradient(viewW * 0.25, 0, viewW * 0.75, viewH);
      grad.addColorStop(0, '#FF6B6B');
      grad.addColorStop(0.28, '#FFD54F');
      grad.addColorStop(0.55, '#48C78E');
      grad.addColorStop(0.8, '#42A5F5');
      grad.addColorStop(1, '#AB47BC');
      paintCtx.fillStyle = grad;
    } else {
      paintCtx.fillStyle = style.color;
    }
    paintCtx.fillRect(0, 0, viewW, viewH);
    paintCtx.restore();
  }

  function enterPaintPhase() {
    state.phase = 'paint';
    flyingOrbs = [];
    paintNoteStep = 0;
    lastPaintPos = null;
    isPainting = false;
    buildNumberGeometry(state.targetNum);
    resetPaintLayerMask();
    paintPalette.classList.remove('hidden');

    SoundEngine.playSparkle();
    spawnSplashDroplets(viewW * 0.5, viewH * 0.44, '#FFD54F');

    const cn = CN_NUM[state.targetNum] || String(state.targetNum);
    chrome.setBanner(
      state.guideMode === 'bee'
        ? `🐝 🎨 跟着小蜜蜂涂满数字 ${state.targetNum} 吧！`
        : `🎨 用小手指把数字 ${state.targetNum} 涂满彩色吧！`,
      true
    );
    SoundEngine.speak(`这是数字${cn}，用小手指把它涂满彩色吧`, 'bubble_paint.mp3');
  }

  function applyPaintBrush(x0, y0, x1, y1) {
    if (state.phase !== 'paint') return;

    const style = PAINT_STYLES[state.paintKey] || PAINT_STYLES.rainbow;
    let strokeColor = style.color || '#FF5252';
    if (style.mode === 'rainbow') {
      rainbowHue = (rainbowHue + 5) % 360;
      strokeColor = `hsl(${rainbowHue}, 92%, 60%)`;
    }

    // 用 source-atop 只在数字管道轮廓内部显色！
    paintCtx.save();
    paintCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
    paintCtx.globalCompositeOperation = 'source-atop';
    paintCtx.lineCap = 'round';
    paintCtx.lineJoin = 'round';
    paintCtx.lineWidth = pipeWidth * 0.92;
    paintCtx.strokeStyle = strokeColor;
    paintCtx.beginPath();
    paintCtx.moveTo(x0, y0);
    paintCtx.lineTo(x1, y1);
    paintCtx.stroke();
    paintCtx.restore();

    // 检查线段沿途点亮哪些星点
    const hitRadius = pipeWidth * 0.58;
    const dist = Math.hypot(x1 - x0, y1 - y0);
    const steps = Math.max(1, Math.ceil(dist / 12));
    let newlyLit = 0;

    for (let s = 0; s <= steps; s++) {
      const t = s / steps;
      const sx = x0 + (x1 - x0) * t;
      const sy = y0 + (y1 - y0) * t;
      for (const cp of checkPoints) {
        if (!cp.lit && Math.hypot(sx - cp.x, sy - cp.y) <= hitRadius) {
          cp.lit = true;
          cp.popAnim = 1;
          newlyLit += 1;
        }
      }
    }

    if (newlyLit > 0) {
      // 涂亮星点弹奏清脆五声音阶，超有成就感！
      SoundEngine.playPentatonicNote(paintNoteStep % 5, 'bell');
      paintNoteStep += 1;
      if (Math.random() < 0.45) {
        spawnSplashDroplets(x1, y1, strokeColor);
      }

      const litTotal = checkPoints.filter((p) => p.lit).length;
      const coverage = checkPoints.length ? (litTotal / checkPoints.length) : 1;
      if (coverage >= 0.78) {
        completePaintRound();
      }
    }
  }

  function completePaintRound() {
    if (state.phase !== 'paint') return;
    const token = sched.currentToken();
    state.phase = 'done';
    isPainting = false;
    lastPaintPos = null;
    celebrateBounceStart = performance.now();

    checkPoints.forEach((p) => { p.lit = true; });
    fillFullNumberPaint();
    paintPalette.classList.add('hidden');

    SoundEngine.playCelebration();
    Confetti.burst();
    spawnSplashDroplets(viewW * 0.5, viewH * 0.45, '#FFD54F');
    BabyBox.emit('game:round_complete', { gameId: 'bubble-numbers', num: state.targetNum });

    const cn = CN_NUM[state.targetNum] || String(state.targetNum);
    chrome.setBanner(`🎉 ✨ 数字 ${state.targetNum} 涂得好漂亮！`, false);

    let sDone = false, mDone = false;
    const goNext = () => {
      if (token !== sched.currentToken() || !sDone || !mDone) return;
      if (state.autoNext) {
        sched.schedule(() => startRound(), 680);
      } else {
        manualNextBar.classList.remove('hidden');
      }
    };
    sched.schedule(() => { mDone = true; goNext(); }, 1350);
    SoundEngine.speak(`太棒啦，数字${cn}涂得好漂亮`, 'bubble_done.mp3', () => { sDone = true; goNext(); });
  }

  function pickNextNumber() {
    if (state.orderMode === 'seq') {
      const n = state.seqCursor;
      state.seqCursor = (state.seqCursor % state.maxNum) + 1;
      return n;
    }
    const pool = [];
    for (let i = 1; i <= state.maxNum; i++) {
      if (i !== state.targetNum || state.maxNum === 1) pool.push(i);
    }
    return utils.shuffle(pool)[0];
  }

  function startRound(explicitNum) {
    sched.nextToken();
    SoundEngine.stopSpeech();
    state.targetNum = explicitNum || pickNextNumber();
    state.phase = 'bubbles';
    state.poppedCount = 0;
    state.poppedColors = [];
    droplets = [];
    flyingOrbs = [];
    isPainting = false;
    lastPaintPos = null;

    paintPalette.classList.add('hidden');
    manualNextBar.classList.add('hidden');
    renderBubbleHud();
    spawnRoundBubbles(state.targetNum);
    syncUI();

    chrome.setBanner('🫧 戳破漂浮的泡泡，一起来数数吧！', true);
    SoundEngine.speak('戳破泡泡，一起来数一数有几个吧', 'bubble_start.mp3');
  }

  // ---------------- 触屏输入（多指戳泡泡 + 单指丝滑涂鸦） ----------------
  function getCanvasPos(e) {
    const rect = canvas.getBoundingClientRect();
    return { x: e.clientX - rect.left, y: e.clientY - rect.top };
  }

  canvas.addEventListener('pointerdown', (e) => {
    const pos = getCanvasPos(e);
    if (state.phase === 'bubbles') {
      handleBubbleTap(pos.x, pos.y);
      return;
    }
    if (state.phase === 'paint' && e.isPrimary !== false) {
      isPainting = true;
      lastPaintPos = pos;
      applyPaintBrush(pos.x, pos.y, pos.x + 0.5, pos.y + 0.5);
      try { canvas.setPointerCapture(e.pointerId); } catch (_) {}
    }
  });

  canvas.addEventListener('pointermove', (e) => {
    if (state.phase !== 'paint' || !isPainting || e.isPrimary === false) return;
    const pos = getCanvasPos(e);
    if (lastPaintPos) {
      applyPaintBrush(lastPaintPos.x, lastPaintPos.y, pos.x, pos.y);
    }
    lastPaintPos = pos;
  });

  window.addEventListener('pointerup', () => { isPainting = false; lastPaintPos = null; });
  window.addEventListener('pointercancel', () => { isPainting = false; lastPaintPos = null; });

  // ---------------- 主渲染循环 ----------------
  function drawBubble(b, t) {
    const pulse = 1 + Math.sin(t * 0.004 + b.wobble) * 0.04;
    const rx = b.r * pulse;
    const ry = b.r * (2 - pulse);

    ctx.save();
    ctx.translate(b.x, b.y);

    // 柔和七彩肥皂膜渐变
    const grad = ctx.createRadialGradient(-rx * 0.28, -ry * 0.3, rx * 0.1, 0, 0, rx);
    grad.addColorStop(0, 'rgba(255, 255, 255, 0.92)');
    grad.addColorStop(0.45, b.color.fill + 'AA');
    grad.addColorStop(0.86, b.color.rim + 'CC');
    grad.addColorStop(1, 'rgba(255, 255, 255, 0.96)');

    ctx.beginPath();
    ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
    ctx.fillStyle = grad;
    ctx.fill();
    ctx.lineWidth = 3.5;
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.9)';
    ctx.stroke();

    // 泡泡左上月牙高光
    ctx.beginPath();
    ctx.arc(-rx * 0.32, -ry * 0.32, rx * 0.22, Math.PI * 1.05, Math.PI * 1.68);
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.92)';
    ctx.lineWidth = 4.5;
    ctx.lineCap = 'round';
    ctx.stroke();

    // 右下小小反光点
    ctx.beginPath();
    ctx.arc(rx * 0.32, ry * 0.28, rx * 0.09, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(255, 255, 255, 0.72)';
    ctx.fill();

    ctx.restore();
  }

  function drawPaintStage(t) {
    ctx.save();
    if (state.phase === 'done') {
      const elapsed = Math.min(1, (t - celebrateBounceStart) / 700);
      const bounce = 1 + Math.sin(elapsed * Math.PI * 2) * 0.07 * (1 - elapsed * 0.5);
      ctx.translate(viewW * 0.5, viewH * 0.45);
      ctx.scale(bounce, bounce);
      ctx.translate(-viewW * 0.5, -viewH * 0.45);
    }

    // 1. 柔和外框阴影（让空心大数字像立体绘本画框）
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.lineWidth = pipeWidth + 14;
    ctx.strokeStyle = state.phase === 'done' ? '#48C78E' : '#B3E5FC';
    traceNumberPath(ctx);

    // 2. 叠加离屏磁吸裁剪的涂鸦内容
    ctx.drawImage(paintLayer, 0, 0, viewW, viewH);

    // 3. 中央虚线骨架与发光星点（仅涂鸦中显示）
    if (state.phase === 'paint') {
      ctx.save();
      ctx.setLineDash([8, 12]);
      ctx.lineWidth = 4;
      ctx.strokeStyle = 'rgba(138, 115, 96, 0.22)';
      traceNumberPath(ctx);
      ctx.restore();

      let nextBeeTarget = null;
      for (const cp of checkPoints) {
        if (!cp.lit && !nextBeeTarget) nextBeeTarget = cp;
        if (!cp.lit) {
          const glowR = 7 + Math.sin(t * 0.006 + cp.x * 0.03) * 1.8;
          ctx.beginPath();
          ctx.arc(cp.x, cp.y, glowR, 0, Math.PI * 2);
          ctx.fillStyle = 'rgba(255, 183, 77, 0.78)';
          ctx.fill();
          ctx.lineWidth = 2;
          ctx.strokeStyle = '#FFFFFF';
          ctx.stroke();
        } else if (cp.popAnim > 0) {
          cp.popAnim = Math.max(0, cp.popAnim - 0.05);
          ctx.beginPath();
          ctx.arc(cp.x, cp.y, 10 + (1 - cp.popAnim) * 18, 0, Math.PI * 2);
          ctx.strokeStyle = `rgba(255, 213, 79, ${cp.popAnim.toFixed(2)})`;
          ctx.lineWidth = 3;
          ctx.stroke();
        }
      }

      // 4~5 岁档领跑小蜜蜂 🐝 引导正确笔顺
      if (state.guideMode === 'bee' && nextBeeTarget) {
        const bx = nextBeeTarget.x;
        const by = nextBeeTarget.y + Math.sin(t * 0.01) * 5;
        ctx.save();
        ctx.beginPath();
        ctx.arc(bx, by, 22 + Math.sin(t * 0.008) * 3, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(255, 235, 59, 0.36)';
        ctx.fill();
        ctx.font = '30px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('🐝', bx, by);
        ctx.restore();
      }
    }

    ctx.restore();
  }

  function loop(t) {
    rafId = requestAnimationFrame(loop);
    ctx.clearRect(0, 0, viewW, viewH);

    // 柔和海底/气泡背景圆光
    const bgPulse = Math.sin(t * 0.0012) * 14;
    ctx.fillStyle = 'rgba(129, 212, 250, 0.12)';
    ctx.beginPath();
    ctx.arc(viewW * 0.2, viewH * 0.3 + bgPulse, 90, 0, Math.PI * 2);
    ctx.arc(viewW * 0.82, viewH * 0.65 - bgPulse, 110, 0, Math.PI * 2);
    ctx.fill();

    if (state.phase === 'bubbles' || state.phase === 'morph') {
      const padX = 54;
      const padTop = 52;
      const padBot = 58;

      for (let i = 0; i < bubbles.length; i++) {
        const b = bubbles[i];
        if (b.popped) continue;

        if (b.entering) {
          b.y += (b.targetY - b.y) * 0.065;
          if (Math.abs(b.y - b.targetY) < 6) b.entering = false;
        } else {
          b.x += b.vx + Math.sin(t * 0.002 + b.wobble) * 0.28;
          b.y += b.vy + Math.cos(t * 0.0018 + b.wobble) * 0.22;

          // 严格锁定安全区边界弹性回弹，绝不飘出屏外！
          if (b.x < padX + b.r) { b.x = padX + b.r; b.vx = Math.abs(b.vx) + 0.15; }
          if (b.x > viewW - padX - b.r) { b.x = viewW - padX - b.r; b.vx = -Math.abs(b.vx) - 0.15; }
          if (b.y < padTop + b.r) { b.y = padTop + b.r; b.vy = Math.abs(b.vy) + 0.12; }
          if (b.y > viewH - padBot - b.r) { b.y = viewH - padBot - b.r; b.vy = -Math.abs(b.vy) - 0.12; }

          // 泡泡之间柔和排斥，避免叠成一团难戳
          for (let j = i + 1; j < bubbles.length; j++) {
            const o = bubbles[j];
            if (o.popped || o.entering) continue;
            const dx = o.x - b.x;
            const dy = o.y - b.y;
            const d = Math.hypot(dx, dy) || 1;
            const minD = (b.r + o.r) * 1.06;
            if (d < minD) {
              const push = (minD - d) * 0.04;
              const nx = dx / d, ny = dy / d;
              b.x -= nx * push; b.y -= ny * push;
              o.x += nx * push; o.y += ny * push;
            }
          }
        }
        drawBubble(b, t);
      }

      // 戳破后飞向中央蓄能的彩珠
      flyingOrbs.forEach((orb) => {
        orb.p = Math.min(1, orb.p + 0.045);
        const ease = 1 - Math.pow(1 - orb.p, 3);
        orb.x = orb.sx + (orb.tx - orb.sx) * ease;
        orb.y = orb.sy + (orb.ty - orb.sy) * ease - Math.sin(Math.PI * ease) * 44;

        ctx.beginPath();
        ctx.arc(orb.x, orb.y, 12 + (state.phase === 'morph' ? 6 : 0), 0, Math.PI * 2);
        ctx.fillStyle = orb.color;
        ctx.fill();
        ctx.lineWidth = 3;
        ctx.strokeStyle = '#FFFFFF';
        ctx.stroke();
      });

      if (state.phase === 'morph') {
        const mp = Math.min(1, (t - morphStartTs) / 650);
        ctx.save();
        ctx.beginPath();
        ctx.arc(viewW * 0.5, viewH * 0.44, 24 + mp * 96, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(255, 213, 79, ${(1 - mp).toFixed(2)})`;
        ctx.lineWidth = 8;
        ctx.stroke();
        ctx.restore();
      }
    } else {
      drawPaintStage(t);
    }

    // 渲染飞溅水珠粒子
    droplets = droplets.filter((d) => {
      d.x += d.vx;
      d.y += d.vy;
      d.vy += 0.14;
      d.alpha -= 0.026;
      if (d.alpha <= 0) return false;
      ctx.save();
      ctx.globalAlpha = d.alpha;
      ctx.beginPath();
      ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
      ctx.fillStyle = d.color;
      ctx.fill();
      ctx.restore();
      return true;
    });
  }

  // ---------------- 交互与设置面板绑定 ----------------
  paintPalette.querySelectorAll('.swatch-btn[data-paint]').forEach((btn) => {
    btn.addEventListener('click', () => {
      SoundEngine.playPop();
      state.paintKey = btn.dataset.paint;
      paintPalette.querySelectorAll('.swatch-btn[data-paint]').forEach((b) => {
        b.classList.toggle('active', b.dataset.paint === state.paintKey);
      });
    });
  });

  clearPaintBtn.addEventListener('click', () => {
    if (state.phase !== 'paint') return;
    SoundEngine.playPop();
    checkPoints.forEach((p) => { p.lit = false; p.popAnim = 0; });
    resetPaintLayerMask();
  });

  nextRoundBtn.addEventListener('click', () => {
    SoundEngine.playPop();
    startRound();
  });

  if (chrome.bannerEl) {
    chrome.bannerEl.addEventListener('click', () => {
      SoundEngine.playPop();
      if (state.phase === 'bubbles') {
        SoundEngine.speak('戳破泡泡，一起来数一数有几个吧', 'bubble_start.mp3');
      } else if (state.phase === 'paint') {
        const cn = CN_NUM[state.targetNum] || String(state.targetNum);
        SoundEngine.speak(`这是数字${cn}，用小手指把它涂满彩色吧`, 'bubble_paint.mp3');
      }
    });
  }

  function syncUI() {
    chrome.setQuickBarVisible(state.showQuickBar);
    chrome.syncVoiceIcon(state.muted);
    chrome.setSettingsBadge(`⚙️ ${BabyBox.getAgeProfile().short}`);

    document.querySelectorAll('#quickMaxRow .q-chip, #maxChips .chip-btn').forEach((btn) => {
      btn.classList.toggle('active', Number(btn.dataset.max) === state.maxNum);
    });
    document.querySelectorAll('#quickOrderRow .q-chip, #orderChips .chip-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.order === state.orderMode);
    });
    document.querySelectorAll('#guideChips .chip-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.guide === state.guideMode);
    });
    paintPalette.querySelectorAll('.swatch-btn[data-paint]').forEach((b) => {
      b.classList.toggle('active', b.dataset.paint === state.paintKey);
    });
    autoNextToggleBtn.classList.toggle('active', state.autoNext);
    autoNextToggleBtn.textContent = state.autoNext ? '涂完自动下一关：开' : '涂完自动下一关：关';
    voiceToggleBtn.classList.toggle('active', !state.muted);
    voiceToggleBtn.textContent = state.muted ? '语音与音效：关' : '语音与音效：开';
    quickBarToggleBtn.classList.toggle('active', state.showQuickBar);
    quickBarToggleBtn.textContent = state.showQuickBar ? '顶部快捷栏：显示' : '顶部快捷栏：隐藏';
  }

  document.querySelectorAll('#quickMaxRow .q-chip, #maxChips .chip-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      SoundEngine.playPop();
      state.maxNum = Number(btn.dataset.max);
      state.seqCursor = 1;
      saveSettings();
      startRound(1);
    });
  });

  document.querySelectorAll('#quickOrderRow .q-chip, #orderChips .chip-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      SoundEngine.playPop();
      state.orderMode = btn.dataset.order;
      state.seqCursor = 1;
      saveSettings();
      startRound();
    });
  });

  document.querySelectorAll('#guideChips .chip-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      SoundEngine.playPop();
      state.guideMode = btn.dataset.guide;
      saveSettings();
      syncUI();
    });
  });

  autoNextToggleBtn.addEventListener('click', () => {
    state.autoNext = !state.autoNext;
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

  startRound(1);
  rafId = requestAnimationFrame(loop);
})();
