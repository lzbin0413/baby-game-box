/**
 * 玩法插件清单：04 · 击鼓木头人（抑制控制 · 自控力训练）
 */
(function (global) {
  const manifest = {
    id: 'drum-freeze',
    order: 4,
    version: '2.2.0',
    title: '击鼓木头人',
    subtitle: '鼓响动起来 · 喊定一动不动 · 练自控力',
    age: '2.5~5岁',
    entry: './games/drum-freeze/index.html',
    tier: 'free',
    permissions: ['audio', 'camera'],
    requiresPacks: false,
    accent: '#EF5350',
    bg: '#FFEBEE',
    iconSvg: `
      <svg viewBox="0 0 120 120" width="92" height="92" aria-hidden="true">
        <line x1="24" y1="22" x2="54" y2="44" stroke="#8D6E63" stroke-width="5" stroke-linecap="round"/>
        <circle cx="22" cy="20" r="6" fill="#FFD54F" stroke="#F57F17" stroke-width="2"/>
        <line x1="96" y1="22" x2="66" y2="44" stroke="#8D6E63" stroke-width="5" stroke-linecap="round"/>
        <circle cx="98" cy="20" r="6" fill="#FFD54F" stroke="#F57F17" stroke-width="2"/>
        <rect x="22" y="46" width="76" height="48" rx="12" fill="#EF5350" stroke="#C62828" stroke-width="4"/>
        <ellipse cx="60" cy="46" rx="38" ry="12" fill="#FFF8E1" stroke="#C62828" stroke-width="3.5"/>
        <polyline points="25,56 42,88 60,56 78,88 95,56" fill="none" stroke="#FFD54F" stroke-width="4.5" stroke-linejoin="round"/>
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
