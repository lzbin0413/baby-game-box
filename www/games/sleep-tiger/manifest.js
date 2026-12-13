/**
 * 玩法插件清单：13 · 乖乖睡觉啦（睡前静躺自控 · 摄像头捕捉动作 · 小老虎巡逻）
 */
(function (global) {
  const manifest = {
    id: 'sleep-tiger',
    order: 6,
    version: '2.9.8',
    title: '乖乖睡觉啦',
    subtitle: '天黑闭眼别乱动 · 小老虎巡逻啦',
    age: '2~5岁',
    minAge: 2,
    entry: './games/sleep-tiger/index.html',
    tier: 'free',
    permissions: ['audio', 'camera'],
    requiresPacks: false,
    accent: '#5C6BC0',
    bg: '#E8EAF6',
    iconSvg: `
      <svg viewBox="0 0 120 120" width="92" height="92" aria-hidden="true">
        <rect x="8" y="8" width="104" height="104" rx="24" fill="#283593"/>
        <path d="M84,22 A18,18 0 1,0 100,44 A14,14 0 1,1 84,22 Z" fill="#FFE082"/>
        <circle cx="32" cy="28" r="2.5" fill="#FFF9C4"/>
        <circle cx="52" cy="22" r="2" fill="#FFF9C4"/>
        <circle cx="28" cy="56" r="14" fill="#FFB74D" stroke="#E65100" stroke-width="3"/>
        <circle cx="19" cy="45" r="5" fill="#FFB74D" stroke="#E65100" stroke-width="2.5"/>
        <circle cx="37" cy="45" r="5" fill="#FFB74D" stroke="#E65100" stroke-width="2.5"/>
        <circle cx="24" cy="55" r="2" fill="#3E2723"/>
        <circle cx="32" cy="55" r="2" fill="#3E2723"/>
        <rect x="26" y="72" width="76" height="24" rx="10" fill="#9FA8DA" stroke="#FFFFFF" stroke-width="3"/>
        <circle cx="84" cy="70" r="11" fill="#FFE0B2" stroke="#8D6E63" stroke-width="2.5"/>
        <path d="M79,70 Q81.5,73 84,70 M86,70 Q88.5,73 91,70" fill="none" stroke="#5D4037" stroke-width="2" stroke-linecap="round"/>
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
