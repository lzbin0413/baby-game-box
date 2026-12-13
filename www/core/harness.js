/**
 * 宝宝游戏盒 · 微内核插件宿主（BabyBox Harness v2.3）
 * 遵循《万物皆插件与成长路线总图纸 v2.3》：
 * - 认知年龄总控（2/3/4/5岁）：一键联动默认内容包、科学护眼限时与游戏默认难度
 * - 五类标准插槽：玩法插件(Game) / 内容包(Pack) / 互动反应包(Reaction) / 语音包(VoicePack) / 能力插件(Capability)
 * - 统一事件总线、命名空间持久化、Open Core 商业授权切口(Entitlement)、统一游戏外壳 UI SDK
 */
(function (global) {
  const AGE_STATE_KEY = 'babybox_age_level_v2';
  const PACK_STATE_KEY = 'babybox_pack_states_v2';
  const VOICE_STATE_KEY = 'babybox_active_voice_v2';
  const LOBBY_PREFS_KEY = 'babybox_lobby_prefs_v2';

  const AGE_PROFILES = {
    2: {
      age: 2,
      short: '2岁档',
      label: '2岁 · 感官认物',
      desc: '高频动物果蔬生活基础卡，听名点图、2张自由翻牌',
      defaultPacks: ['basic-daily', 'body-habits'],
      usageLimits: { sessionMins: 10, dailyMins: 20, cooldownMins: 5 },
      flipCard: { count: 2, mode: 'free' },
      listenFind: { count: 2, stage: 'name' },
      drumFreeze: { holdSecs: 2, rounds: 3 },
      treasureSort: { mode: 'category', binCount: 2, totalItems: 5 },
      pentatonicMusic: { mode: 'free', seqLen: 2 },
      shadowPuppet: { mode: 'match', count: 2 },
      oracleChars: { mode: 'museum', count: 2 },
      seasonsStory: { mode: 'guided' },
      countCompare: { mode: 'feed', maxNum: 3 },
      motionFishing: { mode: 'endless' },
      bubbleNumbers: { maxNum: 3, traceGuide: false },
      sleepTiger: { durationSecs: 15 },
      rabbitDoor: { tier: 'basic' }
    },
    3: {
      age: 3,
      short: '3岁档',
      label: '3岁 · 生活与数感',
      desc: '日常115卡 + 身体情绪自理24卡 + 数字1~10，自动聚焦3岁适龄玩法',
      defaultPacks: ['basic-daily', 'body-habits', 'numbers-10'],
      usageLimits: { sessionMins: 10, dailyMins: 25, cooldownMins: 5 },
      flipCard: { count: 3, mode: 'strict' },
      listenFind: { count: 3, stage: 'clue' },
      drumFreeze: { holdSecs: 3, rounds: 4 },
      treasureSort: { mode: 'category', binCount: 2, totalItems: 6 },
      pentatonicMusic: { mode: 'echo', seqLen: 2 },
      shadowPuppet: { mode: 'match', count: 3 },
      oracleChars: { mode: 'pic2oracle', count: 2 },
      seasonsStory: { mode: 'guided' },
      countCompare: { mode: 'feed', maxNum: 5 },
      motionFishing: { mode: 'endless' },
      bubbleNumbers: { maxNum: 5, traceGuide: false },
      sleepTiger: { durationSecs: 20 },
      rabbitDoor: { tier: 'standard' }
    },
    4: {
      age: 4,
      short: '4岁档',
      label: '4岁 · 自然与符号',
      desc: '解锁自然探索、字母A~Z与进阶图形，开启移动盯牌与卡片互动反应',
      defaultPacks: ['basic-daily', 'body-habits', 'numbers-10', 'advanced-nature', 'letters-az', 'shapes-plus', 'oracle-chars'],
      usageLimits: { sessionMins: 15, dailyMins: 35, cooldownMins: 5 },
      flipCard: { count: 4, mode: 'shuffle' },
      listenFind: { count: 3, stage: 'reaction' },
      drumFreeze: { holdSecs: 3, rounds: 5 },
      treasureSort: { mode: 'switch', binCount: 2, totalItems: 6 },
      pentatonicMusic: { mode: 'echo', seqLen: 3 },
      shadowPuppet: { mode: 'puzzle', count: 3 },
      oracleChars: { mode: 'pic2oracle', count: 3 },
      seasonsStory: { mode: 'free' },
      countCompare: { mode: 'match', maxNum: 5 },
      motionFishing: { mode: 'endless' },
      bubbleNumbers: { maxNum: 10, traceGuide: true },
      sleepTiger: { durationSecs: 30 },
      rabbitDoor: { tier: 'tricky' }
    },
    5: {
      age: 5,
      short: '5岁档',
      label: '5岁 · 逻辑与衔接',
      desc: '全量222张词库 + 4~5张专注力追踪与复杂因果互动挑战',
      defaultPacks: ['basic-daily', 'body-habits', 'numbers-10', 'advanced-nature', 'letters-az', 'shapes-plus', 'oracle-chars'],
      usageLimits: { sessionMins: 15, dailyMins: 40, cooldownMins: 5 },
      flipCard: { count: 5, mode: 'shuffle' },
      listenFind: { count: 4, stage: 'reaction' },
      drumFreeze: { holdSecs: 4, rounds: 5 },
      treasureSort: { mode: 'reverse', binCount: 2, totalItems: 6 },
      pentatonicMusic: { mode: 'echo', seqLen: 4 },
      shadowPuppet: { mode: 'puzzle', count: 4 },
      oracleChars: { mode: 'char2oracle', count: 4 },
      seasonsStory: { mode: 'free' },
      countCompare: { mode: 'match', maxNum: 5 },
      motionFishing: { mode: 'endless' },
      bubbleNumbers: { maxNum: 10, traceGuide: true },
      sleepTiger: { durationSecs: 30 },
      rabbitDoor: { tier: 'tricky' }
    }
  };

  const CATEGORIES = [
    { id: 'all',      short: '混合', label: '混合' },
    { id: 'animals',  short: '动物', label: '动物' },
    { id: 'body',     short: '五官', label: '身体五官' },
    { id: 'emotion',  short: '情绪', label: '小情绪' },
    { id: 'habits',   short: '自理', label: '卫生与安全' },
    { id: 'fruits',   short: '水果', label: '果蔬美食' },
    { id: 'vehicles', short: '交通', label: '交通工具' },
    { id: 'shapes',   short: '图形', label: '图形' },
    { id: 'colors',   short: '颜色', label: '颜色气球' },
    { id: 'numbers',  short: '数字', label: '数字 1~10' },
    { id: 'letters',  short: '字母', label: '字母 A~Z' },
    { id: 'oracle',   short: '甲骨', label: '甲骨象形' },
    { id: 'life',     short: '生活', label: '生活与自然' }
  ];

  const SPARK_COLORS = ['#FF9F43', '#48C78E', '#FF7B7B', '#FFD54F', '#54A0FF', '#F48FB1'];

  // ---------------- 1. 事件总线 ----------------
  const listeners = Object.create(null);
  function on(event, fn) {
    if (!event || typeof fn !== 'function') return () => {};
    if (!listeners[event]) listeners[event] = [];
    listeners[event].push(fn);
    return () => off(event, fn);
  }
  function off(event, fn) {
    if (!listeners[event]) return;
    listeners[event] = listeners[event].filter((f) => f !== fn);
  }
  function emit(event, payload) {
    const list = listeners[event];
    if (!list || !list.length) return;
    list.slice().forEach((fn) => {
      try { fn(payload); } catch (_) {}
    });
  }

  // ---------------- 2. 命名空间持久化 ----------------
  const storage = {
    get(key, defaults) {
      const base = Object.assign({}, defaults || {});
      try {
        const raw = localStorage.getItem(key);
        if (raw) {
          const parsed = JSON.parse(raw);
          if (parsed && typeof parsed === 'object') {
            return Object.assign(base, parsed);
          }
        }
      } catch (_) {}
      return base;
    },
    set(key, data) {
      try {
        localStorage.setItem(key, JSON.stringify(data));
      } catch (_) {}
    }
  };

  // ---------------- 3. Open Core 商业授权切口 ----------------
  let entitlementProvider = {
    name: 'open-core-free',
    isUnlocked(item) {
      if (!item) return true;
      return (item.tier || 'free') === 'free';
    },
    getBadge(item) {
      if (!item || (item.tier || 'free') === 'free') return '';
      return this.isUnlocked(item) ? '已解锁' : '进阶版';
    }
  };

  const entitlement = {
    setProvider(provider) {
      if (provider && typeof provider.isUnlocked === 'function') {
        entitlementProvider = provider;
        emit('entitlement:changed', { name: provider.name || 'custom' });
      }
    },
    getProviderName() {
      return entitlementProvider.name || 'open-core-free';
    },
    isUnlocked(item) {
      try { return !!entitlementProvider.isUnlocked(item); } catch (_) { return true; }
    },
    getBadge(item) {
      try {
        return typeof entitlementProvider.getBadge === 'function'
          ? entitlementProvider.getBadge(item)
          : '';
      } catch (_) {
        return '';
      }
    }
  };

  // ---------------- 4. 认知年龄总控 ----------------
  const savedAge = storage.get(AGE_STATE_KEY, { age: 3 });
  let currentAge = AGE_PROFILES[savedAge.age] ? Number(savedAge.age) : 3;

  function getAgeLevel() {
    return currentAge;
  }

  function getAgeProfile(age) {
    const k = Number(age || currentAge);
    return AGE_PROFILES[k] || AGE_PROFILES[3];
  }

  function getAllAgeProfiles() {
    return [AGE_PROFILES[2], AGE_PROFILES[3], AGE_PROFILES[4], AGE_PROFILES[5]];
  }

  // ---------------- 5. 五类插件注册表 ----------------
  const gameList = [];
  const packList = [];
  const reactionList = [];
  const voiceList = [];
  const capabilityList = [];

  let packEnabledMap = storage.get(PACK_STATE_KEY, {});
  let activeVoiceId = storage.get(VOICE_STATE_KEY, { id: 'ai-xiaoyi' }).id || 'ai-xiaoyi';

  function applyAgeDefaultPacks(profile) {
    const nextMap = {};
    const allowSet = new Set(profile.defaultPacks || ['basic-daily']);
    packList.forEach((p) => {
      nextMap[p.id] = entitlement.isUnlocked(p) && allowSet.has(p.id);
    });
    // 也记录尚未注册但属于默认配置的包 id
    (profile.defaultPacks || []).forEach((id) => {
      if (typeof nextMap[id] !== 'boolean') nextMap[id] = true;
    });
    packEnabledMap = nextMap;
    storage.set(PACK_STATE_KEY, packEnabledMap);
  }

  function setAgeLevel(age, opts) {
    const profile = getAgeProfile(age);
    currentAge = profile.age;
    storage.set(AGE_STATE_KEY, { age: currentAge });
    if (!opts || opts.syncPacks !== false) {
      applyAgeDefaultPacks(profile);
    }
    emit('age:changed', profile);
    return profile;
  }

  function registerGame(manifest) {
    if (!manifest || !manifest.id) return null;
    const normalized = Object.assign({
      version: '2.9.8',
      tier: 'free',
      permissions: ['audio'],
      requiresPacks: false,
      order: gameList.length + 1
    }, manifest);

    const idx = gameList.findIndex((g) => g.id === normalized.id);
    if (idx >= 0) gameList[idx] = normalized;
    else gameList.push(normalized);

    global.GAME_REGISTRY = gameList.slice();
    emit('game:registered', normalized);
    return normalized;
  }

  function getGames() {
    return gameList.slice().sort((a, b) => (a.order || 99) - (b.order || 99));
  }

  function getGame(id) {
    return gameList.find((g) => g.id === id) || null;
  }

  let lobbyPrefs = storage.get(LOBBY_PREFS_KEY, { filterByAge: true, hiddenGames: {} });
  if (!lobbyPrefs.hiddenGames || typeof lobbyPrefs.hiddenGames !== 'object') {
    lobbyPrefs.hiddenGames = {};
  }

  function getLobbyPrefs() {
    return {
      filterByAge: lobbyPrefs.filterByAge !== false,
      hiddenGames: Object.assign({}, lobbyPrefs.hiddenGames)
    };
  }

  function setLobbyPrefs(patch) {
    if (patch && typeof patch.filterByAge === 'boolean') {
      lobbyPrefs.filterByAge = patch.filterByAge;
    }
    if (patch && patch.hiddenGames && typeof patch.hiddenGames === 'object') {
      lobbyPrefs.hiddenGames = Object.assign({}, patch.hiddenGames);
    }
    storage.set(LOBBY_PREFS_KEY, lobbyPrefs);
    emit('lobby:prefs_changed', getLobbyPrefs());
    return getLobbyPrefs();
  }

  function isGameVisibleInLobby(game) {
    if (!game) return false;
    if (lobbyPrefs.hiddenGames && lobbyPrefs.hiddenGames[game.id]) return false;
    if (lobbyPrefs.filterByAge !== false) {
      const minAge = typeof game.minAge === 'number' ? game.minAge : 2;
      if (minAge > currentAge) return false;
    }
    return true;
  }

  function setGameHidden(gameId, hidden) {
    const nextHidden = Object.assign({}, lobbyPrefs.hiddenGames, { [gameId]: !!hidden });
    // 保证至少保留 1 款可见玩法
    const visibleCount = gameList.filter((g) => {
      if (nextHidden[g.id]) return false;
      if (lobbyPrefs.filterByAge !== false && (g.minAge || 2) > currentAge) return false;
      return true;
    }).length;
    if (visibleCount === 0) return false;
    lobbyPrefs.hiddenGames = nextHidden;
    storage.set(LOBBY_PREFS_KEY, lobbyPrefs);
    emit('lobby:prefs_changed', getLobbyPrefs());
    return true;
  }

  function getVisibleGames() {
    const list = getGames().filter(isGameVisibleInLobby);
    return list.length ? list : getGames();
  }


  function registerPack(pack) {
    if (!pack || !pack.id || !Array.isArray(pack.cards)) return null;
    const normalized = Object.assign({
      version: '2.9.8',
      tier: 'free',
      minAge: 2,
      defaultEnabled: true
    }, pack);

    const idx = packList.findIndex((p) => p.id === normalized.id);
    if (idx >= 0) packList[idx] = normalized;
    else packList.push(normalized);

    if (typeof packEnabledMap[normalized.id] !== 'boolean') {
      const profile = getAgeProfile(currentAge);
      packEnabledMap[normalized.id] = profile.defaultPacks.includes(normalized.id);
    }

    const allCards = getCards({ respectEnabledPacks: false });
    global.BABY_CARDS = allCards;
    global.FLIP_CARDS = allCards;

    emit('pack:registered', normalized);
    return normalized;
  }

  function getPacks() {
    return packList.slice();
  }

  function isPackEnabled(packId) {
    const pack = packList.find((p) => p.id === packId);
    if (!pack) return false;
    if (!entitlement.isUnlocked(pack)) return false;
    if (typeof packEnabledMap[packId] === 'boolean') return packEnabledMap[packId];
    return getAgeProfile(currentAge).defaultPacks.includes(packId);
  }

  function setPackEnabled(packId, enabled) {
    const target = packList.find((p) => p.id === packId);
    if (!target) return false;
    if (enabled && !entitlement.isUnlocked(target)) return false;

    const nextMap = Object.assign({}, packEnabledMap, { [packId]: !!enabled });
    const activeCount = packList.filter((p) => entitlement.isUnlocked(p) && !!nextMap[p.id]).length;
    if (activeCount === 0) return false;

    packEnabledMap = nextMap;
    storage.set(PACK_STATE_KEY, packEnabledMap);
    emit('pack:toggled', { id: packId, enabled: !!enabled });
    return true;
  }

  function getCards(options) {
    const opts = options || {};
    const respectEnabled = opts.respectEnabledPacks !== false;
    const cat = opts.category || 'all';
    const seen = new Set();
    const result = [];

    packList.forEach((pack) => {
      if (respectEnabled && !isPackEnabled(pack.id)) return;
      if (Array.isArray(opts.packIds) && !opts.packIds.includes(pack.id)) return;
      pack.cards.forEach((card) => {
        if (seen.has(card.id)) return;
        if (cat !== 'all' && card.category !== cat) return;
        seen.add(card.id);
        result.push(Object.assign({ packId: pack.id }, card));
      });
    });

    return result;
  }

  function getCardById(cardId) {
    const all = getCards({ respectEnabledPacks: false });
    return all.find((c) => c.id === cardId) || null;
  }

  function getAvailableCategories() {
    const activeCards = getCards({ respectEnabledPacks: true });
    const present = new Set(activeCards.map((c) => c.category));
    return CATEGORIES.filter((cat) => cat.id === 'all' || present.has(cat.id));
  }

  function registerReactions(items) {
    if (!Array.isArray(items)) return;
    items.forEach((r) => {
      if (!r || !r.id) return;
      const idx = reactionList.findIndex((x) => x.id === r.id);
      if (idx >= 0) reactionList[idx] = r;
      else reactionList.push(r);
    });
    emit('reactions:registered', { count: reactionList.length });
  }

  function getReactions() {
    return reactionList.slice();
  }

  function registerVoicePack(voicePack) {
    if (!voicePack || !voicePack.id) return null;
    const normalized = Object.assign({
      version: '2.9.8',
      tier: 'free',
      baseRelPath: 'audio/'
    }, voicePack);

    const idx = voiceList.findIndex((v) => v.id === normalized.id);
    if (idx >= 0) voiceList[idx] = normalized;
    else voiceList.push(normalized);

    emit('voice:registered', normalized);
    return normalized;
  }

  function getVoicePacks() {
    return voiceList.slice();
  }

  function getActiveVoicePack() {
    return voiceList.find((v) => v.id === activeVoiceId) || voiceList[0] || {
      id: 'ai-xiaoyi',
      title: '内置温柔女声（离线）',
      baseRelPath: 'audio/'
    };
  }

  function setActiveVoicePack(id) {
    const hit = voiceList.find((v) => v.id === id);
    if (!hit) return false;
    activeVoiceId = hit.id;
    storage.set(VOICE_STATE_KEY, { id: activeVoiceId });
    emit('voice:changed', hit);
    return true;
  }

  function registerCapability(cap) {
    if (!cap || !cap.id) return null;
    const normalized = Object.assign({
      version: '2.9.8',
      tier: 'free'
    }, cap);

    const idx = capabilityList.findIndex((c) => c.id === normalized.id);
    if (idx >= 0) capabilityList[idx] = normalized;
    else capabilityList.push(normalized);

    if (typeof normalized.init === 'function') {
      try { normalized.init(api); } catch (_) {}
    }
    emit('capability:registered', normalized);
    return normalized;
  }

  function getCapabilities() {
    return capabilityList.slice();
  }

  function getCapability(id) {
    return capabilityList.find((c) => c.id === id || (Array.isArray(c.aliases) && c.aliases.includes(id))) || null;
  }

  // ---------------- 6. 通用工具 ----------------
  function shuffle(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function createScheduler() {
    let token = 0;
    let timers = [];
    let rafs = [];

    function clear() {
      timers.forEach((id) => clearTimeout(id));
      timers = [];
      rafs.forEach((id) => cancelAnimationFrame(id));
      rafs = [];
    }

    function nextToken() {
      token += 1;
      clear();
      return token;
    }

    function currentToken() {
      return token;
    }

    function schedule(fn, delay) {
      const snap = token;
      const id = setTimeout(() => {
        timers = timers.filter((t) => t !== id);
        if (snap !== token) return;
        fn();
      }, delay);
      timers.push(id);
      return id;
    }

    function raf(fn) {
      const snap = token;
      const id = requestAnimationFrame((ts) => {
        rafs = rafs.filter((r) => r !== id);
        if (snap !== token) return;
        fn(ts);
      });
      rafs.push(id);
      return id;
    }

    return { nextToken, currentToken, clear, schedule, raf };
  }

  function spawnSparkles(el) {
    if (!el || typeof el.getBoundingClientRect !== 'function') return;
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

  // ---------------- 7. 统一游戏外壳 UI SDK ----------------
  function applyAgeGating(rootEl) {
    const scope = rootEl || document;
    if (!scope || !scope.querySelectorAll) return;
    const age = currentAge;
    scope.querySelectorAll('[data-min-age], [data-max-age]').forEach((el) => {
      const minA = el.dataset.minAge ? Number(el.dataset.minAge) : 0;
      const maxA = el.dataset.maxAge ? Number(el.dataset.maxAge) : 99;
      const blocked = age < minA || age > maxA;
      el.classList.toggle('age-gated-hidden', blocked);
    });
    scope.querySelectorAll('.quick-group, .setting-group').forEach((grp) => {
      const btns = grp.querySelectorAll('[data-min-age], [data-max-age]');
      if (!btns.length) return;
      const allBtns = grp.querySelectorAll('button');
      const visibleBtns = Array.from(allBtns).filter((b) => !b.classList.contains('age-gated-hidden'));
      if (allBtns.length > 0 && visibleBtns.length === 0) {
        grp.classList.add('age-gated-hidden');
      } else {
        grp.classList.remove('age-gated-hidden');
      }
    });
  }

  function extractLeadingIcons(text) {
    const str = String(text || '').trim();
    const matches = str.match(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}⬆️⬇️⬅️➡️▶✔✕✨🎉🎵🎶🔊👂🥕🔍🔢🐾👀😊🧼🍎🚗🔷🌿🔔🔄🎭🧩📜🌸🌈🐣🌾🪥🥟⛵⛄🏠🥁✋🐻🐟🦀🐙⭐🐢🐳❤️💧☀️☂️🫧🎨🐝🌙😴🐯🚪🔒💡🐰]/gu);
    if (!matches || !matches.length) return '🔊';
    const uniq = [];
    for (const m of matches) {
      if (!uniq.includes(m)) uniq.push(m);
      if (uniq.length >= 3) break;
    }
    return uniq.join(' ');
  }

  function renderCategoryChips(quickRowEl, modalRowEl, activeCat, onPick) {
    const cats = getAvailableCategories();
    const validIds = new Set(cats.map((c) => c.id));
    const current = validIds.has(activeCat) ? activeCat : 'all';

    if (quickRowEl) {
      quickRowEl.innerHTML = '';
      cats.forEach((cat) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'q-chip' + (cat.id === current ? ' active' : '');
        btn.dataset.cat = cat.id;
        btn.textContent = cat.short;
        btn.addEventListener('click', () => onPick(cat.id));
        quickRowEl.appendChild(btn);
      });
    }

    if (modalRowEl) {
      modalRowEl.innerHTML = '';
      cats.forEach((cat) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'chip-btn' + (cat.id === current ? ' active' : '');
        btn.dataset.cat = cat.id;
        btn.textContent = cat.label;
        btn.addEventListener('click', () => onPick(cat.id));
        modalRowEl.appendChild(btn);
      });
    }
    return current;
  }

  function mountGameChrome(opts) {
    const rootPrefix = (opts && opts.rootPrefix) || '../../';
    const gameId = (opts && opts.gameId) || 'unknown';
    const isLiteracyGame = !!(opts && opts.isLiteracyGame) || gameId === 'oracle-chars';
    const kidVisual = !isLiteracyGame && currentAge <= 3;

    if (document.documentElement) {
      document.documentElement.classList.toggle('kid-visual-mode', kidVisual);
      document.documentElement.dataset.ageLevel = String(currentAge);
    }
    applyAgeGating(document);
    const onBeforeExit = (opts && opts.onBeforeExit) || function () {};
    const onMuteChange = (opts && opts.onMuteChange) || function () {};
    const onPacksChange = (opts && opts.onPacksChange) || function () {};
    const onOpenSettings = (opts && opts.onOpenSettings) || function () {};
    const onQuickBarChange = (opts && opts.onQuickBarChange) || function () {};

    if (global.ToddlerGuard) global.ToddlerGuard.init();

    const voicePack = getActiveVoicePack();
    const audioBase = rootPrefix + (voicePack.baseRelPath || 'audio/');
    if (global.SoundEngine) {
      global.SoundEngine.setAudioBase(audioBase);
      if (typeof global.SoundEngine.setFallbackAudioBase === 'function') {
        global.SoundEngine.setFallbackAudioBase(rootPrefix + 'audio/');
      }
    }

    const backHallBtn = document.getElementById('backHallBtn');
    const bannerEl = document.getElementById('stepBanner') || document.getElementById('promptBanner');
    const quickVoiceBtn = document.getElementById('quickVoiceBtn');
    const settingsBtn = document.getElementById('settingsBtn');
    const settingsModal = document.getElementById('settingsModal');
    const closeSettingsBtn = document.getElementById('closeSettingsBtn');
    const quickBar = document.getElementById('quickBar');
    const lockBarBtn = document.getElementById('lockBarBtn');
    const packChipsEl = document.getElementById('packChips');
    const packLabelEl = document.getElementById('packSettingLabel');

    if (backHallBtn && global.ToddlerGuard) {
      global.ToddlerGuard.bindLongPress(backHallBtn, {
        duration: 1200,
        hint: '返回大厅：请按住不放 1 秒',
        onTrigger: () => {
          onBeforeExit();
          if (global.SoundEngine) global.SoundEngine.stopSpeech();
          window.location.href = rootPrefix + 'index.html';
        }
      });
    }

    function renderPackChips() {
      if (!packChipsEl) return;
      packChipsEl.innerHTML = '';
      getPacks().forEach((pack) => {
        const enabled = isPackEnabled(pack.id);
        const unlocked = entitlement.isUnlocked(pack);
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'chip-btn' + (enabled ? ' active' : '');
        const lockPrefix = unlocked ? (enabled ? '✓ ' : '+ ') : '🔒 ';
        btn.textContent = `${lockPrefix}${pack.title} (${pack.cards.length}张)`;
        btn.addEventListener('click', () => {
          if (!unlocked) {
            if (global.ToddlerGuard) global.ToddlerGuard.showToast('该扩展内容包暂未解锁');
            return;
          }
          const ok = setPackEnabled(pack.id, !enabled);
          if (!ok) {
            if (global.ToddlerGuard) global.ToddlerGuard.showToast('至少需要开启 1 个内容包哦');
            return;
          }
          renderPackChips();
          onPacksChange();
        });
        packChipsEl.appendChild(btn);
      });

      if (packLabelEl) {
        const total = getCards().length;
        const prof = getAgeProfile(currentAge);
        packLabelEl.textContent = `内容包插件（当前 ${prof.short} · 已启 ${total} 张卡）`;
      }
    }

    if (settingsBtn && settingsModal && global.ToddlerGuard) {
      global.ToddlerGuard.bindLongPress(settingsBtn, {
        duration: 1200,
        hint: '家长设置：请按住不放 1 秒',
        onTrigger: () => {
          renderPackChips();
          onOpenSettings();
          settingsModal.classList.add('open');
        }
      });
    }

    if (closeSettingsBtn && settingsModal) {
      closeSettingsBtn.addEventListener('click', () => settingsModal.classList.remove('open'));
      settingsModal.addEventListener('click', (e) => {
        if (e.target === settingsModal) settingsModal.classList.remove('open');
      });
    }

    if (quickVoiceBtn) {
      quickVoiceBtn.addEventListener('click', () => {
        const nextMuted = !(global.SoundEngine && global.SoundEngine.isMuted());
        if (global.SoundEngine) global.SoundEngine.setMuted(nextMuted);
        syncVoiceIcon(nextMuted);
        onMuteChange(nextMuted);
        if (!nextMuted && global.SoundEngine) {
          global.SoundEngine.playSuccess();
          global.SoundEngine.speak('声音打开啦', 'voice_on.mp3');
        }
      });
    }

    if (lockBarBtn) {
      lockBarBtn.addEventListener('click', () => {
        if (global.SoundEngine) global.SoundEngine.playPop();
        setQuickBarVisible(false);
        onQuickBarChange(false);
        if (global.ToddlerGuard) {
          global.ToddlerGuard.showToast('已隐藏快捷栏，长按右上角「设置」可恢复');
        }
      });
    }

    function syncVoiceIcon(isMuted) {
      if (!quickVoiceBtn) return;
      quickVoiceBtn.textContent = isMuted ? '🔇' : '🔊';
      quickVoiceBtn.classList.toggle('is-muted', !!isMuted);
    }

    function setQuickBarVisible(visible) {
      if (quickBar) quickBar.classList.toggle('hidden', !visible);
    }

    function setBanner(text, canReplay) {
      if (!bannerEl) return;
      bannerEl.dataset.fullText = text || '';
      bannerEl.setAttribute('aria-label', text || '');
      bannerEl.classList.toggle('can-replay', !!canReplay || kidVisual);
      if (kidVisual) {
        const icons = extractLeadingIcons(text);
        const speaker = icons.includes('🔊') ? '' : '<span class="kid-speaker-pulse">🔊</span>';
        bannerEl.innerHTML = `${speaker}<span class="kid-banner-icons">${icons}</span>`;
      } else {
        bannerEl.textContent = text;
      }
    }

    function setSettingsBadge(text) {
      if (!settingsBtn) return;
      const lbl = settingsBtn.querySelector('.hold-label');
      if (lbl) lbl.textContent = text || '⚙️ 设置';
    }

    function closeSettings() {
      if (settingsModal) settingsModal.classList.remove('open');
    }

    emit('game:mounted', { gameId, rootPrefix });

    return {
      bannerEl,
      setBanner,
      syncVoiceIcon,
      setQuickBarVisible,
      setSettingsBadge,
      renderPackChips,
      closeSettings
    };
  }

  // ---------------- 8. 暴露微内核 API ----------------
  const api = {
    version: '2.9.8',
    AGE_PROFILES,
    CATEGORIES,
    on,
    off,
    emit,
    storage,
    entitlement,
    getAgeLevel,
    getAgeProfile,
    getAllAgeProfiles,
    setAgeLevel,
    registerGame,
    getGames,
    getGame,
    getLobbyPrefs,
    setLobbyPrefs,
    isGameVisibleInLobby,
    setGameHidden,
    getVisibleGames,
    registerPack,
    getPacks,
    isPackEnabled,
    setPackEnabled,
    getCards,
    getCardById,
    getAvailableCategories,
    registerReactions,
    getReactions,
    registerVoicePack,
    getVoicePacks,
    getActiveVoicePack,
    setActiveVoicePack,
    registerCapability,
    getCapabilities,
    getCapability,
    utils: {
      shuffle,
      createScheduler,
      spawnSparkles
    },
    ui: {
      mountGameChrome,
      renderCategoryChips,
      applyAgeGating
    }
  };

  global.BabyBox = api;

  (global.__BABYBOX_PENDING_PACKS__ || []).forEach(registerPack);
  (global.__BABYBOX_PENDING_REACTIONS__ || []).forEach((r) => registerReactions([r]));
  (global.__BABYBOX_PENDING_GAMES__ || []).forEach(registerGame);
  (global.__BABYBOX_PENDING_VOICES__ || []).forEach(registerVoicePack);
  (global.__BABYBOX_PENDING_CAPS__ || []).forEach(registerCapability);
  global.__BABYBOX_PENDING_PACKS__ = [];
  global.__BABYBOX_PENDING_REACTIONS__ = [];
  global.__BABYBOX_PENDING_GAMES__ = [];
  global.__BABYBOX_PENDING_VOICES__ = [];
  global.__BABYBOX_PENDING_CAPS__ = [];
})(window);
