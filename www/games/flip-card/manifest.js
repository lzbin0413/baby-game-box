/**
 * 玩法插件清单：01 · 宝宝翻翻乐
 */
(function (global) {
  const manifest = {
    id: 'flip-card',
    order: 1,
    version: '2.0.0',
    title: '宝宝翻翻乐',
    subtitle: '顺序翻猜 · 移动盯牌 · 专注力启蒙',
    age: '2~4岁',
    minAge: 2,
    entry: './games/flip-card/index.html',
    tier: 'free',
    permissions: ['audio'],
    requiresPacks: true,
    accent: '#FF9F43',
    bg: '#FFF2DF',
    iconSvg: `
      <svg viewBox="0 0 120 120" width="92" height="92" aria-hidden="true">
        <rect x="14" y="20" width="58" height="76" rx="14" fill="#FFD166" stroke="#FF9F43" stroke-width="5" transform="rotate(-8 43 58)"/>
        <rect x="46" y="24" width="60" height="76" rx="14" fill="#FFFFFF" stroke="#48C78E" stroke-width="5" transform="rotate(6 76 62)"/>
        <circle cx="76" cy="56" r="14" fill="#FF7B7B"/>
        <path d="M76 38 C76 32, 84 30, 86 35" fill="none" stroke="#48C78E" stroke-width="4" stroke-linecap="round"/>
        <circle cx="36" cy="58" r="12" fill="#FFFDF8"/>
        <circle cx="36" cy="58" r="6" fill="#FF9F43"/>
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
