/**
 * 玩法插件 14 · 小兔子乖乖（v2.9.8 经典安全启蒙角色扮演）
 * - 宝宝扮演屋里的小兔子：听咚咚敲门声 -> 透过魔法猫眼看特征+听说话 -> 决定「把门开开」还是「就不开！」
 * - 10 位手绘访客按年龄分级（2岁 4位 / 3岁 8位 / 4岁+ 含露灰尾巴伪装大灰狼与陌生人）
 * - 绝不吓哭宝宝：误给大灰狼开门会有弹簧胡萝卜弹出赶走坏蛋，温和科普安全知识后马上重试！
 */
(function () {
  const { storage, utils, ui } = window.BabyBox;
  const STORAGE_KEY = 'baby_rabbit_door_v1';
  const GOAL_CARROTS = 5;

  const SVGS = {"mom": "<svg viewBox=\"0 0 160 160\"><ellipse cx=\"60\" cy=\"34\" rx=\"12\" ry=\"28\" fill=\"#FFFFFF\" stroke=\"#BCAAA4\" stroke-width=\"3.5\" transform=\"rotate(-10 60 34)\"/><ellipse cx=\"100\" cy=\"34\" rx=\"12\" ry=\"28\" fill=\"#FFFFFF\" stroke=\"#BCAAA4\" stroke-width=\"3.5\" transform=\"rotate(10 100 34)\"/><ellipse cx=\"60\" cy=\"36\" rx=\"6\" ry=\"18\" fill=\"#FFCDD2\" transform=\"rotate(-10 60 36)\"/><ellipse cx=\"100\" cy=\"36\" rx=\"6\" ry=\"18\" fill=\"#FFCDD2\" transform=\"rotate(10 100 36)\"/><path d=\"M40,66 Q80,38 120,66 L112,86 H48 Z\" fill=\"#FF80AB\" stroke=\"#C2185B\" stroke-width=\"3\"/><circle cx=\"80\" cy=\"84\" r=\"36\" fill=\"#FFFFFF\" stroke=\"#BCAAA4\" stroke-width=\"3.5\"/><circle cx=\"66\" cy=\"78\" r=\"4.5\" fill=\"#3E2723\"/><circle cx=\"94\" cy=\"78\" r=\"4.5\" fill=\"#3E2723\"/><ellipse cx=\"56\" cy=\"88\" rx=\"6\" ry=\"3.5\" fill=\"#FFCDD2\"/><ellipse cx=\"104\" cy=\"88\" rx=\"6\" ry=\"3.5\" fill=\"#FFCDD2\"/><ellipse cx=\"80\" cy=\"88\" rx=\"5\" ry=\"3.5\" fill=\"#FF80AB\"/><path d=\"M72,96 Q80,104 88,96\" fill=\"none\" stroke=\"#8D6E63\" stroke-width=\"3\" stroke-linecap=\"round\"/><path d=\"M98,118 L124,108 L138,136 L114,142 Z\" fill=\"#FF7043\" stroke=\"#D84315\" stroke-width=\"3\"/><path d=\"M124,108 L134,96 M124,108 L122,94\" stroke=\"#43A047\" stroke-width=\"4\" stroke-linecap=\"round\"/></svg>", "dad": "<svg viewBox=\"0 0 160 160\"><ellipse cx=\"58\" cy=\"38\" rx=\"11\" ry=\"26\" fill=\"#FFFFFF\" stroke=\"#90A4AE\" stroke-width=\"3.5\" transform=\"rotate(-8 58 38)\"/><ellipse cx=\"102\" cy=\"38\" rx=\"11\" ry=\"26\" fill=\"#FFFFFF\" stroke=\"#90A4AE\" stroke-width=\"3.5\" transform=\"rotate(8 102 38)\"/><ellipse cx=\"80\" cy=\"52\" rx=\"44\" ry=\"11\" fill=\"#FFD54F\" stroke=\"#E65100\" stroke-width=\"3\"/><path d=\"M52,52 Q80,26 108,52 Z\" fill=\"#FFB74D\" stroke=\"#E65100\" stroke-width=\"3\"/><circle cx=\"80\" cy=\"86\" r=\"36\" fill=\"#FFFFFF\" stroke=\"#90A4AE\" stroke-width=\"3.5\"/><circle cx=\"66\" cy=\"80\" r=\"4.5\" fill=\"#263238\"/><circle cx=\"94\" cy=\"80\" r=\"4.5\" fill=\"#263238\"/><ellipse cx=\"80\" cy=\"90\" rx=\"5.5\" ry=\"3.5\" fill=\"#FF8A65\"/><path d=\"M70,99 Q80,107 90,99\" fill=\"none\" stroke=\"#5D4037\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><circle cx=\"122\" cy=\"126\" r=\"16\" fill=\"#FF5252\" stroke=\"#C62828\" stroke-width=\"3\"/><path d=\"M122,110 Q128,100 136,104\" fill=\"none\" stroke=\"#43A047\" stroke-width=\"3.5\" stroke-linecap=\"round\"/></svg>", "grandma": "<svg viewBox=\"0 0 160 160\"><ellipse cx=\"62\" cy=\"32\" rx=\"11\" ry=\"24\" fill=\"#F5F5F5\" stroke=\"#9E9E9E\" stroke-width=\"3.5\" transform=\"rotate(-12 62 32)\"/><ellipse cx=\"98\" cy=\"32\" rx=\"11\" ry=\"24\" fill=\"#F5F5F5\" stroke=\"#9E9E9E\" stroke-width=\"3.5\" transform=\"rotate(12 98 32)\"/><circle cx=\"80\" cy=\"82\" r=\"36\" fill=\"#FFFFFF\" stroke=\"#9E9E9E\" stroke-width=\"3.5\"/><circle cx=\"64\" cy=\"78\" r=\"11\" fill=\"none\" stroke=\"#8D6E63\" stroke-width=\"3.5\"/><circle cx=\"96\" cy=\"78\" r=\"11\" fill=\"none\" stroke=\"#8D6E63\" stroke-width=\"3.5\"/><line x1=\"75\" y1=\"78\" x2=\"85\" y2=\"78\" stroke=\"#8D6E63\" stroke-width=\"3\"/><circle cx=\"64\" cy=\"78\" r=\"3.5\" fill=\"#3E2723\"/><circle cx=\"96\" cy=\"78\" r=\"3.5\" fill=\"#3E2723\"/><path d=\"M72,96 Q80,104 88,96\" fill=\"none\" stroke=\"#8D6E63\" stroke-width=\"3\" stroke-linecap=\"round\"/><ellipse cx=\"120\" cy=\"126\" rx=\"22\" ry=\"16\" fill=\"#FFF8E1\" stroke=\"#D7CCC8\" stroke-width=\"3\"/><path d=\"M112,114 Q120,104 128,114\" fill=\"none\" stroke=\"#BDBDBD\" stroke-width=\"2.5\"/></svg>", "bear_friend": "<svg viewBox=\"0 0 160 160\"><circle cx=\"44\" cy=\"46\" r=\"16\" fill=\"#8D6E63\" stroke=\"#5D4037\" stroke-width=\"3.5\"/><circle cx=\"116\" cy=\"46\" r=\"16\" fill=\"#8D6E63\" stroke=\"#5D4037\" stroke-width=\"3.5\"/><circle cx=\"44\" cy=\"46\" r=\"8\" fill=\"#FFE0B2\"/><circle cx=\"116\" cy=\"46\" r=\"8\" fill=\"#FFE0B2\"/><circle cx=\"80\" cy=\"82\" r=\"40\" fill=\"#A1887F\" stroke=\"#5D4037\" stroke-width=\"3.5\"/><ellipse cx=\"80\" cy=\"92\" rx=\"20\" ry=\"15\" fill=\"#FFE0B2\"/><circle cx=\"64\" cy=\"74\" r=\"4.8\" fill=\"#3E2723\"/><circle cx=\"96\" cy=\"74\" r=\"4.8\" fill=\"#3E2723\"/><ellipse cx=\"80\" cy=\"86\" rx=\"6\" ry=\"4.5\" fill=\"#3E2723\"/><path d=\"M70,96 Q80,104 90,96\" fill=\"none\" stroke=\"#5D4037\" stroke-width=\"3\" stroke-linecap=\"round\"/><circle cx=\"126\" cy=\"128\" r=\"18\" fill=\"#4FC3F7\" stroke=\"#0288D1\" stroke-width=\"3\"/><path d=\"M108,128 Q126,116 144,128\" fill=\"none\" stroke=\"#FFF59D\" stroke-width=\"3.5\"/></svg>", "cat_friend": "<svg viewBox=\"0 0 160 160\"><polygon points=\"38,72 44,28 72,52\" fill=\"#FFB74D\" stroke=\"#E65100\" stroke-width=\"3.5\" stroke-linejoin=\"round\"/><polygon points=\"122,72 116,28 88,52\" fill=\"#FFB74D\" stroke=\"#E65100\" stroke-width=\"3.5\" stroke-linejoin=\"round\"/><circle cx=\"80\" cy=\"84\" r=\"38\" fill=\"#FFCC80\" stroke=\"#E65100\" stroke-width=\"3.5\"/><circle cx=\"65\" cy=\"78\" r=\"4.8\" fill=\"#3E2723\"/><circle cx=\"95\" cy=\"78\" r=\"4.8\" fill=\"#3E2723\"/><polygon points=\"75,88 85,88 80,94\" fill=\"#FF7043\"/><path d=\"M70,99 Q80,106 90,99\" fill=\"none\" stroke=\"#5D4037\" stroke-width=\"3\" stroke-linecap=\"round\"/><line x1=\"126\" y1=\"146\" x2=\"126\" y2=\"112\" stroke=\"#8D6E63\" stroke-width=\"4\"/><circle cx=\"126\" cy=\"112\" r=\"16\" fill=\"#FF80AB\" stroke=\"#FFFFFF\" stroke-width=\"3\"/><circle cx=\"126\" cy=\"112\" r=\"5\" fill=\"#FFD54F\"/></svg>", "wolf": "<svg viewBox=\"0 0 160 160\"><path d=\"M114,118 Q148,112 142,74 Q132,96 108,104 Z\" fill=\"#78909C\" stroke=\"#37474F\" stroke-width=\"3.5\"/><polygon points=\"36,68 42,20 72,48\" fill=\"#607D8B\" stroke=\"#263238\" stroke-width=\"3.5\" stroke-linejoin=\"round\"/><polygon points=\"124,68 118,20 88,48\" fill=\"#607D8B\" stroke=\"#263238\" stroke-width=\"3.5\" stroke-linejoin=\"round\"/><ellipse cx=\"80\" cy=\"84\" rx=\"40\" ry=\"36\" fill=\"#78909C\" stroke=\"#263238\" stroke-width=\"3.5\"/><ellipse cx=\"80\" cy=\"98\" rx=\"24\" ry=\"18\" fill=\"#CFD8DC\"/><path d=\"M56,68 L72,74 M104,68 L88,74\" stroke=\"#263238\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"64\" cy=\"78\" r=\"5\" fill=\"#FFD54F\"/><circle cx=\"64\" cy=\"78\" r=\"2.5\" fill=\"#263238\"/><circle cx=\"96\" cy=\"78\" r=\"5\" fill=\"#FFD54F\"/><circle cx=\"96\" cy=\"78\" r=\"2.5\" fill=\"#263238\"/><ellipse cx=\"80\" cy=\"92\" rx=\"8\" ry=\"5\" fill=\"#263238\"/><path d=\"M62,104 Q80,114 98,104\" fill=\"none\" stroke=\"#263238\" stroke-width=\"3\"/><polygon points=\"68,105 73,115 77,106\" fill=\"#FFFFFF\" stroke=\"#263238\" stroke-width=\"1.5\"/><polygon points=\"83,106 87,115 92,105\" fill=\"#FFFFFF\" stroke=\"#263238\" stroke-width=\"1.5\"/></svg>", "candy_fox": "<svg viewBox=\"0 0 160 160\"><polygon points=\"36,70 40,22 72,50\" fill=\"#FF7043\" stroke=\"#BF360C\" stroke-width=\"3.5\" stroke-linejoin=\"round\"/><polygon points=\"124,70 120,22 88,50\" fill=\"#FF7043\" stroke=\"#BF360C\" stroke-width=\"3.5\" stroke-linejoin=\"round\"/><path d=\"M36,80 Q80,132 124,80 Q116,44 80,46 Q44,44 36,80 Z\" fill=\"#FF7043\" stroke=\"#BF360C\" stroke-width=\"3.5\"/><path d=\"M44,86 Q80,122 116,86 Q98,96 80,92 Q62,96 44,86 Z\" fill=\"#FFF3E0\"/><path d=\"M56,68 L72,72 M104,68 L88,72\" stroke=\"#3E2723\" stroke-width=\"3.5\" stroke-linecap=\"round\"/><circle cx=\"64\" cy=\"76\" r=\"4.2\" fill=\"#263238\"/><circle cx=\"96\" cy=\"76\" r=\"4.2\" fill=\"#263238\"/><ellipse cx=\"80\" cy=\"92\" rx=\"6\" ry=\"4\" fill=\"#263238\"/><line x1=\"126\" y1=\"146\" x2=\"126\" y2=\"112\" stroke=\"#FFFFFF\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"126\" cy=\"100\" r=\"18\" fill=\"#EC407A\" stroke=\"#FFFFFF\" stroke-width=\"3\"/><path d=\"M116,100 A10,10 0 1,1 136,100 A6,6 0 1,1 122,100\" fill=\"none\" stroke=\"#FFF59D\" stroke-width=\"3.5\"/></svg>", "storm": "<svg viewBox=\"0 0 160 160\"><path d=\"M36,92 C22,92 18,74 30,66 C34,44 62,36 80,46 C96,34 128,44 130,68 C144,74 140,92 124,92 Z\" fill=\"#607D8B\" stroke=\"#37474F\" stroke-width=\"4\"/><circle cx=\"64\" cy=\"70\" r=\"4.5\" fill=\"#FFFFFF\"/><circle cx=\"96\" cy=\"70\" r=\"4.5\" fill=\"#FFFFFF\"/><path d=\"M70,84 Q80,76 90,84\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"3.5\" stroke-linecap=\"round\"/><polygon points=\"82,92 66,120 80,120 72,146 102,112 86,112\" fill=\"#FFD54F\" stroke=\"#F57F17\" stroke-width=\"3\" stroke-linejoin=\"round\"/><line x1=\"42\" y1=\"104\" x2=\"34\" y2=\"126\" stroke=\"#4FC3F7\" stroke-width=\"5\" stroke-linecap=\"round\"/><line x1=\"118\" y1=\"104\" x2=\"110\" y2=\"126\" stroke=\"#4FC3F7\" stroke-width=\"5\" stroke-linecap=\"round\"/></svg>", "wolf_disguise": "<svg viewBox=\"0 0 160 160\"><path d=\"M112,126 Q152,118 148,74 Q134,96 104,108 Z\" fill=\"#607D8B\" stroke=\"#263238\" stroke-width=\"4\"/><polygon points=\"40,56 46,20 70,44\" fill=\"#607D8B\" stroke=\"#263238\" stroke-width=\"3.5\"/><polygon points=\"120,56 114,20 90,44\" fill=\"#607D8B\" stroke=\"#263238\" stroke-width=\"3.5\"/><path d=\"M34,64 Q80,32 126,64 L118,92 H42 Z\" fill=\"#FF80AB\" stroke=\"#C2185B\" stroke-width=\"3.5\"/><circle cx=\"60\" cy=\"54\" r=\"4\" fill=\"#FFF59D\"/><circle cx=\"84\" cy=\"48\" r=\"4\" fill=\"#FFF59D\"/><circle cx=\"104\" cy=\"56\" r=\"4\" fill=\"#FFF59D\"/><ellipse cx=\"80\" cy=\"88\" rx=\"34\" ry=\"30\" fill=\"#78909C\" stroke=\"#263238\" stroke-width=\"3.5\"/><circle cx=\"66\" cy=\"80\" r=\"4.8\" fill=\"#FFD54F\"/><circle cx=\"66\" cy=\"80\" r=\"2.2\" fill=\"#263238\"/><circle cx=\"94\" cy=\"80\" r=\"4.8\" fill=\"#FFD54F\"/><circle cx=\"94\" cy=\"80\" r=\"2.2\" fill=\"#263238\"/><ellipse cx=\"80\" cy=\"94\" rx=\"7\" ry=\"4.5\" fill=\"#263238\"/><polygon points=\"68,104 72,114 76,105\" fill=\"#FFFFFF\" stroke=\"#263238\" stroke-width=\"1.5\"/><polygon points=\"84,105 88,114 92,104\" fill=\"#FFFFFF\" stroke=\"#263238\" stroke-width=\"1.5\"/></svg>", "stranger_boar": "<svg viewBox=\"0 0 160 160\"><circle cx=\"44\" cy=\"48\" r=\"14\" fill=\"#795548\" stroke=\"#3E2723\" stroke-width=\"3.5\"/><circle cx=\"116\" cy=\"48\" r=\"14\" fill=\"#795548\" stroke=\"#3E2723\" stroke-width=\"3.5\"/><circle cx=\"80\" cy=\"84\" r=\"40\" fill=\"#8D6E63\" stroke=\"#3E2723\" stroke-width=\"3.5\"/><rect x=\"46\" y=\"64\" width=\"30\" height=\"18\" rx=\"6\" fill=\"#263238\"/><rect x=\"84\" y=\"64\" width=\"30\" height=\"18\" rx=\"6\" fill=\"#263238\"/><line x1=\"76\" y1=\"72\" x2=\"84\" y2=\"72\" stroke=\"#263238\" stroke-width=\"4\"/><ellipse cx=\"80\" cy=\"96\" rx=\"18\" ry=\"12\" fill=\"#FFAB91\" stroke=\"#5D4037\" stroke-width=\"3\"/><circle cx=\"73\" cy=\"96\" r=\"3\" fill=\"#3E2723\"/><circle cx=\"87\" cy=\"96\" r=\"3\" fill=\"#3E2723\"/><path d=\"M58,100 Q54,88 64,92\" fill=\"#FFFFFF\" stroke=\"#5D4037\" stroke-width=\"2.5\"/><path d=\"M102,100 Q106,88 96,92\" fill=\"#FFFFFF\" stroke=\"#5D4037\" stroke-width=\"2.5\"/></svg>"};

  const VISITORS = [
    {
      id: 'mom', name: '兔妈妈', shouldOpen: true, minTier: 1,
      knockText: '小兔子乖乖，把门开开，妈妈买胡萝卜回来啦！',
      goodText: '太棒啦！是兔妈妈回来啦，快抱一抱！',
      wrongText: '哎呀，那是兔妈妈呀，看看长长的白耳朵，快给妈妈开门吧！',
      rewardEmoji: '🥕❤️'
    },
    {
      id: 'dad', name: '兔爸爸', shouldOpen: true, minTier: 1,
      knockText: '小兔子乖乖，爸爸下班回来啦，快给爸爸开门吧！',
      goodText: '太棒啦！兔爸爸带着大红苹果回来啦！',
      wrongText: '哎呀，是戴草帽的兔爸爸回来啦，快给爸爸开门吧！',
      rewardEmoji: '🍎❤️'
    },
    {
      id: 'wolf', name: '大灰狼', shouldOpen: false, minTier: 1,
      knockText: '小兔子乖乖，快把门开开，我是大灰狼！',
      goodText: '真聪明！大灰狼敲门绝对不能开，你保护好自己啦！',
      wrongText: '哎呀，门外是大灰狼呀！大灰狼敲门不能开哦，快锁紧大门！',
      rewardEmoji: '🛡️✨'
    },
    {
      id: 'candy_fox', name: '糖果大狐狸', shouldOpen: false, minTier: 1,
      knockText: '小朋友快开门，我给你吃好多大糖果！',
      goodText: '真棒！陌生人拿糖果诱惑也不能开门哦！',
      wrongText: '哎呀，那是拿着糖果的陌生大狐狸！不能贪吃糖果开门哦，快锁门！',
      rewardEmoji: '🛡️✨'
    },
    {
      id: 'grandma', name: '外婆兔', shouldOpen: true, minTier: 2,
      knockText: '乖乖呀，外婆来给你送香喷喷的大包子啦！',
      goodText: '太棒啦！外婆进来一起吃热包子咯！',
      wrongText: '哎呀，是戴眼镜的外婆回来啦，快请外婆进来吧！',
      rewardEmoji: '🥟❤️'
    },
    {
      id: 'bear_friend', name: '好朋友小熊', shouldOpen: true, minTier: 2,
      knockText: '小兔子，我是你的好朋友小熊，一起拍皮球吧！',
      goodText: '欢迎好朋友小熊，我们一起玩皮球！',
      wrongText: '是好朋友小熊抱着皮球来玩啦，可以给他开门哦！',
      rewardEmoji: '⚽❤️'
    },
    {
      id: 'cat_friend', name: '小花猫朋友', shouldOpen: true, minTier: 2,
      knockText: '喵喵，我是好朋友小花猫，一起玩小风车呀！',
      goodText: '太棒啦！小花猫拿着漂亮风车来啦！',
      wrongText: '是好朋友小花猫呀，快开门一起玩风车吧！',
      rewardEmoji: '🎡❤️'
    },
    {
      id: 'storm', name: '雷雨大风怪', shouldOpen: false, minTier: 2,
      knockText: '呼呼呼，外面下大雨打雷啦，大风吹进来咯！',
      goodText: '真机灵！外面刮大风下大雨，把门关紧紧不着凉！',
      wrongText: '呼呼呼，外面在下大雨刮大风呢，快把门关紧吧！',
      rewardEmoji: '☂️🛡️'
    },
    {
      id: 'wolf_disguise', name: '伪装大灰狼', shouldOpen: false, minTier: 3,
      knockText: '快把门开开，我是兔妈妈呀……哎呀别看我的灰尾巴！',
      goodText: '哇，火眼金睛！识破了露出灰尾巴的伪装大灰狼！',
      wrongText: '仔细看猫眼！虽然戴着头巾，可它露出大灰尾巴和尖牙齿啦，是大灰狼伪装的，快锁门！',
      rewardEmoji: '🔍🛡️'
    },
    {
      id: 'stranger_boar', name: '陌生大野猪', shouldOpen: false, minTier: 3,
      knockText: '快把门打开，我是路过的陌生人！',
      goodText: '太聪明啦！不认识的陌生人敲门绝对不能开！',
      wrongText: '哎呀，那是戴墨镜的陌生大野猪，大人不在家不能给陌生人开门哦！',
      rewardEmoji: '🛡️✨'
    }
  ];

  const TIER_LEVEL = { basic: 1, standard: 2, tricky: 3 };

  const ageProfile = BabyBox.getAgeProfile();
  const defTier = ageProfile.age <= 2 ? 'basic' : (ageProfile.age === 3 ? 'standard' : 'tricky');
  const saved = storage.get(STORAGE_KEY, {});
  const ageChanged = saved.lastAge !== ageProfile.age;

  const state = {
    tier: (!ageChanged && TIER_LEVEL[saved.tier]) ? saved.tier : defTier,
    autoNext: typeof saved.autoNext === 'boolean' ? saved.autoNext : true,
    muted: !!saved.muted,
    showQuickBar: saved.qbV298 ? !!saved.showQuickBar : false,
    visitor: null,
    lastVisitorId: null,
    solvedCount: 0,
    solved: false,
    busy: false
  };

  const sched = utils.createScheduler();
  SoundEngine.setMuted(state.muted);

  const carrotSlots = document.getElementById('carrotSlots');
  const houseDoor = document.getElementById('houseDoor');
  const peepholeBtn = document.getElementById('peepholeBtn');
  const peepVisitorBox = document.getElementById('peepVisitorBox');
  const revealVisitorBox = document.getElementById('revealVisitorBox');
  const revealEffectBadge = document.getElementById('revealEffectBadge');
  const knockBadge = document.getElementById('knockBadge');
  const insideRabbit = document.getElementById('insideRabbit');
  const openDoorBtn = document.getElementById('openDoorBtn');
  const lockDoorBtn = document.getElementById('lockDoorBtn');
  const bottomBar = document.getElementById('bottomBar');
  const nextVisitorBtn = document.getElementById('nextVisitorBtn');
  const autoNextToggleBtn = document.getElementById('autoNextToggleBtn');
  const voiceToggleBtn = document.getElementById('voiceToggleBtn');
  const quickBarToggleBtn = document.getElementById('quickBarToggleBtn');

  function saveSettings() {
    storage.set(STORAGE_KEY, {
      lastAge: BabyBox.getAgeLevel(),
      tier: state.tier,
      autoNext: state.autoNext,
      muted: state.muted,
      showQuickBar: state.showQuickBar,
      qbV298: true
    });
  }

  const chrome = ui.mountGameChrome({
    gameId: 'rabbit-door',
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

  function playKnockKnock() {
    if (SoundEngine.isMuted()) return;
    try {
      const ac = SoundEngine.ensureCtx();
      if (!ac) return;
      const now = ac.currentTime;
      [0, 0.19, 0.38].forEach((offset) => {
        const osc = ac.createOscillator();
        const g = ac.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(195, now + offset);
        osc.frequency.exponentialRampToValueAtTime(68, now + offset + 0.08);
        g.gain.setValueAtTime(0.001, now + offset);
        g.gain.linearRampToValueAtTime(0.32, now + offset + 0.01);
        g.gain.exponentialRampToValueAtTime(0.001, now + offset + 0.10);
        osc.connect(g);
        g.connect(ac.destination);
        osc.start(now + offset);
        osc.stop(now + offset + 0.11);
      });
    } catch (_) {
      SoundEngine.playDrumBeat(true);
    }
  }

  function renderCarrotHud() {
    carrotSlots.innerHTML = '';
    const cycle = state.solvedCount % GOAL_CARROTS;
    const filled = (state.solvedCount > 0 && cycle === 0) ? GOAL_CARROTS : cycle;
    for (let i = 0; i < GOAL_CARROTS; i++) {
      const s = document.createElement('span');
      s.className = 'c-slot' + (i < filled ? ' lit' : '');
      s.textContent = '🥕';
      carrotSlots.appendChild(s);
    }
  }

  function getVisitorPool() {
    const maxLvl = TIER_LEVEL[state.tier] || 2;
    return VISITORS.filter((v) => v.minTier <= maxLvl);
  }

  function speakVisitorKnock() {
    const v = state.visitor;
    if (!v) return;
    chrome.setBanner('🚪 👂 咚咚咚！看看猫眼里是谁在敲门？', true);
    SoundEngine.speak(v.knockText, `door_knock_${v.id}.mp3`);
  }

  function startRound() {
    const token = sched.nextToken();
    SoundEngine.stopSpeech();
    state.solved = false;
    state.busy = true;
    bottomBar.classList.add('hidden');
    openDoorBtn.disabled = true;
    lockDoorBtn.disabled = true;

    houseDoor.classList.remove('is-open', 'is-locked', 'is-knocking');
    revealEffectBadge.classList.add('hidden');
    insideRabbit.classList.remove('is-happy');

    const pool = getVisitorPool();
    const fresh = pool.filter((v) => v.id !== state.lastVisitorId);
    const chosen = utils.shuffle(fresh.length ? fresh : pool)[0];
    state.visitor = chosen;
    state.lastVisitorId = chosen.id;

    peepVisitorBox.innerHTML = SVGS[chosen.id];
    revealVisitorBox.innerHTML = SVGS[chosen.id];

    knockBadge.classList.remove('hidden');
    void houseDoor.offsetWidth;
    houseDoor.classList.add('is-knocking');
    playKnockKnock();
    syncUI();

    sched.schedule(() => {
      if (token !== sched.currentToken()) return;
      knockBadge.classList.add('hidden');
      houseDoor.classList.remove('is-knocking');
      state.busy = false;
      openDoorBtn.disabled = false;
      lockDoorBtn.disabled = false;
      speakVisitorKnock();
    }, 650);
  }

  function handleDecision(choseOpen) {
    if (state.busy || state.solved || !state.visitor) return;
    const v = state.visitor;
    const token = sched.currentToken();
    const isCorrect = (choseOpen === v.shouldOpen);

    if (isCorrect) {
      state.solved = true;
      state.busy = true;
      openDoorBtn.disabled = true;
      lockDoorBtn.disabled = true;

      if (choseOpen) {
        houseDoor.classList.add('is-open');
        revealEffectBadge.textContent = v.rewardEmoji;
        revealEffectBadge.classList.remove('hidden');
      } else {
        houseDoor.classList.add('is-locked');
      }

      insideRabbit.classList.add('is-happy');
      state.solvedCount += 1;
      renderCarrotHud();

      SoundEngine.playCelebration();
      utils.spawnSparkles(houseDoor);
      Confetti.burst();
      BabyBox.emit('game:round_complete', { gameId: 'rabbit-door', visitorId: v.id, choseOpen });

      chrome.setBanner(choseOpen ? `🎉 🚪 ${v.goodText}` : `🎉 🔒 ${v.goodText}`, false);

      let sDone = false, mDone = false;
      const goNext = () => {
        if (token !== sched.currentToken() || !sDone || !mDone) return;
        if (state.autoNext) {
          sched.schedule(() => startRound(), 720);
        } else {
          state.busy = false;
          bottomBar.classList.remove('hidden');
        }
      };
      sched.schedule(() => { mDone = true; goNext(); }, 1450);
      SoundEngine.speak(v.goodText, `door_good_${v.id}.mp3`, () => { sDone = true; goNext(); });
      return;
    }

    state.busy = true;
    openDoorBtn.disabled = true;
    lockDoorBtn.disabled = true;
    SoundEngine.playGentleRemind();

    if (choseOpen && !v.shouldOpen) {
      houseDoor.classList.add('is-open');
      revealEffectBadge.textContent = '🥕💨';
      revealEffectBadge.classList.remove('hidden');
      sched.schedule(() => {
        if (token !== sched.currentToken()) return;
        houseDoor.classList.remove('is-open');
        revealEffectBadge.classList.add('hidden');
      }, 900);
    } else {
      peepholeBtn.classList.add('is-zoom');
      sched.schedule(() => peepholeBtn.classList.remove('is-zoom'), 900);
    }

    chrome.setBanner(`💡 👀 ${v.wrongText}`, true);
    let wsDone = false, wmDone = false;
    const recover = () => {
      if (token !== sched.currentToken() || !wsDone || !wmDone) return;
      state.busy = false;
      openDoorBtn.disabled = false;
      lockDoorBtn.disabled = false;
    };
    sched.schedule(() => { wmDone = true; recover(); }, 1050);
    SoundEngine.speak(v.wrongText, `door_wrong_${v.id}.mp3`, () => { wsDone = true; recover(); });
  }

  peepholeBtn.addEventListener('click', () => {
    if (state.solved || !state.visitor) return;
    SoundEngine.playPop();
    peepholeBtn.classList.add('is-zoom');
    setTimeout(() => peepholeBtn.classList.remove('is-zoom'), 420);
    speakVisitorKnock();
  });

  if (chrome.bannerEl) {
    chrome.bannerEl.addEventListener('click', () => {
      if (state.solved || state.busy) return;
      SoundEngine.playPop();
      speakVisitorKnock();
    });
  }

  openDoorBtn.addEventListener('click', () => handleDecision(true));
  lockDoorBtn.addEventListener('click', () => handleDecision(false));
  nextVisitorBtn.addEventListener('click', () => {
    SoundEngine.playPop();
    startRound();
  });

  function syncUI() {
    chrome.setQuickBarVisible(state.showQuickBar);
    chrome.syncVoiceIcon(state.muted);
    chrome.setSettingsBadge(`⚙️ ${BabyBox.getAgeProfile().short}`);

    document.querySelectorAll('#quickTierRow .q-chip, #tierChips .chip-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.tier === state.tier);
    });
    autoNextToggleBtn.classList.toggle('active', state.autoNext);
    autoNextToggleBtn.textContent = state.autoNext ? '答对自动下一位：开' : '答对自动下一位：关';
    voiceToggleBtn.classList.toggle('active', !state.muted);
    voiceToggleBtn.textContent = state.muted ? '语音与音效：关' : '语音与音效：开';
    quickBarToggleBtn.classList.toggle('active', state.showQuickBar);
    quickBarToggleBtn.textContent = state.showQuickBar ? '顶部快捷栏：显示' : '顶部快捷栏：隐藏';
  }

  document.querySelectorAll('#quickTierRow .q-chip, #tierChips .chip-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      SoundEngine.playPop();
      state.tier = btn.dataset.tier;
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

  renderCarrotHud();
  startRound();
})();
