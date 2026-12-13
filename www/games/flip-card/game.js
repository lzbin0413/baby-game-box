/**
 * 玩法插件 01 · 宝宝翻翻乐（基于 BabyBox Harness v2.0）
 * 仅专注翻牌、顺序猜、听音找图、移动盯牌核心玩法；外壳/内容包/护眼/声音由底座托管。
 */
(function () {
  const { storage, utils, ui } = window.BabyBox;
  const STORAGE_KEY = 'baby_flip_card_v2';
  const VALID_MODES = ['strict', 'free', 'find', 'shuffle'];
  const VALID_CATS = ['all', 'animals', 'body', 'emotion', 'habits', 'fruits', 'vehicles', 'shapes', 'colors', 'numbers', 'letters', 'life'];
  const VALID_SPEEDS = ['slow', 'medium', 'fast'];
  const VALID_SHUFFLE_QUIZ = ['find', 'free'];
  const CN_NUM = ['一', '二', '三', '四', '五', '六'];

  const SHUFFLE_PRESETS = {
    slow:   { swaps: 2, duration: 1150, pause: 480 },
    medium: { swaps: 3, duration: 880,  pause: 360 },
    fast:   { swaps: 5, duration: 640,  pause: 280 }
  };

  const CARD_BACK_PATTERNS = [
    'back-pat-0', 'back-pat-1', 'back-pat-2', 'back-pat-3',
    'back-pat-4', 'back-pat-5', 'back-pat-6', 'back-pat-7'
  ];

  const ageProfile = BabyBox.getAgeProfile();
  const saved = storage.get(STORAGE_KEY, {});
  const ageChangedSinceSave = saved.lastAge !== ageProfile.age;
  const state = {
    mode: (!ageChangedSinceSave && VALID_MODES.includes(saved.mode)) ? saved.mode : (ageProfile.flipCard ? ageProfile.flipCard.mode : 'strict'),
    category: VALID_CATS.includes(saved.category) ? saved.category : 'all',
    shuffleSpeed: VALID_SPEEDS.includes(saved.shuffleSpeed) ? saved.shuffleSpeed : 'slow',
    shuffleQuiz: VALID_SHUFFLE_QUIZ.includes(saved.shuffleQuiz) ? saved.shuffleQuiz : 'find',
    count: (!ageChangedSinceSave && saved.count >= 2 && saved.count <= 6) ? saved.count : (ageProfile.flipCard ? ageProfile.flipCard.count : 3),
    muted: !!saved.muted,
    fullSpeech: typeof saved.fullSpeech === 'boolean' ? saved.fullSpeech : true,
    showQuickBar: typeof saved.showQuickBar === 'boolean' ? saved.showQuickBar : true,
    phase: 'memorize',
    deck: [],
    backPatterns: [],
    revealed: [],
    lastDeckIds: new Set(),
    nextIndex: 0,
    findQueue: [],
    findPointer: 0,
    busy: false
  };

  const sched = utils.createScheduler();
  SoundEngine.setMuted(state.muted);

  const cardsRow = document.getElementById('cardsRow');
  const readAllBtn = document.getElementById('readAllBtn');
  const flipAllBtn = document.getElementById('flipAllBtn');
  const nextRoundBtn = document.getElementById('nextRoundBtn');
  const shuffleSpeedGroup = document.getElementById('shuffleSpeedGroup');
  const shuffleQuizGroup = document.getElementById('shuffleQuizGroup');
  const quickShuffleQuizWrap = document.getElementById('quickShuffleQuizWrap');
  const voiceToggleBtn = document.getElementById('voiceToggleBtn');
  const funSoundToggleBtn = document.getElementById('funSoundToggleBtn');
  const quickBarToggleBtn = document.getElementById('quickBarToggleBtn');
  const newDealBtn = document.getElementById('newDealBtn');
  const quickCatRow = document.getElementById('quickCatRow');
  const catChips = document.getElementById('catChips');

  function saveSettings() {
    storage.set(STORAGE_KEY, {
      lastAge: BabyBox.getAgeLevel(),
      mode: state.mode,
      category: state.category,
      shuffleSpeed: state.shuffleSpeed,
      shuffleQuiz: state.shuffleQuiz,
      count: state.count,
      muted: state.muted,
      fullSpeech: state.fullSpeech,
      showQuickBar: state.showQuickBar
    });
  }

  const chrome = ui.mountGameChrome({
    gameId: 'flip-card',
    rootPrefix: '../../',
    onBeforeExit: () => sched.nextToken(),
    onMuteChange: (isMuted) => {
      state.muted = isMuted;
      saveSettings();
      renderSettingsUI();
    },
    onPacksChange: () => {
      refreshDynamicCategories();
      syncQuickControls();
      startNewRound();
    },
    onQuickBarChange: (visible) => {
      state.showQuickBar = visible;
      saveSettings();
      renderSettingsUI();
    },
    onOpenSettings: () => renderSettingsUI()
  });

  function pickDeck() {
    let pool = BabyBox.getCards({ category: state.category });
    if (pool.length < state.count) {
      pool = BabyBox.getCards({ category: 'all' });
    }
    if (pool.length < state.count) {
      pool = BabyBox.getCards({ respectEnabledPacks: false });
    }

    const freshPool = pool.filter((c) => !state.lastDeckIds.has(c.id));
    const usedPool = pool.filter((c) => state.lastDeckIds.has(c.id));

    let chosen;
    if (freshPool.length >= state.count) {
      chosen = utils.shuffle(freshPool).slice(0, state.count);
    } else {
      const needMore = state.count - freshPool.length;
      chosen = utils.shuffle(freshPool.concat(utils.shuffle(usedPool).slice(0, needMore)));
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

  function isFindActive() {
    return state.mode === 'find' || (state.mode === 'shuffle' && state.shuffleQuiz === 'find');
  }

  function getCurrentFindTarget() {
    if (!isFindActive() || state.findPointer >= state.findQueue.length) return null;
    const idx = state.findQueue[state.findPointer];
    return { idx, card: state.deck[idx] };
  }

  function announceFindTarget(isFirst) {
    const target = getCurrentFindTarget();
    if (!target) return;
    if (state.mode === 'shuffle' && isFirst) {
      chrome.setBanner(`👀 停好啦！🔊 ${target.card.name}藏在哪一张呀？`, true);
      SoundEngine.speak(`${target.card.name}藏在哪一张呀`, `where_${target.card.id}.mp3`);
      return;
    }
    chrome.setBanner(`🔊 ${target.card.name}藏在哪一张呀？`, true);
    SoundEngine.speak(
      isFirst ? `翻好啦，${target.card.name}藏在哪一张呀` : `${target.card.name}藏在哪一张呀`,
      `where_${target.card.id}.mp3`
    );
  }

  function syncQuickControls() {
    chrome.setQuickBarVisible(state.showQuickBar);
    chrome.syncVoiceIcon(state.muted);

    document.querySelectorAll('#quickModeRow .q-chip').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.mode === state.mode);
    });
    if (quickShuffleQuizWrap) {
      quickShuffleQuizWrap.classList.toggle('hidden', state.mode !== 'shuffle');
    }
    document.querySelectorAll('#quickShuffleQuizWrap .q-chip').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.squiz === state.shuffleQuiz);
    });
    document.querySelectorAll('#quickCatRow .q-chip').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.cat === state.category);
    });
    document.querySelectorAll('#quickCountRow .q-chip').forEach((btn) => {
      btn.classList.toggle('active', Number(btn.dataset.count) === state.count);
    });
    chrome.setSettingsBadge(`⚙️ ${BabyBox.getAgeProfile().short}`);
  }

  function syncTargetHighlight() {
    cardsRow.querySelectorAll('.card-slot').forEach((slot, idx) => {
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
      slot.querySelector('.card-3d').addEventListener('click', () => handleCardTap(Number(slot.dataset.index), slot));
      cardsRow.appendChild(slot);
    });
  }

  function startNewRound() {
    sched.nextToken();
    SoundEngine.stopSpeech();

    state.deck = pickDeck();
    state.backPatterns = utils.shuffle(CARD_BACK_PATTERNS).slice(0, state.deck.length);
    state.revealed = state.deck.map(() => false);
    state.phase = 'memorize';
    state.nextIndex = 0;
    state.findQueue = [];
    state.findPointer = 0;
    state.busy = false;

    renderDeck();
    syncQuickControls();
    chrome.setBanner(
      state.mode === 'shuffle'
        ? '先记住每张卡片，等会要移动换位哦！'
        : '点一点卡片，听听它们是谁',
      false
    );
    readAllBtn.classList.remove('hidden');
    flipAllBtn.classList.remove('hidden');
    nextRoundBtn.classList.add('hidden');
  }

  function triggerAnim(slot, cls) {
    slot.classList.remove(cls);
    void slot.offsetWidth;
    slot.classList.add(cls);
  }

  function finishRound() {
    state.phase = 'done';
    const findStyle = isFindActive();
    chrome.setBanner(findStyle ? '太棒啦！全部找到啦 🎉' : '太棒啦！全部猜完啦 🎉', false);
    nextRoundBtn.classList.remove('hidden');
    SoundEngine.playCelebration();
    Confetti.burst();
    BabyBox.emit('game:round_complete', { gameId: 'flip-card', mode: state.mode, count: state.count });
    sched.schedule(() => {
      SoundEngine.speak(
        findStyle ? '太棒啦，全部找到啦' : '太棒啦，全部猜完啦',
        findStyle ? 'done.mp3' : 'done_guess.mp3'
      );
    }, 650);
  }

  // ---------------- 弧线移动盯牌引擎 ----------------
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
    if (cardCount === 2) {
      totalSwaps = presetSwaps <= 2 ? (Math.random() < 0.5 ? 2 : 3) : (presetSwaps + (Math.random() < 0.5 ? 0 : 1));
    }
    const plan = [];
    let prevKey = '';
    for (let s = 0; s < totalSwaps; s++) {
      let a = 0, b = 1;
      if (cardCount > 2) {
        let tries = 0;
        do {
          a = Math.floor(Math.random() * cardCount);
          b = Math.floor(Math.random() * cardCount);
          tries += 1;
        } while ((a === b || `${Math.min(a, b)}-${Math.max(a, b)}` === prevKey) && tries < 30);
      }
      if (a > b) [a, b] = [b, a];
      prevKey = `${a}-${b}`;
      plan.push([a, b]);
    }
    return plan;
  }

  function animateArcSwap(idxA, idxB, duration, token, onDone) {
    const slots = Array.from(cardsRow.querySelectorAll('.card-slot'));
    const elA = slots[idxA], elB = slots[idxB];
    if (!elA || !elB) { onDone(); return; }

    const rectA = elA.getBoundingClientRect();
    const rectB = elB.getBoundingClientRect();
    const dx = rectB.left - rectA.left;
    const dy = rectB.top - rectA.top;
    const arcH = Math.min(54, Math.max(26, Math.hypot(dx, dy) * 0.22));

    elA.classList.add('is-moving');
    elB.classList.add('is-moving');
    elA.style.zIndex = '12';
    elB.style.zIndex = '10';
    SoundEngine.playSlide();

    const startTime = performance.now();
    function frame(now) {
      if (token !== sched.currentToken()) {
        elA.style.transform = elB.style.transform = '';
        elA.style.zIndex = elB.style.zIndex = '';
        elA.classList.remove('is-moving');
        elB.classList.remove('is-moving');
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
        sched.raf(frame);
        return;
      }

      elA.style.transform = elB.style.transform = '';
      elA.style.zIndex = elB.style.zIndex = '';
      elA.classList.remove('is-moving');
      elB.classList.remove('is-moving');

      swapDomNodes(elA, elB);
      [state.deck[idxA], state.deck[idxB]] = [state.deck[idxB], state.deck[idxA]];
      [state.backPatterns[idxA], state.backPatterns[idxB]] = [state.backPatterns[idxB], state.backPatterns[idxA]];
      [state.revealed[idxA], state.revealed[idxB]] = [state.revealed[idxB], state.revealed[idxA]];

      cardsRow.querySelectorAll('.card-slot').forEach((slot, i) => { slot.dataset.index = String(i); });
      onDone();
    }
    sched.raf(frame);
  }

  function buildShuffleFindQueue(movedIds, lastMovedIds) {
    const lastSet = new Set(lastMovedIds);
    const tier1 = [], tier2 = [], tier3 = [];
    state.deck.forEach((card, idx) => {
      if (lastSet.has(card.id)) tier1.push(idx);
      else if (movedIds.has(card.id)) tier2.push(idx);
      else tier3.push(idx);
    });
    return utils.shuffle(tier1).concat(utils.shuffle(tier2), utils.shuffle(tier3));
  }

  function startShuffleSequence() {
    state.phase = 'shuffling';
    state.busy = true;
    const token = sched.currentToken();
    const preset = SHUFFLE_PRESETS[state.shuffleSpeed] || SHUFFLE_PRESETS.slow;
    const plan = generateSwapPlan(state.deck.length, preset.swaps);
    const movedIds = new Set();
    let lastMovedIds = [];

    chrome.setBanner('👀 看好卡片要动啦，眼睛盯紧哦！', false);

    let sDone = false, mDone = false;
    const beginMoves = () => {
      if (token !== sched.currentToken() || !sDone || !mDone) return;
      function runStep(stepIdx) {
        if (token !== sched.currentToken()) return;
        if (stepIdx >= plan.length) {
          sched.schedule(() => {
            state.phase = 'guess';
            state.busy = false;
            if (state.shuffleQuiz === 'find') {
              state.findQueue = buildShuffleFindQueue(movedIds, lastMovedIds);
              state.findPointer = 0;
              announceFindTarget(true);
            } else {
              chrome.setBanner('停好啦！猜猜每张是什么，点开看看！', false);
              SoundEngine.speak('停好啦，猜猜它们都是谁呀', 'shuffle_done.mp3');
            }
          }, 300);
          return;
        }
        const [a, b] = plan[stepIdx];
        chrome.setBanner(`👀 眼睛盯紧哦！（第 ${stepIdx + 1} / ${plan.length} 次换位）`, false);
        animateArcSwap(a, b, preset.duration, token, () => {
          if (state.deck[a]) movedIds.add(state.deck[a].id);
          if (state.deck[b]) movedIds.add(state.deck[b].id);
          lastMovedIds = [state.deck[a] ? state.deck[a].id : '', state.deck[b] ? state.deck[b].id : ''].filter(Boolean);
          sched.schedule(() => runStep(stepIdx + 1), preset.pause);
        });
      }
      sched.schedule(() => runStep(0), 260);
    };

    sched.schedule(() => { mDone = true; beginMoves(); }, 900);
    SoundEngine.speak('看好卡片要动啦，眼睛盯紧哦', 'shuffle_start.mp3', () => { sDone = true; beginMoves(); });
  }

  function handleFindModeTap(idx, slot, card) {
    if (state.revealed[idx]) {
      SoundEngine.playPop();
      triggerAnim(slot, 'bounce');
      utils.spawnSparkles(slot);
      chrome.setBanner(card.speech || card.name, false);
      speakCardIntro(card);
      return;
    }

    const target = getCurrentFindTarget();
    if (!target) return;

    const token = sched.currentToken();
    if (idx === target.idx) {
      state.busy = true;
      state.revealed[idx] = true;
      slot.classList.remove('is-back', 'is-peek-wrong');
      slot.classList.add('is-found');
      SoundEngine.playSuccess();
      utils.spawnSparkles(slot);
      chrome.setBanner(`🎉 真棒！找到${card.name}啦！`, false);
      state.findPointer += 1;

      let sDone = false, mDone = false;
      const tryNext = () => {
        if (token !== sched.currentToken() || !sDone || !mDone) return;
        sched.schedule(() => {
          state.busy = false;
          if (state.findPointer >= state.findQueue.length) finishRound();
          else announceFindTarget(false);
        }, 420);
      };
      sched.schedule(() => { mDone = true; tryNext(); }, 900);
      speakCardIntro(card, () => { sDone = true; tryNext(); });
      return;
    }

    BabyBox.emit('card:mistake', { gameId: 'flip-card', cardId: target.card.id, name: target.card.name });
    state.busy = true;
    slot.classList.remove('is-back');
    slot.classList.add('is-peek-wrong');
    SoundEngine.playGentleRemind();
    chrome.setBanner(`这是${card.name}哦，再找找${target.card.name}`, false);

    let wsDone = false, wmDone = false;
    const tryCover = () => {
      if (token !== sched.currentToken() || !wsDone || !wmDone) return;
      sched.schedule(() => {
        SoundEngine.playFlip();
        slot.classList.remove('is-peek-wrong');
        slot.classList.add('is-back');
      }, 280);
      sched.schedule(() => {
        state.busy = false;
        chrome.setBanner(`🔊 ${target.card.name}藏在哪一张呀？`, true);
        SoundEngine.speak(`${target.card.name}藏在哪一张呀`, `where_${target.card.id}.mp3`);
      }, 720);
    };
    sched.schedule(() => { wmDone = true; tryCover(); }, 950);
    SoundEngine.speak(`这是${card.name}哦`, `this_${card.id}.mp3`, () => { wsDone = true; tryCover(); });
  }

  function handleCardTap(idx, slot) {
    const card = state.deck[idx];
    if (!card) return;

    if (state.phase === 'memorize' || state.phase === 'done') {
      if (state.busy && state.phase === 'memorize') {
        sched.nextToken();
        cardsRow.querySelectorAll('.card-slot').forEach((s) => s.classList.remove('is-reading'));
        state.busy = false;
      }
      SoundEngine.playPop();
      triggerAnim(slot, 'bounce');
      utils.spawnSparkles(slot);
      chrome.setBanner(card.speech || card.name, false);
      speakCardIntro(card);
      return;
    }

    if (state.busy || state.phase !== 'guess') return;
    if (isFindActive()) { handleFindModeTap(idx, slot, card); return; }

    if (state.revealed[idx]) {
      SoundEngine.playPop();
      triggerAnim(slot, 'bounce');
      utils.spawnSparkles(slot);
      chrome.setBanner(card.speech || card.name, false);
      speakCardIntro(card);
      return;
    }

    if (state.mode === 'strict' && idx > state.nextIndex) {
      SoundEngine.playGentleRemind();
      triggerAnim(slot, 'shake');
      const cn = CN_NUM[state.nextIndex] || (state.nextIndex + 1);
      chrome.setBanner(`从第 ${state.nextIndex + 1} 张开始猜哦！`, false);
      SoundEngine.speak(`从第${cn}张开始猜哦`, `order_${state.nextIndex + 1}.mp3`);
      return;
    }

    state.busy = true;
    state.revealed[idx] = true;
    const token = sched.currentToken();
    slot.classList.remove('is-back', 'is-target');
    slot.classList.add('is-found');
    SoundEngine.playSuccess();
    utils.spawnSparkles(slot);

    if (state.mode === 'strict') state.nextIndex += 1;
    const remaining = state.revealed.filter((v) => !v).length;

    if (remaining === 0) {
      let dSpeech = false, dMin = false;
      const tryFinish = () => {
        if (token !== sched.currentToken() || !dSpeech || !dMin) return;
        sched.schedule(() => { state.busy = false; finishRound(); }, 350);
      };
      sched.schedule(() => { dMin = true; tryFinish(); }, 700);
      speakCardIntro(card, () => { dSpeech = true; tryFinish(); });
    } else {
      speakCardIntro(card);
      sched.schedule(() => {
        state.busy = false;
        if (state.mode === 'strict') {
          chrome.setBanner(`真棒！接下来猜第 ${state.nextIndex + 1} 张`, false);
          syncTargetHighlight();
        } else if (state.mode === 'shuffle') {
          chrome.setBanner(`真棒！这是${card.name}！还有 ${remaining} 张，猜猜看`, false);
        } else {
          chrome.setBanner(`真棒！还有 ${remaining} 张，猜猜看`, false);
        }
      }, 560);
    }
  }

  readAllBtn.addEventListener('click', () => {
    if (state.phase !== 'memorize' || state.busy) return;
    state.busy = true;
    const token = sched.currentToken();
    const slots = Array.from(cardsRow.querySelectorAll('.card-slot'));

    function readAt(idx) {
      if (token !== sched.currentToken()) return;
      if (idx >= slots.length) {
        slots.forEach((s) => s.classList.remove('is-reading'));
        state.busy = false;
        chrome.setBanner(
          state.mode === 'shuffle' ? '认好啦？点下面按钮翻过去开始换位！' : '认好啦？点下面按钮翻过去吧！',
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
      utils.spawnSparkles(slot);
      chrome.setBanner(`第 ${idx + 1} 张：${card.speech || card.name}`, false);

      let sDone = false, mDone = false;
      const goNext = () => {
        if (token !== sched.currentToken() || !sDone || !mDone) return;
        sched.schedule(() => readAt(idx + 1), 380);
      };
      sched.schedule(() => { mDone = true; goNext(); }, 750);
      speakCardIntro(card, () => { sDone = true; goNext(); });
    }
    readAt(0);
  });

  if (chrome.bannerEl) {
    chrome.bannerEl.addEventListener('click', () => {
      if (!isFindActive() || state.phase !== 'guess' || state.busy) return;
      const target = getCurrentFindTarget();
      if (!target) return;
      SoundEngine.playPop();
      SoundEngine.speak(`${target.card.name}藏在哪一张呀`, `where_${target.card.id}.mp3`);
    });
  }

  flipAllBtn.addEventListener('click', () => {
    if (state.phase !== 'memorize' || state.busy) return;
    state.phase = 'flipping';
    state.busy = true;
    readAllBtn.classList.add('hidden');
    flipAllBtn.classList.add('hidden');
    chrome.setBanner('卡片翻过去咯……', false);

    const slots = Array.from(cardsRow.querySelectorAll('.card-slot'));
    slots.forEach((slot, idx) => {
      sched.schedule(() => {
        SoundEngine.playFlip();
        slot.classList.add('is-back');
      }, idx * 140);
    });

    sched.schedule(() => {
      if (state.mode === 'shuffle') { startShuffleSequence(); return; }
      state.phase = 'guess';
      state.nextIndex = 0;
      state.busy = false;
      if (state.mode === 'find') {
        state.findQueue = utils.shuffle(state.deck.map((_, i) => i));
        state.findPointer = 0;
        announceFindTarget(true);
      } else if (state.mode === 'strict') {
        chrome.setBanner('猜猜第 1 张是什么？', false);
        syncTargetHighlight();
        SoundEngine.speak('翻好啦，猜猜第一张是什么', 'flip_strict.mp3');
      } else {
        chrome.setBanner('想猜哪张就点哪张！', false);
        SoundEngine.speak('翻好啦，猜猜看', 'flip_free.mp3');
      }
    }, slots.length * 140 + 480);
  });

  nextRoundBtn.addEventListener('click', () => {
    SoundEngine.playPop();
    startNewRound();
  });

  function renderSettingsUI() {
    document.querySelectorAll('#modeChips .chip-btn').forEach((btn) => btn.classList.toggle('active', btn.dataset.mode === state.mode));
    if (shuffleSpeedGroup) shuffleSpeedGroup.classList.toggle('hidden', state.mode !== 'shuffle');
    if (shuffleQuizGroup) shuffleQuizGroup.classList.toggle('hidden', state.mode !== 'shuffle');
    document.querySelectorAll('#shuffleSpeedChips .chip-btn').forEach((btn) => btn.classList.toggle('active', btn.dataset.speed === state.shuffleSpeed));
    document.querySelectorAll('#shuffleQuizChips .chip-btn').forEach((btn) => btn.classList.toggle('active', btn.dataset.squiz === state.shuffleQuiz));
    document.querySelectorAll('#catChips .chip-btn').forEach((btn) => btn.classList.toggle('active', btn.dataset.cat === state.category));
    document.querySelectorAll('#countChips .chip-btn').forEach((btn) => btn.classList.toggle('active', Number(btn.dataset.count) === state.count));
    voiceToggleBtn.classList.toggle('active', !state.muted);
    voiceToggleBtn.textContent = state.muted ? '语音与音效：关' : '语音与音效：开';
    funSoundToggleBtn.classList.toggle('active', state.fullSpeech);
    funSoundToggleBtn.textContent = state.fullSpeech ? '完整描述语音：开' : '完整描述语音：关';
    quickBarToggleBtn.classList.toggle('active', state.showQuickBar);
    quickBarToggleBtn.textContent = state.showQuickBar ? '顶部快捷栏：显示' : '顶部快捷栏：隐藏';
  }

  // 快捷栏 & 设置面板绑定
  document.querySelectorAll('#quickModeRow .q-chip, #modeChips .chip-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      SoundEngine.playPop();
      state.mode = btn.dataset.mode;
      saveSettings();
      renderSettingsUI();
      startNewRound();
    });
  });

  document.querySelectorAll('#quickShuffleQuizWrap .q-chip, #shuffleQuizChips .chip-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      SoundEngine.playPop();
      state.shuffleQuiz = btn.dataset.squiz;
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

  function refreshDynamicCategories() {
    state.category = ui.renderCategoryChips(quickCatRow, catChips, state.category, (catId) => {
      SoundEngine.playPop();
      state.category = catId;
      saveSettings();
      refreshDynamicCategories();
      renderSettingsUI();
      startNewRound();
    });
  }

  document.querySelectorAll('#quickCountRow .q-chip, #countChips .chip-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      SoundEngine.playPop();
      state.count = Number(btn.dataset.count);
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
    chrome.closeSettings();
    startNewRound();
  });

  refreshDynamicCategories();
  startNewRound();
})();
