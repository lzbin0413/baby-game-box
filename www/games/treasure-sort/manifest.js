/**
 * 玩法插件清单：05 · 多宝阁分一分（归类与规则切换 · 认知灵活性）
 */
(function (global) {
  const manifest = {
    id: 'treasure-sort',
    order: 5,
    version: '2.2.0',
    title: '多宝阁分一分',
    subtitle: '把宝贝送回家 · 规矩变变变 · 练思维灵活',
    age: '2.5~5岁',
    entry: './games/treasure-sort/index.html',
    tier: 'free',
    permissions: ['audio'],
    requiresPacks: true,
    accent: '#8D6E63',
    bg: '#EFEBE9',
    iconSvg: `
      <svg viewBox="0 0 120 120" width="92" height="92" aria-hidden="true">
        <rect x="16" y="18" width="88" height="84" rx="14" fill="#FFF8E1" stroke="#8D6E63" stroke-width="5"/>
        <line x1="60" y1="18" x2="60" y2="102" stroke="#A1887F" stroke-width="4"/>
        <line x1="16" y1="60" x2="104" y2="60" stroke="#A1887F" stroke-width="4"/>
        <circle cx="38" cy="39" r="11" fill="#FF7043"/>
        <polygon points="82,28 94,48 70,48" fill="#66BB6A"/>
        <rect x="28" y="70" width="20" height="20" rx="5" fill="#42A5F5"/>
        <circle cx="82" cy="80" r="11" fill="#FFD54F"/>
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
