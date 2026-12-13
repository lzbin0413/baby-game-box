/**
 * 能力插件：3岁小红花印章收集册（cap-flower-rewards v2.7）
 * - 自动监听全站 game:round_complete 事件，每完成一局奖励 1 朵国风小红花 🌺
 * - 每日 5 朵即点亮「今日小达人」勋章，契合 3 岁每天 10~15 分钟的收尾仪式感，方便家长自然收平板
 */
(function (global) {
  const STORAGE_KEY = 'babybox_flower_rewards_v1';
  const DAILY_GOAL = 5;
  let lastAwardTs = 0;

  function todayStr() {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  }

  function loadData(BabyBox) {
    const t = todayStr();
    const raw = BabyBox ? BabyBox.storage.get(STORAGE_KEY, {}) : {};
    return {
      dateStr: t,
      todayCount: raw.dateStr === t ? (Number(raw.todayCount) || 0) : 0,
      totalCount: Number(raw.totalCount) || 0,
      celebratedToday: raw.dateStr === t ? !!raw.celebratedToday : false
    };
  }

  function saveData(BabyBox, data) {
    if (BabyBox) BabyBox.storage.set(STORAGE_KEY, data);
  }

  function showFlowerBadge(count, hitGoal) {
    if (!document.body) return;
    const old = document.getElementById('babybox-flower-toast');
    if (old) old.remove();
    const el = document.createElement('div');
    el.id = 'babybox-flower-toast';
    el.className = 'flower-award-toast' + (hitGoal ? ' is-goal' : '');
    el.textContent = hitGoal
      ? `🌺 集满 ${DAILY_GOAL} 朵小红花！今日小达人！`
      : `🌺 +1 朵小红花（今日 ${count} / ${DAILY_GOAL}）`;
    document.body.appendChild(el);
    setTimeout(() => {
      if (el.parentNode) el.remove();
    }, hitGoal ? 3000 : 1900);
  }

  const cap = {
    id: 'flower-rewards',
    version: '2.7.0',
    title: '3岁小红花印章激励',
    description: '每完成一局自动奖励小红花，每日集满 5 朵解锁小达人勋章，辅助温和结束游玩',
    tier: 'free',
    DAILY_GOAL,
    getStats() {
      const d = loadData(global.BabyBox);
      return {
        todayCount: d.todayCount,
        totalCount: d.totalCount,
        dailyGoal: DAILY_GOAL,
        goalReached: d.todayCount >= DAILY_GOAL
      };
    },
    resetToday() {
      const d = loadData(global.BabyBox);
      d.todayCount = 0;
      d.celebratedToday = false;
      saveData(global.BabyBox, d);
    },
    init(BabyBox) {
      BabyBox.on('game:round_complete', () => {
        const now = Date.now();
        if (now - lastAwardTs < 1200) return;
        lastAwardTs = now;

        const d = loadData(BabyBox);
        d.todayCount += 1;
        d.totalCount += 1;
        const justHitGoal = !d.celebratedToday && d.todayCount >= DAILY_GOAL;
        if (justHitGoal) d.celebratedToday = true;
        saveData(BabyBox, d);

        showFlowerBadge(d.todayCount, justHitGoal);
        BabyBox.emit('flower:awarded', { todayCount: d.todayCount, totalCount: d.totalCount, justHitGoal });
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
