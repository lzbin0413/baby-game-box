/**
 * 能力插件：科学防沉迷使用管控与本地成长统计（cap-eye-care / usage-guard v2.3）
 * 1. 按年龄档自动匹配 WHO / AAP 推荐时长（2~3岁单次10分/每日20~25分；4~5岁单次15分/每日35~40分），家长可自由调整或关闭
 * 2. 防绕过设计：单次时长、今日总时长与休息冷却截止时间戳全部持久化在 localStorage，划掉后台重开依然在休息屏
 * 3. 家长解锁采用「长按 1 秒 + 简单口算题」，防止大龄宝宝误解，解锁后延展 10 分钟
 * 4. 纯本地成长统计看板：今日进度、近 7 天柱状时长、各游戏局数、宝宝最常点错 Top 5 卡片
 */
(function (global) {
  const LIMITS_KEY = 'babybox_usage_limits_v2';
  const SESSION_KEY = 'babybox_usage_session_v2';
  const ANALYTICS_KEY = 'babybox_usage_analytics_v2';

  let tickTimer = null;
  let countdownTimer = null;
  let overlayEl = null;
  let activeGameId = null;

  function todayStr() {
    const d = new Date();
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${y}-${m}-${day}`;
  }

  function dateOffsetStr(daysAgo) {
    const d = new Date(Date.now() - daysAgo * 86400000);
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${y}-${m}-${day}`;
  }

  function getAgeDefaultLimits(BabyBox) {
    const prof = BabyBox ? BabyBox.getAgeProfile() : { usageLimits: { sessionMins: 10, dailyMins: 25, cooldownMins: 5 } };
    return Object.assign({ sessionMins: 10, dailyMins: 25, cooldownMins: 5 }, prof.usageLimits || {});
  }

  function loadLimits(BabyBox) {
    const def = getAgeDefaultLimits(BabyBox);
    const saved = BabyBox ? BabyBox.storage.get(LIMITS_KEY, {}) : {};
    return {
      enabled: typeof saved.enabled === 'boolean' ? saved.enabled : true,
      custom: !!saved.custom,
      sessionMins: typeof saved.sessionMins === 'number' ? saved.sessionMins : def.sessionMins,
      dailyMins: typeof saved.dailyMins === 'number' ? saved.dailyMins : def.dailyMins,
      cooldownMins: typeof saved.cooldownMins === 'number' ? saved.cooldownMins : def.cooldownMins
    };
  }

  function saveLimits(BabyBox, next) {
    if (BabyBox) BabyBox.storage.set(LIMITS_KEY, next);
  }

  function loadSession(BabyBox) {
    const today = todayStr();
    const s = BabyBox ? BabyBox.storage.get(SESSION_KEY, {}) : {};
    if (s.dateStr !== today) {
      return { dateStr: today, sessionSeconds: 0, cooldownUntil: 0, bonusDailySecs: 0 };
    }
    return {
      dateStr: today,
      sessionSeconds: Number(s.sessionSeconds) || 0,
      cooldownUntil: Number(s.cooldownUntil) || 0,
      bonusDailySecs: Number(s.bonusDailySecs) || 0
    };
  }

  function saveSession(BabyBox, s) {
    if (BabyBox) BabyBox.storage.set(SESSION_KEY, s);
  }

  function loadAnalytics(BabyBox) {
    const raw = BabyBox ? BabyBox.storage.get(ANALYTICS_KEY, {}) : {};
    return {
      daily: (raw && raw.daily && typeof raw.daily === 'object') ? raw.daily : {},
      mistakes: (raw && raw.mistakes && typeof raw.mistakes === 'object') ? raw.mistakes : {}
    };
  }

  function saveAnalytics(BabyBox, data) {
    // 仅保留最近 14 天记录，防止 localStorage 膨胀
    const keepKeys = new Set();
    for (let i = 0; i < 14; i++) keepKeys.add(dateOffsetStr(i));
    Object.keys(data.daily).forEach((k) => {
      if (!keepKeys.has(k)) delete data.daily[k];
    });
    if (BabyBox) BabyBox.storage.set(ANALYTICS_KEY, data);
  }

  function ensureTodayRecord(analytics) {
    const t = todayStr();
    if (!analytics.daily[t]) {
      analytics.daily[t] = { seconds: 0, rounds: {} };
    }
    if (!analytics.daily[t].rounds) analytics.daily[t].rounds = {};
    return analytics.daily[t];
  }

  function formatMmSs(sec) {
    const s = Math.max(0, Math.ceil(sec));
    const m = Math.floor(s / 60);
    const r = s % 60;
    return `${m} 分 ${String(r).padStart(2, '0')} 秒`;
  }

  function closeOverlay() {
    if (countdownTimer) {
      clearInterval(countdownTimer);
      countdownTimer = null;
    }
    if (overlayEl) {
      overlayEl.remove();
      overlayEl = null;
    }
  }

  function showRestOverlay(BabyBox, reason) {
    if (overlayEl) return;
    if (global.SoundEngine) {
      global.SoundEngine.stopSpeech();
      global.SoundEngine.playGentleRemind();
      if (reason === 'daily') {
        global.SoundEngine.speak('今天已经玩够啦，小眼睛要休息，明天再来玩吧', 'daily_limit.mp3');
      } else {
        global.SoundEngine.speak('小眼睛玩累啦，我们看看远处休息一会儿吧', 'rest_time.mp3');
      }
    }

    const isDaily = reason === 'daily';
    overlayEl = document.createElement('div');
    overlayEl.className = 'eyecare-overlay';
    overlayEl.innerHTML = `
      <div class="eyecare-card">
        <div class="eyecare-emoji">${isDaily ? '🌙🌿' : '👀🌿'}</div>
        <h2 class="eyecare-title">${isDaily ? '今天已经玩够啦' : '小眼睛休息时间到啦'}</h2>
        <p class="eyecare-desc">${
          isDaily
            ? '今天的护眼总时长已用完，陪宝宝看看绘本或出去活动一下，明天再来玩吧。'
            : '已经连续玩够一轮护眼时间啦，带宝宝眺望远处绿色、喝口温水休息几分钟吧。'
        }</p>
        <div id="eyecareCountdown" class="eyecare-countdown">${isDaily ? '明日零点自动恢复额度' : '休息倒计时计算中…'}</div>
        <div>
          <button id="eyecareUnlockBtn" class="hold-btn" type="button" style="margin:0 auto;">
            <span class="hold-label">🔒 家长长按加时 10 分钟</span>
          </button>
        </div>
        <div id="eyecareMathBox" class="eyecare-math-box hidden">
          <div id="eyecareMathQ" class="eyecare-math-q"></div>
          <div id="eyecareMathOpts" class="eyecare-math-opts"></div>
        </div>
      </div>
    `;
    document.body.appendChild(overlayEl);

    const countdownEl = overlayEl.querySelector('#eyecareCountdown');
    const unlockBtn = overlayEl.querySelector('#eyecareUnlockBtn');
    const mathBox = overlayEl.querySelector('#eyecareMathBox');
    const mathQ = overlayEl.querySelector('#eyecareMathQ');
    const mathOpts = overlayEl.querySelector('#eyecareMathOpts');

    if (!isDaily && countdownEl) {
      const updateCd = () => {
        const s = loadSession(BabyBox);
        const remain = (s.cooldownUntil - Date.now()) / 1000;
        if (remain <= 0) {
          s.cooldownUntil = 0;
          s.sessionSeconds = 0;
          saveSession(BabyBox, s);
          closeOverlay();
          return;
        }
        countdownEl.textContent = `还需休息：${formatMmSs(remain)}`;
      };
      updateCd();
      countdownTimer = setInterval(updateCd, 1000);
    }

    function openMathChallenge() {
      const a = 3 + Math.floor(Math.random() * 7);
      const b = 4 + Math.floor(Math.random() * 6);
      const ans = a + b;
      const distractors = new Set([ans]);
      while (distractors.size < 3) {
        const delta = (Math.random() < 0.5 ? -1 : 1) * (1 + Math.floor(Math.random() * 3));
        if (ans + delta > 0) distractors.add(ans + delta);
      }
      const choices = BabyBox.utils.shuffle(Array.from(distractors));
      mathQ.textContent = `家长验证：${a} + ${b} = ?`;
      mathOpts.innerHTML = '';
      choices.forEach((val) => {
        const bEl = document.createElement('button');
        bEl.type = 'button';
        bEl.className = 'eyecare-math-btn';
        bEl.textContent = String(val);
        bEl.addEventListener('click', () => {
          if (val === ans) {
            const s = loadSession(BabyBox);
            s.cooldownUntil = 0;
            s.sessionSeconds = 0;
            if (isDaily) {
              s.bonusDailySecs += 600;
            }
            saveSession(BabyBox, s);
            closeOverlay();
            if (global.ToddlerGuard) global.ToddlerGuard.showToast('验证通过，已延长 10 分钟');
          } else {
            if (global.ToddlerGuard) global.ToddlerGuard.showToast('答错啦，再算一次哦');
            openMathChallenge();
          }
        });
        mathOpts.appendChild(bEl);
      });
      mathBox.classList.remove('hidden');
    }

    if (unlockBtn && global.ToddlerGuard) {
      global.ToddlerGuard.bindLongPress(unlockBtn, {
        duration: 1100,
        hint: '家长加时：请按住不放 1 秒',
        onTrigger: () => openMathChallenge()
      });
    }
  }

  function checkAndEnforce(BabyBox) {
    const limits = loadLimits(BabyBox);
    if (!limits.enabled) {
      closeOverlay();
      return false;
    }

    const s = loadSession(BabyBox);
    const analytics = loadAnalytics(BabyBox);
    const todayRec = ensureTodayRecord(analytics);
    const now = Date.now();

    // 1. 仍在冷却期 -> 立即锁屏（防杀后台绕过）
    if (s.cooldownUntil > now) {
      showRestOverlay(BabyBox, 'session');
      return true;
    } else if (s.cooldownUntil > 0) {
      s.cooldownUntil = 0;
      s.sessionSeconds = 0;
      saveSession(BabyBox, s);
    }

    // 2. 今日总时长已达上限
    if (limits.dailyMins > 0 && todayRec.seconds >= limits.dailyMins * 60 + s.bonusDailySecs) {
      showRestOverlay(BabyBox, 'daily');
      return true;
    }

    // 3. 单次连续游玩已达上限 -> 触发冷却期并持久化
    if (limits.sessionMins > 0 && s.sessionSeconds >= limits.sessionMins * 60) {
      s.cooldownUntil = now + Math.max(1, limits.cooldownMins) * 60 * 1000;
      saveSession(BabyBox, s);
      showRestOverlay(BabyBox, 'session');
      return true;
    }

    return false;
  }

  function startWatcher(BabyBox, gameId) {
    activeGameId = gameId || 'game';
    if (tickTimer) clearInterval(tickTimer);
    if (checkAndEnforce(BabyBox)) return;

    tickTimer = setInterval(() => {
      if (document.visibilityState !== 'visible') return;
      if (overlayEl) return;

      const analytics = loadAnalytics(BabyBox);
      const todayRec = ensureTodayRecord(analytics);
      todayRec.seconds += 5;
      saveAnalytics(BabyBox, analytics);

      const s = loadSession(BabyBox);
      s.sessionSeconds += 5;
      saveSession(BabyBox, s);

      checkAndEnforce(BabyBox);
    }, 5000);
  }

  const cap = {
    id: 'eye-care',
    aliases: ['usage-guard'],
    version: '2.3.0',
    title: '科学防沉迷与本地成长统计',
    description: '按年龄科学限时、防重启绕过冷却锁、本地7日使用时长与常错卡片统计',
    tier: 'free',
    // 兼容旧 v2.0 方法
    getMinutes() {
      const lim = loadLimits(global.BabyBox);
      return lim.enabled ? lim.sessionMins : 0;
    },
    setMinutes(m) {
      const mins = Math.max(0, Number(m) || 0);
      const lim = loadLimits(global.BabyBox);
      lim.enabled = mins > 0;
      lim.custom = true;
      if (mins > 0) lim.sessionMins = mins;
      saveLimits(global.BabyBox, lim);
      return mins;
    },
    getLimits() {
      return loadLimits(global.BabyBox);
    },
    setLimits(patch) {
      const lim = Object.assign(loadLimits(global.BabyBox), patch || {});
      lim.custom = true;
      saveLimits(global.BabyBox, lim);
      const s = loadSession(global.BabyBox);
      if (!lim.enabled) {
        s.cooldownUntil = 0;
        saveSession(global.BabyBox, s);
        closeOverlay();
      }
      return lim;
    },
    getTodayStats() {
      const lim = loadLimits(global.BabyBox);
      const analytics = loadAnalytics(global.BabyBox);
      const todayRec = ensureTodayRecord(analytics);
      const s = loadSession(global.BabyBox);
      const totalAllowedSecs = lim.dailyMins * 60 + s.bonusDailySecs;
      const totalRounds = Object.values(todayRec.rounds || {}).reduce((a, b) => a + (Number(b) || 0), 0);
      return {
        dateStr: todayStr(),
        usedSeconds: todayRec.seconds,
        usedMinutes: Math.round(todayRec.seconds / 60),
        dailyLimitMins: Math.round(totalAllowedSecs / 60),
        sessionUsedMins: Math.round(s.sessionSeconds / 60),
        sessionLimitMins: lim.sessionMins,
        remainingMins: Math.max(0, Math.ceil((totalAllowedSecs - todayRec.seconds) / 60)),
        roundsByGame: Object.assign({}, todayRec.rounds),
        totalRounds,
        enabled: lim.enabled
      };
    },
    getLast7Days() {
      const analytics = loadAnalytics(global.BabyBox);
      const list = [];
      for (let i = 6; i >= 0; i--) {
        const ds = dateOffsetStr(i);
        const rec = analytics.daily[ds] || { seconds: 0, rounds: {} };
        list.push({
          dateStr: ds,
          shortLabel: ds.slice(5),
          minutes: Math.round((rec.seconds || 0) / 60),
          seconds: rec.seconds || 0
        });
      }
      return list;
    },
    getTopMistakes(limit) {
      const analytics = loadAnalytics(global.BabyBox);
      const items = Object.values(analytics.mistakes || {}).filter((x) => x && x.count > 0);
      items.sort((a, b) => b.count - a.count || (b.lastTs || 0) - (a.lastTs || 0));
      return items.slice(0, limit || 5);
    },
    resetStats() {
      if (!global.BabyBox) return;
      global.BabyBox.storage.set(ANALYTICS_KEY, { daily: {}, mistakes: {} });
      global.BabyBox.storage.set(SESSION_KEY, { dateStr: todayStr(), sessionSeconds: 0, cooldownUntil: 0, bonusDailySecs: 0 });
      closeOverlay();
    },
    init(BabyBox) {
      BabyBox.on('game:mounted', (payload) => startWatcher(BabyBox, payload && payload.gameId));

      // 切换年龄档时，若家长未手动固定自定义限时，自动同步对应年龄的科学建议值
      BabyBox.on('age:changed', (profile) => {
        const lim = loadLimits(BabyBox);
        if (!lim.custom && profile && profile.usageLimits) {
          lim.sessionMins = profile.usageLimits.sessionMins;
          lim.dailyMins = profile.usageLimits.dailyMins;
          lim.cooldownMins = profile.usageLimits.cooldownMins;
          saveLimits(BabyBox, lim);
        }
      });

      BabyBox.on('game:round_complete', (payload) => {
        const gid = (payload && payload.gameId) || activeGameId || 'game';
        const analytics = loadAnalytics(BabyBox);
        const todayRec = ensureTodayRecord(analytics);
        todayRec.rounds[gid] = (todayRec.rounds[gid] || 0) + 1;
        saveAnalytics(BabyBox, analytics);
      });

      BabyBox.on('card:mistake', (payload) => {
        if (!payload || !payload.cardId) return;
        const analytics = loadAnalytics(BabyBox);
        const cur = analytics.mistakes[payload.cardId] || {
          id: payload.cardId,
          name: payload.name || payload.cardId,
          count: 0,
          lastTs: 0
        };
        cur.count += 1;
        cur.name = payload.name || cur.name;
        cur.lastTs = Date.now();
        analytics.mistakes[payload.cardId] = cur;
        saveAnalytics(BabyBox, analytics);
      });
    }
  };

  if (global.BabyBox && typeof global.BabyBox.registerCapability === 'function') {
    global.BabyBox.registerCapability(cap);
  } else {
    global.__BABYBOX_PENDING_CAPS__ = global.__BABYBOX_PENDING_CAPS__ || [];
    global.__BABYBOX_PENDING_CAPS__.push(cap);
  }
})(window);
