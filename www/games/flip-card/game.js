(function () {
  ToddlerGuard.init();
  SoundEngine.setAudioBase('../../audio/');

  const STORAGE_KEY = 'baby_flip_card_settings_v6';
  const LEGACY_STORAGE_KEY = 'baby_flip_card_settings_v5';
  const VALID_MODES = ['strict', 'free', 'find'];
  const CN_NUM = ['一', '二', '三', '四', '五', '六'];

  // 8 套纯抽象色彩 + 几何底纹卡背（无具象图案，绝不与正面图片混淆，每轮同桌绝不重样）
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
    mode: 'strict',        // strict（按顺序猜，默认）| free（自由翻猜）| find（听音找藏图）
    category: 'all',
    count: 3,              // 默认 3 张，顶部快捷栏一键切 2~6 张
    muted: false,
    fullSpeech: true,      // 默认完整描述语音（如「这是一个黄色的气球」「这是一只小猫，喵喵喵」）
    showQuickBar: true,    // 默认显示顶部快捷栏，点「防误触」可一键隐藏
    phase: 'memorize',     // memorize | flipping | guess | done
    deck: [],
    backPatterns: [],      // 每张卡专属的不重复抽象几何底纹
    revealed: [],
    lastDeckIds: new Set(),
    nextIndex: 0,
    findQueue: [],
    findPointer: 0,
    busy: false,
    roundToken: 0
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

  // 读取家长偏好（从 v5 迁移时保留分类/数量/音量设置，默认切为「按顺序猜」）
  try {
    const rawV6 = localStorage.getItem(STORAGE_KEY);
    if (rawV6) {
      const saved = JSON.parse(rawV6);
      if (VALID_MODES.includes(saved.mode)) state.mode = saved.mode;
      if (saved.category) state.category = saved.category;
      if (saved.count >= 2 && saved.count <= 6) state.count = saved.count;
      if (typeof saved.muted === 'boolean') state.muted = saved.muted;
      if (typeof saved.fullSpeech === 'boolean') state.fullSpeech = saved.fullSpeech;
      if (typeof saved.showQuickBar === 'boolean') state.showQuickBar = saved.showQuickBar;
    } else {
      const legacy = JSON.parse(localStorage.getItem(LEGACY_STORAGE_KEY) || '{}');
      if (legacy.category) state.category = legacy.category;
      if (legacy.count >= 2 && legacy.count <= 6) state.count = legacy.count;
      if (typeof legacy.muted === 'boolean') state.muted = legacy.muted;
      if (typeof legacy.fullSpeech === 'boolean') state.fullSpeech = legacy.fullSpeech;
      if (typeof legacy.showQuickBar === 'boolean') state.showQuickBar = legacy.showQuickBar;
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

  function pickDeck() {
    const all = window.BABY_CARDS || [];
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

  function speakCardIntro(card) {
    if (state.fullSpeech && card.speech) {
      SoundEngine.speak(card.speech, `intro_${card.id}.mp3`);
    } else {
      SoundEngine.speak(card.name, `${card.id}.mp3`);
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

    state.deck.forEach((card, idx) => {
      const patClass = state.backPatterns[idx];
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
              <div class="back-num-circle">${idx + 1}</div>
            </div>
          </div>
        </div>
        <div class="card-caption">${card.name}</div>
      `;

      const card3d = slot.querySelector('.card-3d');
      card3d.addEventListener('click', () => handleCardTap(idx, slot));
      cardsRow.appendChild(slot);
    });
  }

  function startNewRound() {
    state.roundToken += 1;
    clearScheduled();
    SoundEngine.stopSpeech();

    state.deck = pickDeck();
    // 为本轮每张卡片分配完全不同的纯抽象色彩 + 几何纹理卡背（无物体图案防干扰）
    state.backPatterns = shuffle(CARD_BACK_PATTERNS).slice(0, state.deck.length);
    state.revealed = state.deck.map(() => false);
    state.phase = 'memorize';
    state.nextIndex = 0;
    state.findQueue = [];
    state.findPointer = 0;
    state.busy = false;

    renderDeck();
    syncQuickControls();
    updateBanner('点一点卡片，听听它们是谁', false);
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
    updateBanner('太棒啦！全部找到啦 🎉', false);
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
      slot.classList.remove('is-back', 'is-peek-wrong');
      slot.classList.add('is-found');
      SoundEngine.playSuccess();
      spawnSparkles(slot);
      speakCardIntro(card);
      updateBanner(`🎉 真棒！找到${card.name}啦！`, false);

      state.findPointer += 1;

      schedule(() => {
        state.busy = false;
        if (state.findPointer >= state.findQueue.length) {
          finishRound();
        } else {
          announceFindTarget(false);
        }
      }, 1200);
      return;
    }

    // 点错：自动翻开露脸 1.25 秒报出完整名字，再轻轻盖回
    state.busy = true;
    slot.classList.remove('is-back');
    slot.classList.add('is-peek-wrong');
    SoundEngine.playGentleRemind();
    updateBanner(`这是${card.name}哦，再找找${target.card.name}`, false);
    SoundEngine.speak(`这是${card.name}哦`, `this_${card.id}.mp3`);

    schedule(() => {
      SoundEngine.playFlip();
      slot.classList.remove('is-peek-wrong');
      slot.classList.add('is-back');
    }, 1250);

    schedule(() => {
      state.busy = false;
      updateBanner(`🔊 ${target.card.name}藏在哪一张呀？`, true);
      SoundEngine.speak(`${target.card.name}藏在哪一张呀`, `where_${target.card.id}.mp3`);
    }, 1680);
  }

  function handleCardTap(idx, slot) {
    const card = state.deck[idx];

    // 认牌阶段或通关结束后：点任意卡片正面立刻弹跳并完整读出来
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

    if (state.busy) return;

    if (state.phase === 'guess') {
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
      slot.classList.remove('is-back', 'is-target');
      slot.classList.add('is-found');
      SoundEngine.playSuccess();
      spawnSparkles(slot);
      speakCardIntro(card);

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
      }, 560);
    }
  }

  // 一键逐张朗读一遍
  readAllBtn.addEventListener('click', () => {
    if (state.phase !== 'memorize' || state.busy) return;
    state.busy = true;
    const slots = Array.from(cardsRow.querySelectorAll('.card-slot'));
    const stepMs = state.fullSpeech ? 1900 : 1150;

    slots.forEach((slot, idx) => {
      schedule(() => {
        slots.forEach((s) => s.classList.remove('is-reading'));
        slot.classList.add('is-reading');
        SoundEngine.playSparkle();
        triggerAnim(slot, 'bounce');
        spawnSparkles(slot);
        const card = state.deck[idx];
        updateBanner(`第 ${idx + 1} 张：${card.speech || card.name}`, false);
        speakCardIntro(card);
      }, idx * stepMs);
    });

    schedule(() => {
      slots.forEach((s) => s.classList.remove('is-reading'));
      state.busy = false;
      updateBanner('认好啦？点下面按钮翻过去吧！', false);
    }, slots.length * stepMs + 280);
  });

  // 顶部提示条点击重播问题
  stepBanner.addEventListener('click', () => {
    if (state.mode !== 'find' || state.phase !== 'guess' || state.busy) return;
    const target = getCurrentFindTarget();
    if (!target) return;
    SoundEngine.playPop();
    SoundEngine.speak(`${target.card.name}藏在哪一张呀`, `where_${target.card.id}.mp3`);
  });

  // 全部 3D 翻背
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
    }, slots.length * 140 + 400);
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
      saveSettings();
      startNewRound();
    });
  });

  document.querySelectorAll('#quickCountRow .q-chip').forEach((btn) => {
    btn.addEventListener('click', () => {
      SoundEngine.playPop();
      state.count = Number(btn.dataset.count);
      saveSettings();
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
    document.querySelectorAll('#catChips .chip-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.cat === state.category);
    });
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
