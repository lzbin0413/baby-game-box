/**
 * 玩法插件清单：06 · 静心小汤锅（情绪表达 + 呼吸降温 + 需求表达）
 */
(function (global) {
  const manifest = {
    id: 'emotion-soup',
    order: 11,
    version: '2.2.0',
    title: '静心小汤锅',
    subtitle: '说出小情绪 · 煮汤吹吹气 · 学会平静表达',
    age: '2.5~6岁',
    minAge: 3,
    entry: './games/emotion-soup/index.html',
    tier: 'free',
    permissions: ['audio'],
    requiresPacks: false,
    accent: '#26A69A',
    bg: '#E0F2F1',
    iconSvg: `
      <svg viewBox="0 0 120 120" width="92" height="92" aria-hidden="true">
        <path d="M40,34 Q36,22 44,16 M60,30 Q56,18 64,12 M80,34 Q76,22 84,16" fill="none" stroke="#80CBC4" stroke-width="4.5" stroke-linecap="round"/>
        <path d="M22,52 H98 C96,86 80,98 60,98 C40,98 24,86 22,52 Z" fill="#4DB6AC" stroke="#00695C" stroke-width="4" stroke-linejoin="round"/>
        <ellipse cx="60" cy="52" rx="38" ry="10" fill="#B2DFDB" stroke="#00695C" stroke-width="3.5"/>
        <path d="M16,58 C10,58 10,72 22,72 M104,58 C110,58 110,72 98,72" fill="none" stroke="#00695C" stroke-width="5" stroke-linecap="round"/>
        <circle cx="48" cy="74" r="3.5" fill="#FFFFFF"/>
        <circle cx="72" cy="74" r="3.5" fill="#FFFFFF"/>
        <path d="M52,82 Q60,88 68,82" fill="none" stroke="#FFFFFF" stroke-width="3.5" stroke-linecap="round"/>
      </svg>
    `
  };

  if (global.BabyBox && typeof global.BabyBox.registerGame === 'function') {
    global.BabyBox.registerGame(manifest);
  } else {
    global.__BABYBOX_PENDING_GAMES__ = global.__BABYBOX_PENDING_GAMES__ || [];
    global.__BABYBOX_PENDING_GAMES__.push(manifest);
  }
})(window);
