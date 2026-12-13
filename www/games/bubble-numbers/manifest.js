/**
 * 玩法插件清单：12 · 戳泡泡学数字（慢飘七彩泡泡点数 + 磁吸边界七彩涂鸦大数字）
 */
(function (global) {
  const manifest = {
    id: 'bubble-numbers',
    order: 3,
    version: '2.9.7',
    title: '戳泡泡学数字',
    subtitle: '戳泡泡数一数 · 七彩涂鸦大数字',
    age: '2~5岁',
    minAge: 2,
    entry: './games/bubble-numbers/index.html',
    tier: 'free',
    permissions: ['audio'],
    requiresPacks: false,
    accent: '#4FC3F7',
    bg: '#E3F2FD',
    iconSvg: `
      <svg viewBox="0 0 120 120" width="92" height="92" aria-hidden="true">
        <circle cx="42" cy="44" r="24" fill="#81D4FA" fill-opacity="0.72" stroke="#29B6F6" stroke-width="4"/>
        <path d="M29,34 Q36,24 48,26" fill="none" stroke="#FFFFFF" stroke-width="4" stroke-linecap="round"/>
        <circle cx="82" cy="40" r="18" fill="#F48FB1" fill-opacity="0.72" stroke="#EC407A" stroke-width="3.5"/>
        <path d="M73,32 Q79,25 88,28" fill="none" stroke="#FFFFFF" stroke-width="3.2" stroke-linecap="round"/>
        <circle cx="66" cy="78" r="26" fill="#FFD54F" fill-opacity="0.78" stroke="#FFA726" stroke-width="4"/>
        <path d="M52,67 Q60,56 72,58" fill="none" stroke="#FFFFFF" stroke-width="4" stroke-linecap="round"/>
        <text x="66" y="88" text-anchor="middle" font-size="30" font-weight="900" fill="#D84315">3</text>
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
