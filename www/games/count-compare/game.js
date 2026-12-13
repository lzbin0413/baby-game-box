/**
 * 玩法插件 10 · 小碗数数乐（基于 BabyBox Harness v2.9）
 * 专为 2.5~3.5 岁黄金数感期打造：
 * 1. 按数喂小动物（1~3 / 1~5）：逐个点击食物进小碗，同步播报「1、2、3」，凑够数量小动物开心吃掉！
 * 2. 直观比一比（大/小、高/矮、长/短、多/少）：清晰双卡视觉对比，建立 3 岁核心量感概念。
 * 3. 数一数找数字（1~5 数物对应）：点实物可逐个点数，再选对应数字点卡。
 */
(function () {
  const { storage, utils, ui } = window.BabyBox;
  const STORAGE_KEY = 'baby_count_compare_v1';
  const CN_NUM = ['', '一', '二', '三', '四', '五'];

  const FOODS = {"carrot": "<svg viewBox=\"0 0 100 100\"><path d=\"M50,24 C42,10 34,14 42,26 M50,24 C50,8 56,8 54,25 M50,24 C60,12 68,16 58,26\" fill=\"none\" stroke=\"#43A047\" stroke-width=\"6\" stroke-linecap=\"round\"/><path d=\"M32,32 Q50,22 68,32 L54,88 Q50,94 46,88 Z\" fill=\"#FF7043\" stroke=\"#D84315\" stroke-width=\"3.5\" stroke-linejoin=\"round\"/><line x1=\"40\" y1=\"48\" x2=\"54\" y2=\"48\" stroke=\"#FFE0B2\" stroke-width=\"3.5\" stroke-linecap=\"round\"/><line x1=\"44\" y1=\"64\" x2=\"55\" y2=\"64\" stroke=\"#FFE0B2\" stroke-width=\"3.5\" stroke-linecap=\"round\"/></svg>", "fish": "<svg viewBox=\"0 0 100 100\"><polygon points=\"28,50 10,32 14,50 10,68\" fill=\"#42A5F5\" stroke=\"#1565C0\" stroke-width=\"3\" stroke-linejoin=\"round\"/><ellipse cx=\"56\" cy=\"50\" rx=\"30\" ry=\"22\" fill=\"#4FC3F7\" stroke=\"#1565C0\" stroke-width=\"3.5\"/><circle cx=\"70\" cy=\"44\" r=\"4.5\" fill=\"#FFFFFF\"/><circle cx=\"71\" cy=\"44\" r=\"2.2\" fill=\"#1A237E\"/><path d=\"M46,38 Q56,50 46,62\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"3.5\" stroke-linecap=\"round\"/></svg>", "banana": "<svg viewBox=\"0 0 100 100\"><path d=\"M24,68 C34,82 68,78 82,46 C86,36 82,22 76,18 C76,34 62,56 32,58 C24,58 20,62 24,68 Z\" fill=\"#FFD54F\" stroke=\"#F57F17\" stroke-width=\"4\" stroke-linejoin=\"round\"/><rect x=\"73\" y=\"14\" width=\"7\" height=\"9\" rx=\"2\" fill=\"#8D6E63\" transform=\"rotate(20 76 18)\"/></svg>", "apple": "<svg viewBox=\"0 0 100 100\"><path d=\"M50,24 Q58,10 68,14 Q62,24 50,24 Z\" fill=\"#66BB6A\" stroke=\"#2E7D32\" stroke-width=\"2.5\"/><line x1=\"50\" y1=\"26\" x2=\"50\" y2=\"14\" stroke=\"#6D4C41\" stroke-width=\"4.5\" stroke-linecap=\"round\"/><path d=\"M50,28 C34,20 16,34 18,56 C20,76 36,88 50,84 C64,88 80,76 82,56 C84,34 66,20 50,28 Z\" fill=\"#FF5252\" stroke=\"#C62828\" stroke-width=\"3.5\"/><ellipse cx=\"34\" cy=\"44\" rx=\"5\" ry=\"9\" fill=\"#FFFFFF\" opacity=\"0.45\" transform=\"rotate(-18 34 44)\"/></svg>", "strawberry": "<svg viewBox=\"0 0 100 100\"><path d=\"M32,30 L50,18 L68,30 L58,34 L50,26 L42,34 Z\" fill=\"#66BB6A\" stroke=\"#2E7D32\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><path d=\"M26,38 C26,28 74,28 74,38 C74,64 58,86 50,88 C42,86 26,64 26,38 Z\" fill=\"#FF5277\" stroke=\"#C2185B\" stroke-width=\"3.5\"/><circle cx=\"40\" cy=\"48\" r=\"2.6\" fill=\"#FFF59D\"/><circle cx=\"58\" cy=\"48\" r=\"2.6\" fill=\"#FFF59D\"/><circle cx=\"49\" cy=\"60\" r=\"2.6\" fill=\"#FFF59D\"/><circle cx=\"42\" cy=\"70\" r=\"2.6\" fill=\"#FFF59D\"/><circle cx=\"56\" cy=\"70\" r=\"2.6\" fill=\"#FFF59D\"/></svg>"};
  const ANIMALS = {"rabbit": "<svg viewBox=\"0 0 120 120\"><ellipse cx=\"44\" cy=\"30\" rx=\"10\" ry=\"24\" fill=\"#FFFFFF\" stroke=\"#BCAAA4\" stroke-width=\"3.5\" transform=\"rotate(-8 44 30)\"/><ellipse cx=\"76\" cy=\"30\" rx=\"10\" ry=\"24\" fill=\"#FFFFFF\" stroke=\"#BCAAA4\" stroke-width=\"3.5\" transform=\"rotate(8 76 30)\"/><ellipse cx=\"44\" cy=\"32\" rx=\"5\" ry=\"15\" fill=\"#FFCDD2\" transform=\"rotate(-8 44 32)\"/><ellipse cx=\"76\" cy=\"32\" rx=\"5\" ry=\"15\" fill=\"#FFCDD2\" transform=\"rotate(8 76 32)\"/><circle cx=\"60\" cy=\"74\" r=\"34\" fill=\"#FFFFFF\" stroke=\"#BCAAA4\" stroke-width=\"3.5\"/><circle cx=\"48\" cy=\"68\" r=\"4\" fill=\"#3E2723\"/><circle cx=\"72\" cy=\"68\" r=\"4\" fill=\"#3E2723\"/><ellipse cx=\"60\" cy=\"76\" rx=\"5\" ry=\"3.5\" fill=\"#FF80AB\"/><path d=\"M54,84 Q60,90 66,84\" fill=\"none\" stroke=\"#8D6E63\" stroke-width=\"3\" stroke-linecap=\"round\"/></svg>", "cat": "<svg viewBox=\"0 0 120 120\"><polygon points=\"26,56 32,20 54,40\" fill=\"#FFB74D\" stroke=\"#E65100\" stroke-width=\"3.5\" stroke-linejoin=\"round\"/><polygon points=\"94,56 88,20 66,40\" fill=\"#FFB74D\" stroke=\"#E65100\" stroke-width=\"3.5\" stroke-linejoin=\"round\"/><circle cx=\"60\" cy=\"68\" r=\"36\" fill=\"#FFCC80\" stroke=\"#E65100\" stroke-width=\"3.5\"/><circle cx=\"46\" cy=\"64\" r=\"4.5\" fill=\"#3E2723\"/><circle cx=\"74\" cy=\"64\" r=\"4.5\" fill=\"#3E2723\"/><polygon points=\"56,72 64,72 60,77\" fill=\"#FF7043\"/><path d=\"M52,82 Q60,88 68,82\" fill=\"none\" stroke=\"#5D4037\" stroke-width=\"3\" stroke-linecap=\"round\"/></svg>", "monkey": "<svg viewBox=\"0 0 120 120\"><circle cx=\"24\" cy=\"64\" r=\"14\" fill=\"#A16B47\" stroke=\"#5D4037\" stroke-width=\"3.5\"/><circle cx=\"96\" cy=\"64\" r=\"14\" fill=\"#A16B47\" stroke=\"#5D4037\" stroke-width=\"3.5\"/><circle cx=\"60\" cy=\"64\" r=\"36\" fill=\"#A16B47\" stroke=\"#5D4037\" stroke-width=\"3.5\"/><ellipse cx=\"60\" cy=\"72\" rx=\"26\" ry=\"22\" fill=\"#FFE0B2\"/><circle cx=\"48\" cy=\"60\" r=\"4.2\" fill=\"#3E2723\"/><circle cx=\"72\" cy=\"60\" r=\"4.2\" fill=\"#3E2723\"/><path d=\"M48,78 Q60,88 72,78\" fill=\"none\" stroke=\"#5D4037\" stroke-width=\"3.5\" stroke-linecap=\"round\"/></svg>", "bear": "<svg viewBox=\"0 0 120 120\"><circle cx=\"32\" cy=\"34\" r=\"14\" fill=\"#8D6E63\" stroke=\"#5D4037\" stroke-width=\"3.5\"/><circle cx=\"88\" cy=\"34\" r=\"14\" fill=\"#8D6E63\" stroke=\"#5D4037\" stroke-width=\"3.5\"/><circle cx=\"60\" cy=\"68\" r=\"36\" fill=\"#A1887F\" stroke=\"#5D4037\" stroke-width=\"3.5\"/><ellipse cx=\"60\" cy=\"76\" rx=\"18\" ry=\"14\" fill=\"#FFE0B2\"/><circle cx=\"47\" cy=\"60\" r=\"4.2\" fill=\"#3E2723\"/><circle cx=\"73\" cy=\"60\" r=\"4.2\" fill=\"#3E2723\"/><ellipse cx=\"60\" cy=\"72\" rx=\"6\" ry=\"4.5\" fill=\"#3E2723\"/><path d=\"M53,82 Q60,87 67,82\" fill=\"none\" stroke=\"#5D4037\" stroke-width=\"3\" stroke-linecap=\"round\"/></svg>"};

  const FEED_RECIPES = [
    { animal: 'rabbit', animalName: '小白兔', food: 'carrot',     foodName: '胡萝卜', unit: '根' },
    { animal: 'cat',    animalName: '小花猫', food: 'fish',       foodName: '小鱼',   unit: '条' },
    { animal: 'monkey', animalName: '小猴子', food: 'banana',     foodName: '香蕉',   unit: '根' },
    { animal: 'bear',   animalName: '小棕熊', food: 'apple',      foodName: '红苹果', unit: '个' },
    { animal: 'bear',   animalName: '小棕熊', food: 'strawberry', foodName: '大草莓', unit: '颗' }
  ];

  // 4 类直观量感对比题库（大小 / 高矮 / 长短 / 多少）
  const COMPARE_BANK = [
    {
      id: 'big_apple', q: '哪一个苹果更大呀？', audio: 'cmp_big.mp3',
      winText: '大苹果', loseText: '小苹果',
      winSvg: '<svg viewBox="0 0 160 160"><path d="M80,32 Q94,14 108,20 Q98,34 80,32 Z" fill="#66BB6A"/><line x1="80" y1="36" x2="80" y2="18" stroke="#6D4C41" stroke-width="6" stroke-linecap="round"/><path d="M80,38 C52,24 22,48 26,86 C30,122 56,142 80,136 C104,142 130,122 134,86 C138,48 108,24 80,38 Z" fill="#FF5252" stroke="#C62828" stroke-width="5"/></svg>',
      loseSvg: '<svg viewBox="0 0 160 160"><path d="M80,68 Q87,58 94,61 Q89,68 80,68 Z" fill="#66BB6A"/><line x1="80" y1="70" x2="80" y2="60" stroke="#6D4C41" stroke-width="4" stroke-linecap="round"/><path d="M80,72 C66,65 52,76 54,94 C56,112 68,122 80,119 C92,122 104,112 106,94 C108,76 94,65 80,72 Z" fill="#FF5252" stroke="#C62828" stroke-width="3.5"/></svg>'
    },
    {
      id: 'small_ball', q: '哪一个皮球更小呀？', audio: 'cmp_small.mp3',
      winText: '小皮球', loseText: '大皮球',
      winSvg: '<svg viewBox="0 0 160 160"><circle cx="80" cy="96" r="24" fill="#4FC3F7" stroke="#0288D1" stroke-width="4"/><path d="M56,96 Q80,82 104,96" fill="none" stroke="#FFF59D" stroke-width="4"/></svg>',
      loseSvg: '<svg viewBox="0 0 160 160"><circle cx="80" cy="80" r="56" fill="#4FC3F7" stroke="#0288D1" stroke-width="5"/><path d="M24,80 Q80,48 136,80" fill="none" stroke="#FFF59D" stroke-width="7"/></svg>'
    },
    {
      id: 'tall_tree', q: '哪一棵大树更高呀？', audio: 'cmp_tall.mp3',
      winText: '高大树', loseText: '矮小树',
      winSvg: '<svg viewBox="0 0 160 160"><rect x="70" y="64" width="20" height="80" rx="5" fill="#8D6E63" stroke="#5D4037" stroke-width="3.5"/><circle cx="80" cy="46" r="32" fill="#66BB6A" stroke="#2E7D32" stroke-width="4"/><circle cx="56" cy="60" r="22" fill="#81C784" stroke="#2E7D32" stroke-width="3.5"/><circle cx="104" cy="60" r="22" fill="#81C784" stroke="#2E7D32" stroke-width="3.5"/></svg>',
      loseSvg: '<svg viewBox="0 0 160 160"><rect x="74" y="114" width="12" height="30" rx="4" fill="#8D6E63" stroke="#5D4037" stroke-width="3"/><circle cx="80" cy="102" r="22" fill="#66BB6A" stroke="#2E7D32" stroke-width="3.5"/></svg>'
    },
    {
      id: 'short_tower', q: '哪一座积木塔更矮呀？', audio: 'cmp_short.mp3',
      winText: '矮积木塔', loseText: '高积木塔',
      winSvg: '<svg viewBox="0 0 160 160"><rect x="52" y="112" width="56" height="32" rx="6" fill="#FFB74D" stroke="#E65100" stroke-width="4"/><polygon points="52,112 80,86 108,112" fill="#FF7043" stroke="#D84315" stroke-width="4" stroke-linejoin="round"/></svg>',
      loseSvg: '<svg viewBox="0 0 160 160"><rect x="52" y="114" width="56" height="30" rx="6" fill="#42A5F5" stroke="#1565C0" stroke-width="4"/><rect x="52" y="84" width="56" height="30" rx="6" fill="#66BB6A" stroke="#2E7D32" stroke-width="4"/><rect x="52" y="54" width="56" height="30" rx="6" fill="#FFB74D" stroke="#E65100" stroke-width="4"/><polygon points="52,54 80,22 108,54" fill="#FF7043" stroke="#D84315" stroke-width="4" stroke-linejoin="round"/></svg>'
    },
    {
      id: 'long_pencil', q: '哪一支铅笔更长呀？', audio: 'cmp_long.mp3',
      winText: '长铅笔', loseText: '短铅笔',
      winSvg: '<svg viewBox="0 0 160 160"><rect x="16" y="66" width="106" height="28" rx="4" fill="#FFD54F" stroke="#E67E22" stroke-width="4"/><polygon points="122,66 148,80 122,94" fill="#FFE0B2" stroke="#8D6E63" stroke-width="3.5" stroke-linejoin="round"/><polygon points="138,75 148,80 138,85" fill="#3E2723"/><rect x="12" y="66" width="14" height="28" rx="4" fill="#FF80AB" stroke="#C2185B" stroke-width="3.5"/></svg>',
      loseSvg: '<svg viewBox="0 0 160 160"><rect x="52" y="66" width="44" height="28" rx="4" fill="#FFD54F" stroke="#E67E22" stroke-width="4"/><polygon points="96,66 118,80 96,94" fill="#FFE0B2" stroke="#8D6E63" stroke-width="3.5" stroke-linejoin="round"/><polygon points="109,75 118,80 109,85" fill="#3E2723"/><rect x="46" y="66" width="14" height="28" rx="4" fill="#FF80AB" stroke="#C2185B" stroke-width="3.5"/></svg>'
    },
    {
      id: 'more_stars', q: '哪一边的小星星更多呀？', audio: 'cmp_more.mp3',
      winText: '更多 (4颗)', loseText: '更少 (1颗)',
      winSvg: '<svg viewBox="0 0 160 160"><g fill="#FFD54F" stroke="#F57F17" stroke-width="3" stroke-linejoin="round"><polygon points="48,24 54,40 70,42 58,52 61,68 48,60 35,68 38,52 26,42 42,40"/><polygon points="112,24 118,40 134,42 122,52 125,68 112,60 99,68 102,52 90,42 106,40"/><polygon points="48,86 54,102 70,104 58,114 61,130 48,122 35,130 38,114 26,104 42,102"/><polygon points="112,86 118,102 134,104 122,114 125,130 112,122 99,130 102,114 90,104 106,102"/></g></svg>',
      loseSvg: '<svg viewBox="0 0 160 160"><polygon points="80,52 88,72 110,75 94,88 98,110 80,99 62,110 66,88 50,75 72,72" fill="#FFD54F" stroke="#F57F17" stroke-width="3.5" stroke-linejoin="round"/></svg>'
    }
  ];

  const ageProfile = BabyBox.getAgeProfile();
  const saved = storage.get(STORAGE_KEY, {});
  const ageChanged = saved.lastAge !== ageProfile.age;

  const state = {
    mode: ['feed', 'compare', 'match'].includes(saved.mode) ? saved.mode : 'feed',
    maxNum: (!ageChanged && [3, 5].includes(saved.maxNum))
      ? saved.maxNum
      : (ageProfile.age <= 2 ? 3 : 5),
    autoNext: typeof saved.autoNext === 'boolean' ? saved.autoNext : true,
    muted: !!saved.muted,
    showQuickBar: saved.qbV296 ? !!saved.showQuickBar : false,
    targetNum: 3,
    fedCount: 0,
    recipe: null,
    cmpItem: null,
    lastCmpId: null,
    matchFood: 'apple',
    solved: false,
    busy: false
  };

  const sched = utils.createScheduler();
  SoundEngine.setMuted(state.muted);

  const feedStage = document.getElementById('feedStage');
  const compareStage = document.getElementById('compareStage');
  const matchStage = document.getElementById('matchStage');
  const animalCard = document.getElementById('animalCard');
  const animalSvgBox = document.getElementById('animalSvgBox');
  const animalNeedBadge = document.getElementById('animalNeedBadge');
  const bowlItems = document.getElementById('bowlItems');
  const bowlCountPill = document.getElementById('bowlCountPill');
  const foodTray = document.getElementById('foodTray');
  const compareCardsRow = document.getElementById('compareCardsRow');
  const plateItems = document.getElementById('plateItems');
  const numChoicesRow = document.getElementById('numChoicesRow');
  const bottomBar = document.getElementById('bottomBar');
  const nextBtn = document.getElementById('nextBtn');
  const quickMaxRow = document.getElementById('quickMaxRow');
  const quickMaxDivider = document.getElementById('quickMaxDivider');
  const maxSettingGroup = document.getElementById('maxSettingGroup');
  const autoNextToggleBtn = document.getElementById('autoNextToggleBtn');
  const voiceToggleBtn = document.getElementById('voiceToggleBtn');
  const quickBarToggleBtn = document.getElementById('quickBarToggleBtn');

  function saveSettings() {
    storage.set(STORAGE_KEY, {
      lastAge: BabyBox.getAgeLevel(),
      mode: state.mode,
      maxNum: state.maxNum,
      autoNext: state.autoNext,
      muted: state.muted,
      showQuickBar: state.showQuickBar,
      qbV296: true
    });
  }

  const chrome = ui.mountGameChrome({
    gameId: 'count-compare',
    rootPrefix: '../../',
    onBeforeExit: () => sched.nextToken(),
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

  function completeRoundWithSpeech(text, audioFile, sparkleTarget) {
    const token = sched.currentToken();
    state.solved = true;
    state.busy = true;
    SoundEngine.playCelebration();
    if (sparkleTarget) utils.spawnSparkles(sparkleTarget);
    Confetti.burst();
    BabyBox.emit('game:round_complete', { gameId: 'count-compare', mode: state.mode });

    let sDone = false, mDone = false;
    const go = () => {
      if (token !== sched.currentToken() || !sDone || !mDone) return;
      if (state.autoNext) {
        sched.schedule(() => startRound(), 720);
      } else {
        state.busy = false;
        bottomBar.classList.remove('hidden');
      }
    };
    sched.schedule(() => { mDone = true; go(); }, 1200);
    SoundEngine.speak(text, audioFile, () => { sDone = true; go(); });
  }

  // ==================== 模式 1：按数喂小动物 ====================
  function renderVisualNeedSlots() {
    if (!state.recipe) return;
    let icons = '';
    for (let i = 0; i < state.targetNum; i++) {
      const lit = i < state.fedCount ? ' is-lit' : '';
      icons += `<span class="need-mini-food${lit}">${FOODS[state.recipe.food]}</span>`;
    }
    animalNeedBadge.innerHTML = `<span class="need-slots-wrap">${icons}</span><span class="need-num-pill">${state.targetNum}</span>`;
  }

  function renderVisualBowlCount() {
    let dots = '';
    for (let i = 0; i < state.targetNum; i++) {
      dots += `<span class="bowl-dot-pip${i < state.fedCount ? ' lit' : ''}"></span>`;
    }
    bowlCountPill.innerHTML = `<span class="bowl-dots-row">${dots}</span><span class="bowl-num-strong">${state.fedCount}</span>`;
  }

  function startFeedRound() {
    feedStage.classList.remove('hidden');
    compareStage.classList.add('hidden');
    matchStage.classList.add('hidden');

    const recipe = utils.shuffle(FEED_RECIPES)[0];
    const target = 1 + Math.floor(Math.random() * state.maxNum);
    state.recipe = recipe;
    state.targetNum = target;
    state.fedCount = 0;

    animalCard.classList.remove('is-happy');
    animalSvgBox.innerHTML = ANIMALS[recipe.animal];
    renderVisualNeedSlots();
    bowlItems.innerHTML = '';
    renderVisualBowlCount();

    // 托盘放置比目标略多的食物（最多 6 个），让宝宝真正学会「数够就停」
    const trayCount = Math.min(6, Math.max(target + 2, state.maxNum));
    foodTray.innerHTML = '';
    for (let i = 0; i < trayCount; i++) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'food-btn';
      btn.innerHTML = FOODS[recipe.food];
      btn.addEventListener('click', () => handleFeedTap(btn));
      foodTray.appendChild(btn);
    }

    const qText = `请给${recipe.animalName}喂 ${target} ${recipe.unit}${recipe.foodName}吧！`;
    chrome.setBanner(`🥕 ${qText}`, true);
    SoundEngine.speak(`请给${recipe.animalName}喂${CN_NUM[target]}${recipe.unit}${recipe.foodName}`, `feed_${target}.mp3`);
  }

  function handleFeedTap(btn) {
    if (state.busy || state.solved || btn.classList.contains('is-picked')) return;
    btn.classList.add('is-picked');
    state.fedCount += 1;

    const item = document.createElement('div');
    item.className = 'bowl-food-item';
    item.innerHTML = FOODS[state.recipe.food];
    bowlItems.appendChild(item);
    renderVisualNeedSlots();
    renderVisualBowlCount();

    SoundEngine.playPop();
    utils.spawnSparkles(bowlCountPill);

    if (state.fedCount < state.targetNum) {
      chrome.setBanner(`数一数：${state.fedCount}！还需要再放 ${state.targetNum - state.fedCount} 个哦`, true);
      SoundEngine.speak(CN_NUM[state.fedCount], `num_${state.fedCount}.mp3`);
      return;
    }

    animalCard.classList.add('is-happy');
    chrome.setBanner(`🎉 刚好 ${state.targetNum} ${state.recipe.unit}！${state.recipe.animalName}吃得好开心！`, false);
    completeRoundWithSpeech(
      `太棒啦，刚好${CN_NUM[state.targetNum]}个，${state.recipe.animalName}吃得好开心`,
      'count_pass.mp3',
      animalCard
    );
  }

  // ==================== 模式 2：大小/高矮/长短/多少比较 ====================
  function startCompareRound() {
    feedStage.classList.add('hidden');
    compareStage.classList.remove('hidden');
    matchStage.classList.add('hidden');

    const fresh = COMPARE_BANK.filter((x) => x.id !== state.lastCmpId);
    const item = utils.shuffle(fresh.length ? fresh : COMPARE_BANK)[0];
    state.cmpItem = item;
    state.lastCmpId = item.id;

    const pair = utils.shuffle([
      { isWin: true, svg: item.winSvg, tag: item.winText },
      { isWin: false, svg: item.loseSvg, tag: item.loseText }
    ]);

    compareCardsRow.innerHTML = '';
    pair.forEach((opt) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'compare-card';
      btn.innerHTML = `${opt.svg}<span class="compare-sub-tag">${opt.tag}</span>`;
      btn.addEventListener('click', () => handleCompareTap(opt, btn));
      compareCardsRow.appendChild(btn);
    });

    chrome.setBanner(`🔍 ${item.q}`, true);
    SoundEngine.speak(item.q, item.audio);
  }

  function handleCompareTap(opt, btn) {
    if (state.busy || state.solved) return;
    if (opt.isWin) {
      btn.classList.add('is-correct');
      chrome.setBanner(`🎉 答对啦！这就是${opt.tag}！`, false);
      completeRoundWithSpeech(`答对啦，这就是${opt.tag}`, 'count_pass.mp3', btn);
      return;
    }
    btn.classList.remove('is-wrong');
    void btn.offsetWidth;
    btn.classList.add('is-wrong');
    SoundEngine.playGentleRemind();
    chrome.setBanner(`这是${opt.tag}哦，再比一比另一个吧！`, true);
    SoundEngine.speak('再仔细比一比哦', 'count_retry.mp3');
  }

  // ==================== 模式 3：数一数找数字 ====================
  function startMatchRound() {
    feedStage.classList.add('hidden');
    compareStage.classList.add('hidden');
    matchStage.classList.remove('hidden');

    const target = 1 + Math.floor(Math.random() * state.maxNum);
    const foodKeys = Object.keys(FOODS);
    const foodKey = utils.shuffle(foodKeys)[0];
    state.targetNum = target;
    state.matchFood = foodKey;

    plateItems.innerHTML = '';
    let tappedOrder = 0;
    for (let i = 0; i < target; i++) {
      const pBtn = document.createElement('button');
      pBtn.type = 'button';
      pBtn.className = 'plate-item-btn';
      pBtn.innerHTML = FOODS[foodKey];
      pBtn.addEventListener('click', () => {
        tappedOrder = (tappedOrder % target) + 1;
        pBtn.classList.add('is-counted');
        SoundEngine.playPop();
        utils.spawnSparkles(pBtn);
        SoundEngine.speak(CN_NUM[tappedOrder], `num_${tappedOrder}.mp3`);
        setTimeout(() => pBtn.classList.remove('is-counted'), 300);
      });
      plateItems.appendChild(pBtn);
    }

    // 生成 3 个不重复数字备选卡
    const allNums = [];
    for (let n = 1; n <= state.maxNum; n++) allNums.push(n);
    const others = utils.shuffle(allNums.filter((n) => n !== target)).slice(0, 2);
    const choices = utils.shuffle([target].concat(others));

    numChoicesRow.innerHTML = '';
    choices.forEach((n) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'num-card';
      let dotsHtml = '';
      for (let d = 0; d < n; d++) dotsHtml += '<span class="num-dot"></span>';
      btn.innerHTML = `<span class="num-big">${n}</span><div class="num-dots">${dotsHtml}</div>`;
      btn.addEventListener('click', () => handleMatchTap(n, btn));
      numChoicesRow.appendChild(btn);
    });

    chrome.setBanner('🔢 点一点盘子数一数有几个，再选下面的数字朋友吧！', true);
    SoundEngine.speak('数一数盘子里有几个，找找下面的数字朋友吧', 'count_match_q.mp3');
  }

  function handleMatchTap(num, btn) {
    if (state.busy || state.solved) return;
    if (num === state.targetNum) {
      btn.classList.add('is-correct');
      chrome.setBanner(`🎉 数对啦！盘子里正好有 ${num} 个！`, false);
      completeRoundWithSpeech(`数对啦，正好是数字${CN_NUM[num]}`, `num_${num}.mp3`, btn);
      return;
    }
    btn.classList.remove('is-wrong');
    void btn.offsetWidth;
    btn.classList.add('is-wrong');
    SoundEngine.playGentleRemind();
    chrome.setBanner(`这是数字 ${num} 哦，再点盘子重新数一数吧！`, true);
    SoundEngine.speak('再仔细数一数哦', 'count_retry.mp3');
  }

  function startRound() {
    sched.nextToken();
    SoundEngine.stopSpeech();
    state.solved = false;
    state.busy = false;
    bottomBar.classList.add('hidden');
    syncUI();

    if (state.mode === 'compare') startCompareRound();
    else if (state.mode === 'match') startMatchRound();
    else startFeedRound();
  }

  if (chrome.bannerEl) {
    chrome.bannerEl.addEventListener('click', () => {
      if (state.busy || state.solved) return;
      SoundEngine.playPop();
      if (state.mode === 'compare' && state.cmpItem) {
        SoundEngine.speak(state.cmpItem.q, state.cmpItem.audio);
      } else if (state.mode === 'match') {
        SoundEngine.speak('数一数盘子里有几个，找找下面的数字朋友吧', 'count_match_q.mp3');
      } else if (state.recipe) {
        SoundEngine.speak(
          `请给${state.recipe.animalName}喂${CN_NUM[state.targetNum]}${state.recipe.unit}${state.recipe.foodName}`,
          `feed_${state.targetNum}.mp3`
        );
      }
    });
  }

  nextBtn.addEventListener('click', () => {
    SoundEngine.playPop();
    startRound();
  });

  function syncUI() {
    chrome.setQuickBarVisible(state.showQuickBar);
    chrome.syncVoiceIcon(state.muted);
    chrome.setSettingsBadge(`⚙️ ${BabyBox.getAgeProfile().short}`);

    const showMax = state.mode !== 'compare';
    if (quickMaxRow) quickMaxRow.classList.toggle('hidden', !showMax);
    if (quickMaxDivider) quickMaxDivider.classList.toggle('hidden', !showMax);
    if (maxSettingGroup) maxSettingGroup.classList.toggle('hidden', !showMax);

    document.querySelectorAll('#quickModeRow .q-chip, #modeChips .chip-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.mode === state.mode);
    });
    document.querySelectorAll('#quickMaxRow .q-chip, #maxChips .chip-btn').forEach((btn) => {
      btn.classList.toggle('active', Number(btn.dataset.max) === state.maxNum);
    });
    autoNextToggleBtn.classList.toggle('active', state.autoNext);
    autoNextToggleBtn.textContent = state.autoNext ? '答对自动下一题：开' : '答对自动下一题：关';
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
      startRound();
    });
  });

  document.querySelectorAll('#quickMaxRow .q-chip, #maxChips .chip-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      SoundEngine.playPop();
      state.maxNum = Number(btn.dataset.max);
      saveSettings();
      startRound();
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

  startRound();
})();
