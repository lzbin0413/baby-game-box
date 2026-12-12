/**
 * 离线卡片图库（30 张原创纯 SVG 矢量插画（动物/水果/图形/交通/颜色，全游戏共享单一真源），零外链、高分屏锐利）
 * 每张卡的 id 对应 www/audio/{id}.mp3（有录音优先播录音，没有则走离线语音）
 */
window.BABY_CARDS = [
  // ================= 动物 (animals) =================
  {
    id: 'cat', name: '小猫', category: 'animals', bg: '#FFF3E0',
    svg: `<svg viewBox="0 0 120 120"><polygon points="26,48 34,18 54,36" fill="#FFB74D" stroke="#E67E22" stroke-width="3" stroke-linejoin="round"/><polygon points="94,48 86,18 66,36" fill="#FFB74D" stroke="#E67E22" stroke-width="3" stroke-linejoin="round"/><polygon points="33,42 37,26 48,37" fill="#FFCDD2"/><polygon points="87,42 83,26 72,37" fill="#FFCDD2"/><circle cx="60" cy="64" r="34" fill="#FFB74D" stroke="#E67E22" stroke-width="3"/><circle cx="47" cy="60" r="4.5" fill="#3E2723"/><circle cx="73" cy="60" r="4.5" fill="#3E2723"/><circle cx="48.5" cy="58.5" r="1.5" fill="#FFF"/><circle cx="74.5" cy="58.5" r="1.5" fill="#FFF"/><polygon points="56,69 64,69 60,74" fill="#FF7043"/><path d="M52,78 Q60,84 68,78" fill="none" stroke="#3E2723" stroke-width="3" stroke-linecap="round"/><line x1="20" y1="64" x2="36" y2="66" stroke="#8D6E63" stroke-width="2.5" stroke-linecap="round"/><line x1="20" y1="73" x2="36" y2="72" stroke="#8D6E63" stroke-width="2.5" stroke-linecap="round"/><line x1="100" y1="64" x2="84" y2="66" stroke="#8D6E63" stroke-width="2.5" stroke-linecap="round"/><line x1="100" y1="73" x2="84" y2="72" stroke="#8D6E63" stroke-width="2.5" stroke-linecap="round"/></svg>`
  },
  {
    id: 'dog', name: '小狗', category: 'animals', bg: '#EFEBE9',
    svg: `<svg viewBox="0 0 120 120"><ellipse cx="26" cy="60" rx="14" ry="26" fill="#8D6E63" transform="rotate(14 26 60)"/><ellipse cx="94" cy="60" rx="14" ry="26" fill="#8D6E63" transform="rotate(-14 94 60)"/><circle cx="60" cy="62" r="34" fill="#D7B18A" stroke="#8D6E63" stroke-width="3"/><ellipse cx="60" cy="74" rx="18" ry="14" fill="#FFF3E0"/><circle cx="47" cy="56" r="4.5" fill="#3E2723"/><circle cx="73" cy="56" r="4.5" fill="#3E2723"/><ellipse cx="60" cy="67" rx="6.5" ry="5" fill="#3E2723"/><path d="M53,77 Q60,83 67,77" fill="none" stroke="#3E2723" stroke-width="3" stroke-linecap="round"/><ellipse cx="60" cy="83" rx="5" ry="6" fill="#FF8A80"/></svg>`
  },
  {
    id: 'rabbit', name: '小兔', category: 'animals', bg: '#FCE4EC',
    svg: `<svg viewBox="0 0 120 120"><ellipse cx="44" cy="30" rx="10" ry="24" fill="#FFFFFF" stroke="#E0A3B5" stroke-width="3" transform="rotate(-8 44 30)"/><ellipse cx="76" cy="30" rx="10" ry="24" fill="#FFFFFF" stroke="#E0A3B5" stroke-width="3" transform="rotate(8 76 30)"/><ellipse cx="44" cy="31" rx="5" ry="15" fill="#FFCDD2" transform="rotate(-8 44 31)"/><ellipse cx="76" cy="31" rx="5" ry="15" fill="#FFCDD2" transform="rotate(8 76 31)"/><circle cx="60" cy="70" r="31" fill="#FFFFFF" stroke="#E0A3B5" stroke-width="3"/><circle cx="48" cy="66" r="4" fill="#3E2723"/><circle cx="72" cy="66" r="4" fill="#3E2723"/><circle cx="40" cy="75" r="5" fill="#FFCDD2" opacity="0.8"/><circle cx="80" cy="75" r="5" fill="#FFCDD2" opacity="0.8"/><polygon points="56,74 64,74 60,79" fill="#FF8A80"/><path d="M54,83 Q60,87 66,83" fill="none" stroke="#5D4037" stroke-width="2.5" stroke-linecap="round"/></svg>`
  },
  {
    id: 'duck', name: '小鸭', category: 'animals', bg: '#FFFDE7',
    svg: `<svg viewBox="0 0 120 120"><ellipse cx="60" cy="78" rx="34" ry="24" fill="#FFD54F" stroke="#F9A825" stroke-width="3"/><circle cx="54" cy="46" r="24" fill="#FFE082" stroke="#F9A825" stroke-width="3"/><ellipse cx="78" cy="52" rx="14" ry="7" fill="#FF8F00"/><circle cx="52" cy="42" r="4" fill="#3E2723"/><circle cx="53.2" cy="40.8" r="1.4" fill="#FFF"/><path d="M44,74 Q58,64 74,78 Q58,90 44,74 Z" fill="#FFCA28" stroke="#F9A825" stroke-width="2.5"/></svg>`
  },
  {
    id: 'bear', name: '小熊', category: 'animals', bg: '#EFEBE9',
    svg: `<svg viewBox="0 0 120 120"><circle cx="32" cy="36" r="14" fill="#A16B47" stroke="#6D4327" stroke-width="3"/><circle cx="88" cy="36" r="14" fill="#A16B47" stroke="#6D4327" stroke-width="3"/><circle cx="32" cy="36" r="7" fill="#E0B089"/><circle cx="88" cy="36" r="7" fill="#E0B089"/><circle cx="60" cy="64" r="34" fill="#A16B47" stroke="#6D4327" stroke-width="3"/><ellipse cx="60" cy="74" rx="16" ry="13" fill="#E6C2A3"/><circle cx="47" cy="57" r="4.5" fill="#3E2723"/><circle cx="73" cy="57" r="4.5" fill="#3E2723"/><ellipse cx="60" cy="68" rx="6" ry="4.5" fill="#3E2723"/><path d="M53,78 Q60,84 67,78" fill="none" stroke="#3E2723" stroke-width="3" stroke-linecap="round"/></svg>`
  },
  {
    id: 'fish', name: '小鱼', category: 'animals', bg: '#E3F2FD',
    svg: `<svg viewBox="0 0 120 120"><polygon points="82,60 108,38 104,60 108,82" fill="#42A5F5" stroke="#1976D2" stroke-width="3" stroke-linejoin="round"/><ellipse cx="54" cy="60" rx="34" ry="24" fill="#4FC3F7" stroke="#1976D2" stroke-width="3"/><path d="M50,37 Q62,60 50,83" fill="none" stroke="#FFFFFF" stroke-width="5" opacity="0.8"/><path d="M64,40 Q74,60 64,80" fill="none" stroke="#FFFFFF" stroke-width="4" opacity="0.7"/><circle cx="36" cy="54" r="5" fill="#FFFFFF"/><circle cx="35" cy="54" r="2.8" fill="#1A237E"/><path d="M24,65 Q30,70 36,66" fill="none" stroke="#1976D2" stroke-width="3" stroke-linecap="round"/></svg>`
  },

  // ================= 水果 (fruits) =================
  {
    id: 'apple', name: '苹果', category: 'fruits', bg: '#FFEBEE',
    svg: `<svg viewBox="0 0 120 120"><path d="M60,34 C44,24 22,38 24,64 C26,90 44,102 60,96 C76,102 94,90 96,64 C98,38 76,24 60,34 Z" fill="#FF5252" stroke="#D32F2F" stroke-width="3"/><path d="M60,34 Q62,20 68,16" fill="none" stroke="#795548" stroke-width="5" stroke-linecap="round"/><path d="M63,24 Q80,14 84,28 Q72,34 63,24 Z" fill="#66BB6A" stroke="#388E3C" stroke-width="2.5"/><ellipse cx="42" cy="52" rx="7" ry="12" fill="#FF8A80" opacity="0.55" transform="rotate(-18 42 52)"/></svg>`
  },
  {
    id: 'banana', name: '香蕉', category: 'fruits', bg: '#FFFDE7',
    svg: `<svg viewBox="0 0 120 120"><path d="M26,76 C36,96 76,94 94,54 C100,40 94,26 88,22 C84,42 66,68 32,70 Z" fill="#FFD54F" stroke="#F57F17" stroke-width="3.5" stroke-linejoin="round"/><path d="M88,22 L94,16" stroke="#795548" stroke-width="5" stroke-linecap="round"/><path d="M36,78 C54,84 76,74 88,48" fill="none" stroke="#FFF9C4" stroke-width="4" stroke-linecap="round"/></svg>`
  },
  {
    id: 'watermelon', name: '西瓜', category: 'fruits', bg: '#E8F5E9',
    svg: `<svg viewBox="0 0 120 120"><path d="M16,52 A44,44 0 0,0 104,52 Z" fill="#43A047" stroke="#2E7D32" stroke-width="3"/><path d="M23,52 A37,37 0 0,0 97,52 Z" fill="#E8F5E9"/><path d="M27,52 A33,33 0 0,0 93,52 Z" fill="#FF5252"/><circle cx="44" cy="64" r="3" fill="#3E2723"/><circle cx="60" cy="70" r="3" fill="#3E2723"/><circle cx="76" cy="64" r="3" fill="#3E2723"/><circle cx="52" cy="58" r="2.5" fill="#3E2723"/><circle cx="68" cy="58" r="2.5" fill="#3E2723"/></svg>`
  },
  {
    id: 'strawberry', name: '草莓', category: 'fruits', bg: '#FCE4EC',
    svg: `<svg viewBox="0 0 120 120"><path d="M60,98 C36,92 26,64 32,44 C36,30 50,28 60,32 C70,28 84,30 88,44 C94,64 84,92 60,98 Z" fill="#FF4081" stroke="#C2185B" stroke-width="3"/><path d="M40,34 L60,22 L80,34 L68,38 L60,28 L52,38 Z" fill="#66BB6A" stroke="#2E7D32" stroke-width="2.5" stroke-linejoin="round"/><circle cx="48" cy="52" r="2.6" fill="#FFF59D"/><circle cx="72" cy="52" r="2.6" fill="#FFF59D"/><circle cx="60" cy="62" r="2.6" fill="#FFF59D"/><circle cx="48" cy="72" r="2.6" fill="#FFF59D"/><circle cx="72" cy="72" r="2.6" fill="#FFF59D"/><circle cx="60" cy="82" r="2.6" fill="#FFF59D"/></svg>`
  },
  {
    id: 'grape', name: '葡萄', category: 'fruits', bg: '#F3E5F5',
    svg: `<svg viewBox="0 0 120 120"><path d="M60,28 L60,16" stroke="#795548" stroke-width="5" stroke-linecap="round"/><path d="M60,22 Q78,12 82,26 Q70,32 60,22 Z" fill="#66BB6A" stroke="#388E3C" stroke-width="2"/><circle cx="44" cy="44" r="12" fill="#AB47BC" stroke="#7B1FA2" stroke-width="2.5"/><circle cx="60" cy="44" r="12" fill="#BA68C8" stroke="#7B1FA2" stroke-width="2.5"/><circle cx="76" cy="44" r="12" fill="#AB47BC" stroke="#7B1FA2" stroke-width="2.5"/><circle cx="52" cy="62" r="12" fill="#BA68C8" stroke="#7B1FA2" stroke-width="2.5"/><circle cx="68" cy="62" r="12" fill="#AB47BC" stroke="#7B1FA2" stroke-width="2.5"/><circle cx="60" cy="80" r="12" fill="#9C27B0" stroke="#7B1FA2" stroke-width="2.5"/></svg>`
  },
  {
    id: 'orange', name: '橙子', category: 'fruits', bg: '#FFF3E0',
    svg: `<svg viewBox="0 0 120 120"><circle cx="60" cy="64" r="34" fill="#FFA726" stroke="#EF6C00" stroke-width="3"/><path d="M60,30 Q62,20 66,18" stroke="#795548" stroke-width="4.5" stroke-linecap="round"/><path d="M62,26 Q78,16 82,28 Q72,34 62,26 Z" fill="#66BB6A" stroke="#2E7D32" stroke-width="2"/><circle cx="45" cy="52" r="3" fill="#FFE0B2"/><circle cx="52" cy="46" r="2.2" fill="#FFE0B2"/><circle cx="74" cy="72" r="2.5" fill="#FB8C00"/></svg>`
  },

  // ================= 图形 (shapes) =================
  {
    id: 'circle', name: '圆形', category: 'shapes', bg: '#E3F2FD',
    svg: `<svg viewBox="0 0 120 120"><circle cx="60" cy="60" r="36" fill="#42A5F5" stroke="#1E88E5" stroke-width="5"/><circle cx="48" cy="48" r="7" fill="#90CAF9" opacity="0.7"/></svg>`
  },
  {
    id: 'triangle', name: '三角形', category: 'shapes', bg: '#E8F5E9',
    svg: `<svg viewBox="0 0 120 120"><polygon points="60,20 98,92 22,92" fill="#66BB6A" stroke="#2E7D32" stroke-width="5" stroke-linejoin="round"/></svg>`
  },
  {
    id: 'square', name: '正方形', category: 'shapes', bg: '#FFF3E0',
    svg: `<svg viewBox="0 0 120 120"><rect x="24" y="24" width="72" height="72" rx="10" fill="#FFA726" stroke="#EF6C00" stroke-width="5"/></svg>`
  },
  {
    id: 'star', name: '五角星', category: 'shapes', bg: '#FFFDE7',
    svg: `<svg viewBox="0 0 120 120"><polygon points="60,16 73,44 104,48 81,69 87,100 60,85 33,100 39,69 16,48 47,44" fill="#FFD54F" stroke="#F9A825" stroke-width="4.5" stroke-linejoin="round"/></svg>`
  },
  {
    id: 'heart', name: '爱心', category: 'shapes', bg: '#FCE4EC',
    svg: `<svg viewBox="0 0 120 120"><path d="M60,96 C26,74 18,52 24,36 C30,22 48,22 60,36 C72,22 90,22 96,36 C102,52 94,74 60,96 Z" fill="#FF5277" stroke="#D81B60" stroke-width="4.5" stroke-linejoin="round"/></svg>`
  },
  {
    id: 'moon', name: '月亮', category: 'shapes', bg: '#EDE7F6',
    svg: `<svg viewBox="0 0 120 120"><path d="M74,22 A36,36 0 1,0 92,84 A28,28 0 1,1 74,22 Z" fill="#FFD54F" stroke="#F9A825" stroke-width="4" stroke-linejoin="round"/></svg>`
  },

  // ================= 交通工具 (vehicles) =================
  {
    id: 'car', name: '小汽车', category: 'vehicles', bg: '#FFEBEE',
    svg: `<svg viewBox="0 0 120 120"><path d="M20,74 L26,52 L42,40 L78,40 L94,54 L102,74 Z" fill="#FF6B6B" stroke="#D32F2F" stroke-width="3.5" stroke-linejoin="round"/><rect x="38" y="46" width="18" height="14" rx="3" fill="#E3F2FD"/><rect x="62" y="46" width="20" height="14" rx="3" fill="#E3F2FD"/><circle cx="38" cy="78" r="11" fill="#455A64" stroke="#263238" stroke-width="3"/><circle cx="38" cy="78" r="4.5" fill="#CFD8DC"/><circle cx="84" cy="78" r="11" fill="#455A64" stroke="#263238" stroke-width="3"/><circle cx="84" cy="78" r="4.5" fill="#CFD8DC"/></svg>`
  },
  {
    id: 'bus', name: '公交车', category: 'vehicles', bg: '#FFF8E1',
    svg: `<svg viewBox="0 0 120 120"><rect x="16" y="36" width="88" height="44" rx="10" fill="#FFCA28" stroke="#F57F17" stroke-width="3.5"/><rect x="24" y="44" width="18" height="16" rx="3" fill="#E3F2FD"/><rect x="48" y="44" width="18" height="16" rx="3" fill="#E3F2FD"/><rect x="72" y="44" width="24" height="16" rx="3" fill="#E3F2FD"/><circle cx="36" cy="82" r="10" fill="#455A64" stroke="#263238" stroke-width="3"/><circle cx="84" cy="82" r="10" fill="#455A64" stroke="#263238" stroke-width="3"/></svg>`
  },
  {
    id: 'train', name: '小火车', category: 'vehicles', bg: '#E8F5E9',
    svg: `<svg viewBox="0 0 120 120"><rect x="26" y="34" width="14" height="22" rx="4" fill="#FF7043"/><rect x="20" y="52" width="52" height="30" rx="6" fill="#42A5F5" stroke="#1565C0" stroke-width="3"/><rect x="68" y="38" width="32" height="44" rx="6" fill="#66BB6A" stroke="#2E7D32" stroke-width="3"/><rect x="74" y="46" width="18" height="14" rx="3" fill="#E3F2FD"/><circle cx="36" cy="84" r="9" fill="#455A64"/><circle cx="62" cy="84" r="9" fill="#455A64"/><circle cx="86" cy="84" r="9" fill="#455A64"/></svg>`
  },
  {
    id: 'plane', name: '飞机', category: 'vehicles', bg: '#E3F2FD',
    svg: `<svg viewBox="0 0 120 120"><path d="M16,64 L50,54 L66,24 L76,24 L68,54 L96,52 L106,60 L96,68 L68,66 L76,96 L66,96 L50,66 L16,64 Z" fill="#4FC3F7" stroke="#0277BD" stroke-width="3.5" stroke-linejoin="round"/><circle cx="84" cy="60" r="4" fill="#FFFFFF"/></svg>`
  },
  {
    id: 'boat', name: '轮船', category: 'vehicles', bg: '#E0F7FA',
    svg: `<svg viewBox="0 0 120 120"><rect x="44" y="36" width="32" height="24" rx="5" fill="#FFFFFF" stroke="#0288D1" stroke-width="3"/><rect x="54" y="24" width="12" height="14" rx="2" fill="#FF7043"/><polygon points="18,60 102,60 90,86 30,86" fill="#29B6F6" stroke="#0277BD" stroke-width="3.5" stroke-linejoin="round"/><circle cx="54" cy="48" r="4" fill="#81D4FA"/><circle cx="66" cy="48" r="4" fill="#81D4FA"/></svg>`
  },
  {
    id: 'bike', name: '自行车', category: 'vehicles', bg: '#F1F8E9',
    svg: `<svg viewBox="0 0 120 120"><circle cx="32" cy="76" r="18" fill="none" stroke="#455A64" stroke-width="5"/><circle cx="88" cy="76" r="18" fill="none" stroke="#455A64" stroke-width="5"/><polyline points="32,76 54,48 80,48 88,76 56,76 32,76" fill="none" stroke="#FF7043" stroke-width="5" stroke-linejoin="round"/><line x1="54" y1="48" x2="48" y2="38" stroke="#455A64" stroke-width="5" stroke-linecap="round"/><line x1="42" y1="38" x2="56" y2="38" stroke="#455A64" stroke-width="5" stroke-linecap="round"/><line x1="80" y1="48" x2="76" y2="36" stroke="#455A64" stroke-width="5" stroke-linecap="round"/><line x1="76" y1="36" x2="88" y2="36" stroke="#455A64" stroke-width="5" stroke-linecap="round"/></svg>`
  }
,

  // ================= 颜色 (colors) =================
  {
    id: 'red', name: '红色', category: 'colors', bg: '#FFEBEE',
    svg: `<svg viewBox="0 0 120 120"><ellipse cx="60" cy="54" rx="30" ry="35" fill="#FF5252" stroke="#D32F2F" stroke-width="4"/><ellipse cx="48" cy="40" rx="6" ry="11" fill="#FF8A80" opacity="0.65" transform="rotate(-18 48 40)"/><polygon points="54,88 66,88 60,96" fill="#D32F2F"/><path d="M60,96 Q54,104 64,112" fill="none" stroke="#8D6E63" stroke-width="3" stroke-linecap="round"/></svg>`
  },
  {
    id: 'yellow', name: '黄色', category: 'colors', bg: '#FFFDE7',
    svg: `<svg viewBox="0 0 120 120"><ellipse cx="60" cy="54" rx="30" ry="35" fill="#FFD54F" stroke="#F9A825" stroke-width="4"/><ellipse cx="48" cy="40" rx="6" ry="11" fill="#FFF9C4" opacity="0.8" transform="rotate(-18 48 40)"/><polygon points="54,88 66,88 60,96" fill="#F9A825"/><path d="M60,96 Q54,104 64,112" fill="none" stroke="#8D6E63" stroke-width="3" stroke-linecap="round"/></svg>`
  },
  {
    id: 'blue', name: '蓝色', category: 'colors', bg: '#E3F2FD',
    svg: `<svg viewBox="0 0 120 120"><ellipse cx="60" cy="54" rx="30" ry="35" fill="#42A5F5" stroke="#1976D2" stroke-width="4"/><ellipse cx="48" cy="40" rx="6" ry="11" fill="#90CAF9" opacity="0.7" transform="rotate(-18 48 40)"/><polygon points="54,88 66,88 60,96" fill="#1976D2"/><path d="M60,96 Q54,104 64,112" fill="none" stroke="#8D6E63" stroke-width="3" stroke-linecap="round"/></svg>`
  },
  {
    id: 'green', name: '绿色', category: 'colors', bg: '#E8F5E9',
    svg: `<svg viewBox="0 0 120 120"><ellipse cx="60" cy="54" rx="30" ry="35" fill="#48C78E" stroke="#2E7D32" stroke-width="4"/><ellipse cx="48" cy="40" rx="6" ry="11" fill="#A5D6A7" opacity="0.75" transform="rotate(-18 48 40)"/><polygon points="54,88 66,88 60,96" fill="#2E7D32"/><path d="M60,96 Q54,104 64,112" fill="none" stroke="#8D6E63" stroke-width="3" stroke-linecap="round"/></svg>`
  },
  {
    id: 'pink', name: '粉色', category: 'colors', bg: '#FCE4EC',
    svg: `<svg viewBox="0 0 120 120"><ellipse cx="60" cy="54" rx="30" ry="35" fill="#FF80AB" stroke="#D81B60" stroke-width="4"/><ellipse cx="48" cy="40" rx="6" ry="11" fill="#F8BBD0" opacity="0.75" transform="rotate(-18 48 40)"/><polygon points="54,88 66,88 60,96" fill="#D81B60"/><path d="M60,96 Q54,104 64,112" fill="none" stroke="#8D6E63" stroke-width="3" stroke-linecap="round"/></svg>`
  },
  {
    id: 'purple', name: '紫色', category: 'colors', bg: '#F3E5F5',
    svg: `<svg viewBox="0 0 120 120"><ellipse cx="60" cy="54" rx="30" ry="35" fill="#AB47BC" stroke="#6A1B9A" stroke-width="4"/><ellipse cx="48" cy="40" rx="6" ry="11" fill="#CE93D8" opacity="0.7" transform="rotate(-18 48 40)"/><polygon points="54,88 66,88 60,96" fill="#6A1B9A"/><path d="M60,96 Q54,104 64,112" fill="none" stroke="#8D6E63" stroke-width="3" stroke-linecap="round"/></svg>`
  }
];

// 兼容别名
window.FLIP_CARDS = window.BABY_CARDS;
