/**
 * 玩法插件 05 · 多宝阁分一分（基于 BabyBox Harness v2.0）
 * 100% 复用现有 144 张内容包插件：
 * - 「按种类分」训练 2.5~3.5 岁单维分类与概念归属
 * - 「规矩变变变」训练 3.5~5 岁认知灵活性（中途按种类切换为按冷暖颜色分类）
 */
(function () {
  const { storage, utils, ui } = window.BabyBox;
  const STORAGE_KEY = 'baby_treasure_sort_v1';
  const ROUND_TOTAL = 6;

  const CAT_BINS = {
    animals:  { key: 'animals',  icon: '🐾', title: '小动物草地', bg: 'linear-gradient(180deg,#F4FBF6 0%,#E2F5E9 100%)', border: '#66BB6A' },
    fruits:   { key: 'fruits',   icon: '🧺', title: '果蔬小食盒', bg: 'linear-gradient(180deg,#FFFBF2 0%,#FFEEDB 100%)', border: '#FFA726' },
    vehicles: { key: 'vehicles', icon: '🛤️', title: '交通小驿站', bg: 'linear-gradient(180deg,#F2FAFF 0%,#DCF0FF 100%)', border: '#42A5F5' },
    life:     { key: 'life',     icon: '🏮', title: '生活百宝箱', bg: 'linear-gradient(180deg,#FFF6FA 0%,#FDE3EE 100%)', border: '#EC407A' }
  };

  const COLOR_BINS = [
    { key: 'warm', icon: '🏮', title: '暖色红黄阁', bg: 'linear-gradient(180deg,#FFF8F0 0%,#FFE0CC 100%)', border: '#FF7043' },
    { key: 'cool', icon: '🌊', title: '冷色蓝绿阁', bg: 'linear-gradient(180deg,#F0FAFF 0%,#D4F1FE 100%)', border: '#29B6F6' }
  ];

  // 卡片暖色/冷色判定（按卡片满幅底色自然分组）
  const WARM_BGS = new Set(['#FFF3E0', '#FFEBEE', '#FFFDE7', '#FCE4EC', '#FFF8E1', '#EFEBE9']);

  function getCardColorGroup(card) {
    if (card.id === 'red' || card.id === 'yellow' || card.id === 'pink' || card.id === 'orange_color') return 'warm';
    if (card.id === 'blue' || card.id === 'green' || card.id === 'purple' || card.id === 'white_color') return 'cool';
    return WARM_BGS.has(String(card.bg || '').toUpperCase()) ? 'warm' : 'cool';
  }

  const saved = storage.get(STORAGE_KEY, {});
  const state = {
    ruleMode: saved.ruleMode === 'switch' ? 'switch' : 'category',
    binCount: saved.binCount === 3 ? 3 : 2,
    muted: !!saved.muted,
    showQuickBar: typeof saved.showQuickBar === 'boolean' ? saved.showQuickBar : true,
    activeDimension: 'category', // category | color
    activeBins: [],
    queue: [],
    pointer: 0,
    binCounts: {},
    busy: false,
    done: false
  };

  const sched = utils.createScheduler();
  SoundEngine.setMuted(state.muted);

  const ruleBadge = document.getElementById('ruleBadge');
  const progressBadge = document.getElementById('progressBadge');
  const activeCardSlot = document.getElementById('activeCardSlot');
  const activeCardBtn = document.getElementById('activeCardBtn');
  const activeCardArt = document.getElementById('activeCardArt');
  const activeCardCaption = document.getElementById('activeCardCaption');
  const binsGrid = document.getElementById('binsGrid');
  const bottomBar = document.getElementById('bottomBar');
  const nextRoundBtn = document.getElementById('nextRoundBtn');
  const ruleSwitchFlash = document.getElementById('ruleSwitchFlash');
  const ruleFlashTitle = document.getElementById('ruleFlashTitle');
  const ruleFlashSub = document.getElementById('ruleFlashSub');
  const voiceToggleBtn = document.getElementById('voiceToggleBtn');
  const quickBarToggleBtn = document.getElementById('quickBarToggleBtn');
  const newRoundBtn = document.getElementById('newRoundBtn');

  function saveSettings() {
    storage.set(STORAGE_KEY, {
      ruleMode: state.ruleMode,
      binCount: state.binCount,
      muted: state.muted,
      showQuickBar: state.showQuickBar
    });
  }

  const chrome = ui.mountGameChrome({
    gameId: 'treasure-sort',
    rootPrefix: '../../',
    onBeforeExit: () => sched.nextToken(),
    onMuteChange: (isMuted) => {
      state.muted = isMuted;
      saveSettings();
      renderControls();
    },
    onPacksChange: () => startRound(),
    onQuickBarChange: (visible) => {
      state.showQuickBar = visible;
      saveSettings();
      renderControls();
    },
    onOpenSettings: () => renderControls()
  });

  function renderBins() {
    binsGrid.className = 'bins-grid' + (state.activeBins.length === 3 ? ' cols-3' : '');
    binsGrid.innerHTML = '';

    state.activeBins.forEach((bin) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'treasure-bin';
      btn.dataset.key = bin.key;
      btn.style.background = bin.bg;
      btn.style.borderColor = bin.border;

      const count = state.binCounts[bin.key] || 0;
      const dotsHtml = Array.from({ length: count }).map(() => '<span class="bin-dot"></span>').join('');
      btn.innerHTML = `
        <span class="bin-icon">${bin.icon}</span>
        <span class="bin-title">${bin.title}</span>
        <div class="bin-collected">${dotsHtml}</div>
      `;
      btn.addEventListener('click', () => handleBinTap(bin, btn));
      binsGrid.appendChild(btn);
    });
  }

  function renderCurrentCard(speakIntro) {
    const card = state.queue[state.pointer];
    if (!card) return;
    activeCardSlot.style.visibility = 'visible';
    activeCardBtn.classList.remove('is-flying', 'is-entering');
    void activeCardBtn.offsetWidth;
    activeCardBtn.classList.add('is-entering');
    activeCardBtn.style.background = card.bg;
    activeCardArt.innerHTML = card.svg;
    activeCardCaption.textContent = card.name;

    const isColor = state.activeDimension === 'color';
    ruleBadge.className = 'rule-badge' + (isColor ? ' is-color-rule' : '');
    ruleBadge.textContent = isColor ? '🔔 当前规矩：按冷暖颜色分' : '🏮 当前规矩：按种类送回家';
    progressBadge.textContent = `第 ${state.pointer + 1} / ${state.queue.length} 个`;
    chrome.setBanner(
      isColor
        ? `「${card.name}」是暖色还是冷色？点下面格子！`
        : `把「${card.name}」送回哪个家呀？`,
      false
    );

    if (speakIntro) {
      SoundEngine.speak(card.name, `${card.id}.mp3`);
    }
  }

  function showRuleSwitchInterlude(onDone) {
    const token = sched.currentToken();
    state.busy = true;
    state.activeDimension = 'color';
    state.activeBins = COLOR_BINS.slice();
    state.binCounts = { warm: 0, cool: 0 };

    ruleFlashTitle.textContent = '叮咚！换规矩啦！';
    ruleFlashSub.textContent = '现在按【暖色 / 冷色】来分一分！';
    ruleSwitchFlash.classList.remove('hidden');
    SoundEngine.playChime();

    let sDone = false, mDone = false;
    const finishInterlude = () => {
      if (token !== sched.currentToken() || !sDone || !mDone) return;
      ruleSwitchFlash.classList.add('hidden');
      renderBins();
      state.busy = false;
      onDone();
    };
    sched.schedule(() => { mDone = true; finishInterlude(); }, 1800);
    SoundEngine.speak('叮咚，换规矩啦！现在按颜色来分一分', 'sort_switch_color.mp3', () => {
      sDone = true;
      finishInterlude();
    });
  }

  function startRound() {
    sched.nextToken();
    SoundEngine.stopSpeech();
    ruleSwitchFlash.classList.add('hidden');
    bottomBar.classList.add('hidden');
    state.done = false;
    state.busy = false;
    state.pointer = 0;
    state.activeDimension = 'category';

    const allCards = BabyBox.getCards();
    const catKeys = ['animals', 'fruits', 'vehicles', 'life'].filter((k) =>
      allCards.some((c) => c.category === k)
    );
    const desiredBins = state.ruleMode === 'switch' ? 2 : Math.min(state.binCount, catKeys.length);
    const chosenCatKeys = utils.shuffle(catKeys).slice(0, Math.max(2, desiredBins));

    state.activeBins = chosenCatKeys.map((k) => CAT_BINS[k]);
    state.binCounts = {};
    chosenCatKeys.forEach((k) => { state.binCounts[k] = 0; });

    // 为前半段（种类分类）挑平衡卡片
    const firstPartCount = state.ruleMode === 'switch' ? 3 : ROUND_TOTAL;
    const catPool = utils.shuffle(allCards.filter((c) => chosenCatKeys.includes(c.category)));
    const firstPart = catPool.slice(0, firstPartCount);

    let queue = firstPart;
    if (state.ruleMode === 'switch') {
      // 后半段（颜色分类）确保暖色和冷色都有代表
      const usedIds = new Set(firstPart.map((c) => c.id));
      const rest = utils.shuffle(allCards.filter((c) => !usedIds.has(c.id)));
      const warms = rest.filter((c) => getCardColorGroup(c) === 'warm').slice(0, 2);
      const cools = rest.filter((c) => getCardColorGroup(c) === 'cool').slice(0, 2);
      queue = firstPart.concat(utils.shuffle(warms.concat(cools)).slice(0, 3));
    }

    state.queue = queue;
    renderBins();
    renderControls();
    renderCurrentCard(false);

    sched.schedule(() => {
      const first = state.queue[0];
      if (first) {
        SoundEngine.speak(`帮小宝贝们找到自己的家吧`, 'sort_start.mp3', () => {
          if (state.pointer === 0 && !state.done) {
            SoundEngine.speak(first.name, `${first.id}.mp3`);
          }
        });
      }
    }, 180);
  }

  function handleBinTap(bin, binEl) {
    if (state.busy || state.done) return;
    const card = state.queue[state.pointer];
    if (!card) return;

    const expectedKey = state.activeDimension === 'color'
      ? getCardColorGroup(card)
      : card.category;

    const token = sched.currentToken();

    if (bin.key === expectedKey) {
      state.busy = true;
      state.binCounts[bin.key] = (state.binCounts[bin.key] || 0) + 1;
      binEl.classList.add('is-right');
      activeCardBtn.classList.add('is-flying');
      SoundEngine.playSuccess();
      utils.spawnSparkles(binEl);
      chrome.setBanner(`🎉 真棒！「${card.name}」住进${bin.title}啦！`, false);

      let sDone = false, mDone = false;
      const advance = () => {
        if (token !== sched.currentToken() || !sDone || !mDone) return;
        renderBins();
        state.pointer += 1;

        if (state.pointer >= state.queue.length) {
          state.done = true;
          state.busy = false;
          activeCardSlot.style.visibility = 'hidden';
          chrome.setBanner('🏆 太棒啦！多宝阁收拾得整整齐齐！', false);
          SoundEngine.playCelebration();
          Confetti.burst();
          BabyBox.emit('game:round_complete', { gameId: 'treasure-sort', ruleMode: state.ruleMode });
          SoundEngine.speak('太棒啦，多宝阁收拾得整整齐齐', 'sort_done.mp3', () => {
            if (token !== sched.currentToken()) return;
            bottomBar.classList.remove('hidden');
          });
          return;
        }

        // 规矩变变变：第 3 张完成后，响起玉磬切换为按颜色分类！
        if (state.ruleMode === 'switch' && state.pointer === 3 && state.activeDimension === 'category') {
          showRuleSwitchInterlude(() => renderCurrentCard(true));
          return;
        }

        state.busy = false;
        renderCurrentCard(true);
      };

      sched.schedule(() => { mDone = true; advance(); }, 780);
      SoundEngine.speak(card.speech || card.name, `intro_${card.id}.mp3`, () => {
        sDone = true;
        advance();
      });
      return;
    }

    // 点错：温和晃动，不惩罚
    state.busy = true;
    binEl.classList.remove('is-wrong');
    void binEl.offsetWidth;
    binEl.classList.add('is-wrong');
    SoundEngine.playGentleRemind();
    chrome.setBanner(`再看看标志哦，「${card.name}」应该住哪一格呀？`, false);

    let wsDone = false, wmDone = false;
    const recover = () => {
      if (token !== sched.currentToken() || !wsDone || !wmDone) return;
      binEl.classList.remove('is-wrong');
      state.busy = false;
    };
    sched.schedule(() => { wmDone = true; recover(); }, 750);
    SoundEngine.speak('再看看标志哦，它应该住哪一格呀', 'sort_wrong.mp3', () => {
      wsDone = true;
      recover();
    });
  }

  activeCardBtn.addEventListener('click', () => {
    if (state.busy || state.done) return;
    const card = state.queue[state.pointer];
    if (!card) return;
    SoundEngine.playPop();
    utils.spawnSparkles(activeCardBtn);
    SoundEngine.speak(card.speech || card.name, `intro_${card.id}.mp3`);
  });

  nextRoundBtn.addEventListener('click', () => {
    SoundEngine.playPop();
    startRound();
  });

  function renderControls() {
    chrome.setQuickBarVisible(state.showQuickBar);
    chrome.syncVoiceIcon(state.muted);
    document.querySelectorAll('#quickRuleRow .q-chip, #ruleChips .chip-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.rule === state.ruleMode);
    });
    document.querySelectorAll('#quickBinRow .q-chip, #binChips .chip-btn').forEach((btn) => {
      btn.classList.toggle('active', Number(btn.dataset.bins) === state.binCount);
    });
    voiceToggleBtn.classList.toggle('active', !state.muted);
    voiceToggleBtn.textContent = state.muted ? '语音与音效：关' : '语音与音效：开';
    quickBarToggleBtn.classList.toggle('active', state.showQuickBar);
    quickBarToggleBtn.textContent = state.showQuickBar ? '顶部快捷栏：显示' : '顶部快捷栏：隐藏';
  }

  document.querySelectorAll('#quickRuleRow .q-chip, #ruleChips .chip-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      SoundEngine.playPop();
      state.ruleMode = btn.dataset.rule;
      saveSettings();
      renderControls();
      startRound();
    });
  });

  document.querySelectorAll('#quickBinRow .q-chip, #binChips .chip-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      SoundEngine.playPop();
      state.binCount = Number(btn.dataset.bins);
      saveSettings();
      renderControls();
      startRound();
    });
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

  newRoundBtn.addEventListener('click', () => {
    chrome.closeSettings();
    startRound();
  });

  startRound();
})();
