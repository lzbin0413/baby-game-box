/**
 * 玩法插件清单：14 · 小兔子乖乖（把门开开 · 辨别家人朋友与陌生人 · 幼儿安全启蒙）
 */
(function (global) {
  const manifest = {
    id: 'rabbit-door',
    order: 5,
    version: '2.9.8',
    title: '小兔子乖乖',
    subtitle: '咚咚谁敲门 · 辨别家人和大灰狼',
    age: '2~5岁',
    minAge: 2,
    entry: './games/rabbit-door/index.html',
    tier: 'free',
    permissions: ['audio'],
    requiresPacks: false,
    accent: '#FF7043',
    bg: '#FBE9E7',
    iconSvg: `
      <svg viewBox="0 0 120 120" width="92" height="92" aria-hidden="true">
        <rect x="20" y="14" width="80" height="94" rx="14" fill="#D4883A" stroke="#795548" stroke-width="4.5"/>
        <circle cx="60" cy="48" r="22" fill="#FFF8E1" stroke="#5D4037" stroke-width="4"/>
        <ellipse cx="52" cy="36" rx="4.5" ry="11" fill="#FFFFFF" stroke="#BCAAA4" stroke-width="2"/>
        <ellipse cx="68" cy="36" rx="4.5" ry="11" fill="#FFFFFF" stroke="#BCAAA4" stroke-width="2"/>
        <circle cx="60" cy="52" r="13" fill="#FFFFFF" stroke="#BCAAA4" stroke-width="2"/>
        <circle cx="55" cy="50" r="2.2" fill="#3E2723"/>
        <circle cx="65" cy="50" r="2.2" fill="#3E2723"/>
        <ellipse cx="60" cy="55" rx="3" ry="2" fill="#FF80AB"/>
        <circle cx="86" cy="76" r="6" fill="#FFD54F" stroke="#E65100" stroke-width="2.5"/>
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
