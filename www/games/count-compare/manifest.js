/**
 * 玩法插件清单：10 · 小碗数数乐（3岁数感启蒙：1~5按数喂食 · 大小长短高矮比较 · 数物对应）
 */
(function (global) {
  const manifest = {
    id: 'count-compare',
    order: 4,
    version: '2.9.0',
    title: '小碗数数乐',
    subtitle: '1~5按数喂食 · 大小高矮比一比',
    age: '2.5~4岁',
    minAge: 2,
    entry: './games/count-compare/index.html',
    tier: 'free',
    permissions: ['audio'],
    requiresPacks: false,
    accent: '#FF8A65',
    bg: '#FFF3E0',
    iconSvg: `
      <svg viewBox="0 0 120 120" width="92" height="92" aria-hidden="true">
        <circle cx="38" cy="44" r="14" fill="#FF6B6B" stroke="#D84315" stroke-width="3"/>
        <circle cx="60" cy="36" r="14" fill="#FF6B6B" stroke="#D84315" stroke-width="3"/>
        <circle cx="82" cy="44" r="14" fill="#FF6B6B" stroke="#D84315" stroke-width="3"/>
        <path d="M18,58 H102 C100,88 82,98 60,98 C38,98 20,88 18,58 Z" fill="#FFD54F" stroke="#E67E22" stroke-width="4.5" stroke-linejoin="round"/>
        <text x="60" y="86" text-anchor="middle" font-size="24" font-weight="900" fill="#8D5524">1 2 3</text>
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
