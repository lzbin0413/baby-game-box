/**
 * 宝宝游戏盒 · 游戏注册表
 * 新增小游戏：在 www/games/ 下新建独立文件夹，并在此数组追加一项即可自动出现在大厅。
 */
window.GAME_REGISTRY = [
  {
    id: 'listen-find',
    title: '听音找一找',
    subtitle: '听声音点图片，零门槛启蒙',
    age: '2~4岁',
    entry: './games/listen-find/index.html',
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
  },
  {
    id: 'flip-card',
    title: '宝宝翻翻乐',
    subtitle: '先认一认，翻背找藏图',
    age: '2~4岁',
    entry: './games/flip-card/index.html',
    accent: '#FF9F43',
    bg: '#FFF2DF',
    iconSvg: `
      <svg viewBox="0 0 120 120" width="92" height="92" aria-hidden="true">
        <rect x="14" y="20" width="58" height="76" rx="14" fill="#FFD166" stroke="#FF9F43" stroke-width="5" transform="rotate(-8 43 58)"/>
        <rect x="46" y="24" width="60" height="76" rx="14" fill="#FFFFFF" stroke="#48C78E" stroke-width="5" transform="rotate(6 76 62)"/>
        <circle cx="76" cy="56" r="14" fill="#FF7B7B"/>
        <path d="M76 38 C76 32, 84 30, 86 35" fill="none" stroke="#48C78E" stroke-width="4" stroke-linecap="round"/>
        <text x="35" y="68" text-anchor="middle" font-size="26" font-weight="900" fill="#B85D00" transform="rotate(-8 35 60)">1</text>
      </svg>
    `
  }
];
