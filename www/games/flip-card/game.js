(function () {
  ToddlerGuard.init();
  SoundEngine.setAudioBase('../../audio/');

  const STORAGE_KEY = 'baby_flip_card_settings_v8';
  const LEGACY_STORAGE_KEY = 'baby_flip_card_settings_v7';
  const VALID_MODES = ['strict', 'free', 'find', 'shuffle'];
  const VALID_CATS = ['all', 'animals', 'fruits', 'vehicles', 'shapes', 'colors', 'life'];
  const VALID_LEVELS = ['basic', 'all', 'advanced'];
  const VALID_SPEEDS = ['slow', 'medium', 'fast'];
  const CN_NUM = ['一', '二', '三', '四', '五', '六'];

  const SHUFFLE_PRESETS = {
    slow:   { swaps: 2, duration: 1150, pause: 480 },
    medium: { swaps: 3, duration: 880,  pause: 360 },
    fast:   { swaps: 5, duration: 640,  pause: 280 }
  };

  // 8 套纯抽象色彩 + 几何底纹卡背（常规模式每轮同桌绝不重样）
  const CARD_BACK_PATTERNS = [
    'back-pat-0',
    'back-pat-1',
    'back-pat-2',
    'back-pat-3',
    'back-pat-4',
    'back-pat-5',
    'back-pat-6',
    'back-pat-7'
  ];

  const SPARK_COLORS = ['#FF9F43', '#48C78E', '#FF7B7B', '#FFD54F', '#54A0FF', '#F48FB1'];

  const state = {
    mode: 'strict',         // strict（按顺序猜）| free（自由翻猜）| find（听音找藏图）| shuffle（移动盯牌）
    category: 'all',
    level: 'basic',         // basic（3岁日常，默认）| all（含进阶）| advanced（仅进阶）
    shuffleSpeed: 'slow',   // slow（慢速2次）| medium（中速3次）| fast（挑战5次）
    count: 3,
    muted: false,
    fullSpeech: true,
    showQuickBar: true,
    phase: 'memorize',      // memorize | flipping | shuffling | guess | done
    deck: [],
    backPatterns: [],
    revealed: [],
    lastDeckIds: new Set(),
    nextIndex: 0,
    findQueue: [],
    findPointer: 0,
    busy: false,
    roundToken: 0
  };

  let scheduledTimers = [];
  let activeRafId = null;

  function clearScheduled() {
    scheduledTimers.forEach((id) => clearTimeout(id));
    scheduledTimers = [];
    if (activeRafId !== null) {
      cancelAnimationFrame(activeRafId);
      activeRafId = null;
    }
  }

  function schedule(fn, delay) {
    const token = state.roundToken;
    const id = setTimeout(() => {
      scheduledTimers = scheduledTimers.filter((t) => t !== id);
      if (token !== state.roundToken) return;
      fn();
    }, delay);
    scheduledTimers.push(id);
    return id;
  }

  try {
    const raw = localStorage.getItem(STORAGE_KEY) || localStorage.getItem(LEGACY_STORAGE_KEY);
    if (raw) {
      const saved = JSON.parse(raw);
      if (VALID_MODES.includes(saved.mode)) state.mode = saved.mode;
      if (VALID_CATS.includes(saved.category)) state.category = saved.category;
      if (VALID_LEVELS.includes(saved.level)) state.level = saved.level;
      if (VALID_SPEEDS.includes(saved.shuffleSpeed)) state.shuffleSpeed = saved.shuffleSpeed;
      if (saved.count >= 2 && saved.count <= 6) state.count = saved.count;
      if (typeof saved.muted === 'boolean') state.muted = saved.muted;
      if (typeof saved.fullSpeech === 'boolean') state.fullSpeech = saved.fullSpeech;
      if (typeof saved.showQuickBar === 'boolean') state.showQuickBar = saved.showQuickBar;
    }
  } catch (_) {}

  SoundEngine.setMuted(state.muted);

  const cardsRow = document.getElementById('cardsRow');
  const stepBanner = document.getElementById('stepBanner');
  const readAllBtn = document.getElementById('readAllBtn');
  const flipAllBtn = document.getElementById('flipAllBtn');
  const nextRoundBtn = document.getElementById('nextRoundBtn');
  const backHallBtn = document.getElementById('backHallBtn');
  const quickVoiceBtn = document.getElementById('quickVoiceBtn');
  const settingsBtn = document.getElementById('settingsBtn');
  const settingsBtnLabel = settingsBtn.querySelector('.hold-label');
  const levelSettingLabel = document.getElementById('levelSettingLabel');
  const shuffleSpeedGroup = document.getElementById('shuffleSpeedGroup');
  const settingsModal = document.getElementById('settingsModal');
  const closeSettingsBtn = document.getElementById('closeSettingsBtn');
  const voiceToggleBtn = document.getElementById('voiceToggleBtn');
  const funSoundToggleBtn = document.getElementById('funSoundToggleBtn');
  const quickBarToggleBtn = document.getElementById('quickBarToggleBtn');
  const newDealBtn = document.getElementById('newDealBtn');
  const quickBar = document.getElementById('quickBar');
  const lockBarBtn = document.getElementById('lockBarBtn');

  function saveSettings() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({
        mode: state.mode,
        category: state.category,
        level: state.level,
        shuffleSpeed: state.shuffleSpeed,
        count: state.count,
        muted: state.muted,
        fullSpeech: state.fullSpeech,
        showQuickBar: state.showQuickBar
      }));
    } catch (_) {}
  }

  function shuffle(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function getFilteredPool(cat, lvl) {
    const all = window.BABY_CARDS || [];
    return all.filter((c) => {
      const catOk = cat === 'all' || c.category === cat;
      const cardLvl = c.level || 'basic';
      const lvlOk = lvl === 'all' || cardLvl === lvl;
      return catOk && lvlOk;
    });
  }

  function pickDeck() {
    let pool = getFilteredPool(state.category, state.level);
    if (pool.length < state.count && state.level === 'advanced') {
      pool = getFilteredPool('all', 'advanced');
    }
    if (pool.length < state.count) {
      pool = getFilteredPool(state.category, 'all');
    }
    if (pool.length < state.count) {
      pool = window.BABY_CARDS || [];
    }

    const freshPool = pool.filter((c) => !state.lastDeckIds.has(c.id));
    const usedPool = pool.filter((c) => state.lastDeckIds.has(c.id));

    let chosen;
    if (freshPool.length >= state.count) {
      chosen = shuffle(freshPool).slice(0, state.count);
    } else {
      const needMore = state.count - freshPool.length;
      chosen = shuffle(freshPool.concat(shuffle(usedPool).slice(0, needMore)));
    }

    state.lastDeckIds = new Set(chosen.map((c) => c.id));
    return chosen;
  }

  function speakCardIntro(card, onEnd) {
    if (state.fullSpeech && card.speech) {
      SoundEngine.speak(card.speech, `intro_${card.id}.mp3`, onEnd);
    } else {
      SoundEngine.speak(card.name, `${card.id}.mp3`, onEnd);
    }
  }

  function spawnSparkles(el) {
    const targetEl = el.querySelector ? (el.querySelector('.card-3d') || el) : el;
    const rect = targetEl.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    for (let i = 0; i < 10; i++) {
      const dot = document.createElement('span');
      dot.className = 'tap-spark';
      const angle = (Math.PI * 2 * i) / 10 + (Math.random() - 0.5) * 0.4;
      const dist = 42 + Math.random() * 44;
      dot.style.left = `${cx - 6}px`;
      dot.style.top = `${cy - 6}px`;
      dot.style.background = SPARK_COLORS[i % SPARK_COLORS.length];
      dot.style.setProperty('--dx', `${Math.cos(angle) * dist}px`);
      dot.style.setProperty('--dy', `${Math.sin(angle) * dist}px`);
      document.body.appendChild(dot);
      setTimeout(() => dot.remove(), 580);
    }
  }

  function updateBanner(text, canReplay) {
    stepBanner.textContent = text;
    stepBanner.classList.toggle('can-replay', !!canReplay);
  }

  function syncQuickControls() {
    quickBar.classList.toggle('hidden', !state.showQuickBar);
    quickVoiceBtn.textContent = state.muted ? '🔇' : '🔊';
    quickVoiceBtn.classList.toggle('is-muted', state.muted);

    document.querySelectorAll('#quickModeRow .q-chip').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.mode === state.mode);
    });
    document.querySelectorAll('#quickCatRow .q-chip').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.cat === state.category);
    });
    document.querySelectorAll('#quickCountRow .q-chip').forEach((btn) => {
      btn.classList.toggle('active', Number(btn.dataset.count) === state.count);
    });
    if (settingsBtnLabel) {
      settingsBtnLabel.textContent = state.level === 'basic' ? '⚙️ 设置' : '⚙️ 进阶';
    }
  }

  function getCurrentFindTarget() {
    if (state.mode !== 'find') return null;
    if (state.findPointer >= state.findQueue.length) return null;
    const idx = state.findQueue[state.findPointer];
    return { idx, card: state.deck[idx] };
  }

  function announceFindTarget(isFirst) {
    const target = getCurrentFindTarget();
    if (!target) return;
    updateBanner(`🔊 ${target.card.name}藏在哪一张呀？`, true);
    if (isFirst) {
      SoundEngine.speak(`翻好啦，${target.card.name}藏在哪一张呀`, `where_${target.card.id}.mp3`);
    } else {
      SoundEngine.speak(`${target.card.name}藏在哪一张呀`, `where_${target.card.id}.mp3`);
    }
  }

  function syncTargetHighlight() {
    const slots = cardsRow.querySelectorAll('.card-slot');
    slots.forEach((slot, idx) => {
      const isTarget = state.mode === 'strict' && state.phase === 'guess' && idx === state.nextIndex;
      slot.classList.toggle('is-target', isTarget);
    });
  }

  function renderDeck() {
    cardsRow.className = `cards-row count-${state.count}`;
    cardsRow.innerHTML = '';
    const isShuffle = state.mode === 'shuffle';

    state.deck.forEach((card, idx) => {
      const patClass = isShuffle ? 'back-shuffle' : state.backPatterns[idx];
      const backSymbol = isShuffle ? '?' : String(idx + 1);
      const slot = document.createElement('div');
      slot.className = 'card-slot';
      slot.dataset.index = String(idx);
      slot.innerHTML = `
        <div class="next-badge">猜猜这张 👇</div>
        <div class="card-3d">
          <div class="card-inner">
            <div class="card-face card-front" style="background:${card.bg}">
              <div class="card-art">${card.svg}</div>
            </div>
            <div class="card-face card-back ${patClass}">
              <div class="back-frame" aria-hidden="true"></div>
              <div class="back-num-circle">${backSymbol}</div>
            </div>
          </div>
        </div>
        <div class="card-caption">${card.name}</div>
      `;

      const card3d = slot.querySelector('.card-3d');
      // 动态读取 slot.dataset.index，确保移动换位后点击始终精准对应新位置
      card3d.addEventListener('click', () => handleCardTap(Number(slot.dataset.index), slot));
      cardsRow.appendChild(slot);
    });
  }

  function startNewRound() {
    state.roundToken += 1;
    clearScheduled();
    SoundEngine.stopSpeech();

    state.deck = pickDeck();
    state.backPatterns = shuffle(CARD_BACK_PATTERNS).slice(0, state.deck.length);
    state.revealed = state.deck.map(() => false);
    state.phase = 'memorize';
    state.nextIndex = 0;
    state.findQueue = [];
    state.findPointer = 0;
    state.busy = false;

    renderDeck();
    syncQuickControls();
    updateBanner(
      state.mode === 'shuffle'
        ? '先记住每张卡片，等会要移动换位哦！'
        : '点一点卡片，听听它们是谁',
      false
    );
    readAllBtn.classList.remove('hidden');
    flipAllBtn.classList.remove('hidden');
    nextRoundBtn.classList.add('hidden');
  }

  function triggerAnim(slot, className) {
    slot.classList.remove(className);
    void slot.offsetWidth;
    slot.classList.add(className);
  }

  function finishRound() {
    state.phase = 'done';
    updateBanner(state.mode === 'find' ? '太棒啦！全部找到啦 🎉' : '太棒啦！全部猜完啦 🎉', false);
    nextRoundBtn.classList.remove('hidden');
    SoundEngine.playCelebration();
    Confetti.burst();
    schedule(() => {
      SoundEngine.speak(
        state.mode === 'find' ? '太棒啦，全部找到啦' : '太棒啦，全部猜完啦',
        state.mode === 'find' ? 'done.mp3' : 'done_guess.mp3'
      );
    }, 650);
  }

  // ============================================================================
  // 翻背慢速弧线换位移动引擎（移动盯牌专注力模式）
  // ============================================================================
  function easeInOutCubic(t) {
    return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  }

  function swapDomNodes(elA, elB) {
    const parent = elA.parentNode;
    if (!parent || parent !== elB.parentNode) return;
    const marker = document.createComment('swap');
    parent.insertBefore(marker, elA);
    parent.insertBefore(elA, elB);
    parent.insertBefore(elB, marker);
    parent.removeChild(marker);
  }

  function generateSwapPlan(cardCount, presetSwaps) {
    let totalSwaps = presetSwaps;
    // 2 张卡片时，避免固定偶数次永远回到原位，给 2~3 次随机变化
    if (cardCount === 2) {
      totalSwaps = presetSwaps <= 2 ? (Math.random() < 0.5 ? 2 : 3) : (presetSwaps + (Math.random() < 0.5 ? 0 : 1));
    }

    const plan = [];
    let prevKey = '';
    for (let s = 0; s < totalSwaps; s++) {
      let a = 0;
      let b = 1;
      if (cardCount > 2) {
        let tries = 0;
        do {
          a = Math.floor(Math.random() * cardCount);
          b = Math.floor(Math.random() * cardCount);
          tries += 1;
        } while (
          (a === b || `${Math.min(a, b)}-${Math.max(a, b)}` === prevKey) &&
          tries < 30
        );
      }
      if (a > b) [a, b] = [b, a];
      prevKey = `${a}-${b}`;
      plan.push([a, b]);
    }
    return plan;
  }

  function animateArcSwap(idxA, idxB, duration, token, onDone) {
    const slots = Array.from(cardsRow.querySelectorAll('.card-slot'));
    const elA = slots[idxA];
    const elB = slots[idxB];
    if (!elA || !elB) {
      onDone();
      return;
    }

    const rectA = elA.getBoundingClientRect();
    const rectB = elB.getBoundingClientRect();
    const dx = rectB.left - rectA.left;
    const dy = rectB.top - rectA.top;
    const dist = Math.hypot(dx, dy);
    // 柔和清晰的上下分轨弧线，两张牌永不重叠、绝不穿模
    const arcH = Math.min(54, Math.max(26, dist * 0.22));

    elA.classList.add('is-moving');
    elB.classList.add('is-moving');
    elA.style.zIndex = '12';
    elB.style.zIndex = '10';
    SoundEngine.playSlide();

    const startTime = performance.now();

    function frame(now) {
      if (token !== state.roundToken) {
        elA.style.transform = '';
        elB.style.transform = '';
        elA.style.zIndex = '';
        elB.style.zIndex = '';
        elA.classList.remove('is-moving');
        elB.classList.remove('is-moving');
        activeRafId = null;
        return;
      }

      const rawT = Math.min(1, (now - startTime) / duration);
      const e = easeInOutCubic(rawT);
      const arc = Math.sin(Math.PI * e) * arcH;
      const scaleA = 1 + 0.045 * Math.sin(Math.PI * e);
      const scaleB = 1 - 0.025 * Math.sin(Math.PI * e);

      elA.style.transform = `translate3d(${(dx * e).toFixed(2)}px, ${(dy * e - arc).toFixed(2)}px, 0) scale(${scaleA.toFixed(3)})`;
      elB.style.transform = `translate3d(${(-dx * e).toFixed(2)}px, ${(-dy * e + arc).toFixed(2)}px, 0) scale(${scaleB.toFixed(3)})`;

      if (rawT < 1) {
        activeRafId = requestAnimationFrame(frame);
        return;
      }

      activeRafId = null;
      // 清除临时 transform，并在同一帧完成数据与 DOM 的真实位置交换（零闪烁）
      elA.style.transform = '';
      elB.style.transform = '';
      elA.style.zIndex = '';
      elB.style.zIndex = '';
      elA.classList.remove('is-moving');
      elB.classList.remove('is-moving');

      swapDomNodes(elA, elB);
      [state.deck[idxA], state.deck[idxB]] = [state.deck[idxB], state.deck[idxA]];
      [state.backPatterns[idxA], state.backPatterns[idxB]] = [state.backPatterns[idxB], state.backPatterns[idxA]];
      [state.revealed[idxA], state.revealed[idxB]] = [state.revealed[idxB], state.revealed[idxA]];

      Array.from(cardsRow.querySelectorAll('.card-slot')).forEach((slot, i) => {
        slot.dataset.index = String(i);
      });

      onDone();
    }

    activeRafId = requestAnimationFrame(frame);
  }

  function startShuffleSequence() {
    state.phase = 'shuffling';
    state.busy = true;
    const token = state.roundToken;
    const preset = SHUFFLE_PRESETS[state.shuffleSpeed] || SHUFFLE_PRESETS.slow;
    const plan = generateSwapPlan(state.deck.length, preset.swaps);

    updateBanner('👀 看好卡片要动啦，眼睛盯紧哦！', false);

    let startSpeechDone = false;
    let startMinDone = false;
    const beginMoves = () => {
      if (token !== state.roundToken || !startSpeechDone || !startMinDone) return;

      function runStep(stepIdx) {
        if (token !== state.roundToken) return;
        if (stepIdx >= plan.length) {
          schedule(() => {
            state.phase = 'guess';
            state.busy = false;
            updateBanner('停好啦！猜猜每张是什么，点开看看！', false);
            SoundEngine.speak('停好啦，猜猜它们都是谁呀', 'shuffle_done.mp3');
          }, 300);
          return;
        }

        const [a, b] = plan[stepIdx];
        updateBanner(`👀 眼睛盯紧哦！（第 ${stepIdx + 1} / ${plan.length} 次换位）`, false);
        animateArcSwap(a, b, preset.duration, token, () => {
          schedule(() => runStep(stepIdx + 1), preset.pause);
        });
      }

      schedule(() => runStep(0), 260);
    };

    schedule(() => {
      startMinDone = true;
      beginMoves();
    }, 900);

    SoundEngine.speak('看好卡片要动啦，眼睛盯紧哦', 'shuffle_start.mp3', () => {
      startSpeechDone = true;
      beginMoves();
    });
  }

  function handleFindModeTap(idx, slot, card) {
    if (state.revealed[idx]) {
      SoundEngine.playPop();
      triggerAnim(slot, 'bounce');
      spawnSparkles(slot);
      updateBanner(card.speech || card.name, false);
      speakCardIntro(card);
      return;
    }

    const target = getCurrentFindTarget();
    if (!target) return;

    if (idx === target.idx) {
      state.busy = true;
      state.revealed[idx] = true;
      const token = state.roundToken;
      slot.classList.remove('is-back', 'is-peek-wrong');
      slot.classList.add('is-found');
      SoundEngine.playSuccess();
      spawnSparkles(slot);
      updateBanner(`🎉 真棒！找到${card.name}啦！`, false);

      state.findPointer += 1;

      let speechDone = false;
      let minDone = false;
      const tryNext = () => {
        if (token !== state.roundToken || !speechDone || !minDone) return;
        schedule(() => {
          state.busy = false;
          if (state.findPointer >= state.findQueue.length) {
            finishRound();
          } else {
            announceFindTarget(false);
          }
        }, 420);
      };

      schedule(() => {
        minDone = true;
        tryNext();
      }, 900);

      speakCardIntro(card, () => {
        speechDone = true;
        tryNext();
      });
      return;
    }

    state.busy = true;
    const token = state.roundToken;
    slot.classList.remove('is-back');
    slot.classList.add('is-peek-wrong');
    SoundEngine.playGentleRemind();
    updateBanner(`这是${card.name}哦，再找找${target.card.name}`, false);

    let wrongSpeechDone = false;
    let wrongMinDone = false;
    const tryCoverBack = () => {
      if (token !== state.roundToken || !wrongSpeechDone || !wrongMinDone) return;
      schedule(() => {
        SoundEngine.playFlip();
        slot.classList.remove('is-peek-wrong');
        slot.classList.add('is-back');
      }, 280);
      schedule(() => {
        state.busy = false;
        updateBanner(`🔊 ${target.card.name}藏在哪一张呀？`, true);
        SoundEngine.speak(`${target.card.name}藏在哪一张呀`, `where_${target.card.id}.mp3`);
      }, 720);
    };

    schedule(() => {
      wrongMinDone = true;
      tryCoverBack();
    }, 950);

    SoundEngine.speak(`这是${card.name}哦`, `this_${card.id}.mp3`, () => {
      wrongSpeechDone = true;
      tryCoverBack();
    });
  }

  function handleCardTap(idx, slot) {
    const card = state.deck[idx];
    if (!card) return;

    if (state.phase === 'memorize' || state.phase === 'done') {
      if (state.busy && state.phase === 'memorize') {
        state.roundToken += 1;
        clearScheduled();
        cardsRow.querySelectorAll('.card-slot').forEach((s) => s.classList.remove('is-reading'));
        state.busy = false;
      }
      SoundEngine.playPop();
      triggerAnim(slot, 'bounce');
      spawnSparkles(slot);
      updateBanner(card.speech || card.name, false);
      speakCardIntro(card);
      return;
    }

    if (state.busy || state.phase !== 'guess') return;

    if (state.mode === 'find') {
      handleFindModeTap(idx, slot, card);
      return;
    }

    if (state.revealed[idx]) {
      SoundEngine.playPop();
      triggerAnim(slot, 'bounce');
      spawnSparkles(slot);
      updateBanner(card.speech || card.name, false);
      speakCardIntro(card);
      return;
    }

    if (state.mode === 'strict' && idx > state.nextIndex) {
      SoundEngine.playGentleRemind();
      triggerAnim(slot, 'shake');
      const cn = CN_NUM[state.nextIndex] || (state.nextIndex + 1);
      updateBanner(`从第 ${state.nextIndex + 1} 张开始猜哦！`, false);
      SoundEngine.speak(`从第${cn}张开始猜哦`, `order_${state.nextIndex + 1}.mp3`);
      return;
    }

    state.busy = true;
    state.revealed[idx] = true;
    const token = state.roundToken;
    slot.classList.remove('is-back', 'is-target');
    slot.classList.add('is-found');
    SoundEngine.playSuccess();
    spawnSparkles(slot);

    if (state.mode === 'strict') {
      state.nextIndex += 1;
    }

    const remaining = state.revealed.filter((v) => !v).length;

    if (remaining === 0) {
      let doneSpeech = false;
      let doneMin = false;
      const tryFinish = () => {
        if (token !== state.roundToken || !doneSpeech || !doneMin) return;
        schedule(() => {
          state.busy = false;
          finishRound();
        }, 350);
      };
      schedule(() => {
        doneMin = true;
        tryFinish();
      }, 700);
      speakCardIntro(card, () => {
        doneSpeech = true;
        tryFinish();
      });
    } else {
      speakCardIntro(card);
      schedule(() => {
        state.busy = false;
        if (state.mode === 'strict') {
          updateBanner(`真棒！接下来猜第 ${state.nextIndex + 1} 张`, false);
          syncTargetHighlight();
        } else if (state.mode === 'shuffle') {
          updateBanner(`真棒！这是${card.name}！还有 ${remaining} 张，猜猜看`, false);
        } else {
          updateBanner(`真棒！还有 ${remaining} 张，猜猜看`, false);
        }
      }, 560);
    }
  }

  // 一键逐张朗读一遍（串行等待每一张说完再读下一张）
  readAllBtn.addEventListener('click', () => {
    if (state.phase !== 'memorize' || state.busy) return;
    state.busy = true;
    const token = state.roundToken;
    const slots = Array.from(cardsRow.querySelectorAll('.card-slot'));

    function readAt(idx) {
      if (token !== state.roundToken) return;
      if (idx >= slots.length) {
        slots.forEach((s) => s.classList.remove('is-reading'));
        state.busy = false;
        updateBanner(
          state.mode === 'shuffle'
            ? '认好啦？点下面按钮翻过去开始换位！'
            : '认好啦？点下面按钮翻过去吧！',
          false
        );
        return;
      }

      const slot = slots[idx];
      const card = state.deck[idx];
      slots.forEach((s) => s.classList.remove('is-reading'));
      slot.classList.add('is-reading');
      SoundEngine.playSparkle();
      triggerAnim(slot, 'bounce');
      spawnSparkles(slot);
      updateBanner(`第 ${idx + 1} 张：${card.speech || card.name}`, false);

      let sDone = false;
      let mDone = false;
      const goNext = () => {
        if (token !== state.roundToken || !sDone || !mDone) return;
        schedule(() => readAt(idx + 1), 380);
      };

      schedule(() => {
        mDone = true;
        goNext();
      }, 750);

      speakCardIntro(card, () => {
        sDone = true;
        goNext();
      });
    }

    readAt(0);
  });

  stepBanner.addEventListener('click', () => {
    if (state.mode !== 'find' || state.phase !== 'guess' || state.busy) return;
    const target = getCurrentFindTarget();
    if (!target) return;
    SoundEngine.playPop();
    SoundEngine.speak(`${target.card.name}藏在哪一张呀`, `where_${target.card.id}.mp3`);
  });

  flipAllBtn.addEventListener('click', () => {
    if (state.phase !== 'memorize' || state.busy) return;
    state.phase = 'flipping';
    state.busy = true;
    readAllBtn.classList.add('hidden');
    flipAllBtn.classList.add('hidden');
    updateBanner('卡片翻过去咯……', false);

    const slots = Array.from(cardsRow.querySelectorAll('.card-slot'));
    slots.forEach((slot, idx) => {
      schedule(() => {
        SoundEngine.playFlip();
        slot.classList.add('is-back');
      }, idx * 140);
    });

    schedule(() => {
      if (state.mode === 'shuffle') {
        startShuffleSequence();
        return;
      }

      state.phase = 'guess';
      state.nextIndex = 0;
      state.busy = false;

      if (state.mode === 'find') {
        state.findQueue = shuffle(state.deck.map((_, i) => i));
        state.findPointer = 0;
        announceFindTarget(true);
      } else if (state.mode === 'strict') {
        updateBanner('猜猜第 1 张是什么？', false);
        syncTargetHighlight();
        SoundEngine.speak('翻好啦，猜猜第一张是什么', 'flip_strict.mp3');
      } else {
        updateBanner('想猜哪张就点哪张！', false);
        SoundEngine.speak('翻好啦，猜猜看', 'flip_free.mp3');
      }
    }, slots.length * 140 + 480);
  });

  nextRoundBtn.addEventListener('click', () => {
    SoundEngine.playPop();
    startNewRound();
  });

  quickVoiceBtn.addEventListener('click', () => {
    state.muted = !state.muted;
    SoundEngine.setMuted(state.muted);
    saveSettings();
    syncQuickControls();
    renderSettingsUI();
    if (!state.muted) {
      SoundEngine.playSuccess();
      SoundEngine.speak('声音打开啦', 'voice_on.mp3');
    }
  });

  document.querySelectorAll('#quickModeRow .q-chip').forEach((btn) => {
    btn.addEventListener('click', () => {
      SoundEngine.playPop();
      state.mode = btn.dataset.mode;
      saveSettings();
      renderSettingsUI();
      startNewRound();
    });
  });

  document.querySelectorAll('#quickCatRow .q-chip').forEach((btn) => {
    btn.addEventListener('click', () => {
      SoundEngine.playPop();
      state.category = btn.dataset.cat;
      if (state.level === 'advanced' && getFilteredPool(state.category, 'advanced').length < state.count) {
        state.level = 'all';
        ToddlerGuard.showToast('当前分类进阶卡较少，已自动切为「含进阶」');
      }
      saveSettings();
      renderSettingsUI();
      startNewRound();
    });
  });

  document.querySelectorAll('#quickCountRow .q-chip').forEach((btn) => {
    btn.addEventListener('click', () => {
      SoundEngine.playPop();
      state.count = Number(btn.dataset.count);
      saveSettings();
      renderSettingsUI();
      startNewRound();
    });
  });

  lockBarBtn.addEventListener('click', () => {
    SoundEngine.playPop();
    state.showQuickBar = false;
    saveSettings();
    syncQuickControls();
    ToddlerGuard.showToast('已隐藏快捷栏，长按右上角「设置」可恢复');
  });

  ToddlerGuard.bindLongPress(backHallBtn, {
    duration: 1200,
    hint: '返回大厅：请按住不放 1 秒',
    onTrigger: () => {
      state.roundToken += 1;
      clearScheduled();
      SoundEngine.stopSpeech();
      window.location.href = '../../index.html';
    }
  });

  function renderSettingsUI() {
    document.querySelectorAll('#modeChips .chip-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.mode === state.mode);
    });
    if (shuffleSpeedGroup) {
      shuffleSpeedGroup.classList.toggle('hidden', state.mode !== 'shuffle');
    }
    document.querySelectorAll('#shuffleSpeedChips .chip-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.speed === state.shuffleSpeed);
    });
    document.querySelectorAll('#catChips .chip-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.cat === state.category);
    });
    document.querySelectorAll('#levelChips .chip-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.level === state.level);
    });
    if (levelSettingLabel) {
      const matched = getFilteredPool(state.category, state.level).length;
      const lvlName = state.level === 'basic' ? '基础' : (state.level === 'all' ? '含进阶' : '仅进阶');
      levelSettingLabel.textContent = `词库难度（当前「${lvlName}」· 共 ${matched} 张）`;
    }
    document.querySelectorAll('#countChips .chip-btn').forEach((btn) => {
      btn.classList.toggle('active', Number(btn.dataset.count) === state.count);
    });
    voiceToggleBtn.classList.toggle('active', !state.muted);
    voiceToggleBtn.textContent = state.muted ? '语音与音效：关' : '语音与音效：开';
    funSoundToggleBtn.classList.toggle('active', state.fullSpeech);
    funSoundToggleBtn.textContent = state.fullSpeech ? '完整描述语音：开' : '完整描述语音：关';
    quickBarToggleBtn.classList.toggle('active', state.showQuickBar);
    quickBarToggleBtn.textContent = state.showQuickBar ? '顶部快捷栏：显示' : '顶部快捷栏：隐藏';
  }

  ToddlerGuard.bindLongPress(settingsBtn, {
    duration: 1200,
    hint: '家长设置：请按住不放 1 秒',
    onTrigger: () => {
      renderSettingsUI();
      settingsModal.classList.add('open');
    }
  });

  closeSettingsBtn.addEventListener('click', () => settingsModal.classList.remove('open'));
  settingsModal.addEventListener('click', (e) => {
    if (e.target === settingsModal) settingsModal.classList.remove('open');
  });

  document.querySelectorAll('#modeChips .chip-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.mode = btn.dataset.mode;
      saveSettings();
      renderSettingsUI();
      startNewRound();
    });
  });

  document.querySelectorAll('#shuffleSpeedChips .chip-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.shuffleSpeed = btn.dataset.speed;
      saveSettings();
      renderSettingsUI();
      startNewRound();
    });
  });

  document.querySelectorAll('#catChips .chip-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.category = btn.dataset.cat;
      if (state.level === 'advanced' && getFilteredPool(state.category, 'advanced').length < state.count) {
        state.level = 'all';
        ToddlerGuard.showToast('当前分类进阶卡较少，已自动切为「含进阶」');
      }
      saveSettings();
      renderSettingsUI();
      startNewRound();
    });
  });

  document.querySelectorAll('#levelChips .chip-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.level = btn.dataset.level;
      if (state.level === 'advanced' && state.category !== 'all' && getFilteredPool(state.category, 'advanced').length < state.count) {
        state.category = 'all';
        ToddlerGuard.showToast('已切换为「混合 + 仅进阶」，覆盖全部进阶认知卡片');
      }
      saveSettings();
      renderSettingsUI();
      startNewRound();
    });
  });

  document.querySelectorAll('#countChips .chip-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.count = Number(btn.dataset.count);
      if (state.level === 'advanced' && state.category !== 'all' && getFilteredPool(state.category, 'advanced').length < state.count) {
        state.category = 'all';
      }
      saveSettings();
      renderSettingsUI();
      startNewRound();
    });
  });

  voiceToggleBtn.addEventListener('click', () => {
    state.muted = !state.muted;
    SoundEngine.setMuted(state.muted);
    saveSettings();
    syncQuickControls();
    renderSettingsUI();
  });

  funSoundToggleBtn.addEventListener('click', () => {
    state.fullSpeech = !state.fullSpeech;
    saveSettings();
    renderSettingsUI();
  });

  quickBarToggleBtn.addEventListener('click', () => {
    state.showQuickBar = !state.showQuickBar;
    saveSettings();
    syncQuickControls();
    renderSettingsUI();
  });

  newDealBtn.addEventListener('click', () => {
    settingsModal.classList.remove('open');
    startNewRound();
  });

  startNewRound();
})();
