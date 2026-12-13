/**
 * 玩法插件清单：09 · 四季小院排排队（自然因果与时间顺序 · 叙事逻辑训练）
 */
(function (global) {
  const manifest = {
    id: 'seasons-story',
    order: 9,
    version: '2.6.0',
    title: '四季小院排排队',
    subtitle: '先再最后排故事 · 四季因果讲出来',
    age: '3~6岁',
    minAge: 4,
    entry: './games/seasons-story/index.html',
    tier: 'free',
    permissions: ['audio'],
    requiresPacks: false,
    accent: '#2E7D32',
    bg: '#E8F5E9',
    iconSvg: `
      <svg viewBox="0 0 120 120" width="92" height="92" aria-hidden="true">
        <rect x="14" y="28" width="28" height="64" rx="8" fill="#FFF3E0" stroke="#D4883A" stroke-width="3.5"/>
        <rect x="46" y="28" width="28" height="64" rx="8" fill="#E8F5E9" stroke="#43A047" stroke-width="3.5"/>
        <rect x="78" y="28" width="28" height="64" rx="8" fill="#FCE4EC" stroke="#E91E63" stroke-width="3.5"/>
        <circle cx="28" cy="60" r="7" fill="#8D6E63"/>
        <path d="M60,72 V50 M60,54 Q50,46 52,40 Q60,42 60,54 M60,54 Q70,46 68,40 Q60,42 60,54" fill="#66BB6A" stroke="#2E7D32" stroke-width="2"/>
        <circle cx="92" cy="54" r="10" fill="#FF80AB"/>
        <circle cx="92" cy="54" r="4" fill="#FFD54F"/>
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
