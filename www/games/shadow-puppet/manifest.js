/**
 * 玩法插件清单：07 · 皮影找影子（传统皮影幕布剪影配对 + 双拼小木匠空间拼合）
 */
(function (global) {
  const manifest = {
    id: 'shadow-puppet',
    order: 6,
    version: '2.5.0',
    title: '皮影找影子',
    subtitle: '皮影剪影配对 · 双拼还原练空间',
    age: '2.5~5岁',
    minAge: 3,
    entry: './games/shadow-puppet/index.html',
    tier: 'free',
    permissions: ['audio'],
    requiresPacks: true,
    accent: '#8D5524',
    bg: '#FFF3E0',
    iconSvg: `
      <svg viewBox="0 0 120 120" width="92" height="92" aria-hidden="true">
        <rect x="14" y="20" width="92" height="68" rx="12" fill="#FFF8DC" stroke="#8D5524" stroke-width="6"/>
        <path d="M14,20 Q36,32 50,20 M106,20 Q84,32 70,20" fill="none" stroke="#D84315" stroke-width="5" stroke-linecap="round"/>
        <ellipse cx="52" cy="44" rx="5" ry="12" fill="#3E2723" transform="rotate(-10 52 44)"/>
        <ellipse cx="68" cy="44" rx="5" ry="12" fill="#3E2723" transform="rotate(10 68 44)"/>
        <circle cx="60" cy="64" r="16" fill="#3E2723"/>
        <rect x="10" y="88" width="100" height="10" rx="5" fill="#6D4327"/>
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
