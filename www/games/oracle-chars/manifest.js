/**
 * 玩法插件清单：08 · 甲骨寻宝记（看画认象形字 · 汉字演变启蒙）
 */
(function (global) {
  const manifest = {
    id: 'oracle-chars',
    order: 10,
    version: '2.6.0',
    title: '甲骨寻宝记',
    subtitle: '看画认甲骨 · 汉字演变真神奇',
    age: '3.5~6岁',
    minAge: 4,
    entry: './games/oracle-chars/index.html',
    tier: 'free',
    permissions: ['audio'],
    requiresPacks: false,
    accent: '#8D5524',
    bg: '#FFF8E1',
    iconSvg: `
      <svg viewBox="0 0 120 120" width="92" height="92" aria-hidden="true">
        <path d="M26,24 Q60,12 94,24 L100,82 Q60,106 20,82 Z" fill="#EFE0C6" stroke="#8D5524" stroke-width="5" stroke-linejoin="round"/>
        <path d="M34,74 L44,44 L54,68 L60,30 L66,68 L76,44 L86,74 Z" fill="none" stroke="#4E2F1A" stroke-width="6.5" stroke-linejoin="round" stroke-linecap="round"/>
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
