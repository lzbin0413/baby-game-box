(function () {
  ToddlerGuard.init();

  const STORAGE_KEY = 'baby_flip_card_settings_v3';
  const VALID_MODES = ['find', 'free', 'strict'];
  const CN_NUM = ['一', '二', '三', '四', '五', '六'];
  const BACK_THEME_COUNT = 5;

  const state = {
    mode: 'find',          // find（听音找藏图）| free（自由翻猜）| strict（按顺序猜）
    category: 'all',
    count: 2,              // 默认 2 张起步，降低低龄记忆门槛
    muted: false,
    phase: 'memorize',     // memorize | flipping | guess | done
    deck: [],
    revealed: [],          // 每张卡在猜牌阶段是否已翻开
    lastDeckIds: new Set(),// 记录上一轮卡片 ID，新一轮优先避开防串场
    backThemeIndex: Math.floor(Math.random() * BACK_THEME_COUNT),
    nextIndex: 0,          // 仅在 strict 模式下使用
    findQueue: [],         // 仅在 find 模式下使用：打乱后的目标卡片索引队列
    findPointer: 0,
    busy: false,
    roundToken: 0          // 用于隔离跨轮定时器，防止快速切局串音
  };

  let scheduledTimers = [];

  function clearScheduled() {
    scheduledTimers.forEach((id) => clearTimeout(id));
    scheduledTimers = [];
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

  // 读取家长偏好
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
    if (VALID_MODES.includes(saved.mode)) state.mode = saved.mode;
    if (saved.category) state.category = saved.category;
    if (saved.count >= 2 && saved.count <= 6) state.count = saved.count;
    if (typeof saved.muted === 'boolean') state.muted = saved.muted;
  } catch (_) {}

  SoundEngine.setMuted(state.muted);

  const cardsRow = document.getElementById('cardsRow');
  const stepBanner = document.getElementById('stepBanner');
  const flipAllBtn = document.getElementById('flipAllBtn');
  const nextRoundBtn = document.getElementById('nextRoundBtn');
  const backHallBtn = document.getElementById('backHallBtn');
  const settingsBtn = document.getElementById('settingsBtn');
  const settingsModal = document.getElementById('settingsModal');
  const closeSettingsBtn = document.getElementById('closeSettingsBtn');
  const voiceToggleBtn = document.getElementById('voiceToggleBtn');
  const newDealBtn = document.getElementById('newDealBtn');

  function saveSettings() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({
        mode: state.mode,
        category: state.category,
        count: state.count,
        muted: state.muted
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

  /**
   * 抽牌时优先排除上一轮刚出现过的图案，减少宝宝前后轮串场
   */
  function pickDeck() {
    const all = window.FLIP_CARDS || [];
    const pool = state.category === 'all'
      ? all
      : all.filter((c) => c.category === state.category);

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

  function cardAudioUrl(card) {
    return `../../audio/${card.id}.mp3`;
  }

  function updateBanner(text, canReplay) {
    stepBanner.textContent = text;
    stepBanner.classList.toggle('can-replay', !!canReplay);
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
    const phrase = isFirst
      ? `翻好啦，${target.card.name}藏在哪一张呀`
      : `${target.card.name}藏在哪一张呀`;
    SoundEngine.speak(phrase, isFirst ? undefined : `../../audio/where_${target.card.id}.mp3`);
  }

  function syncTargetHighlight() {
    const slots = cardsRow.querySelectorAll('.card-slot');
    slots.forEach((slot, idx) => {
      const isTarget = state.mode === 'strict' && state.phase === 'guess' && idx === state.nextIndex;
      slot.classList.toggle('is-target', isTarget);
    });
  }

  function renderDeck() {
    cardsRow.className = `cards-row count-${state.count} back-theme-${state.backThemeIndex}`;
    cardsRow.innerHTML = '';

    state.deck.forEach((card, idx) => {
      const slot = document.createElement('div');
      slot.className = 'card-slot';
      slot.dataset.index = String(idx);
      slot.innerHTML = `
        <div class="next-badge">先猜这张 👇</div>
        <div class="card-inner">
          <div class="card-face card-front">
            <span class="card-order-dot">${idx + 1}</span>
            <div class="card-art" style="background:${card.bg}">${card.svg}</div>
            <div class="card-name">${card.name}</div>
          </div>
          <div class="card-face card-back">
            <div class="back-num">${idx + 1}</div>
            <div class="back-q">是什么呀？</div>
          </div>
        </div>
      `;

      slot.addEventListener('click', () => handleCardTap(idx, slot));
      cardsRow.appendChild(slot);
    });
  }

  function startNewRound() {
    state.roundToken += 1;
    clearScheduled();
    SoundEngine.stopSpeech();

    // 每轮自动切换一套不同的卡背颜色，用视觉色差隔离上一轮记忆
    state.backThemeIndex = (state.backThemeIndex + 1) % BACK_THEME_COUNT;
    state.deck = pickDeck();
    state.revealed = state.deck.map(() => false);
    state.phase = 'memorize';
    state.nextIndex = 0;
    state.findQueue = [];
    state.findPointer = 0;
    state.busy = false;

    renderDeck();
    updateBanner('点一点卡片，先认一认', false);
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
    updateBanner('太棒啦！全部找到啦 🎉', false);
    nextRoundBtn.classList.remove('hidden');
    SoundEngine.playCelebration();
    Confetti.burst();
    schedule(() => {
      SoundEngine.speak(state.mode === 'find' ? '太棒啦，全部找到啦' : '太棒啦，全部猜完啦', '../../audio/done.mp3');
    }, 650);
  }

  function handleFindModeTap(idx, slot, card) {
    // 已经找到的卡片，再点可以重听名字
    if (state.revealed[idx]) {
      SoundEngine.playPop();
      triggerAnim(slot, 'bounce');
      SoundEngine.speak(card.name, cardAudioUrl(card));
      return;
    }

    const target = getCurrentFindTarget();
    if (!target) return;

    // 点对了！翻开卡片 + 柔和绿框 + 语音鼓励
    if (idx === target.idx) {
      state.busy = true;
      state.revealed[idx] = true;
      slot.classList.remove('is-back', 'is-peek-wrong');
      slot.classList.add('is-found');
      SoundEngine.playSuccess();
      SoundEngine.speak(card.name, cardAudioUrl(card));
      updateBanner(`真棒！找到${card.name}啦！`, false);

      state.findPointer += 1;

      schedule(() => {
        state.busy = false;
        if (state.findPointer >= state.findQueue.length) {
          finishRound();
        } else {
          announceFindTarget(false);
        }
      }, 950);
      return;
    }

    // 点错了：自动翻开露脸约 1.15 秒报出它的名字，再轻轻盖回去继续找
    state.busy = true;
    slot.classList.remove('is-back');
    slot.classList.add('is-peek-wrong');
    SoundEngine.playGentleRemind();
    updateBanner(`这是${card.name}哦，再找找${target.card.name}`, false);
    SoundEngine.speak(`这是${card.name}哦`, `../../audio/this_${card.id}.mp3`);

    schedule(() => {
      SoundEngine.playFlip();
      slot.classList.remove('is-peek-wrong');
      slot.classList.add('is-back');
    }, 1150);

    schedule(() => {
      state.busy = false;
      updateBanner(`🔊 ${target.card.name}藏在哪一张呀？`, true);
      SoundEngine.speak(`那${target.card.name}在哪呀`);
    }, 1550);
  }

  function handleCardTap(idx, slot) {
    if (state.busy) return;
    const card = state.deck[idx];

    if (state.phase === 'memorize') {
      SoundEngine.playPop();
      triggerAnim(slot, 'bounce');
      SoundEngine.speak(card.name, cardAudioUrl(card));
      return;
    }

    if (state.phase === 'guess') {
      if (state.mode === 'find') {
        handleFindModeTap(idx, slot, card);
        return;
      }

      // 已经翻开的牌，再点一次可以重听名字
      if (state.revealed[idx]) {
        SoundEngine.playPop();
        triggerAnim(slot, 'bounce');
        SoundEngine.speak(card.name, cardAudioUrl(card));
        return;
      }

      // 进阶顺序模式：点到了后面的卡片时温柔提醒
      if (state.mode === 'strict' && idx > state.nextIndex) {
        SoundEngine.playGentleRemind();
        triggerAnim(slot, 'shake');
        const cn = CN_NUM[state.nextIndex] || (state.nextIndex + 1);
        updateBanner(`先猜第 ${state.nextIndex + 1} 张哦！`, false);
        SoundEngine.speak(`先猜第${cn}张哦`);
        return;
      }

      // 自由翻猜 / 顺序猜命中：翻回正面揭晓答案
      state.busy = true;
      state.revealed[idx] = true;
      slot.classList.remove('is-back', 'is-target');
      slot.classList.add('is-found');
      SoundEngine.playSuccess();
      SoundEngine.speak(card.name, cardAudioUrl(card));

      if (state.mode === 'strict') {
        state.nextIndex += 1;
      }

      schedule(() => {
        state.busy = false;
        const remaining = state.revealed.filter((v) => !v).length;

        if (remaining === 0) {
          finishRound();
        } else if (state.mode === 'strict') {
          updateBanner(`真棒！接下来猜第 ${state.nextIndex + 1} 张`, false);
          syncTargetHighlight();
        } else {
          updateBanner(`真棒！还有 ${remaining} 张，猜猜看`, false);
        }
      }, 480);
    }
  }

  // 点击顶部提示条：在「听音找藏图」模式下可随时重播问题
  stepBanner.addEventListener('click', () => {
    if (state.mode !== 'find' || state.phase !== 'guess' || state.busy) return;
    const target = getCurrentFindTarget();
    if (!target) return;
    SoundEngine.playPop();
    SoundEngine.speak(`${target.card.name}藏在哪一张呀`, `../../audio/where_${target.card.id}.mp3`);
  });

  // 点击「认好啦，翻过去」
  flipAllBtn.addEventListener('click', () => {
    if (state.phase !== 'memorize' || state.busy) return;
    state.phase = 'flipping';
    state.busy = true;
    flipAllBtn.classList.add('hidden');
    updateBanner('卡片翻过去咯……', false);

    const slots = Array.from(cardsRow.querySelectorAll('.card-slot'));
    slots.forEach((slot, idx) => {
      schedule(() => {
        SoundEngine.playFlip();
        slot.classList.add('is-back');
      }, idx * 120);
    });

    schedule(() => {
      state.phase = 'guess';
      state.nextIndex = 0;
      state.busy = false;

      if (state.mode === 'find') {
        state.findQueue = shuffle(state.deck.map((_, i) => i));
        state.findPointer = 0;
        announceFindTarget(true);
      } else if (state.mode === 'strict') {
        updateBanner('先猜第 1 张是什么？', false);
        syncTargetHighlight();
        SoundEngine.speak('翻好啦，先猜第一张');
      } else {
        updateBanner('想先翻哪张就点哪张！', false);
        SoundEngine.speak('翻好啦，猜猜看');
      }
    }, slots.length * 120 + 360);
  });

  nextRoundBtn.addEventListener('click', () => {
    SoundEngine.playPop();
    startNewRound();
  });

  // 家长按钮（长按 1.2 秒解锁防误触）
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
    document.querySelectorAll('#catChips .chip-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.cat === state.category);
    });
    document.querySelectorAll('#countChips .chip-btn').forEach((btn) => {
      btn.classList.toggle('active', Number(btn.dataset.count) === state.count);
    });
    voiceToggleBtn.classList.toggle('active', !state.muted);
    voiceToggleBtn.textContent = state.muted ? '语音与音效：关' : '语音与音效：开';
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

  document.querySelectorAll('#catChips .chip-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.category = btn.dataset.cat;
      saveSettings();
      renderSettingsUI();
      startNewRound();
    });
  });

  document.querySelectorAll('#countChips .chip-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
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
    renderSettingsUI();
  });

  newDealBtn.addEventListener('click', () => {
    settingsModal.classList.remove('open');
    startNewRound();
  });

  startNewRound();
})();
