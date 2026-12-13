/**
 * 玩法插件 05 · 多宝阁分一分（基于 BabyBox Harness v2.4）
 * 复用 186 张共享内容包，支持三阶递进认知训练：
 * 1. 一阶·按种类分（2~3岁）：多宝阁按分类收纳（动物/果蔬/交通/图形/数字/字母/生活）
 * 2. 二阶·摇铃变规则（3.5~4.5岁，哈佛经典 DCCS 维度切换）：前3张按种类分，第4张摇响铜铃切换按颜色分（暖色 vs 冷色）
 * 3. 三阶·大小反转挑战（4.5~5岁）：大宝贝进小格，小宝贝进大格，高阶抑制控制与灵活切换
 */
(function () {
  const { storage, utils, ui } = window.BabyBox;
  const STORAGE_KEY = 'baby_treasure_sort_v1';
  const VALID_MODES = ['category', 'switch', 'reverse'];

  const CATEGORY_BINS = {
    animals:  { id: 'animals',  icon: '🐾', title: '小动物格', hint: '会跑会游的小动物', accent: '#FF9F43', accentBg: '#FFF3E0' },
    body:     { id: 'body',     icon: '👀', title: '身体五官格', hint: '眼睛耳朵小小手',   accent: '#FF8A65', accentBg: '#FBE9E7' },
    emotion:  { id: 'emotion',  icon: '😊', title: '小情绪格', hint: '开心生气和害羞',   accent: '#FFB300', accentBg: '#FFFDE7' },
    habits:   { id: 'habits',   icon: '🧼', title: '生活自理格', hint: '洗手睡觉和安全',   accent: '#26C6DA', accentBg: '#E0F7FA' },
    fruits:   { id: 'fruits',   icon: '🍎', title: '果蔬食盒', hint: '好吃的水果食物',   accent: '#FF6B6B', accentBg: '#FFEBEE' },
    vehicles: { id: 'vehicles', icon: '🚗', title: '交通驿站', hint: '车船飞机交通工具', accent: '#42A5F5', accentBg: '#E3F2FD' },
    shapes:   { id: 'shapes',   icon: '🔷', title: '图形宝格', hint: '各种有趣的图形',   accent: '#AB47BC', accentBg: '#F3E5F5' },
    numbers:  { id: 'numbers',  icon: '🔢', title: '数字算盘', hint: '1到10数字点卡',    accent: '#26A69A', accentBg: '#E0F2F1' },
    letters:  { id: 'letters',  icon: '🔤', title: '字母书格', hint: '英文字母朋友',     accent: '#5C6BC0', accentBg: '#E8EAF6' },
    life:     { id: 'life',     icon: '🌿', title: '万物百宝箱', hint: '日常用品与自然', accent: '#66BB6A', accentBg: '#E8F5E9' }
  };

  const COLOR_BINS = [
    { id: 'warm', icon: '🔴', title: '暖色宝格', hint: '红 · 橙 · 黄 · 粉', accent: '#FF7043', accentBg: '#FFF3E0' },
    { id: 'cool', icon: '🔵', title: '冷色宝格', hint: '蓝 · 绿 · 紫 · 青', accent: '#29B6F6', accentBg: '#E3F2FD' }
  ];

  const SIZE_BINS = [
    { id: 'big',   icon: '📦', title: '大木格', hint: '反转规矩：放小宝贝', accent: '#FF9F43', accentBg: '#FFF3E0' },
    { id: 'small', icon: '🧺', title: '小木格', hint: '反转规矩：放大宝贝', accent: '#48C78E', accentBg: '#E8F9F0' }
  ];

  // 视觉色彩绝对清晰无歧义的「暖色 / 冷色」索引表（用于二阶摇铃变规则）
  const WARM_IDS = new Set([
    'cat', 'duck', 'chick', 'pig', 'tiger', 'giraffe', 'bee', 'lion', 'crab', 'butterfly',
    'apple', 'banana', 'strawberry', 'orange', 'peach', 'carrot', 'corn', 'tomato', 'cherry', 'pumpkin', 'pineapple', 'cake', 'pomegranate',
    'car', 'bus', 'firetruck', 'balloon_air', 'excavator', 'scooter',
    'square', 'star', 'heart', 'moon', 'rectangle', 'hexagon', 'cross_shape',
    'red', 'yellow', 'pink', 'orange_color',
    'body_ear', 'body_nose', 'body_mouth', 'body_hand', 'body_foot', 'body_cheek', 'emo_happy', 'emo_angry', 'emo_shy', 'habit_towel', 'habit_soap',
    'flower', 'sunflower', 'mushroom', 'sun', 'fire', 'umbrella', 'house', 'ball', 'candle', 'lamp', 'bell', 'key', 'clock', 'mirror', 'drum', 'shoe', 'hat', 'chair', 'lotus', 'wheat', 'bonfire', 'volcano', 'sand', 'crown', 'gold_coin'
  ]);

  const COOL_IDS = new Set([
    'fish', 'frog', 'turtle', 'dragon', 'snake',
    'grape', 'eggplant', 'milk',
    'plane', 'boat', 'truck', 'helicopter',
    'circle', 'triangle', 'diamond', 'oval', 'pentagon', 'semicircle', 'trapezoid', 'spiral',
    'blue', 'green', 'purple',
    'body_eye', 'body_tooth', 'emo_sad', 'emo_scared', 'habit_wash', 'habit_potty', 'habit_kettle', 'habit_pillow',
    'tree', 'grass', 'leaf', 'sprout', 'mountain', 'sea', 'rain', 'snow', 'cup', 'toothbrush', 'backpack', 'tshirt', 'pine', 'willow', 'bamboo', 'clover', 'cactus', 'river', 'waterfall', 'spring', 'breeze', 'field', 'island'
  ]);

  function getCardColorGroup(card) {
    if (!card) return null;
    if (WARM_IDS.has(card.id)) return 'warm';
    if (COOL_IDS.has(card.id)) return 'cool';
    return null;
  }

  const ageProfile = BabyBox.getAgeProfile();
  const saved = storage.get(STORAGE_KEY, {});
  const ageChanged = saved.lastAge !== ageProfile.age;

  const state = {
    mode: (!ageChanged && VALID_MODES.includes(saved.mode))
      ? saved.mode
      : (ageProfile.treasureSort ? ageProfile.treasureSort.mode : 'category'),
    binCount: (saved.binCount === 3) ? 3 : 2,
    muted: !!saved.muted,
    showQuickBar: typeof saved.showQuickBar === 'boolean' ? saved.showQuickBar : true,
    activeRule: 'category', // category | color | reverse_size
    bins: [],
    queue: [],
    pointer: 0,
    switchedYet: false,
    busy: false,
    done: false
  };

  const sched = utils.createScheduler();
  SoundEngine.setMuted(state.muted);

  const rulePlaque = document.getElementById('rulePlaque');
  const ruleBellIcon = document.getElementById('ruleBellIcon');
  const rulePlaqueText = document.getElementById('rulePlaqueText');
  const progressBadge = document.getElementById('progressBadge');
  const activeCardWrap = document.getElementById('activeCardWrap');
  const activeTreasureCard = document.getElementById('activeTreasureCard');
  const activeCardCaption = document.getElementById('activeCardCaption');
  const shelvesRow = document.getElementById('shelvesRow');
  const bellOverlay = document.getElementById('bellOverlay');
  const bellTitle = document.getElementById('bellTitle');
  const bellDesc = document.getElementById('bellDesc');
  const bottomBar = document.getElementById('bottomBar');
  const nextRoundBtn = document.getElementById('nextRoundBtn');
  const quickBinsRow = document.getElementById('quickBinsRow');
  const quickBinsDivider = document.getElementById('quickBinsDivider');
  const binsSettingGroup = document.getElementById('binsSettingGroup');
  const voiceToggleBtn = document.getElementById('voiceToggleBtn');
  const quickBarToggleBtn = document.getElementById('quickBarToggleBtn');
  const newRoundBtn = document.getElementById('newRoundBtn');

  function saveSettings() {
    storage.set(STORAGE_KEY, {
      lastAge: BabyBox.getAgeLevel(),
      mode: state.mode,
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
      syncUI();
    },
    onPacksChange: () => startNewRound(),
    onQuickBarChange: (visible) => {
      state.showQuickBar = visible;
      saveSettings();
      syncUI();
    },
    onOpenSettings: () => syncUI()
  });

  // ---------------- 生成各阶段题库 ----------------
  function buildCategoryRound() {
    const allCards = BabyBox.getCards({ respectEnabledPacks: true });
    const byCat = {};
    allCards.forEach((c) => {
      if (!CATEGORY_BINS[c.category]) return;
      if (!byCat[c.category]) byCat[c.category] = [];
      byCat[c.category].push(c);
    });

    const eligibleCats = Object.keys(byCat).filter((k) => byCat[k].length >= 3);
    const chosenCats = utils.shuffle(eligibleCats).slice(0, Math.min(state.binCount, eligibleCats.length));
    const bins = chosenCats.map((cid) => CATEGORY_BINS[cid]);

    const perBin = chosenCats.length === 3 ? 2 : 3;
    const queue = [];
    chosenCats.forEach((cid) => {
      utils.shuffle(byCat[cid]).slice(0, perBin).forEach((card) => {
        queue.push({ card, size: 'normal' });
      });
    });

    return {
      bins,
      queue: utils.shuffle(queue),
      rule: 'category'
    };
  }

  function buildSwitchRound() {
    // 选出 2 个既有暖色又有冷色的清晰分类（保证前 3 张按种类分、后 3 张无缝切换按颜色分）
    const allCards = BabyBox.getCards({ respectEnabledPacks: true });
    const catStats = {};
    allCards.forEach((c) => {
      if (!CATEGORY_BINS[c.category]) return;
      const cg = getCardColorGroup(c);
      if (!cg) return;
      if (!catStats[c.category]) catStats[c.category] = { warm: [], cool: [] };
      catStats[c.category][cg].push(c);
    });

    const dualCats = Object.keys(catStats).filter(
      (k) => catStats[k].warm.length >= 2 && catStats[k].cool.length >= 2
    );
    const picked = utils.shuffle(dualCats.length >= 2 ? dualCats : ['animals', 'vehicles']).slice(0, 2);
    const catA = picked[0], catB = picked[1];

    const poolA = catStats[catA] || { warm: [], cool: [] };
    const poolB = catStats[catB] || { warm: [], cool: [] };

    const warmA = utils.shuffle(poolA.warm).slice(0, 2);
    const coolA = utils.shuffle(poolA.cool).slice(0, 2);
    const warmB = utils.shuffle(poolB.warm).slice(0, 2);
    const coolB = utils.shuffle(poolB.cool).slice(0, 2);

    // 组 6 张：前 3 张涵括 A/B 两类，后 3 张涵括暖/冷两色且跨类别
    const first3 = utils.shuffle([warmA[0], coolB[0], warmB[0]].filter(Boolean));
    const last3 = utils.shuffle([coolA[0], warmA[1] || warmB[1], coolB[1] || coolA[1]].filter(Boolean));
    const seenIds = new Set();
    const queue = [];
    first3.concat(last3).forEach((card) => {
      if (!card || seenIds.has(card.id)) return;
      seenIds.add(card.id);
      queue.push({ card, size: 'normal' });
    });

    return {
      bins: [CATEGORY_BINS[catA], CATEGORY_BINS[catB]],
      queue: queue.slice(0, 6),
      rule: 'category'
    };
  }

  function buildReverseSizeRound() {
    const allCards = BabyBox.getCards({ respectEnabledPacks: true });
    const chosen = utils.shuffle(allCards).slice(0, 6);
    const sizes = utils.shuffle(['big', 'big', 'big', 'small', 'small', 'small']);
    const queue = chosen.map((card, i) => ({ card, size: sizes[i] }));
    return {
      bins: SIZE_BINS.slice(),
      queue,
      rule: 'reverse_size'
    };
  }

  function getExpectedBinId(item) {
    if (state.activeRule === 'category') return item.card.category;
    if (state.activeRule === 'color') return getCardColorGroup(item.card);
    if (state.activeRule === 'reverse_size') {
      // 反转规则：大宝贝 -> small 木格，小宝贝 -> big 木格！
      return item.size === 'big' ? 'small' : 'big';
    }
    return null;
  }

  function renderShelves(keepTrays) {
    const oldTrays = {};
    if (keepTrays) {
      shelvesRow.querySelectorAll('.shelf-bin').forEach((el) => {
        const tray = el.querySelector('.shelf-tray');
        if (tray) oldTrays[el.dataset.binId] = tray.innerHTML;
      });
    }

    shelvesRow.innerHTML = '';
    state.bins.forEach((bin) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'shelf-bin';
      btn.dataset.binId = bin.id;
      btn.style.setProperty('--bin-accent', bin.accent);
      btn.style.setProperty('--bin-accent-bg', bin.accentBg);
      btn.innerHTML = `
        <div class="shelf-header">
          <span class="shelf-icon">${bin.icon}</span>
          <span class="shelf-title">${bin.title}</span>
        </div>
        <div class="shelf-hint">${bin.hint}</div>
        <div class="shelf-tray">${oldTrays[bin.id] || ''}</div>
      `;
      btn.addEventListener('click', () => handleSortAttempt(bin.id, btn));
      shelvesRow.appendChild(btn);
    });
  }

  function updateRulePlaque(switchedFlash) {
    if (state.activeRule === 'category') {
      ruleBellIcon.textContent = '🏮';
      rulePlaqueText.textContent = '当前规矩：按「种类」放进对应格子';
    } else if (state.activeRule === 'color') {
      ruleBellIcon.textContent = '🔔';
      rulePlaqueText.textContent = '新规矩：按「颜色」分（暖色 vs 冷色）！';
    } else {
      ruleBellIcon.textContent = '🔄';
      rulePlaqueText.textContent = '反转规矩：大宝贝进小格，小宝贝进大格！';
    }
    if (switchedFlash) {
      rulePlaque.classList.remove('is-switched');
      void rulePlaque.offsetWidth;
      rulePlaque.classList.add('is-switched');
    } else {
      rulePlaque.classList.remove('is-switched');
    }
  }

  function renderCurrentCard() {
    if (state.pointer >= state.queue.length) {
      activeCardWrap.classList.add('hidden');
      return;
    }
    const item = state.queue[state.pointer];
    const card = item.card;
    progressBadge.textContent = `${state.pointer + 1} / ${state.queue.length}`;

    activeCardWrap.classList.remove('hidden');
    activeTreasureCard.className = 'treasure-card' +
      (item.size === 'big' ? ' size-big' : (item.size === 'small' ? ' size-small' : ''));
    activeTreasureCard.style.background = card.bg;

    const sizeBadge = item.size === 'big'
      ? '<span class="size-tag-pill">大宝贝</span>'
      : (item.size === 'small' ? '<span class="size-tag-pill" style="background:#48C78E;">小宝贝</span>' : '');
    activeTreasureCard.innerHTML = `${sizeBadge}${card.svg}`;
    activeCardCaption.textContent = card.name;
  }

  function triggerBellRuleSwitch() {
    const token = sched.currentToken();
    state.busy = true;
    state.switchedYet = true;
    state.activeRule = 'color';
    state.bins = COLOR_BINS.slice();

    SoundEngine.playRuleBell();
    bellTitle.textContent = '叮当！规矩变变变！';
    bellDesc.textContent = '现在改按「颜色」分（暖色 🔴 vs 冷色 🔵）！';
    bellOverlay.classList.remove('hidden');
    chrome.setBanner('🔔 叮当！规矩变啦，现在按颜色分一分！', true);

    let s1 = false;
    SoundEngine.speak('叮当！规矩变变变，注意看新的分法哦', 'sort_rule_switch.mp3', () => {
      if (token !== sched.currentToken() || s1) return;
      s1 = true;
      renderShelves(false);
      updateRulePlaque(true);
      sched.schedule(() => {
        SoundEngine.speak('新规矩来啦，现在按颜色分一分', 'sort_rule_color.mp3', () => {
          if (token !== sched.currentToken()) return;
          bellOverlay.classList.add('hidden');
          renderCurrentCard();
          state.busy = false;
        });
      }, 280);
    });
  }

  function finishRound() {
    state.done = true;
    state.busy = false;
    activeCardWrap.classList.add('hidden');
    bottomBar.classList.remove('hidden');
    chrome.setBanner('🎉 太棒啦！多宝阁收拾得整整齐齐！', false);
    SoundEngine.playCelebration();
    Confetti.burst();
    BabyBox.emit('game:round_complete', { gameId: 'treasure-sort', mode: state.mode });
    sched.schedule(() => {
      SoundEngine.speak('太棒啦，多宝阁收拾得整整齐齐', 'sort_done.mp3');
    }, 550);
  }

  function handleSortAttempt(binId, binEl) {
    if (state.busy || state.done || state.pointer >= state.queue.length) return;
    const item = state.queue[state.pointer];
    const expected = getExpectedBinId(item);
    const token = sched.currentToken();

    if (binId === expected) {
      state.busy = true;
      binEl.classList.remove('is-hit');
      void binEl.offsetWidth;
      binEl.classList.add('is-hit');

      // 把缩小版宝贝放进多宝阁格子里
      const tray = binEl.querySelector('.shelf-tray');
      if (tray) {
        const mini = document.createElement('div');
        mini.className = 'tray-mini';
        mini.style.background = item.card.bg;
        mini.innerHTML = item.card.svg;
        tray.appendChild(mini);
      }

      SoundEngine.playSuccess();
      utils.spawnSparkles(binEl);
      chrome.setBanner(`🎉 放对啦！${item.card.name}归位啦！`, false);
      activeCardWrap.classList.add('hidden');
      state.pointer += 1;

      let sDone = false, mDone = false;
      const goNext = () => {
        if (token !== sched.currentToken() || !sDone || !mDone) return;
        if (state.pointer >= state.queue.length) {
          finishRound();
          return;
        }
        // 二阶摇铃变规则：第 3 张分完后摇铃切换成按颜色分！
        if (state.mode === 'switch' && !state.switchedYet && state.pointer === 3) {
          triggerBellRuleSwitch();
          return;
        }
        renderCurrentCard();
        state.busy = false;
        chrome.setBanner(
          state.activeRule === 'color'
            ? '继续看颜色分进暖色或冷色格吧！'
            : (state.activeRule === 'reverse_size' ? '记住反转规矩：大进小格，小进大格哦！' : '把下一个宝贝放进对应的格子吧！'),
          true
        );
      };

      sched.schedule(() => { mDone = true; goNext(); }, 780);
      SoundEngine.speak(item.card.name, `${item.card.id}.mp3`, () => { sDone = true; goNext(); });
      return;
    }

    // 分错温和提醒
    BabyBox.emit('card:mistake', { gameId: 'treasure-sort', cardId: item.card.id, name: item.card.name });
    binEl.classList.remove('is-wrong');
    void binEl.offsetWidth;
    binEl.classList.add('is-wrong');
    SoundEngine.playGentleRemind();

    const hintMsg = state.activeRule === 'color'
      ? `规矩变啦，看看${item.card.name}是什么颜色哦！`
      : (state.activeRule === 'reverse_size'
        ? '记住反转规矩：大宝贝进小木格，小宝贝进大木格哦！'
        : `再想想，${item.card.name}应该住进哪个格子呀？`);
    chrome.setBanner(hintMsg, true);
    SoundEngine.speak(`这是${item.card.name}哦`, `this_${item.card.id}.mp3`);
  }

  // ---------------- 中央宝贝卡拖拽入格支持 ----------------
  (function bindCardDrag() {
    let dragging = false;
    let moved = false;
    let sx = 0, sy = 0;
    let ghost = null;

    function findBinAt(x, y) {
      const bins = Array.from(shelvesRow.querySelectorAll('.shelf-bin'));
      for (const b of bins) {
        const r = b.getBoundingClientRect();
        if (x >= r.left - 16 && x <= r.right + 16 && y >= r.top - 16 && y <= r.bottom + 16) {
          return b;
        }
      }
      return null;
    }

    function clearHot() {
      shelvesRow.querySelectorAll('.shelf-bin').forEach((b) => b.classList.remove('is-hot'));
    }

    function cleanup() {
      if (ghost) { ghost.remove(); ghost = null; }
      activeTreasureCard.classList.remove('is-dragging');
      clearHot();
      dragging = false;
    }

    activeTreasureCard.addEventListener('pointerdown', (e) => {
      if (state.busy || state.done || state.pointer >= state.queue.length) return;
      dragging = true;
      moved = false;
      sx = e.clientX;
      sy = e.clientY;
      try { activeTreasureCard.setPointerCapture(e.pointerId); } catch (_) {}
    });

    activeTreasureCard.addEventListener('pointermove', (e) => {
      if (!dragging) return;
      if (!moved && Math.hypot(e.clientX - sx, e.clientY - sy) > 12) {
        moved = true;
        const item = state.queue[state.pointer];
        const rect = activeTreasureCard.getBoundingClientRect();
        activeTreasureCard.classList.add('is-dragging');
        ghost = document.createElement('div');
        ghost.className = 'sort-drag-ghost';
        ghost.style.width = rect.width + 'px';
        ghost.style.height = rect.height + 'px';
        ghost.style.background = item.card.bg;
        ghost.innerHTML = item.card.svg;
        document.body.appendChild(ghost);
      }
      if (ghost) {
        ghost.style.left = e.clientX + 'px';
        ghost.style.top = e.clientY + 'px';
        clearHot();
        const hit = findBinAt(e.clientX, e.clientY);
        if (hit) hit.classList.add('is-hot');
      }
    });

    activeTreasureCard.addEventListener('pointerup', (e) => {
      if (!dragging) return;
      const hit = moved ? findBinAt(e.clientX, e.clientY) : null;
      const wasTap = !moved;
      cleanup();
      if (hit) {
        handleSortAttempt(hit.dataset.binId, hit);
      } else if (wasTap && state.pointer < state.queue.length) {
        const item = state.queue[state.pointer];
        SoundEngine.playPop();
        SoundEngine.speak(item.card.speech || item.card.name, `intro_${item.card.id}.mp3`);
      }
    });

    activeTreasureCard.addEventListener('pointercancel', cleanup);
  })();

  function startNewRound() {
    sched.nextToken();
    SoundEngine.stopSpeech();
    bellOverlay.classList.add('hidden');
    bottomBar.classList.add('hidden');

    let data;
    if (state.mode === 'switch') data = buildSwitchRound();
    else if (state.mode === 'reverse') data = buildReverseSizeRound();
    else data = buildCategoryRound();

    state.bins = data.bins;
    state.queue = data.queue;
    state.activeRule = data.rule;
    state.pointer = 0;
    state.switchedYet = false;
    state.busy = false;
    state.done = false;

    renderShelves(false);
    updateRulePlaque(false);
    renderCurrentCard();
    syncUI();

    if (state.mode === 'reverse') {
      chrome.setBanner('🔄 反转挑战！大宝贝进小格，小宝贝进大格！', true);
      SoundEngine.speak('反转挑战来啦，大宝贝进小格，小宝贝进大格', 'sort_rule_reverse.mp3');
    } else {
      chrome.setBanner('🏮 多宝阁整理时间到，把宝贝送回对应的格子吧！', true);
      SoundEngine.speak('多宝阁整理时间到，把宝贝送回对应的格子吧', 'sort_start_cat.mp3');
    }
  }

  if (chrome.bannerEl) {
    chrome.bannerEl.addEventListener('click', () => {
      if (state.done || state.busy) return;
      SoundEngine.playPop();
      if (state.activeRule === 'color') {
        SoundEngine.speak('新规矩来啦，现在按颜色分一分', 'sort_rule_color.mp3');
      } else if (state.activeRule === 'reverse_size') {
        SoundEngine.speak('反转挑战来啦，大宝贝进小格，小宝贝进大格', 'sort_rule_reverse.mp3');
      } else {
        SoundEngine.speak('多宝阁整理时间到，把宝贝送回对应的格子吧', 'sort_start_cat.mp3');
      }
    });
  }

  nextRoundBtn.addEventListener('click', () => {
    SoundEngine.playPop();
    startNewRound();
  });

  function syncUI() {
    chrome.setQuickBarVisible(state.showQuickBar);
    chrome.syncVoiceIcon(state.muted);
    chrome.setSettingsBadge(`⚙️ ${BabyBox.getAgeProfile().short}`);

    const showBinsOpt = state.mode === 'category';
    if (quickBinsRow) quickBinsRow.classList.toggle('hidden', !showBinsOpt);
    if (quickBinsDivider) quickBinsDivider.classList.toggle('hidden', !showBinsOpt);
    if (binsSettingGroup) binsSettingGroup.classList.toggle('hidden', !showBinsOpt);

    document.querySelectorAll('#quickModeRow .q-chip, #modeChips .chip-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.mode === state.mode);
    });
    document.querySelectorAll('#quickBinsRow .q-chip, #binsChips .chip-btn').forEach((btn) => {
      btn.classList.toggle('active', Number(btn.dataset.bins) === state.binCount);
    });
    voiceToggleBtn.classList.toggle('active', !state.muted);
    voiceToggleBtn.textContent = state.muted ? '语音与音效：关' : '语音与音效：开';
    quickBarToggleBtn.classList.toggle('active', state.showQuickBar);
    quickBarToggleBtn.textContent = state.showQuickBar ? '顶部快捷栏：显示' : '顶部快捷栏：隐藏';
  }

  document.querySelectorAll('#quickModeRow .q-chip, #modeChips .chip-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      SoundEngine.playPop();
      state.mode = btn.dataset.mode;
      saveSettings();
      startNewRound();
    });
  });

  document.querySelectorAll('#quickBinsRow .q-chip, #binsChips .chip-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      SoundEngine.playPop();
      state.binCount = Number(btn.dataset.bins);
      saveSettings();
      startNewRound();
    });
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

  newRoundBtn.addEventListener('click', () => {
    chrome.closeSettings();
    startNewRound();
  });

  startNewRound();
})();
