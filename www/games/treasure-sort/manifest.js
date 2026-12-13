/**
 * 玩法插件清单：05 · 多宝阁分一分（归类整理 · 摇铃变规则 · 认知灵活性训练）
 */
(function (global) {
  const manifest = {
    id: 'treasure-sort',
    order: 7,
    version: '2.4.0',
    title: '多宝阁分一分',
    subtitle: '归类整理 · 摇铃变规则 · 灵活小大脑',
    age: '2.5~5岁',
    minAge: 3,
    entry: './games/treasure-sort/index.html',
    tier: 'free',
    permissions: ['audio'],
    requiresPacks: true,
    accent: '#D47A20',
    bg: '#FFF8E1',
    iconSvg: `
      <svg viewBox="0 0 120 120" width="92" height="92" aria-hidden="true">
        <rect x="16" y="18" width="88" height="84" rx="14" fill="#D4883A" stroke="#8D5524" stroke-width="4.5"/>
        <rect x="24" y="26" width="32" height="30" rx="7" fill="#FFF8E1" stroke="#A16B47" stroke-width="2.5"/>
        <rect x="64" y="26" width="32" height="30" rx="7" fill="#FFF8E1" stroke="#A16B47" stroke-width="2.5"/>
        <rect x="24" y="64" width="32" height="30" rx="7" fill="#FFF8E1" stroke="#A16B47" stroke-width="2.5"/>
        <rect x="64" y="64" width="32" height="30" rx="7" fill="#FFF8E1" stroke="#A16B47" stroke-width="2.5"/>
        <circle cx="40" cy="41" r="9" fill="#FF6B6B"/>
        <polygon points="80,31 90,49 70,49" fill="#48C78E"/>
        <rect x="31" y="71" width="18" height="16" rx="4" fill="#42A5F5"/>
        <circle cx="80" cy="79" r="9" fill="#FFD54F"/>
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
