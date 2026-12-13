/**
 * 玩法插件清单：03 · 体感小渔夫（摄像头体感钓鱼）
 */
(function (global) {
  const manifest = {
    id: 'motion-fishing',
    order: 3,
    version: '2.1.0',
    title: '体感小渔夫',
    subtitle: '挥手移鱼钩 · 抬手钓大鱼 · 护眼动起来',
    age: '2.5~5岁',
    minAge: 3,
    entry: './games/motion-fishing/index.html',
    tier: 'free',
    permissions: ['audio', 'camera'],
    requiresPacks: false,
    accent: '#29B6F6',
    bg: '#E0F7FA',
    iconSvg: `
      <svg viewBox="0 0 120 120" width="92" height="92" aria-hidden="true">
        <path d="M16,86 Q38,76 60,86 T104,86 L104,104 L16,104 Z" fill="#4FC3F7"/>
        <path d="M24,22 Q68,14 82,42" fill="none" stroke="#8D6E63" stroke-width="5" stroke-linecap="round"/>
        <line x1="82" y1="42" x2="82" y2="70" stroke="#546E7A" stroke-width="2.5" stroke-dasharray="4 3"/>
        <path d="M82,70 C82,80 72,80 72,74" fill="none" stroke="#FF7043" stroke-width="4" stroke-linecap="round"/>
        <polygon points="48,74 30,60 32,74 30,88" fill="#FF7043"/>
        <ellipse cx="62" cy="74" rx="22" ry="15" fill="#FF8A65" stroke="#D84315" stroke-width="3"/>
        <circle cx="72" cy="70" r="3.5" fill="#FFFFFF"/>
        <circle cx="73" cy="70" r="1.8" fill="#263238"/>
        <circle cx="82" cy="54" r="6" fill="#FF5252" stroke="#FFFFFF" stroke-width="2.5"/>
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
