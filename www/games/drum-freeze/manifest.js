/**
 * 玩法插件清单：04 · 击鼓木头人（听令急停 · 抑制控制训练）
 */
(function (global) {
  const manifest = {
    id: 'drum-freeze',
    order: 4,
    version: '2.4.0',
    title: '击鼓木头人',
    subtitle: '鼓响跳舞 · 灯红定身 · 练自控专注',
    age: '2.5~5岁',
    minAge: 3,
    entry: './games/drum-freeze/index.html',
    tier: 'free',
    permissions: ['audio', 'camera'],
    requiresPacks: false,
    accent: '#E65100',
    bg: '#FFF3E0',
    iconSvg: `
      <svg viewBox="0 0 120 120" width="92" height="92" aria-hidden="true">
        <line x1="24" y1="22" x2="50" y2="44" stroke="#8D6E63" stroke-width="5" stroke-linecap="round"/>
        <circle cx="22" cy="20" r="6" fill="#FFD54F" stroke="#F57F17" stroke-width="2"/>
        <line x1="96" y1="22" x2="70" y2="44" stroke="#8D6E63" stroke-width="5" stroke-linecap="round"/>
        <circle cx="98" cy="20" r="6" fill="#FFD54F" stroke="#F57F17" stroke-width="2"/>
        <rect x="22" y="48" width="76" height="46" rx="14" fill="#EF5350" stroke="#B71C1C" stroke-width="3.5"/>
        <ellipse cx="60" cy="48" rx="38" ry="13" fill="#FFF8E1" stroke="#B71C1C" stroke-width="3"/>
        <polyline points="24,58 42,88 60,58 78,88 96,58" fill="none" stroke="#FFD54F" stroke-width="4.5" stroke-linejoin="round"/>
        <circle cx="94" cy="34" r="10" fill="#48C78E" stroke="#FFFFFF" stroke-width="3"/>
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
