/**
 * 玩法插件清单：02 · 听音找一找（三阶进阶：听名找图 / 用途猜谜 / 卡片互动反应）
 */
(function (global) {
  const manifest = {
    id: 'listen-find',
    order: 2,
    version: '2.3.0',
    title: '听音找一找',
    subtitle: '听名认物 · 用途猜谜 · 卡片互动反应',
    age: '2~5岁',
    minAge: 2,
    entry: './games/listen-find/index.html',
    tier: 'free',
    permissions: ['audio'],
    requiresPacks: true,
    accent: '#48C78E',
    bg: '#E8F9F0',
    iconSvg: `
      <svg viewBox="0 0 120 120" width="92" height="92" aria-hidden="true">
        <circle cx="52" cy="54" r="28" fill="#FFFFFF" stroke="#48C78E" stroke-width="6"/>
        <line x1="72" y1="74" x2="96" y2="98" stroke="#48C78E" stroke-width="10" stroke-linecap="round"/>
        <circle cx="52" cy="54" r="13" fill="#FFD166"/>
        <path d="M84,30 Q94,38 84,48" fill="none" stroke="#FF9F43" stroke-width="5" stroke-linecap="round"/>
        <path d="M93,22 Q108,38 93,56" fill="none" stroke="#FF9F43" stroke-width="5" stroke-linecap="round"/>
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
