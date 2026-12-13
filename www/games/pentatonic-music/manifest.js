/**
 * 玩法插件清单：06 · 五音小乐师（宫商角徵羽 · 听觉工作记忆与礼乐审美）
 */
(function (global) {
  const manifest = {
    id: 'pentatonic-music',
    order: 3,
    version: '2.5.0',
    title: '五音小乐师',
    subtitle: '编钟古筝五音 · 听声仿敲练乐感',
    age: '2~5岁',
    minAge: 2,
    entry: './games/pentatonic-music/index.html',
    tier: 'free',
    permissions: ['audio'],
    requiresPacks: false,
    accent: '#C67D3B',
    bg: '#FFF8E1',
    iconSvg: `
      <svg viewBox="0 0 120 120" width="92" height="92" aria-hidden="true">
        <line x1="16" y1="26" x2="104" y2="26" stroke="#8D5524" stroke-width="7" stroke-linecap="round"/>
        <rect x="24" y="34" width="16" height="46" rx="5" fill="#FFD54F" stroke="#D48806" stroke-width="3"/>
        <rect x="44" y="34" width="16" height="40" rx="5" fill="#FFAB91" stroke="#D84315" stroke-width="3"/>
        <rect x="64" y="34" width="16" height="34" rx="5" fill="#81C784" stroke="#2E7D32" stroke-width="3"/>
        <rect x="84" y="34" width="16" height="28" rx="5" fill="#64B5F6" stroke="#1565C0" stroke-width="3"/>
        <line x1="32" y1="26" x2="32" y2="34" stroke="#5D4037" stroke-width="3"/>
        <line x1="52" y1="26" x2="52" y2="34" stroke="#5D4037" stroke-width="3"/>
        <line x1="72" y1="26" x2="72" y2="34" stroke="#5D4037" stroke-width="3"/>
        <line x1="92" y1="26" x2="92" y2="34" stroke="#5D4037" stroke-width="3"/>
        <text x="60" y="102" text-anchor="middle" font-size="16" font-weight="900" fill="#8D5524">宫 商 角 徵 羽</text>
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
