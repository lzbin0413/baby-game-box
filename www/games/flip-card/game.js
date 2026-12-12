(function () {
  ToddlerGuard.init();
  SoundEngine.setAudioBase('../../audio/');

  const STORAGE_KEY = 'baby_flip_card_settings_v4';
  const VALID_MODES = ['find', 'free', 'strict'];
  const CN_NUM = ['一', '二', '三', '四', '五', '六'];

  // 8 套完全不同的卡背主题（独立色彩 + 独立花纹 + 独立可爱图案，每轮每张卡绝不重样！）
  const CARD_BACK_STYLES = [
    {
      id: 'sun', label: '小太阳', cssClass: 'back-style-sun',
      svg: `<svg viewBox="0 0 80 80"><g stroke="#FF9800" stroke-width="4.5" stroke-linecap="round"><line x1="40" y1="8" x2="40" y2="16"/><line x1="40" y1="64" x2="40" y2="72"/><line x1="8" y1="40" x2="16" y2="40"/><line x1="64" y1="40" x2="72" y2="40"/><line x1="17" y1="17" x2="23" y2="23"/><line x1="57" y1="57" x2="63" y2="63"/><line x1="63" y1="17" x2="57" y2="23"/><line x1="23" y1="57" x2="17" y2="63"/></g><circle cx="40" cy="40" r="18" fill="#FFD54F" stroke="#FF9800" stroke-width="3"/><circle cx="34" cy="38" r="2.4" fill="#5D4037"/><circle cx="46" cy="38" r="2.4" fill="#5D4037"/><path d="M35,44 Q40,49 45,44" fill="none" stroke="#E65100" stroke-width="2.5" stroke-linecap="round"/></svg>`
    },
    {
      id: 'cloud', label: '小云朵', cssClass: 'back-style-cloud',
      svg: `<svg viewBox="0 0 80 80"><path d="M22,56 H58 A12,12 0 0,0 59,32 A16,16 0 0,0 28,28 A13,13 0 0,0 22,56 Z" fill="#81D4FA" stroke="#1E88E5" stroke-width="3" stroke-linejoin="round"/><circle cx="34" cy="43" r="2.3" fill="#1565C0"/><circle cx="46" cy="43" r="2.3" fill="#1565C0"/><path d="M36,48 Q40,52 44,48" fill="none" stroke="#1565C0" stroke-width="2.2" stroke-linecap="round"/></svg>`
    },
    {
      id: 'clover', label: '小树叶', cssClass: 'back-style-clover',
      svg: `<svg viewBox="0 0 80 80"><circle cx="32" cy="32" r="12" fill="#66BB6A"/><circle cx="48" cy="32" r="12" fill="#81C784"/><circle cx="32" cy="46" r="12" fill="#81C784"/><circle cx="48" cy="46" r="12" fill="#66BB6A"/><path d="M40,46 Q40,64 48,70" fill="none" stroke="#2E7D32" stroke-width="4" stroke-linecap="round"/><circle cx="40" cy="39" r="5" fill="#FFF9C4"/></svg>`
    },
    {
      id: 'flower', label: '小花朵', cssClass: 'back-style-flower',
      svg: `<svg viewBox="0 0 80 80"><circle cx="40" cy="22" r="11" fill="#FF80AB"/><circle cx="57" cy="35" r="11" fill="#FF80AB"/><circle cx="51" cy="54" r="11" fill="#FF80AB"/><circle cx="29" cy="54" r="11" fill="#FF80AB"/><circle cx="23" cy="35" r="11" fill="#FF80AB"/><circle cx="40" cy="40" r="11" fill="#FFD54F" stroke="#F57F17" stroke-width="2.5"/></svg>`
    },
    {
      id: 'star', label: '小星星', cssClass: 'back-style-star',
      svg: `<svg viewBox="0 0 80 80"><polygon points="40,12 48,30 68,32 53,45 57,65 40,55 23,65 27,45 12,32 32,30" fill="#FFD54F" stroke="#F9A825" stroke-width="3" stroke-linejoin="round"/><circle cx="35" cy="39" r="2.2" fill="#5D4037"/><circle cx="45" cy="39" r="2.2" fill="#5D4037"/><path d="M36,44 Q40,48 44,44" fill="none" stroke="#E65100" stroke-width="2.2" stroke-linecap="round"/></svg>`
    },
    {
      id: 'rainbow', label: '小彩虹', cssClass: 'back-style-rainbow',
      svg: `<svg viewBox="0 0 80 80"><path d="M14,54 A26,26 0 0,1 66,54" fill="none" stroke="#FF6B6B" stroke-width="6" stroke-linecap="round"/><path d="M21,54 A19,19 0 0,1 59,54" fill="none" stroke="#FFD54F" stroke-width="6" stroke-linecap="round"/><path d="M28,54 A12,12 0 0,1 52,54" fill="none" stroke="#48C78E" stroke-width="6" stroke-linecap="round"/><circle cx="16" cy="56" r="7" fill="#E0F7FA"/><circle cx="64" cy="56" r="7" fill="#E0F7FA"/></svg>`
    },
    {
      id: 'heart', label: '小爱心', cssClass: 'back-style-heart',
      svg: `<svg viewBox="0 0 80 80"><path d="M40,64 C18,49 12,35 17,24 C21,15 33,15 40,25 C47,15 59,15 63,24 C68,35 62,49 40,64 Z" fill="#FF5277" stroke="#D81B60" stroke-width="3" stroke-linejoin="round"/><ellipse cx="28" cy="29" rx="4" ry="6" fill="#FF8A9E" opacity="0.7" transform="rotate(-20 28 29)"/></svg>`
    },
    {
      id: 'moon', label: '小月亮', cssClass: 'back-style-moon',
      svg: `<svg viewBox="0 0 80 80"><path d="M49,16 A24,24 0 1,0 62,56 A18,18 0 1,1 49,16 Z" fill="#FFA726" stroke="#EF6C00" stroke-width="3" stroke-linejoin="round"/><polygon points="56,22 58,27 63,28 59,31 60,36 56,33 52,36 53,31 49,28 54,27" fill="#FFD54F"/></svg>`
    }
  ];

  const SPARK_COLORS = ['#FF9F43', '#48C78E', '#FF7B7B', '#FFD54F', '#54A0FF', '#F48FB1'];

  const state = {
    mode: 'find',          // find（听音找藏图）| free（自由翻猜）| strict（按顺序猜）
    category: 'all',
    count: 3,              // 默认 3 张，顶部快捷栏一键切 2~6 张
    muted: false,
    funSound: true,        // 认牌时附带趣味拟声词（如「小猫，喵喵喵」）
    showQuickBar: true,    // 默认显示顶部快捷栏，点「防误触」可一键隐藏
    phase: 'memorize',     // memorize | flipping | guess | done
    deck: [],
    backStyles: [],        // 每张卡专属的不重复卡背风格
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

  // 读取家长偏好
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
    if (VALID_MODES.includes(saved.mode)) state.mode = saved.mode;
    if (saved.category) state.category = saved.category;
    if (saved.count >= 2 && saved.count <= 6) state.count = saved.count;
    if (typeof saved.muted === 'boolean') state.muted = saved.muted;
    if (typeof saved.funSound === 'boolean') state.funSound = saved.funSound;
    if (typeof saved.showQuickBar === 'boolean') state.showQuickBar = saved.showQuickBar;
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
        funSound: state.funSound,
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
    if (state.funSound && card.sound) {
      SoundEngine.speak(`${card.name}，${card.sound}`, `intro_${card.id}.mp3`);
    } else {
      SoundEngine.speak(card.name, `${card.id}.mp3`);
    }
  }

  function spawnSparkles(el) {
    const rect = el.getBoundingClientRect();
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
    return { idx, card: state.deck[idx], back: state.backStyles[idx] };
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
      const back = state.backStyles[idx];
      const slot = document.createElement('div');
      slot.className = 'card-slot';
      slot.dataset.index = String(idx);
      slot.innerHTML = `
        <div class="next-badge">先猜这张 👇</div>
        <div class="card-inner">
          <div class="card-face card-front">
            <span class="card-order-dot">${idx + 1}</span>
            <span class="card-speak-dot" aria-hidden="true">🔊</span>
            <div class="card-art" style="background:${card.bg}">${card.svg}</div>
            <div class="card-name">${card.name}</div>
            ${card.sound ? `<span class="card-sound-tag">${card.sound}</span>` : ''}
          </div>
          <div class="card-face card-back ${back.cssClass}">
            <span class="back-corner-num">${idx + 1}</span>
            <div class="back-emblem">${back.svg}</div>
            <div class="back-tag">${back.label}</div>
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

    state.deck = pickDeck();
    // 为本轮每张卡片分配完全不同的独立卡背（颜色、花纹、可爱图案各不相同）
    state.backStyles = shuffle(CARD_BACK_STYLES).slice(0, state.deck.length);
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
      SoundEngine.speak(state.mode === 'find' ? '太棒啦，全部找到啦' : '太棒啦，全部猜完啦', state.mode === 'find' ? 'done.mp3' : 'done_guess.mp3');
    }, 650);
  }

  function handleFindModeTap(idx, slot, card) {
    if (state.revealed[idx]) {
      SoundEngine.playPop();
      triggerAnim(slot, 'bounce');
      spawnSparkles(slot);
      speakCardIntro(card);
      return;
    }

    const target = getCurrentFindTarget();
    if (!target) return;

    // 点对！翻开卡片 + 绿框 + 星光 + 语音鼓励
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
      }, 1050);
      return;
    }

    // 点错：自动翻开露脸 1.2 秒报出名字，再轻轻盖回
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
    }, 1200);

    schedule(() => {
      state.busy = false;
      updateBanner(`🔊 ${target.card.name}藏在哪一张呀？`, true);
      SoundEngine.speak(`${target.card.name}藏在哪一张呀`, `where_${target.card.id}.mp3`);
    }, 1620);
  }

  function handleCardTap(idx, slot) {
    const card = state.deck[idx];

    // 认牌阶段或本轮全部翻开结束后：点任意卡片正面立刻弹跳并大声读出来
    if (state.phase === 'memorize' || state.phase === 'done') {
      // 如果正在「逐张读一遍」，宝宝主动点哪张就立刻切到那张读，绝不卡手
      if (state.busy && state.phase === 'memorize') {
        state.roundToken += 1;
        clearScheduled();
        cardsRow.querySelectorAll('.card-slot').forEach((s) => s.classList.remove('is-reading'));
        state.busy = false;
      }
      SoundEngine.playPop();
      triggerAnim(slot, 'bounce');
      spawnSparkles(slot);
      updateBanner(`${card.name}${card.sound ? ' · ' + card.sound : ''}`, false);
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
        speakCardIntro(card);
        return;
      }

      if (state.mode === 'strict' && idx > state.nextIndex) {
        SoundEngine.playGentleRemind();
        triggerAnim(slot, 'shake');
        const cn = CN_NUM[state.nextIndex] || (state.nextIndex + 1);
        updateBanner(`先猜第 ${state.nextIndex + 1} 张哦！`, false);
        SoundEngine.speak(`先猜第${cn}张哦`, `order_${state.nextIndex + 1}.mp3`);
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
      }, 520);
    }
  }

  // 一键逐张朗读一遍（卡片依次弹跳发光介绍自己，宝宝超喜欢看）
  readAllBtn.addEventListener('click', () => {
    if (state.phase !== 'memorize' || state.busy) return;
    state.busy = true;
    const slots = Array.from(cardsRow.querySelectorAll('.card-slot'));
    const stepMs = state.funSound ? 1500 : 1050;

    slots.forEach((slot, idx) => {
      schedule(() => {
        slots.forEach((s) => s.classList.remove('is-reading'));
        slot.classList.add('is-reading');
        SoundEngine.playSparkle();
        triggerAnim(slot, 'bounce');
        spawnSparkles(slot);
        const card = state.deck[idx];
        updateBanner(`第 ${idx + 1} 张：${card.name}${card.sound ? ' · ' + card.sound : ''}`, false);
        speakCardIntro(card);
      }, idx * stepMs);
    });

    schedule(() => {
      slots.forEach((s) => s.classList.remove('is-reading'));
      state.busy = false;
      updateBanner('认好啦？点下面按钮翻过去吧！', false);
    }, slots.length * stepMs + 250);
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
        updateBanner('先猜第 1 张是什么？', false);
        syncTargetHighlight();
        SoundEngine.speak('翻好啦，先猜第一张', 'flip_strict.mp3');
      } else {
        updateBanner('每张卡背都不一样，想翻哪张点哪张！', false);
        SoundEngine.speak('翻好啦，猜猜看', 'flip_free.mp3');
      }
    }, slots.length * 140 + 400);
  });

  nextRoundBtn.addEventListener('click', () => {
    SoundEngine.playPop();
    startNewRound();
  });

  // 快捷声音开关（点一下即时切换并播一声提示，方便确认声音正常）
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

  // 快捷栏分类/张数切换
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
    funSoundToggleBtn.classList.toggle('active', state.funSound);
    funSoundToggleBtn.textContent = state.funSound ? '趣味拟声词：开' : '趣味拟声词：关';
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
    state.funSound = !state.funSound;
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
