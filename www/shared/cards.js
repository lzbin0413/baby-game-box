/**
 * 离线卡片图库（144 张原创纯 SVG 矢量插画，回归 6 大基础认知分类，区分基础 115 张 + 进阶 29 张）
 * 每张卡含 id / name / tag / speech / category / level / bg / svg，图文与完整语音 100% 一致。
 */
window.BABY_CARDS = [
  // ================= animals（共26张：基础24 + 进阶2）=================
  {
    id: 'cat', name: '小猫', tag: '喵喵喵', speech: '这是一只小猫，喵喵喵', category: 'animals', level: 'basic', bg: '#FFF3E0',
    svg: `<svg viewBox="0 0 120 120"><polygon points="26,48 34,18 54,36" fill="#FFB74D" stroke="#E67E22" stroke-width="3" stroke-linejoin="round"/><polygon points="94,48 86,18 66,36" fill="#FFB74D" stroke="#E67E22" stroke-width="3" stroke-linejoin="round"/><polygon points="33,42 37,26 48,37" fill="#FFCDD2"/><polygon points="87,42 83,26 72,37" fill="#FFCDD2"/><circle cx="60" cy="64" r="34" fill="#FFB74D" stroke="#E67E22" stroke-width="3"/><circle cx="47" cy="60" r="4.5" fill="#3E2723"/><circle cx="73" cy="60" r="4.5" fill="#3E2723"/><circle cx="48.5" cy="58.5" r="1.5" fill="#FFF"/><circle cx="74.5" cy="58.5" r="1.5" fill="#FFF"/><polygon points="56,69 64,69 60,74" fill="#FF7043"/><path d="M52,78 Q60,84 68,78" fill="none" stroke="#3E2723" stroke-width="3" stroke-linecap="round"/><line x1="20" y1="64" x2="36" y2="66" stroke="#8D6E63" stroke-width="2.5" stroke-linecap="round"/><line x1="20" y1="73" x2="36" y2="72" stroke="#8D6E63" stroke-width="2.5" stroke-linecap="round"/><line x1="100" y1="64" x2="84" y2="66" stroke="#8D6E63" stroke-width="2.5" stroke-linecap="round"/><line x1="100" y1="73" x2="84" y2="72" stroke="#8D6E63" stroke-width="2.5" stroke-linecap="round"/></svg>`
  },
  {
    id: 'dog', name: '小狗', tag: '汪汪汪', speech: '这是一只小狗，汪汪汪', category: 'animals', level: 'basic', bg: '#EFEBE9',
    svg: `<svg viewBox="0 0 120 120"><ellipse cx="26" cy="60" rx="14" ry="26" fill="#8D6E63" transform="rotate(14 26 60)"/><ellipse cx="94" cy="60" rx="14" ry="26" fill="#8D6E63" transform="rotate(-14 94 60)"/><circle cx="60" cy="62" r="34" fill="#D7B18A" stroke="#8D6E63" stroke-width="3"/><ellipse cx="60" cy="74" rx="18" ry="14" fill="#FFF3E0"/><circle cx="47" cy="56" r="4.5" fill="#3E2723"/><circle cx="73" cy="56" r="4.5" fill="#3E2723"/><ellipse cx="60" cy="67" rx="6.5" ry="5" fill="#3E2723"/><path d="M53,77 Q60,83 67,77" fill="none" stroke="#3E2723" stroke-width="3" stroke-linecap="round"/><ellipse cx="60" cy="83" rx="5" ry="6" fill="#FF8A80"/></svg>`
  },
  {
    id: 'rabbit', name: '小白兔', tag: '长耳朵', speech: '这是一只长耳朵的小白兔', category: 'animals', level: 'basic', bg: '#FCE4EC',
    svg: `<svg viewBox="0 0 120 120"><ellipse cx="44" cy="30" rx="10" ry="24" fill="#FFFFFF" stroke="#E0A3B5" stroke-width="3" transform="rotate(-8 44 30)"/><ellipse cx="76" cy="30" rx="10" ry="24" fill="#FFFFFF" stroke="#E0A3B5" stroke-width="3" transform="rotate(8 76 30)"/><ellipse cx="44" cy="31" rx="5" ry="15" fill="#FFCDD2" transform="rotate(-8 44 31)"/><ellipse cx="76" cy="31" rx="5" ry="15" fill="#FFCDD2" transform="rotate(8 76 31)"/><circle cx="60" cy="70" r="31" fill="#FFFFFF" stroke="#E0A3B5" stroke-width="3"/><circle cx="48" cy="66" r="4" fill="#3E2723"/><circle cx="72" cy="66" r="4" fill="#3E2723"/><circle cx="40" cy="75" r="5" fill="#FFCDD2" opacity="0.8"/><circle cx="80" cy="75" r="5" fill="#FFCDD2" opacity="0.8"/><polygon points="56,74 64,74 60,79" fill="#FF8A80"/><path d="M54,83 Q60,87 66,83" fill="none" stroke="#5D4037" stroke-width="2.5" stroke-linecap="round"/></svg>`
  },
  {
    id: 'duck', name: '小黄鸭', tag: '嘎嘎嘎', speech: '这是一只小黄鸭，嘎嘎嘎', category: 'animals', level: 'basic', bg: '#FFFDE7',
    svg: `<svg viewBox="0 0 120 120"><ellipse cx="60" cy="78" rx="34" ry="24" fill="#FFD54F" stroke="#F9A825" stroke-width="3"/><circle cx="54" cy="46" r="24" fill="#FFE082" stroke="#F9A825" stroke-width="3"/><ellipse cx="78" cy="52" rx="14" ry="7" fill="#FF8F00"/><circle cx="52" cy="42" r="4" fill="#3E2723"/><circle cx="53.2" cy="40.8" r="1.4" fill="#FFF"/><path d="M44,74 Q58,64 74,78 Q58,90 44,74 Z" fill="#FFCA28" stroke="#F9A825" stroke-width="2.5"/></svg>`
  },
  {
    id: 'bear', name: '小棕熊', tag: '圆耳朵', speech: '这是一只圆耳朵的小棕熊', category: 'animals', level: 'basic', bg: '#EFEBE9',
    svg: `<svg viewBox="0 0 120 120"><circle cx="32" cy="36" r="14" fill="#A16B47" stroke="#6D4327" stroke-width="3"/><circle cx="88" cy="36" r="14" fill="#A16B47" stroke="#6D4327" stroke-width="3"/><circle cx="32" cy="36" r="7" fill="#E0B089"/><circle cx="88" cy="36" r="7" fill="#E0B089"/><circle cx="60" cy="64" r="34" fill="#A16B47" stroke="#6D4327" stroke-width="3"/><ellipse cx="60" cy="74" rx="16" ry="13" fill="#E6C2A3"/><circle cx="47" cy="57" r="4.5" fill="#3E2723"/><circle cx="73" cy="57" r="4.5" fill="#3E2723"/><ellipse cx="60" cy="68" rx="6" ry="4.5" fill="#3E2723"/><path d="M53,78 Q60,84 67,78" fill="none" stroke="#3E2723" stroke-width="3" stroke-linecap="round"/></svg>`
  },
  {
    id: 'fish', name: '小蓝鱼', tag: '水里游', speech: '这是一条蓝色的小鱼', category: 'animals', level: 'basic', bg: '#E3F2FD',
    svg: `<svg viewBox="0 0 120 120"><polygon points="82,60 108,38 104,60 108,82" fill="#42A5F5" stroke="#1976D2" stroke-width="3" stroke-linejoin="round"/><ellipse cx="54" cy="60" rx="34" ry="24" fill="#4FC3F7" stroke="#1976D2" stroke-width="3"/><path d="M50,37 Q62,60 50,83" fill="none" stroke="#FFFFFF" stroke-width="5" opacity="0.8"/><path d="M64,40 Q74,60 64,80" fill="none" stroke="#FFFFFF" stroke-width="4" opacity="0.7"/><circle cx="36" cy="54" r="5" fill="#FFFFFF"/><circle cx="35" cy="54" r="2.8" fill="#1A237E"/><path d="M24,65 Q30,70 36,66" fill="none" stroke="#1976D2" stroke-width="3" stroke-linecap="round"/></svg>`
  },
  {
    id: 'elephant', name: '大象', tag: '长鼻子', speech: '这是一头长鼻子的大象', category: 'animals', level: 'basic', bg: '#E8EAF6',
    svg: `<svg viewBox="0 0 120 120"><ellipse cx="26" cy="58" rx="18" ry="26" fill="#90A4AE" stroke="#607D8B" stroke-width="3"/><ellipse cx="94" cy="58" rx="18" ry="26" fill="#90A4AE" stroke="#607D8B" stroke-width="3"/><ellipse cx="28" cy="60" rx="10" ry="16" fill="#FFCDD2" opacity="0.7"/><ellipse cx="92" cy="60" rx="10" ry="16" fill="#FFCDD2" opacity="0.7"/><circle cx="60" cy="56" r="30" fill="#B0BEC5" stroke="#607D8B" stroke-width="3"/><path d="M54,64 C54,84 56,96 72,96 C80,96 82,88 76,84 C70,82 66,84 66,76 L66,64" fill="#B0BEC5" stroke="#607D8B" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><circle cx="48" cy="50" r="4" fill="#263238"/><circle cx="72" cy="50" r="4" fill="#263238"/><circle cx="49" cy="49" r="1.4" fill="#FFF"/><circle cx="73" cy="49" r="1.4" fill="#FFF"/></svg>`
  },
  {
    id: 'frog', name: '小青蛙', tag: '呱呱呱', speech: '这是一只绿色的小青蛙，呱呱呱', category: 'animals', level: 'basic', bg: '#E8F5E9',
    svg: `<svg viewBox="0 0 120 120"><circle cx="40" cy="36" r="14" fill="#66BB6A" stroke="#2E7D32" stroke-width="3"/><circle cx="80" cy="36" r="14" fill="#66BB6A" stroke="#2E7D32" stroke-width="3"/><circle cx="40" cy="36" r="8" fill="#FFFFFF"/><circle cx="80" cy="36" r="8" fill="#FFFFFF"/><circle cx="40" cy="36" r="4" fill="#1B5E20"/><circle cx="80" cy="36" r="4" fill="#1B5E20"/><ellipse cx="60" cy="68" rx="38" ry="28" fill="#66BB6A" stroke="#2E7D32" stroke-width="3"/><ellipse cx="60" cy="76" rx="24" ry="14" fill="#C8E6C9"/><circle cx="34" cy="68" r="5" fill="#FFAB91" opacity="0.75"/><circle cx="86" cy="68" r="5" fill="#FFAB91" opacity="0.75"/><path d="M40,68 Q60,82 80,68" fill="none" stroke="#1B5E20" stroke-width="3.5" stroke-linecap="round"/></svg>`
  },
  {
    id: 'pig', name: '小粉猪', tag: '哼哼哼', speech: '这是一只粉色的小猪，哼哼哼', category: 'animals', level: 'basic', bg: '#FCE4EC',
    svg: `<svg viewBox="0 0 120 120"><polygon points="24,44 30,20 50,34" fill="#F48FB1" stroke="#EC407A" stroke-width="3" stroke-linejoin="round"/><polygon points="96,44 90,20 70,34" fill="#F48FB1" stroke="#EC407A" stroke-width="3" stroke-linejoin="round"/><circle cx="60" cy="64" r="34" fill="#F8BBD0" stroke="#EC407A" stroke-width="3"/><circle cx="46" cy="56" r="4" fill="#3E2723"/><circle cx="74" cy="56" r="4" fill="#3E2723"/><ellipse cx="60" cy="71" rx="16" ry="11" fill="#F48FB1" stroke="#EC407A" stroke-width="2.5"/><ellipse cx="54" cy="71" rx="3" ry="4.5" fill="#AD1457"/><ellipse cx="66" cy="71" rx="3" ry="4.5" fill="#AD1457"/></svg>`
  },
  {
    id: 'cow', name: '小奶牛', tag: '哞哞哞', speech: '这是一头黑白花的小奶牛，哞哞哞', category: 'animals', level: 'basic', bg: '#F5F5F5',
    svg: `<svg viewBox="0 0 120 120"><path d="M36,30 Q30,18 40,22" fill="none" stroke="#FFB74D" stroke-width="6" stroke-linecap="round"/><path d="M84,30 Q90,18 80,22" fill="none" stroke="#FFB74D" stroke-width="6" stroke-linecap="round"/><ellipse cx="24" cy="46" rx="12" ry="7" fill="#37474F" transform="rotate(-18 24 46)"/><ellipse cx="96" cy="46" rx="12" ry="7" fill="#37474F" transform="rotate(18 96 46)"/><circle cx="60" cy="62" r="33" fill="#FFFFFF" stroke="#546E7A" stroke-width="3"/><circle cx="44" cy="48" r="10" fill="#37474F"/><circle cx="78" cy="56" r="8" fill="#37474F"/><circle cx="46" cy="56" r="4" fill="#263238"/><circle cx="74" cy="56" r="4" fill="#263238"/><ellipse cx="60" cy="78" rx="22" ry="14" fill="#FFCDD2" stroke="#E57373" stroke-width="2.5"/><circle cx="52" cy="76" r="2.8" fill="#5D4037"/><circle cx="68" cy="76" r="2.8" fill="#5D4037"/></svg>`
  },
  {
    id: 'chick', name: '小鸡', tag: '叽叽叽', speech: '这是一只黄色的毛茸茸小鸡，叽叽叽', category: 'animals', level: 'basic', bg: '#FFFDE7',
    svg: `<svg viewBox="0 0 120 120"><path d="M58,24 Q60,12 66,22 Q72,14 70,26" fill="none" stroke="#FF8F00" stroke-width="4" stroke-linecap="round"/><circle cx="60" cy="64" r="33" fill="#FFEE58" stroke="#FBC02D" stroke-width="3"/><ellipse cx="28" cy="68" rx="9" ry="14" fill="#FDD835" stroke="#FBC02D" stroke-width="2.5" transform="rotate(18 28 68)"/><ellipse cx="92" cy="68" rx="9" ry="14" fill="#FDD835" stroke="#FBC02D" stroke-width="2.5" transform="rotate(-18 92 68)"/><circle cx="47" cy="58" r="4.2" fill="#3E2723"/><circle cx="73" cy="58" r="4.2" fill="#3E2723"/><circle cx="40" cy="66" r="4.5" fill="#FFAB91" opacity="0.7"/><circle cx="80" cy="66" r="4.5" fill="#FFAB91" opacity="0.7"/><polygon points="53,67 67,67 60,77" fill="#FF7043" stroke="#E64A19" stroke-width="2" stroke-linejoin="round"/></svg>`
  },
  {
    id: 'panda', name: '大熊猫', tag: '黑眼圈', speech: '这是一只黑眼圈的大熊猫', category: 'animals', level: 'basic', bg: '#E8F5E9',
    svg: `<svg viewBox="0 0 120 120"><circle cx="32" cy="34" r="13" fill="#263238"/><circle cx="88" cy="34" r="13" fill="#263238"/><circle cx="60" cy="64" r="34" fill="#FFFFFF" stroke="#37474F" stroke-width="3"/><ellipse cx="45" cy="60" rx="10" ry="12" fill="#263238" transform="rotate(-14 45 60)"/><ellipse cx="75" cy="60" rx="10" ry="12" fill="#263238" transform="rotate(14 75 60)"/><circle cx="46" cy="58" r="3.5" fill="#FFFFFF"/><circle cx="74" cy="58" r="3.5" fill="#FFFFFF"/><circle cx="46.5" cy="58" r="1.8" fill="#263238"/><circle cx="73.5" cy="58" r="1.8" fill="#263238"/><ellipse cx="60" cy="70" rx="6" ry="4" fill="#263238"/><path d="M53,78 Q60,84 67,78" fill="none" stroke="#263238" stroke-width="3" stroke-linecap="round"/></svg>`
  },
  {
    id: 'mouse', name: '小老鼠', tag: '吱吱吱', speech: '这是一只大耳朵的小老鼠，吱吱吱', category: 'animals', level: 'basic', bg: '#ECEFF1',
    svg: `<svg viewBox="0 0 120 120"><circle cx="32" cy="36" r="18" fill="#B0BEC5" stroke="#607D8B" stroke-width="3"/><circle cx="88" cy="36" r="18" fill="#B0BEC5" stroke="#607D8B" stroke-width="3"/><circle cx="32" cy="36" r="10" fill="#FFCDD2"/><circle cx="88" cy="36" r="10" fill="#FFCDD2"/><ellipse cx="60" cy="68" rx="32" ry="28" fill="#CFD8DC" stroke="#607D8B" stroke-width="3"/><circle cx="48" cy="62" r="4" fill="#263238"/><circle cx="72" cy="62" r="4" fill="#263238"/><circle cx="49" cy="60.5" r="1.4" fill="#FFF"/><circle cx="73" cy="60.5" r="1.4" fill="#FFF"/><ellipse cx="60" cy="75" rx="6" ry="4.5" fill="#FF8A80"/><line x1="22" y1="70" x2="40" y2="73" stroke="#607D8B" stroke-width="2.5" stroke-linecap="round"/><line x1="22" y1="78" x2="40" y2="78" stroke="#607D8B" stroke-width="2.5" stroke-linecap="round"/><line x1="98" y1="70" x2="80" y2="73" stroke="#607D8B" stroke-width="2.5" stroke-linecap="round"/><line x1="98" y1="78" x2="80" y2="78" stroke="#607D8B" stroke-width="2.5" stroke-linecap="round"/></svg>`
  },
  {
    id: 'tiger', name: '大老虎', tag: '嗷呜呜', speech: '这是一只头上有王字的大老虎，嗷呜呜', category: 'animals', level: 'basic', bg: '#FFF3E0',
    svg: `<svg viewBox="0 0 120 120"><circle cx="32" cy="36" r="13" fill="#FFA726" stroke="#E65100" stroke-width="3"/><circle cx="88" cy="36" r="13" fill="#FFA726" stroke="#E65100" stroke-width="3"/><circle cx="32" cy="36" r="6" fill="#FFE0B2"/><circle cx="88" cy="36" r="6" fill="#FFE0B2"/><circle cx="60" cy="64" r="34" fill="#FFA726" stroke="#E65100" stroke-width="3"/><path d="M50,38 H70 M52,44 H68 M50,50 H70 M60,38 V50" stroke="#4E342E" stroke-width="3" stroke-linecap="round"/><path d="M28,60 L38,62 M27,68 L37,68 M92,60 L82,62 M93,68 L83,68" stroke="#4E342E" stroke-width="3" stroke-linecap="round"/><ellipse cx="60" cy="76" rx="18" ry="13" fill="#FFF8E1"/><circle cx="46" cy="60" r="4.2" fill="#3E2723"/><circle cx="74" cy="60" r="4.2" fill="#3E2723"/><polygon points="54,70 66,70 60,76" fill="#FF7043"/><path d="M52,81 Q60,86 68,81" fill="none" stroke="#3E2723" stroke-width="3" stroke-linecap="round"/></svg>`
  },
  {
    id: 'horse', name: '小棕马', tag: '哒哒跑', speech: '这是一匹棕色的小马，哒哒跑', category: 'animals', level: 'basic', bg: '#EFEBE9',
    svg: `<svg viewBox="0 0 120 120"><polygon points="34,42 36,18 52,32" fill="#A16B47" stroke="#5D4037" stroke-width="3" stroke-linejoin="round"/><polygon points="86,42 84,18 68,32" fill="#A16B47" stroke="#5D4037" stroke-width="3" stroke-linejoin="round"/><path d="M52,26 Q60,14 68,26 Q74,22 72,34 H48 Z" fill="#5D4037"/><rect x="34" y="34" width="52" height="62" rx="24" fill="#A16B47" stroke="#5D4037" stroke-width="3"/><ellipse cx="60" cy="78" rx="24" ry="18" fill="#E6C2A3"/><circle cx="48" cy="54" r="4.2" fill="#263238"/><circle cx="72" cy="54" r="4.2" fill="#263238"/><circle cx="52" cy="74" r="3" fill="#5D4037"/><circle cx="68" cy="74" r="3" fill="#5D4037"/><path d="M52,85 Q60,91 68,85" fill="none" stroke="#5D4037" stroke-width="3" stroke-linecap="round"/></svg>`
  },
  {
    id: 'sheep', name: '小绵羊', tag: '咩咩咩', speech: '这是一只白白的小绵羊，咩咩咩', category: 'animals', level: 'basic', bg: '#FFF8E1',
    svg: `<svg viewBox="0 0 120 120"><circle cx="42" cy="36" r="14" fill="#FFFFFF" stroke="#CFD8DC" stroke-width="2.5"/><circle cx="60" cy="30" r="15" fill="#FFFFFF" stroke="#CFD8DC" stroke-width="2.5"/><circle cx="78" cy="36" r="14" fill="#FFFFFF" stroke="#CFD8DC" stroke-width="2.5"/><circle cx="32" cy="54" r="13" fill="#FFFFFF" stroke="#CFD8DC" stroke-width="2.5"/><circle cx="88" cy="54" r="13" fill="#FFFFFF" stroke="#CFD8DC" stroke-width="2.5"/><ellipse cx="26" cy="56" rx="11" ry="6" fill="#FFE0B2" stroke="#D7A87B" stroke-width="2.5" transform="rotate(-18 26 56)"/><ellipse cx="94" cy="56" rx="11" ry="6" fill="#FFE0B2" stroke="#D7A87B" stroke-width="2.5" transform="rotate(18 94 56)"/><circle cx="60" cy="64" r="28" fill="#FFE0B2" stroke="#D7A87B" stroke-width="3"/><circle cx="44" cy="40" r="11" fill="#FFFFFF"/><circle cx="60" cy="36" r="12" fill="#FFFFFF"/><circle cx="76" cy="40" r="11" fill="#FFFFFF"/><circle cx="49" cy="62" r="4" fill="#3E2723"/><circle cx="71" cy="62" r="4" fill="#3E2723"/><circle cx="42" cy="70" r="4.5" fill="#FFAB91" opacity="0.65"/><circle cx="78" cy="70" r="4.5" fill="#FFAB91" opacity="0.65"/><path d="M54,75 Q60,81 66,75" fill="none" stroke="#5D4037" stroke-width="3" stroke-linecap="round"/></svg>`
  },
  {
    id: 'monkey', name: '小猴子', tag: '爱爬树', speech: '这是一只调皮的小猴子', category: 'animals', level: 'basic', bg: '#FFF3E0',
    svg: `<svg viewBox="0 0 120 120"><circle cx="24" cy="58" r="13" fill="#A16B47" stroke="#6D4327" stroke-width="3"/><circle cx="96" cy="58" r="13" fill="#A16B47" stroke="#6D4327" stroke-width="3"/><circle cx="24" cy="58" r="7" fill="#FFCCBC"/><circle cx="96" cy="58" r="7" fill="#FFCCBC"/><circle cx="60" cy="60" r="34" fill="#A16B47" stroke="#6D4327" stroke-width="3"/><circle cx="49" cy="54" r="14" fill="#FFE0B2"/><circle cx="71" cy="54" r="14" fill="#FFE0B2"/><ellipse cx="60" cy="72" rx="26" ry="18" fill="#FFE0B2"/><circle cx="48" cy="54" r="4.2" fill="#3E2723"/><circle cx="72" cy="54" r="4.2" fill="#3E2723"/><circle cx="56" cy="66" r="2.2" fill="#6D4327"/><circle cx="64" cy="66" r="2.2" fill="#6D4327"/><path d="M48,76 Q60,86 72,76" fill="none" stroke="#6D4327" stroke-width="3" stroke-linecap="round"/></svg>`
  },
  {
    id: 'butterfly', name: '花蝴蝶', tag: '拍翅膀', speech: '这是一只彩色翅膀的花蝴蝶', category: 'animals', level: 'basic', bg: '#FCE4EC',
    svg: `<svg viewBox="0 0 120 120"><ellipse cx="38" cy="46" rx="22" ry="20" fill="#FF80AB" stroke="#D81B60" stroke-width="3" transform="rotate(-22 38 46)"/><ellipse cx="82" cy="46" rx="22" ry="20" fill="#FF80AB" stroke="#D81B60" stroke-width="3" transform="rotate(22 82 46)"/><ellipse cx="42" cy="76" rx="16" ry="15" fill="#FFD54F" stroke="#F57F17" stroke-width="3" transform="rotate(18 42 76)"/><ellipse cx="78" cy="76" rx="16" ry="15" fill="#FFD54F" stroke="#F57F17" stroke-width="3" transform="rotate(-18 78 76)"/><circle cx="36" cy="44" r="6" fill="#FFF9C4"/><circle cx="84" cy="44" r="6" fill="#FFF9C4"/><rect x="55" y="34" width="10" height="54" rx="5" fill="#5D4037"/><path d="M56,34 Q48,18 42,22 M64,34 Q72,18 78,22" fill="none" stroke="#5D4037" stroke-width="3" stroke-linecap="round"/></svg>`
  },
  {
    id: 'turtle', name: '小乌龟', tag: '硬壳壳', speech: '这是一只背着绿色硬壳的小乌龟', category: 'animals', level: 'basic', bg: '#E8F5E9',
    svg: `<svg viewBox="0 0 120 120"><ellipse cx="32" cy="82" rx="10" ry="7" fill="#81C784" stroke="#2E7D32" stroke-width="2.5"/><ellipse cx="82" cy="82" rx="10" ry="7" fill="#81C784" stroke="#2E7D32" stroke-width="2.5"/><circle cx="94" cy="64" r="14" fill="#81C784" stroke="#2E7D32" stroke-width="3"/><circle cx="99" cy="60" r="3.2" fill="#1B5E20"/><path d="M94,70 Q99,73 103,69" fill="none" stroke="#1B5E20" stroke-width="2.5" stroke-linecap="round"/><path d="M20,76 C20,44 38,34 58,34 C78,34 90,48 90,76 Z" fill="#43A047" stroke="#1B5E20" stroke-width="3.5" stroke-linejoin="round"/><polygon points="56,42 68,52 64,66 48,66 44,52" fill="#66BB6A" stroke="#1B5E20" stroke-width="2.5" stroke-linejoin="round"/><line x1="20" y1="76" x2="90" y2="76" stroke="#A5D6A7" stroke-width="5" stroke-linecap="round"/></svg>`
  },
  {
    id: 'giraffe', name: '长颈鹿', tag: '长脖子', speech: '这是一只长着长脖子的长颈鹿', category: 'animals', level: 'basic', bg: '#FFFDE7',
    svg: `<svg viewBox="0 0 120 120"><line x1="48" y1="26" x2="42" y2="14" stroke="#8D6E63" stroke-width="4" stroke-linecap="round"/><circle cx="42" cy="14" r="4.5" fill="#6D4C41"/><line x1="72" y1="26" x2="78" y2="14" stroke="#8D6E63" stroke-width="4" stroke-linecap="round"/><circle cx="78" cy="14" r="4.5" fill="#6D4C41"/><ellipse cx="32" cy="36" rx="11" ry="6" fill="#FFD54F" stroke="#F57F17" stroke-width="2.5" transform="rotate(-16 32 36)"/><ellipse cx="88" cy="36" rx="11" ry="6" fill="#FFD54F" stroke="#F57F17" stroke-width="2.5" transform="rotate(16 88 36)"/><rect x="46" y="64" width="28" height="40" rx="10" fill="#FFD54F" stroke="#F57F17" stroke-width="3"/><circle cx="56" cy="82" r="5" fill="#A16B47"/><circle cx="66" cy="94" r="4.5" fill="#A16B47"/><ellipse cx="60" cy="48" rx="24" ry="22" fill="#FFD54F" stroke="#F57F17" stroke-width="3"/><ellipse cx="60" cy="58" rx="16" ry="11" fill="#FFF8E1"/><circle cx="50" cy="42" r="3.8" fill="#3E2723"/><circle cx="70" cy="42" r="3.8" fill="#3E2723"/><circle cx="55" cy="56" r="2.2" fill="#6D4C41"/><circle cx="65" cy="56" r="2.2" fill="#6D4C41"/><path d="M54,63 Q60,68 66,63" fill="none" stroke="#6D4C41" stroke-width="2.5" stroke-linecap="round"/></svg>`
  },
  {
    id: 'bee', name: '小蜜蜂', tag: '嗡嗡嗡', speech: '这是一只黄黑条纹的小蜜蜂，嗡嗡嗡', category: 'animals', level: 'basic', bg: '#FFFDE7',
    svg: `<svg viewBox="0 0 120 120"><ellipse cx="44" cy="38" rx="16" ry="12" fill="#E1F5FE" stroke="#81D4FA" stroke-width="3" transform="rotate(-24 44 38)"/><ellipse cx="76" cy="38" rx="16" ry="12" fill="#E1F5FE" stroke="#81D4FA" stroke-width="3" transform="rotate(24 76 38)"/><ellipse cx="60" cy="66" rx="34" ry="26" fill="#FFD54F" stroke="#5D4037" stroke-width="3.5"/><path d="M48,42 V90 M62,40 V92 M76,44 V88" stroke="#4E342E" stroke-width="8"/><circle cx="38" cy="60" r="4" fill="#3E2723"/><circle cx="39" cy="59" r="1.4" fill="#FFF"/><path d="M32,70 Q38,75 44,70" fill="none" stroke="#3E2723" stroke-width="2.5" stroke-linecap="round"/><path d="M36,44 Q28,30 22,34 M44,42 Q40,28 34,30" fill="none" stroke="#4E342E" stroke-width="3" stroke-linecap="round"/></svg>`
  },
  {
    id: 'penguin', name: '小企鹅', tag: '摇摇摆摆', speech: '这是一只摇摇摆摆的黑白小企鹅', category: 'animals', level: 'basic', bg: '#E3F2FD',
    svg: `<svg viewBox="0 0 120 120"><ellipse cx="44" cy="96" rx="12" ry="6" fill="#FF9800"/><ellipse cx="76" cy="96" rx="12" ry="6" fill="#FF9800"/><ellipse cx="60" cy="60" rx="32" ry="38" fill="#37474F" stroke="#263238" stroke-width="3"/><ellipse cx="26" cy="64" rx="8" ry="18" fill="#37474F" transform="rotate(16 26 64)"/><ellipse cx="94" cy="64" rx="8" ry="18" fill="#37474F" transform="rotate(-16 94 64)"/><ellipse cx="60" cy="68" rx="21" ry="26" fill="#FFFFFF"/><circle cx="49" cy="46" r="4" fill="#FFFFFF"/><circle cx="71" cy="46" r="4" fill="#FFFFFF"/><circle cx="49.5" cy="46" r="2.2" fill="#263238"/><circle cx="70.5" cy="46" r="2.2" fill="#263238"/><polygon points="53,54 67,54 60,64" fill="#FF9800" stroke="#E65100" stroke-width="2" stroke-linejoin="round"/></svg>`
  },
  {
    id: 'lion', name: '小狮子', tag: '大卷毛', speech: '这是一只长着一圈棕毛的小狮子', category: 'animals', level: 'basic', bg: '#FFF3E0',
    svg: `<svg viewBox="0 0 120 120"><g fill="#E67E22" stroke="#B85D00" stroke-width="2.5"><circle cx="60" cy="24" r="14"/><circle cx="60" cy="96" r="14"/><circle cx="24" cy="60" r="14"/><circle cx="96" cy="60" r="14"/><circle cx="34" cy="34" r="14"/><circle cx="86" cy="34" r="14"/><circle cx="34" cy="86" r="14"/><circle cx="86" cy="86" r="14"/></g><circle cx="60" cy="60" r="30" fill="#FFD54F" stroke="#E67E22" stroke-width="3"/><circle cx="48" cy="56" r="4" fill="#3E2723"/><circle cx="72" cy="56" r="4" fill="#3E2723"/><polygon points="54,66 66,66 60,72" fill="#D84315"/><path d="M52,76 Q60,82 68,76" fill="none" stroke="#3E2723" stroke-width="3" stroke-linecap="round"/></svg>`
  },
  {
    id: 'crab', name: '小螃蟹', tag: '横着爬', speech: '这是一只挥着大钳子的红螃蟹', category: 'animals', level: 'basic', bg: '#FFEBEE',
    svg: `<svg viewBox="0 0 120 120"><path d="M24,48 Q16,28 32,26 Q38,34 30,38 Q42,40 36,52 Z" fill="#FF5252" stroke="#C62828" stroke-width="2.5"/><path d="M96,48 Q104,28 88,26 Q82,34 90,38 Q78,40 84,52 Z" fill="#FF5252" stroke="#C62828" stroke-width="2.5"/><line x1="28" y1="74" x2="14" y2="84" stroke="#D32F2F" stroke-width="5" stroke-linecap="round"/><line x1="34" y1="82" x2="22" y2="96" stroke="#D32F2F" stroke-width="5" stroke-linecap="round"/><line x1="92" y1="74" x2="106" y2="84" stroke="#D32F2F" stroke-width="5" stroke-linecap="round"/><line x1="86" y1="82" x2="98" y2="96" stroke="#D32F2F" stroke-width="5" stroke-linecap="round"/><line x1="48" y1="50" x2="44" y2="38" stroke="#C62828" stroke-width="4"/><line x1="72" y1="50" x2="76" y2="38" stroke="#C62828" stroke-width="4"/><circle cx="44" cy="36" r="6" fill="#FFFFFF" stroke="#C62828" stroke-width="2.5"/><circle cx="76" cy="36" r="6" fill="#FFFFFF" stroke="#C62828" stroke-width="2.5"/><circle cx="44" cy="36" r="2.8" fill="#263238"/><circle cx="76" cy="36" r="2.8" fill="#263238"/><ellipse cx="60" cy="70" rx="34" ry="22" fill="#FF5252" stroke="#C62828" stroke-width="3"/><path d="M50,74 Q60,82 70,74" fill="none" stroke="#FFFFFF" stroke-width="3" stroke-linecap="round"/></svg>`
  },
  {
    id: 'dragon', name: '小青龙', tag: '飞呀飞', speech: '这是一条绿色的小青龙', category: 'animals', level: 'advanced', bg: '#E8F5E9',
    svg: `<svg viewBox="0 0 120 120"><path d="M40,34 L34,16 M37,24 L44,20" fill="none" stroke="#FFB74D" stroke-width="4.5" stroke-linecap="round"/><path d="M80,34 L86,16 M83,24 L76,20" fill="none" stroke="#FFB74D" stroke-width="4.5" stroke-linecap="round"/><ellipse cx="26" cy="54" rx="10" ry="7" fill="#66BB6A" stroke="#2E7D32" stroke-width="2.5"/><ellipse cx="94" cy="54" rx="10" ry="7" fill="#66BB6A" stroke="#2E7D32" stroke-width="2.5"/><rect x="30" y="34" width="60" height="58" rx="26" fill="#66BB6A" stroke="#2E7D32" stroke-width="3"/><ellipse cx="60" cy="74" rx="24" ry="16" fill="#C8E6C9"/><circle cx="46" cy="54" r="4.5" fill="#1B5E20"/><circle cx="74" cy="54" r="4.5" fill="#1B5E20"/><circle cx="47.2" cy="52.5" r="1.5" fill="#FFF"/><circle cx="75.2" cy="52.5" r="1.5" fill="#FFF"/><circle cx="52" cy="70" r="3" fill="#2E7D32"/><circle cx="68" cy="70" r="3" fill="#2E7D32"/><path d="M46,80 Q60,88 74,80" fill="none" stroke="#1B5E20" stroke-width="3" stroke-linecap="round"/><path d="M36,78 Q22,82 18,74 M84,78 Q98,82 102,74" fill="none" stroke="#FFB74D" stroke-width="3.5" stroke-linecap="round"/></svg>`
  },
  {
    id: 'snake', name: '小青蛇', tag: '扭呀扭', speech: '这是一条弯弯的小青蛇', category: 'animals', level: 'advanced', bg: '#F1F8E9',
    svg: `<svg viewBox="0 0 120 120"><path d="M28,88 C22,72 48,70 54,84 C60,96 92,94 94,76 C96,58 70,58 66,46" fill="none" stroke="#66BB6A" stroke-width="18" stroke-linecap="round"/><path d="M28,88 C22,72 48,70 54,84 C60,96 92,94 94,76 C96,58 70,58 66,46" fill="none" stroke="#A5D6A7" stroke-width="6" stroke-dasharray="8 10" stroke-linecap="round"/><ellipse cx="58" cy="40" rx="20" ry="16" fill="#66BB6A" stroke="#2E7D32" stroke-width="3"/><circle cx="50" cy="36" r="4.2" fill="#FFF"/><circle cx="66" cy="36" r="4.2" fill="#FFF"/><circle cx="50" cy="36" r="2.2" fill="#1B5E20"/><circle cx="66" cy="36" r="2.2" fill="#1B5E20"/><path d="M58,56 V64 M58,64 L54,68 M58,64 L62,68" fill="none" stroke="#FF5252" stroke-width="2.5" stroke-linecap="round"/></svg>`
  },
  // ================= fruits（共23张：基础22 + 进阶1）=================
  {
    id: 'pumpkin', name: '大南瓜', tag: '橙色大瓜', speech: '这是一个圆滚滚的橙色大南瓜', category: 'fruits', level: 'basic', bg: '#FFF3E0',
    svg: `<svg viewBox="0 0 120 120"><path d="M60,34 Q62,20 70,18" fill="none" stroke="#43A047" stroke-width="6" stroke-linecap="round"/><ellipse cx="38" cy="66" rx="20" ry="30" fill="#FB8C00" stroke="#E65100" stroke-width="3"/><ellipse cx="82" cy="66" rx="20" ry="30" fill="#FB8C00" stroke="#E65100" stroke-width="3"/><ellipse cx="60" cy="66" rx="22" ry="32" fill="#FFA726" stroke="#E65100" stroke-width="3"/></svg>`
  },
  {
    id: 'apple', name: '红苹果', tag: '圆又红', speech: '这是一个红彤彤的大苹果', category: 'fruits', level: 'basic', bg: '#FFEBEE',
    svg: `<svg viewBox="0 0 120 120"><path d="M60,34 C44,24 22,38 24,64 C26,90 44,102 60,96 C76,102 94,90 96,64 C98,38 76,24 60,34 Z" fill="#FF5252" stroke="#D32F2F" stroke-width="3"/><path d="M60,34 Q62,20 68,16" fill="none" stroke="#795548" stroke-width="5" stroke-linecap="round"/><path d="M63,24 Q80,14 84,28 Q72,34 63,24 Z" fill="#66BB6A" stroke="#388E3C" stroke-width="2.5"/><ellipse cx="42" cy="52" rx="7" ry="12" fill="#FF8A80" opacity="0.55" transform="rotate(-18 42 52)"/></svg>`
  },
  {
    id: 'banana', name: '黄香蕉', tag: '弯弯的', speech: '这是一根弯弯的黄香蕉', category: 'fruits', level: 'basic', bg: '#FFFDE7',
    svg: `<svg viewBox="0 0 120 120"><path d="M26,76 C36,96 76,94 94,54 C100,40 94,26 88,22 C84,42 66,68 32,70 Z" fill="#FFD54F" stroke="#F57F17" stroke-width="3.5" stroke-linejoin="round"/><path d="M88,22 L94,16" stroke="#795548" stroke-width="5" stroke-linecap="round"/><path d="M36,78 C54,84 76,74 88,48" fill="none" stroke="#FFF9C4" stroke-width="4" stroke-linecap="round"/></svg>`
  },
  {
    id: 'watermelon', name: '红西瓜', tag: '甜西瓜', speech: '这是一块切开的红西瓜', category: 'fruits', level: 'basic', bg: '#E8F5E9',
    svg: `<svg viewBox="0 0 120 120"><path d="M16,52 A44,44 0 0,0 104,52 Z" fill="#43A047" stroke="#2E7D32" stroke-width="3"/><path d="M23,52 A37,37 0 0,0 97,52 Z" fill="#E8F5E9"/><path d="M27,52 A33,33 0 0,0 93,52 Z" fill="#FF5252"/><circle cx="44" cy="64" r="3" fill="#3E2723"/><circle cx="60" cy="70" r="3" fill="#3E2723"/><circle cx="76" cy="64" r="3" fill="#3E2723"/><circle cx="52" cy="58" r="2.5" fill="#3E2723"/><circle cx="68" cy="58" r="2.5" fill="#3E2723"/></svg>`
  },
  {
    id: 'strawberry', name: '红草莓', tag: '酸甜甜', speech: '这是一颗红红的大草莓', category: 'fruits', level: 'basic', bg: '#FCE4EC',
    svg: `<svg viewBox="0 0 120 120"><path d="M60,98 C36,92 26,64 32,44 C36,30 50,28 60,32 C70,28 84,30 88,44 C94,64 84,92 60,98 Z" fill="#FF4081" stroke="#C2185B" stroke-width="3"/><path d="M40,34 L60,22 L80,34 L68,38 L60,28 L52,38 Z" fill="#66BB6A" stroke="#2E7D32" stroke-width="2.5" stroke-linejoin="round"/><circle cx="48" cy="52" r="2.6" fill="#FFF59D"/><circle cx="72" cy="52" r="2.6" fill="#FFF59D"/><circle cx="60" cy="62" r="2.6" fill="#FFF59D"/><circle cx="48" cy="72" r="2.6" fill="#FFF59D"/><circle cx="72" cy="72" r="2.6" fill="#FFF59D"/><circle cx="60" cy="82" r="2.6" fill="#FFF59D"/></svg>`
  },
  {
    id: 'grape', name: '紫葡萄', tag: '一串串', speech: '这是一串紫色的葡萄', category: 'fruits', level: 'basic', bg: '#F3E5F5',
    svg: `<svg viewBox="0 0 120 120"><path d="M60,28 L60,16" stroke="#795548" stroke-width="5" stroke-linecap="round"/><path d="M60,22 Q78,12 82,26 Q70,32 60,22 Z" fill="#66BB6A" stroke="#388E3C" stroke-width="2"/><circle cx="44" cy="44" r="12" fill="#AB47BC" stroke="#7B1FA2" stroke-width="2.5"/><circle cx="60" cy="44" r="12" fill="#BA68C8" stroke="#7B1FA2" stroke-width="2.5"/><circle cx="76" cy="44" r="12" fill="#AB47BC" stroke="#7B1FA2" stroke-width="2.5"/><circle cx="52" cy="62" r="12" fill="#BA68C8" stroke="#7B1FA2" stroke-width="2.5"/><circle cx="68" cy="62" r="12" fill="#AB47BC" stroke="#7B1FA2" stroke-width="2.5"/><circle cx="60" cy="80" r="12" fill="#9C27B0" stroke="#7B1FA2" stroke-width="2.5"/></svg>`
  },
  {
    id: 'orange', name: '大橙子', tag: '圆滚滚', speech: '这是一个橙色的圆橙子', category: 'fruits', level: 'basic', bg: '#FFF3E0',
    svg: `<svg viewBox="0 0 120 120"><circle cx="60" cy="64" r="34" fill="#FFA726" stroke="#EF6C00" stroke-width="3"/><path d="M60,30 Q62,20 66,18" stroke="#795548" stroke-width="4.5" stroke-linecap="round"/><path d="M62,26 Q78,16 82,28 Q72,34 62,26 Z" fill="#66BB6A" stroke="#2E7D32" stroke-width="2"/><circle cx="45" cy="52" r="3" fill="#FFE0B2"/><circle cx="52" cy="46" r="2.2" fill="#FFE0B2"/><circle cx="74" cy="72" r="2.5" fill="#FB8C00"/></svg>`
  },
  {
    id: 'peach', name: '粉桃子', tag: '粉嘟嘟', speech: '这是一个粉嘟嘟的大桃子', category: 'fruits', level: 'basic', bg: '#FCE4EC',
    svg: `<svg viewBox="0 0 120 120"><path d="M60,32 C38,24 22,44 28,68 C34,88 50,96 60,100 C70,96 86,88 92,68 C98,44 82,24 60,32 Z" fill="#FF8A80" stroke="#E53935" stroke-width="3"/><path d="M60,32 C56,52 58,76 60,98" fill="none" stroke="#FFCDD2" stroke-width="4" stroke-linecap="round"/><path d="M60,30 Q76,14 86,26 Q74,36 60,30 Z" fill="#66BB6A" stroke="#2E7D32" stroke-width="2.5"/></svg>`
  },
  {
    id: 'pear', name: '大梨子', tag: '水灵灵', speech: '这是一个黄绿色的大梨子', category: 'fruits', level: 'basic', bg: '#F9FBE7',
    svg: `<svg viewBox="0 0 120 120"><path d="M60,28 C48,28 44,44 38,58 C28,74 34,98 60,98 C86,98 92,74 82,58 C76,44 72,28 60,28 Z" fill="#D4E157" stroke="#9E9D24" stroke-width="3"/><path d="M60,28 Q62,16 68,14" fill="none" stroke="#795548" stroke-width="5" stroke-linecap="round"/><path d="M62,22 Q78,14 82,26 Q70,30 62,22 Z" fill="#66BB6A" stroke="#388E3C" stroke-width="2"/><ellipse cx="46" cy="74" rx="5" ry="10" fill="#F0F4C3" opacity="0.7" transform="rotate(-12 46 74)"/></svg>`
  },
  {
    id: 'carrot', name: '胡萝卜', tag: '橙色蔬菜', speech: '这是一根橙色的胡萝卜', category: 'fruits', level: 'basic', bg: '#FFF3E0',
    svg: `<svg viewBox="0 0 120 120"><path d="M60,32 Q50,14 42,22 M60,32 Q60,12 60,12 M60,32 Q70,14 78,22" fill="none" stroke="#43A047" stroke-width="6" stroke-linecap="round"/><path d="M40,38 Q60,28 80,38 L64,98 Q60,104 56,98 Z" fill="#FF7043" stroke="#D84315" stroke-width="3" stroke-linejoin="round"/><line x1="48" y1="52" x2="62" y2="52" stroke="#FFAB91" stroke-width="3.5" stroke-linecap="round"/><line x1="56" y1="68" x2="70" y2="68" stroke="#FFAB91" stroke-width="3.5" stroke-linecap="round"/><line x1="53" y1="82" x2="64" y2="82" stroke="#FFAB91" stroke-width="3" stroke-linecap="round"/></svg>`
  },
  {
    id: 'corn', name: '黄玉米', tag: '一粒粒', speech: '这是一根黄澄澄的玉米', category: 'fruits', level: 'basic', bg: '#FFFDE7',
    svg: `<svg viewBox="0 0 120 120"><ellipse cx="60" cy="54" rx="20" ry="34" fill="#FFD54F" stroke="#F57F17" stroke-width="3"/><line x1="46" y1="40" x2="74" y2="40" stroke="#F9A825" stroke-width="2.5"/><line x1="42" y1="52" x2="78" y2="52" stroke="#F9A825" stroke-width="2.5"/><line x1="44" y1="64" x2="76" y2="64" stroke="#F9A825" stroke-width="2.5"/><line x1="54" y1="22" x2="54" y2="76" stroke="#F9A825" stroke-width="2.5"/><line x1="66" y1="22" x2="66" y2="76" stroke="#F9A825" stroke-width="2.5"/><path d="M36,52 Q36,92 60,98 Q50,74 36,52 Z" fill="#66BB6A" stroke="#2E7D32" stroke-width="2.5"/><path d="M84,52 Q84,92 60,98 Q70,74 84,52 Z" fill="#43A047" stroke="#2E7D32" stroke-width="2.5"/></svg>`
  },
  {
    id: 'cake', name: '生日蛋糕', tag: '插蜡烛', speech: '这是一个插着蜡烛的生日蛋糕', category: 'fruits', level: 'basic', bg: '#FCE4EC',
    svg: `<svg viewBox="0 0 120 120"><rect x="24" y="60" width="72" height="36" rx="10" fill="#FFE0B2" stroke="#FB8C00" stroke-width="3"/><path d="M24,66 Q36,78 48,66 Q60,78 72,66 Q84,78 96,66 L96,60 L24,60 Z" fill="#FF80AB"/><rect x="55" y="34" width="10" height="26" rx="3" fill="#4FC3F7"/><path d="M60,18 Q68,26 60,34 Q52,26 60,18 Z" fill="#FFD54F" stroke="#FF8F00" stroke-width="2"/><circle cx="40" cy="58" r="5" fill="#FF5252"/><circle cx="80" cy="58" r="5" fill="#FF5252"/></svg>`
  },
  {
    id: 'icecream', name: '冰淇淋', tag: '甜筒冰激凌', speech: '这是一个彩色的甜筒冰淇淋', category: 'fruits', level: 'basic', bg: '#FFF8E1',
    svg: `<svg viewBox="0 0 120 120"><polygon points="42,58 78,58 60,104" fill="#FFB74D" stroke="#E67E22" stroke-width="3" stroke-linejoin="round"/><circle cx="48" cy="48" r="16" fill="#FF80AB" stroke="#D81B60" stroke-width="2.5"/><circle cx="72" cy="48" r="16" fill="#81D4FA" stroke="#0288D1" stroke-width="2.5"/><circle cx="60" cy="34" r="16" fill="#FFF59D" stroke="#FBC02D" stroke-width="2.5"/><circle cx="60" cy="18" r="5.5" fill="#FF5252"/></svg>`
  },
  {
    id: 'cherry', name: '红樱桃', tag: '两颗一对', speech: '这是两颗连在一起的红樱桃', category: 'fruits', level: 'basic', bg: '#FCE4EC',
    svg: `<svg viewBox="0 0 120 120"><path d="M40,68 Q48,36 62,22 Q72,42 80,68" fill="none" stroke="#43A047" stroke-width="4.5" stroke-linecap="round"/><path d="M62,22 Q80,14 86,26 Q72,32 62,22 Z" fill="#66BB6A" stroke="#2E7D32" stroke-width="2.5"/><circle cx="38" cy="78" r="18" fill="#E53935" stroke="#B71C1C" stroke-width="3"/><circle cx="80" cy="78" r="18" fill="#FF5252" stroke="#B71C1C" stroke-width="3"/><circle cx="32" cy="72" r="4" fill="#FFCDD2" opacity="0.75"/><circle cx="74" cy="72" r="4" fill="#FFCDD2" opacity="0.75"/></svg>`
  },
  {
    id: 'tomato', name: '红番茄', tag: '西红柿', speech: '这是一个圆圆的红番茄', category: 'fruits', level: 'basic', bg: '#FFEBEE',
    svg: `<svg viewBox="0 0 120 120"><ellipse cx="60" cy="66" rx="36" ry="30" fill="#FF5252" stroke="#C62828" stroke-width="3.5"/><path d="M60,36 L44,28 L54,42 L40,44 L60,46 L80,44 L66,42 L76,28 Z" fill="#43A047" stroke="#2E7D32" stroke-width="2" stroke-linejoin="round"/><ellipse cx="42" cy="58" rx="6" ry="10" fill="#FF8A80" opacity="0.6" transform="rotate(-18 42 58)"/></svg>`
  },
  {
    id: 'rice', name: '白米饭', tag: '香米饭', speech: '这是一碗热腾腾的白米饭', category: 'fruits', level: 'basic', bg: '#FFF8E1',
    svg: `<svg viewBox="0 0 120 120"><path d="M24,60 C24,34 42,26 60,26 C78,26 96,34 96,60 Z" fill="#FFFFFF" stroke="#CFD8DC" stroke-width="3"/><circle cx="48" cy="44" r="2.5" fill="#B0BEC5"/><circle cx="62" cy="38" r="2.5" fill="#B0BEC5"/><circle cx="72" cy="48" r="2.5" fill="#B0BEC5"/><path d="M18,58 H102 C100,86 82,96 60,96 C38,96 20,86 18,58 Z" fill="#FF7043" stroke="#D84315" stroke-width="3.5" stroke-linejoin="round"/><rect x="44" y="94" width="32" height="8" rx="3" fill="#D84315"/></svg>`
  },
  {
    id: 'pineapple', name: '大菠萝', tag: '绿叶子', speech: '这是一个戴着绿叶子帽子的大菠萝', category: 'fruits', level: 'basic', bg: '#FFFDE7',
    svg: `<svg viewBox="0 0 120 120"><polygon points="60,12 48,42 72,42" fill="#43A047" stroke="#2E7D32" stroke-width="2.5" stroke-linejoin="round"/><polygon points="40,20 44,44 58,42" fill="#66BB6A" stroke="#2E7D32" stroke-width="2.5" stroke-linejoin="round"/><polygon points="80,20 76,44 62,42" fill="#66BB6A" stroke="#2E7D32" stroke-width="2.5" stroke-linejoin="round"/><ellipse cx="60" cy="72" rx="28" ry="32" fill="#FFD54F" stroke="#F57F17" stroke-width="3.5"/><line x1="40" y1="56" x2="76" y2="92" stroke="#F9A825" stroke-width="2.5"/><line x1="48" y1="44" x2="84" y2="80" stroke="#F9A825" stroke-width="2.5"/><line x1="80" y1="56" x2="44" y2="92" stroke="#F9A825" stroke-width="2.5"/><line x1="72" y1="44" x2="36" y2="80" stroke="#F9A825" stroke-width="2.5"/></svg>`
  },
  {
    id: 'bread', name: '小面包', tag: '软软的', speech: '这是一片烤得香香的吐司小面包', category: 'fruits', level: 'basic', bg: '#FFF8E1',
    svg: `<svg viewBox="0 0 120 120"><path d="M28,46 C20,30 36,18 60,18 C84,18 100,30 92,46 V92 A10,10 0 0,1 82,102 H38 A10,10 0 0,1 28,92 Z" fill="#D4883A" stroke="#8D5524" stroke-width="3.5" stroke-linejoin="round"/><path d="M36,48 C30,36 42,26 60,26 C78,26 90,36 84,48 V88 A6,6 0 0,1 78,94 H42 A6,6 0 0,1 36,88 Z" fill="#FFF3D6"/><circle cx="50" cy="60" r="3" fill="#5D4037"/><circle cx="70" cy="60" r="3" fill="#5D4037"/><path d="M54,70 Q60,75 66,70" fill="none" stroke="#8D5524" stroke-width="3" stroke-linecap="round"/></svg>`
  },
  {
    id: 'egg', name: '荷包蛋', tag: '白蛋白黄蛋黄', speech: '这是一个煎得圆圆的荷包蛋', category: 'fruits', level: 'basic', bg: '#FFFDE7',
    svg: `<svg viewBox="0 0 120 120"><path d="M24,62 C18,42 36,24 58,26 C78,20 100,34 98,58 C104,78 88,96 64,94 C42,100 22,86 24,62 Z" fill="#FFFFFF" stroke="#CFD8DC" stroke-width="3.5"/><circle cx="60" cy="60" r="20" fill="#FFB300" stroke="#F57F17" stroke-width="3"/><ellipse cx="53" cy="53" rx="4" ry="7" fill="#FFF59D" opacity="0.7" transform="rotate(-24 53 53)"/></svg>`
  },
  {
    id: 'milk', name: '牛奶盒', tag: '白牛奶', speech: '这是一盒营养满满的纯牛奶', category: 'fruits', level: 'basic', bg: '#E3F2FD',
    svg: `<svg viewBox="0 0 120 120"><polygon points="36,36 46,20 74,20 84,36" fill="#90CAF9" stroke="#1976D2" stroke-width="3" stroke-linejoin="round"/><rect x="34" y="36" width="52" height="64" rx="6" fill="#FFFFFF" stroke="#1976D2" stroke-width="3.5"/><rect x="34" y="54" width="52" height="24" fill="#42A5F5"/><circle cx="60" cy="66" r="8" fill="#FFFFFF"/><line x1="46" y1="20" x2="74" y2="20" stroke="#1565C0" stroke-width="4" stroke-linecap="round"/></svg>`
  },
  {
    id: 'bun', name: '大包子', tag: '白白胖胖', speech: '这是一个白白胖胖的热包子', category: 'fruits', level: 'basic', bg: '#FFF8E1',
    svg: `<svg viewBox="0 0 120 120"><path d="M18,74 C18,44 38,26 60,26 C82,26 102,44 102,74 C102,90 88,96 60,96 C32,96 18,90 18,74 Z" fill="#FFFDF7" stroke="#D7B18A" stroke-width="3.5"/><path d="M60,28 L52,42 M60,28 L60,44 M60,28 L68,42" fill="none" stroke="#D7B18A" stroke-width="3" stroke-linecap="round"/><circle cx="48" cy="64" r="3.5" fill="#5D4037"/><circle cx="72" cy="64" r="3.5" fill="#5D4037"/><path d="M54,74 Q60,79 66,74" fill="none" stroke="#8D6E63" stroke-width="3" stroke-linecap="round"/></svg>`
  },
  {
    id: 'eggplant', name: '紫茄子', tag: '紫色蔬菜', speech: '这是一根长长的紫色大茄子', category: 'fruits', level: 'basic', bg: '#F3E5F5',
    svg: `<svg viewBox="0 0 120 120"><path d="M62,24 C44,32 32,58 34,82 C36,96 52,104 68,98 C84,92 90,72 82,48 C78,34 72,26 62,24 Z" fill="#7E57C2" stroke="#4527A0" stroke-width="3.5"/><path d="M44,34 L62,20 L80,34 L68,40 L62,30 L54,40 Z" fill="#66BB6A" stroke="#2E7D32" stroke-width="2.5" stroke-linejoin="round"/><path d="M62,22 Q64,12 70,12" fill="none" stroke="#2E7D32" stroke-width="5" stroke-linecap="round"/><ellipse cx="48" cy="70" rx="5" ry="12" fill="#B39DDB" opacity="0.55" transform="rotate(-10 48 70)"/></svg>`
  },
  {
    id: 'pomegranate', name: '红石榴', tag: '红籽粒', speech: '这是一个红彤彤的大石榴', category: 'fruits', level: 'advanced', bg: '#FFEBEE',
    svg: `<svg viewBox="0 0 120 120"><polygon points="48,32 44,18 54,26 60,16 66,26 76,18 72,32" fill="#E53935" stroke="#B71C1C" stroke-width="2.5" stroke-linejoin="round"/><circle cx="60" cy="64" r="34" fill="#EF5350" stroke="#B71C1C" stroke-width="3.5"/><circle cx="68" cy="68" r="14" fill="#FFCDD2"/><circle cx="64" cy="64" r="3.5" fill="#C62828"/><circle cx="72" cy="64" r="3.5" fill="#C62828"/><circle cx="68" cy="72" r="3.5" fill="#C62828"/><circle cx="62" cy="72" r="3" fill="#D32F2F"/></svg>`
  },
  // ================= vehicles（共16张：基础16 + 进阶0）=================
  {
    id: 'car', name: '小汽车', tag: '嘀嘀嘀', speech: '这是一辆红色的小汽车，嘀嘀嘀', category: 'vehicles', level: 'basic', bg: '#FFEBEE',
    svg: `<svg viewBox="0 0 120 120"><path d="M20,74 L26,52 L42,40 L78,40 L94,54 L102,74 Z" fill="#FF6B6B" stroke="#D32F2F" stroke-width="3.5" stroke-linejoin="round"/><rect x="38" y="46" width="18" height="14" rx="3" fill="#E3F2FD"/><rect x="62" y="46" width="20" height="14" rx="3" fill="#E3F2FD"/><circle cx="38" cy="78" r="11" fill="#455A64" stroke="#263238" stroke-width="3"/><circle cx="38" cy="78" r="4.5" fill="#CFD8DC"/><circle cx="84" cy="78" r="11" fill="#455A64" stroke="#263238" stroke-width="3"/><circle cx="84" cy="78" r="4.5" fill="#CFD8DC"/></svg>`
  },
  {
    id: 'bus', name: '公交车', tag: '黄巴士', speech: '这是一辆黄色的公交车', category: 'vehicles', level: 'basic', bg: '#FFF8E1',
    svg: `<svg viewBox="0 0 120 120"><rect x="16" y="36" width="88" height="44" rx="10" fill="#FFCA28" stroke="#F57F17" stroke-width="3.5"/><rect x="24" y="44" width="18" height="16" rx="3" fill="#E3F2FD"/><rect x="48" y="44" width="18" height="16" rx="3" fill="#E3F2FD"/><rect x="72" y="44" width="24" height="16" rx="3" fill="#E3F2FD"/><circle cx="36" cy="82" r="10" fill="#455A64" stroke="#263238" stroke-width="3"/><circle cx="84" cy="82" r="10" fill="#455A64" stroke="#263238" stroke-width="3"/></svg>`
  },
  {
    id: 'train', name: '小火车', tag: '呜呜呜', speech: '这是一列小火车，呜呜呜', category: 'vehicles', level: 'basic', bg: '#E8F5E9',
    svg: `<svg viewBox="0 0 120 120"><rect x="26" y="34" width="14" height="22" rx="4" fill="#FF7043"/><rect x="20" y="52" width="52" height="30" rx="6" fill="#42A5F5" stroke="#1565C0" stroke-width="3"/><rect x="68" y="38" width="32" height="44" rx="6" fill="#66BB6A" stroke="#2E7D32" stroke-width="3"/><rect x="74" y="46" width="18" height="14" rx="3" fill="#E3F2FD"/><circle cx="36" cy="84" r="9" fill="#455A64"/><circle cx="62" cy="84" r="9" fill="#455A64"/><circle cx="86" cy="84" r="9" fill="#455A64"/></svg>`
  },
  {
    id: 'plane', name: '大飞机', tag: '天上飞', speech: '这是一架蓝色的大飞机', category: 'vehicles', level: 'basic', bg: '#E3F2FD',
    svg: `<svg viewBox="0 0 120 120"><path d="M16,64 L50,54 L66,24 L76,24 L68,54 L96,52 L106,60 L96,68 L68,66 L76,96 L66,96 L50,66 L16,64 Z" fill="#4FC3F7" stroke="#0277BD" stroke-width="3.5" stroke-linejoin="round"/><circle cx="84" cy="60" r="4" fill="#FFFFFF"/></svg>`
  },
  {
    id: 'boat', name: '大轮船', tag: '水上开', speech: '这是一艘蓝色的大轮船', category: 'vehicles', level: 'basic', bg: '#E0F7FA',
    svg: `<svg viewBox="0 0 120 120"><rect x="44" y="36" width="32" height="24" rx="5" fill="#FFFFFF" stroke="#0288D1" stroke-width="3"/><rect x="54" y="24" width="12" height="14" rx="2" fill="#FF7043"/><polygon points="18,60 102,60 90,86 30,86" fill="#29B6F6" stroke="#0277BD" stroke-width="3.5" stroke-linejoin="round"/><circle cx="54" cy="48" r="4" fill="#81D4FA"/><circle cx="66" cy="48" r="4" fill="#81D4FA"/></svg>`
  },
  {
    id: 'bike', name: '自行车', tag: '叮铃铃', speech: '这是一辆两个轮子的自行车，叮铃铃', category: 'vehicles', level: 'basic', bg: '#F1F8E9',
    svg: `<svg viewBox="0 0 120 120"><circle cx="32" cy="76" r="18" fill="none" stroke="#455A64" stroke-width="5"/><circle cx="88" cy="76" r="18" fill="none" stroke="#455A64" stroke-width="5"/><polyline points="32,76 54,48 80,48 88,76 56,76 32,76" fill="none" stroke="#FF7043" stroke-width="5" stroke-linejoin="round"/><line x1="54" y1="48" x2="48" y2="38" stroke="#455A64" stroke-width="5" stroke-linecap="round"/><line x1="42" y1="38" x2="56" y2="38" stroke="#455A64" stroke-width="5" stroke-linecap="round"/><line x1="80" y1="48" x2="76" y2="36" stroke="#455A64" stroke-width="5" stroke-linecap="round"/><line x1="76" y1="36" x2="88" y2="36" stroke="#455A64" stroke-width="5" stroke-linecap="round"/></svg>`
  },
  {
    id: 'firetruck', name: '消防车', tag: '呜哇呜哇', speech: '这是一辆红色的消防车，呜哇呜哇', category: 'vehicles', level: 'basic', bg: '#FFEBEE',
    svg: `<svg viewBox="0 0 120 120"><rect x="16" y="42" width="58" height="38" rx="6" fill="#EF5350" stroke="#C62828" stroke-width="3"/><path d="M74,48 L94,48 L104,64 L104,80 L74,80 Z" fill="#EF5350" stroke="#C62828" stroke-width="3" stroke-linejoin="round"/><rect x="78" y="54" width="16" height="12" rx="2" fill="#E3F2FD"/><line x1="22" y1="34" x2="70" y2="34" stroke="#CFD8DC" stroke-width="5" stroke-linecap="round"/><line x1="22" y1="42" x2="70" y2="42" stroke="#CFD8DC" stroke-width="4" stroke-linecap="round"/><rect x="82" y="38" width="10" height="8" rx="3" fill="#42A5F5"/><circle cx="36" cy="82" r="10" fill="#455A64" stroke="#263238" stroke-width="3"/><circle cx="88" cy="82" r="10" fill="#455A64" stroke="#263238" stroke-width="3"/></svg>`
  },
  {
    id: 'police', name: '小警车', tag: '哔卟哔卟', speech: '这是一辆小警车，哔卟哔卟', category: 'vehicles', level: 'basic', bg: '#E3F2FD',
    svg: `<svg viewBox="0 0 120 120"><rect x="52" y="32" width="16" height="8" rx="3" fill="#FF5252"/><path d="M18,74 L26,52 L42,40 L78,40 L94,54 L102,74 Z" fill="#FFFFFF" stroke="#1E88E5" stroke-width="3.5" stroke-linejoin="round"/><rect x="20" y="60" width="80" height="14" fill="#1E88E5"/><rect x="38" y="45" width="18" height="12" rx="2" fill="#BBDEFB"/><rect x="62" y="45" width="20" height="12" rx="2" fill="#BBDEFB"/><circle cx="38" cy="78" r="11" fill="#455A64" stroke="#263238" stroke-width="3"/><circle cx="84" cy="78" r="11" fill="#455A64" stroke="#263238" stroke-width="3"/></svg>`
  },
  {
    id: 'rocket', name: '大火箭', tag: '飞太空', speech: '这是一枚飞向太空的大火箭', category: 'vehicles', level: 'basic', bg: '#EDE7F6',
    svg: `<svg viewBox="0 0 120 120"><path d="M60,14 C44,30 42,56 44,78 L76,78 C78,56 76,30 60,14 Z" fill="#FFFFFF" stroke="#5C6BC0" stroke-width="3.5"/><path d="M60,14 C52,22 48,30 47,36 L73,36 C72,30 68,22 60,14 Z" fill="#FF5252"/><polygon points="44,62 28,82 44,78" fill="#FF7043" stroke="#D84315" stroke-width="2.5" stroke-linejoin="round"/><polygon points="76,62 92,82 76,78" fill="#FF7043" stroke="#D84315" stroke-width="2.5" stroke-linejoin="round"/><circle cx="60" cy="52" r="10" fill="#4FC3F7" stroke="#1976D2" stroke-width="3"/><path d="M52,80 Q60,104 68,80 Z" fill="#FFD54F" stroke="#FF8F00" stroke-width="2"/></svg>`
  },
  {
    id: 'balloon_air', name: '热气球', tag: '大篮子', speech: '这是一个彩色的热气球', category: 'vehicles', level: 'basic', bg: '#FFF3E0',
    svg: `<svg viewBox="0 0 120 120"><path d="M60,16 C34,16 24,38 30,58 C34,70 46,78 52,82 L68,82 C74,78 86,70 90,58 C96,38 86,16 60,16 Z" fill="#FF7043" stroke="#D84315" stroke-width="3"/><path d="M60,16 C48,16 44,44 52,82 L68,82 C76,44 72,16 60,16 Z" fill="#FFD54F"/><line x1="52" y1="82" x2="52" y2="92" stroke="#795548" stroke-width="2.5"/><line x1="68" y1="82" x2="68" y2="92" stroke="#795548" stroke-width="2.5"/><rect x="48" y="92" width="24" height="14" rx="4" fill="#A1887F" stroke="#5D4037" stroke-width="2.5"/></svg>`
  },
  {
    id: 'excavator', name: '挖掘机', tag: '大铲斗', speech: '这是一辆黄色的工程挖掘机', category: 'vehicles', level: 'basic', bg: '#FFFDE7',
    svg: `<svg viewBox="0 0 120 120"><path d="M62,56 L84,28 L98,46" fill="none" stroke="#F57F17" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/><path d="M92,46 L108,52 L100,68 L88,62 Z" fill="#607D8B" stroke="#37474F" stroke-width="2.5" stroke-linejoin="round"/><rect x="20" y="40" width="44" height="34" rx="6" fill="#FFCA28" stroke="#F57F17" stroke-width="3"/><rect x="38" y="46" width="20" height="14" rx="2" fill="#E3F2FD"/><rect x="16" y="74" width="56" height="18" rx="9" fill="#455A64" stroke="#263238" stroke-width="3"/><circle cx="28" cy="83" r="4.5" fill="#CFD8DC"/><circle cx="44" cy="83" r="4.5" fill="#CFD8DC"/><circle cx="60" cy="83" r="4.5" fill="#CFD8DC"/></svg>`
  },
  {
    id: 'sailboat', name: '小帆船', tag: '乘风破浪', speech: '这是一艘挂着白帆的小帆船', category: 'vehicles', level: 'basic', bg: '#E0F7FA',
    svg: `<svg viewBox="0 0 120 120"><line x1="58" y1="18" x2="58" y2="74" stroke="#5D4037" stroke-width="4.5" stroke-linecap="round"/><polygon points="58,20 26,68 58,68" fill="#FFFFFF" stroke="#1E88E5" stroke-width="3" stroke-linejoin="round"/><polygon points="62,28 92,68 62,68" fill="#FF8A80" stroke="#D32F2F" stroke-width="3" stroke-linejoin="round"/><polygon points="18,74 102,74 88,94 32,94" fill="#FFA726" stroke="#E65100" stroke-width="3.5" stroke-linejoin="round"/><path d="M16,98 Q36,92 56,98 T104,98" fill="none" stroke="#29B6F6" stroke-width="5" stroke-linecap="round"/></svg>`
  },
  {
    id: 'ambulance', name: '救护车', tag: '红十字', speech: '这是一辆白色的救护车', category: 'vehicles', level: 'basic', bg: '#FFEBEE',
    svg: `<svg viewBox="0 0 120 120"><rect x="16" y="42" width="60" height="38" rx="6" fill="#FFFFFF" stroke="#90A4AE" stroke-width="3"/><path d="M76,48 L94,48 L104,64 L104,80 L76,80 Z" fill="#FFFFFF" stroke="#90A4AE" stroke-width="3" stroke-linejoin="round"/><rect x="80" y="54" width="16" height="12" rx="2" fill="#B3E5FC"/><rect x="40" y="50" width="10" height="22" rx="2" fill="#FF5252"/><rect x="34" y="56" width="22" height="10" rx="2" fill="#FF5252"/><rect x="52" y="34" width="12" height="8" rx="3" fill="#42A5F5"/><circle cx="36" cy="82" r="10" fill="#455A64" stroke="#263238" stroke-width="3"/><circle cx="88" cy="82" r="10" fill="#455A64" stroke="#263238" stroke-width="3"/></svg>`
  },
  {
    id: 'truck', name: '大卡车', tag: '拉大货', speech: '这是一辆蓝色车厢的大卡车', category: 'vehicles', level: 'basic', bg: '#E3F2FD',
    svg: `<svg viewBox="0 0 120 120"><rect x="14" y="36" width="60" height="44" rx="6" fill="#42A5F5" stroke="#1565C0" stroke-width="3"/><path d="M74,48 L94,48 L104,62 L104,80 L74,80 Z" fill="#FFCA28" stroke="#F57F17" stroke-width="3" stroke-linejoin="round"/><rect x="80" y="54" width="16" height="12" rx="2" fill="#E3F2FD"/><circle cx="34" cy="82" r="10" fill="#455A64" stroke="#263238" stroke-width="3"/><circle cx="88" cy="82" r="10" fill="#455A64" stroke="#263238" stroke-width="3"/></svg>`
  },
  {
    id: 'helicopter', name: '直升机', tag: '大螺旋桨', speech: '这是一架顶着螺旋桨的直升机', category: 'vehicles', level: 'basic', bg: '#E8F5E9',
    svg: `<svg viewBox="0 0 120 120"><line x1="26" y1="24" x2="94" y2="24" stroke="#455A64" stroke-width="6" stroke-linecap="round"/><line x1="60" y1="24" x2="60" y2="40" stroke="#455A64" stroke-width="5"/><line x1="34" y1="60" x2="14" y2="56" stroke="#66BB6A" stroke-width="8" stroke-linecap="round"/><circle cx="14" cy="56" r="7" fill="#FFD54F" stroke="#F57F17" stroke-width="2.5"/><ellipse cx="66" cy="60" rx="30" ry="20" fill="#66BB6A" stroke="#2E7D32" stroke-width="3"/><path d="M68,42 A26,18 0 0,1 94,60 H68 Z" fill="#E3F2FD"/><line x1="48" y1="80" x2="48" y2="90" stroke="#455A64" stroke-width="4"/><line x1="82" y1="80" x2="82" y2="90" stroke="#455A64" stroke-width="4"/><line x1="36" y1="90" x2="94" y2="90" stroke="#455A64" stroke-width="5" stroke-linecap="round"/></svg>`
  },
  {
    id: 'scooter', name: '滑板车', tag: '蹬着滑', speech: '这是一辆宝宝爱玩的滑板车', category: 'vehicles', level: 'basic', bg: '#FCE4EC',
    svg: `<svg viewBox="0 0 120 120"><line x1="74" y1="26" x2="92" y2="26" stroke="#5D4037" stroke-width="6" stroke-linecap="round"/><line x1="82" y1="26" x2="88" y2="80" stroke="#FF5277" stroke-width="6" stroke-linecap="round"/><rect x="26" y="76" width="64" height="10" rx="5" fill="#FF80AB" stroke="#D81B60" stroke-width="2.5"/><circle cx="32" cy="90" r="10" fill="#455A64" stroke="#263238" stroke-width="3"/><circle cx="88" cy="90" r="10" fill="#455A64" stroke="#263238" stroke-width="3"/></svg>`
  },
  // ================= shapes（共9张：基础7 + 进阶2）=================
  {
    id: 'circle', name: '蓝色圆形', tag: '圆圆的', speech: '这是一个蓝色的圆形', category: 'shapes', level: 'basic', bg: '#E3F2FD',
    svg: `<svg viewBox="0 0 120 120"><circle cx="60" cy="60" r="36" fill="#42A5F5" stroke="#1E88E5" stroke-width="5"/><circle cx="48" cy="48" r="7" fill="#90CAF9" opacity="0.7"/></svg>`
  },
  {
    id: 'triangle', name: '绿色三角形', tag: '三个角', speech: '这是一个绿色的三角形', category: 'shapes', level: 'basic', bg: '#E8F5E9',
    svg: `<svg viewBox="0 0 120 120"><polygon points="60,20 98,92 22,92" fill="#66BB6A" stroke="#2E7D32" stroke-width="5" stroke-linejoin="round"/></svg>`
  },
  {
    id: 'square', name: '橙色正方形', tag: '四条边', speech: '这是一个橙色的正方形', category: 'shapes', level: 'basic', bg: '#FFF3E0',
    svg: `<svg viewBox="0 0 120 120"><rect x="24" y="24" width="72" height="72" rx="10" fill="#FFA726" stroke="#EF6C00" stroke-width="5"/></svg>`
  },
  {
    id: 'star', name: '黄色五角星', tag: '五个角', speech: '这是一颗黄色的五角星', category: 'shapes', level: 'basic', bg: '#FFFDE7',
    svg: `<svg viewBox="0 0 120 120"><polygon points="60,16 73,44 104,48 81,69 87,100 60,85 33,100 39,69 16,48 47,44" fill="#FFD54F" stroke="#F9A825" stroke-width="4.5" stroke-linejoin="round"/></svg>`
  },
  {
    id: 'heart', name: '粉色爱心', tag: '爱心的形状', speech: '这是一颗粉红色的爱心', category: 'shapes', level: 'basic', bg: '#FCE4EC',
    svg: `<svg viewBox="0 0 120 120"><path d="M60,96 C26,74 18,52 24,36 C30,22 48,22 60,36 C72,22 90,22 96,36 C102,52 94,74 60,96 Z" fill="#FF5277" stroke="#D81B60" stroke-width="4.5" stroke-linejoin="round"/></svg>`
  },
  {
    id: 'moon', name: '弯弯月亮', tag: '月牙形', speech: '这是一个弯弯的黄色月亮', category: 'shapes', level: 'basic', bg: '#EDE7F6',
    svg: `<svg viewBox="0 0 120 120"><path d="M74,22 A36,36 0 1,0 92,84 A28,28 0 1,1 74,22 Z" fill="#FFD54F" stroke="#F9A825" stroke-width="4" stroke-linejoin="round"/></svg>`
  },
  {
    id: 'rectangle', name: '红色长方形', tag: '长长方方', speech: '这是一个红色的长方形', category: 'shapes', level: 'basic', bg: '#FFEBEE',
    svg: `<svg viewBox="0 0 120 120"><rect x="16" y="34" width="88" height="52" rx="10" fill="#FF6B6B" stroke="#D32F2F" stroke-width="5"/></svg>`
  },
  {
    id: 'diamond', name: '青色菱形', tag: '四个尖角', speech: '这是一个青色的菱形', category: 'shapes', level: 'advanced', bg: '#E0F7FA',
    svg: `<svg viewBox="0 0 120 120"><polygon points="60,16 96,60 60,104 24,60" fill="#26C6DA" stroke="#00838F" stroke-width="5" stroke-linejoin="round"/></svg>`
  },
  {
    id: 'oval', name: '紫色椭圆形', tag: '长圆圆', speech: '这是一个紫色的椭圆形', category: 'shapes', level: 'advanced', bg: '#F3E5F5',
    svg: `<svg viewBox="0 0 120 120"><ellipse cx="60" cy="60" rx="40" ry="26" fill="#AB47BC" stroke="#6A1B9A" stroke-width="5"/><ellipse cx="46" cy="52" rx="8" ry="4" fill="#CE93D8" opacity="0.7" transform="rotate(-14 46 52)"/></svg>`
  },
  // ================= colors（共8张：基础8 + 进阶0）=================
  {
    id: 'red', name: '红色气球', tag: '红色', speech: '这是一个红色的气球', category: 'colors', level: 'basic', bg: '#FFEBEE',
    svg: `<svg viewBox="0 0 120 120"><ellipse cx="60" cy="54" rx="30" ry="35" fill="#FF5252" stroke="#D32F2F" stroke-width="4"/><ellipse cx="48" cy="40" rx="6" ry="11" fill="#FF8A80" opacity="0.65" transform="rotate(-18 48 40)"/><polygon points="54,88 66,88 60,96" fill="#D32F2F"/><path d="M60,96 Q54,104 64,112" fill="none" stroke="#8D6E63" stroke-width="3" stroke-linecap="round"/></svg>`
  },
  {
    id: 'yellow', name: '黄色气球', tag: '黄色', speech: '这是一个黄色的气球', category: 'colors', level: 'basic', bg: '#FFFDE7',
    svg: `<svg viewBox="0 0 120 120"><ellipse cx="60" cy="54" rx="30" ry="35" fill="#FFD54F" stroke="#F9A825" stroke-width="4"/><ellipse cx="48" cy="40" rx="6" ry="11" fill="#FFF9C4" opacity="0.8" transform="rotate(-18 48 40)"/><polygon points="54,88 66,88 60,96" fill="#F9A825"/><path d="M60,96 Q54,104 64,112" fill="none" stroke="#8D6E63" stroke-width="3" stroke-linecap="round"/></svg>`
  },
  {
    id: 'blue', name: '蓝色气球', tag: '蓝色', speech: '这是一个蓝色的气球', category: 'colors', level: 'basic', bg: '#E3F2FD',
    svg: `<svg viewBox="0 0 120 120"><ellipse cx="60" cy="54" rx="30" ry="35" fill="#42A5F5" stroke="#1976D2" stroke-width="4"/><ellipse cx="48" cy="40" rx="6" ry="11" fill="#90CAF9" opacity="0.7" transform="rotate(-18 48 40)"/><polygon points="54,88 66,88 60,96" fill="#1976D2"/><path d="M60,96 Q54,104 64,112" fill="none" stroke="#8D6E63" stroke-width="3" stroke-linecap="round"/></svg>`
  },
  {
    id: 'green', name: '绿色气球', tag: '绿色', speech: '这是一个绿色的气球', category: 'colors', level: 'basic', bg: '#E8F5E9',
    svg: `<svg viewBox="0 0 120 120"><ellipse cx="60" cy="54" rx="30" ry="35" fill="#48C78E" stroke="#2E7D32" stroke-width="4"/><ellipse cx="48" cy="40" rx="6" ry="11" fill="#A5D6A7" opacity="0.75" transform="rotate(-18 48 40)"/><polygon points="54,88 66,88 60,96" fill="#2E7D32"/><path d="M60,96 Q54,104 64,112" fill="none" stroke="#8D6E63" stroke-width="3" stroke-linecap="round"/></svg>`
  },
  {
    id: 'pink', name: '粉色气球', tag: '粉色', speech: '这是一个粉色的气球', category: 'colors', level: 'basic', bg: '#FCE4EC',
    svg: `<svg viewBox="0 0 120 120"><ellipse cx="60" cy="54" rx="30" ry="35" fill="#FF80AB" stroke="#D81B60" stroke-width="4"/><ellipse cx="48" cy="40" rx="6" ry="11" fill="#F8BBD0" opacity="0.75" transform="rotate(-18 48 40)"/><polygon points="54,88 66,88 60,96" fill="#D81B60"/><path d="M60,96 Q54,104 64,112" fill="none" stroke="#8D6E63" stroke-width="3" stroke-linecap="round"/></svg>`
  },
  {
    id: 'purple', name: '紫色气球', tag: '紫色', speech: '这是一个紫色的气球', category: 'colors', level: 'basic', bg: '#F3E5F5',
    svg: `<svg viewBox="0 0 120 120"><ellipse cx="60" cy="54" rx="30" ry="35" fill="#AB47BC" stroke="#6A1B9A" stroke-width="4"/><ellipse cx="48" cy="40" rx="6" ry="11" fill="#CE93D8" opacity="0.7" transform="rotate(-18 48 40)"/><polygon points="54,88 66,88 60,96" fill="#6A1B9A"/><path d="M60,96 Q54,104 64,112" fill="none" stroke="#8D6E63" stroke-width="3" stroke-linecap="round"/></svg>`
  },
  {
    id: 'orange_color', name: '橙色气球', tag: '橙色', speech: '这是一个橙色的气球', category: 'colors', level: 'basic', bg: '#FFF3E0',
    svg: `<svg viewBox="0 0 120 120"><ellipse cx="60" cy="54" rx="30" ry="35" fill="#FFA726" stroke="#EF6C00" stroke-width="4"/><ellipse cx="48" cy="40" rx="6" ry="11" fill="#FFE0B2" opacity="0.7" transform="rotate(-18 48 40)"/><polygon points="54,88 66,88 60,96" fill="#EF6C00"/><path d="M60,96 Q54,104 64,112" fill="none" stroke="#8D6E63" stroke-width="3" stroke-linecap="round"/></svg>`
  },
  {
    id: 'white_color', name: '白色气球', tag: '白色', speech: '这是一个白色的气球', category: 'colors', level: 'basic', bg: '#ECEFF1',
    svg: `<svg viewBox="0 0 120 120"><ellipse cx="60" cy="54" rx="30" ry="35" fill="#FFFFFF" stroke="#90A4AE" stroke-width="4"/><ellipse cx="48" cy="40" rx="6" ry="11" fill="#ECEFF1" opacity="0.9" transform="rotate(-18 48 40)"/><polygon points="54,88 66,88 60,96" fill="#B0BEC5"/><path d="M60,96 Q54,104 64,112" fill="none" stroke="#8D6E63" stroke-width="3" stroke-linecap="round"/></svg>`
  },
  // ================= life（共62张：基础38 + 进阶24）=================
  {
    id: 'flower', name: '粉花朵', tag: '五片花瓣', speech: '这是一朵粉红色的花朵', category: 'life', level: 'basic', bg: '#FFF3E0',
    svg: `<svg viewBox="0 0 120 120"><line x1="60" y1="68" x2="60" y2="104" stroke="#43A047" stroke-width="6" stroke-linecap="round"/><path d="M60,88 Q78,76 84,88 Q72,98 60,88 Z" fill="#66BB6A"/><circle cx="60" cy="34" r="16" fill="#FF80AB"/><circle cx="82" cy="50" r="16" fill="#FF80AB"/><circle cx="74" cy="74" r="16" fill="#FF80AB"/><circle cx="46" cy="74" r="16" fill="#FF80AB"/><circle cx="38" cy="50" r="16" fill="#FF80AB"/><circle cx="60" cy="56" r="16" fill="#FFD54F" stroke="#F9A825" stroke-width="3"/></svg>`
  },
  {
    id: 'tree', name: '绿大树', tag: '绿油油', speech: '这是一棵绿油油的大树', category: 'life', level: 'basic', bg: '#E8F5E9',
    svg: `<svg viewBox="0 0 120 120"><rect x="52" y="68" width="16" height="34" rx="4" fill="#8D6E63" stroke="#5D4037" stroke-width="3"/><circle cx="60" cy="40" r="24" fill="#66BB6A" stroke="#2E7D32" stroke-width="3"/><circle cx="38" cy="56" r="20" fill="#66BB6A" stroke="#2E7D32" stroke-width="3"/><circle cx="82" cy="56" r="20" fill="#66BB6A" stroke="#2E7D32" stroke-width="3"/><circle cx="60" cy="54" r="20" fill="#66BB6A"/></svg>`
  },
  {
    id: 'grass', name: '小青草', tag: '绿草丛', speech: '这是一丛绿油油的小青草', category: 'life', level: 'basic', bg: '#F1F8E9',
    svg: `<svg viewBox="0 0 120 120"><ellipse cx="60" cy="96" rx="42" ry="10" fill="#A5D6A7"/><path d="M36,94 Q22,64 26,42 Q40,64 46,94 Z" fill="#66BB6A" stroke="#2E7D32" stroke-width="2.5" stroke-linejoin="round"/><path d="M52,94 Q54,50 60,24 Q68,52 68,94 Z" fill="#4CAF50" stroke="#2E7D32" stroke-width="2.5" stroke-linejoin="round"/><path d="M74,94 Q80,62 94,40 Q96,68 84,94 Z" fill="#66BB6A" stroke="#2E7D32" stroke-width="2.5" stroke-linejoin="round"/><path d="M44,94 Q38,72 44,54 Q52,72 56,94 Z" fill="#81C784" stroke="#2E7D32" stroke-width="2.5" stroke-linejoin="round"/></svg>`
  },
  {
    id: 'leaf', name: '绿树叶', tag: '一片叶子', speech: '这是一片大大的绿树叶', category: 'life', level: 'basic', bg: '#E8F5E9',
    svg: `<svg viewBox="0 0 120 120"><path d="M26,94 C26,44 54,22 96,24 C96,66 74,94 26,94 Z" fill="#66BB6A" stroke="#2E7D32" stroke-width="3.5" stroke-linejoin="round"/><path d="M20,100 Q54,66 86,34" fill="none" stroke="#1B5E20" stroke-width="4" stroke-linecap="round"/><path d="M46,74 L44,54 M62,58 L60,40 M48,72 L68,70 M64,56 L80,54" fill="none" stroke="#2E7D32" stroke-width="3" stroke-linecap="round"/></svg>`
  },
  {
    id: 'sprout', name: '小嫩芽', tag: '发芽啦', speech: '这是一棵破土而出的小嫩芽', category: 'life', level: 'basic', bg: '#F1F8E9',
    svg: `<svg viewBox="0 0 120 120"><ellipse cx="60" cy="94" rx="34" ry="12" fill="#A1887F" stroke="#6D4C41" stroke-width="3"/><path d="M60,90 V50" fill="none" stroke="#43A047" stroke-width="6" stroke-linecap="round"/><path d="M60,54 C38,48 24,30 34,22 C48,20 58,36 60,54 Z" fill="#81C784" stroke="#2E7D32" stroke-width="3" stroke-linejoin="round"/><path d="M60,54 C82,48 96,30 86,22 C72,20 62,36 60,54 Z" fill="#66BB6A" stroke="#2E7D32" stroke-width="3" stroke-linejoin="round"/></svg>`
  },
  {
    id: 'sunflower', name: '向日葵', tag: '黄花盘', speech: '这是一朵面向太阳的向日葵', category: 'life', level: 'basic', bg: '#FFFDE7',
    svg: `<svg viewBox="0 0 120 120"><line x1="60" y1="68" x2="60" y2="106" stroke="#43A047" stroke-width="6" stroke-linecap="round"/><path d="M60,92 Q78,80 84,92 Q72,102 60,92 Z" fill="#66BB6A"/><g fill="#FFD54F" stroke="#F57F17" stroke-width="2"><ellipse cx="60" cy="24" rx="8" ry="14"/><ellipse cx="60" cy="76" rx="8" ry="14"/><ellipse cx="34" cy="50" rx="14" ry="8"/><ellipse cx="86" cy="50" rx="14" ry="8"/><ellipse cx="42" cy="32" rx="10" ry="10"/><ellipse cx="78" cy="32" rx="10" ry="10"/><ellipse cx="42" cy="68" rx="10" ry="10"/><ellipse cx="78" cy="68" rx="10" ry="10"/></g><circle cx="60" cy="50" r="18" fill="#795548" stroke="#4E342E" stroke-width="3"/><circle cx="54" cy="46" r="2" fill="#D7CCC8"/><circle cx="66" cy="46" r="2" fill="#D7CCC8"/><circle cx="60" cy="54" r="2" fill="#D7CCC8"/></svg>`
  },
  {
    id: 'mushroom', name: '红蘑菇', tag: '白点伞帽', speech: '这是一朵红帽子带白点的小蘑菇', category: 'life', level: 'basic', bg: '#FFEBEE',
    svg: `<svg viewBox="0 0 120 120"><path d="M46,66 H74 L78,96 Q60,104 42,96 Z" fill="#FFF3E0" stroke="#D7A87B" stroke-width="3" stroke-linejoin="round"/><path d="M18,68 C18,32 40,20 60,20 C80,20 102,32 102,68 Z" fill="#FF5252" stroke="#C62828" stroke-width="3.5" stroke-linejoin="round"/><circle cx="40" cy="46" r="7" fill="#FFFFFF"/><circle cx="64" cy="34" r="6" fill="#FFFFFF"/><circle cx="82" cy="50" r="7" fill="#FFFFFF"/><circle cx="58" cy="56" r="5" fill="#FFFFFF"/></svg>`
  },
  {
    id: 'sun', name: '大太阳', tag: '暖洋洋', speech: '这是一个笑眯眯的大太阳', category: 'life', level: 'basic', bg: '#FFF8E1',
    svg: `<svg viewBox="0 0 120 120"><g stroke="#FFA726" stroke-width="6" stroke-linecap="round"><line x1="60" y1="12" x2="60" y2="24"/><line x1="60" y1="96" x2="60" y2="108"/><line x1="12" y1="60" x2="24" y2="60"/><line x1="96" y1="60" x2="108" y2="60"/><line x1="26" y1="26" x2="35" y2="35"/><line x1="85" y1="85" x2="94" y2="94"/><line x1="94" y1="26" x2="85" y2="35"/><line x1="35" y1="85" x2="26" y2="94"/></g><circle cx="60" cy="60" r="28" fill="#FFD54F" stroke="#FF9800" stroke-width="4"/><circle cx="51" cy="56" r="3.5" fill="#5D4037"/><circle cx="69" cy="56" r="3.5" fill="#5D4037"/><path d="M52,66 Q60,73 68,66" fill="none" stroke="#E65100" stroke-width="3" stroke-linecap="round"/></svg>`
  },
  {
    id: 'cloud', name: '小白云', tag: '软绵绵', speech: '这是一朵白白的小白云', category: 'life', level: 'basic', bg: '#E3F2FD',
    svg: `<svg viewBox="0 0 120 120"><path d="M28,80 H92 A18,18 0 0,0 93,44 A24,24 0 0,0 48,38 A20,20 0 0,0 28,80 Z" fill="#FFFFFF" stroke="#64B5F6" stroke-width="4" stroke-linejoin="round"/><circle cx="50" cy="60" r="3" fill="#42A5F5"/><circle cx="70" cy="60" r="3" fill="#42A5F5"/><path d="M54,67 Q60,72 66,67" fill="none" stroke="#42A5F5" stroke-width="3" stroke-linecap="round"/></svg>`
  },
  {
    id: 'rainbow', name: '大彩虹', tag: '彩色拱桥', speech: '这是一道彩色的漂亮彩虹', category: 'life', level: 'basic', bg: '#E0F7FA',
    svg: `<svg viewBox="0 0 120 120"><path d="M18,78 A42,42 0 0,1 102,78" fill="none" stroke="#FF5252" stroke-width="8" stroke-linecap="round"/><path d="M26,78 A34,34 0 0,1 94,78" fill="none" stroke="#FFD54F" stroke-width="8" stroke-linecap="round"/><path d="M34,78 A26,26 0 0,1 86,78" fill="none" stroke="#48C78E" stroke-width="8" stroke-linecap="round"/><path d="M42,78 A18,18 0 0,1 78,78" fill="none" stroke="#42A5F5" stroke-width="8" stroke-linecap="round"/><circle cx="22" cy="82" r="11" fill="#FFFFFF" stroke="#B3E5FC" stroke-width="2.5"/><circle cx="98" cy="82" r="11" fill="#FFFFFF" stroke="#B3E5FC" stroke-width="2.5"/></svg>`
  },
  {
    id: 'mountain', name: '青高山', tag: '高高大石山', speech: '这是一座高高的青色大山', category: 'life', level: 'basic', bg: '#E8F5E9',
    svg: `<svg viewBox="0 0 120 120"><polygon points="12,96 48,36 84,96" fill="#66BB6A" stroke="#2E7D32" stroke-width="3" stroke-linejoin="round"/><polygon points="40,96 76,24 108,96" fill="#43A047" stroke="#1B5E20" stroke-width="3" stroke-linejoin="round"/><polygon points="76,24 64,48 74,44 82,50 88,48" fill="#FFFFFF"/></svg>`
  },
  {
    id: 'sea', name: '蓝大海', tag: '浪花朵朵', speech: '这是一片蓝蓝的大海，浪花朵朵', category: 'life', level: 'basic', bg: '#E3F2FD',
    svg: `<svg viewBox="0 0 120 120"><rect x="14" y="42" width="92" height="58" rx="16" fill="#29B6F6" stroke="#0277BD" stroke-width="3"/><path d="M16,56 Q30,42 44,56 T72,56 T104,56" fill="none" stroke="#FFFFFF" stroke-width="6" stroke-linecap="round"/><path d="M16,74 Q30,60 44,74 T72,74 T104,74" fill="none" stroke="#E1F5FE" stroke-width="5" stroke-linecap="round"/><path d="M22,90 Q36,80 50,90 T78,90 T98,90" fill="none" stroke="#B3E5FC" stroke-width="4" stroke-linecap="round"/></svg>`
  },
  {
    id: 'rain', name: '小雨滴', tag: '哗啦啦', speech: '这是天上下下来的蓝色小雨滴', category: 'life', level: 'basic', bg: '#E3F2FD',
    svg: `<svg viewBox="0 0 120 120"><path d="M60,18 C60,18 32,54 32,74 A28,28 0 0,0 88,74 C88,54 60,18 60,18 Z" fill="#4FC3F7" stroke="#0288D1" stroke-width="3.5" stroke-linejoin="round"/><ellipse cx="48" cy="68" rx="6" ry="12" fill="#E1F5FE" opacity="0.7" transform="rotate(-16 48 68)"/><circle cx="24" cy="46" r="5" fill="#81D4FA"/><circle cx="96" cy="42" r="6" fill="#81D4FA"/></svg>`
  },
  {
    id: 'snow', name: '白雪花', tag: '冬天飘雪', speech: '这是一片六角形的白雪花', category: 'life', level: 'basic', bg: '#E3F2FD',
    svg: `<svg viewBox="0 0 120 120"><g stroke="#29B6F6" stroke-width="6" stroke-linecap="round"><line x1="60" y1="16" x2="60" y2="104"/><line x1="22" y1="38" x2="98" y2="82"/><line x1="98" y1="38" x2="22" y2="82"/></g><g stroke="#0288D1" stroke-width="4" stroke-linecap="round"><polyline points="50,26 60,34 70,26" fill="none"/><polyline points="50,94 60,86 70,94" fill="none"/><polyline points="30,52 38,47 36,37" fill="none"/><polyline points="90,68 82,73 84,83" fill="none"/><polyline points="84,37 82,47 90,52" fill="none"/><polyline points="36,83 38,73 30,68" fill="none"/></g><circle cx="60" cy="60" r="9" fill="#FFFFFF" stroke="#0288D1" stroke-width="3"/></svg>`
  },
  {
    id: 'fire', name: '小火苗', tag: '红彤彤', speech: '这是一团红红的温暖小火苗', category: 'life', level: 'basic', bg: '#FFF3E0',
    svg: `<svg viewBox="0 0 120 120"><path d="M60,16 C82,38 92,58 88,78 C84,96 72,104 60,104 C44,104 32,92 32,74 C32,56 44,44 46,32 C52,40 54,44 54,44 C54,32 58,22 60,16 Z" fill="#FF7043" stroke="#D84315" stroke-width="3.5" stroke-linejoin="round"/><path d="M60,48 C72,62 76,74 72,86 C70,94 65,98 60,98 C52,98 46,90 46,80 C46,70 54,60 60,48 Z" fill="#FFD54F"/></svg>`
  },
  {
    id: 'stone', name: '大石头', tag: '硬邦邦', speech: '这是一块圆圆的灰色大石头', category: 'life', level: 'basic', bg: '#ECEFF1',
    svg: `<svg viewBox="0 0 120 120"><path d="M20,90 C16,66 30,42 54,36 C78,30 98,48 102,74 C104,88 94,96 76,96 H34 C24,96 20,94 20,90 Z" fill="#90A4AE" stroke="#546E7A" stroke-width="3.5" stroke-linejoin="round"/><path d="M36,56 Q50,44 68,48" fill="none" stroke="#CFD8DC" stroke-width="5" stroke-linecap="round"/><ellipse cx="84" cy="86" rx="18" ry="12" fill="#B0BEC5" stroke="#546E7A" stroke-width="3"/></svg>`
  },
  {
    id: 'umbrella', name: '大雨伞', tag: '红黄花伞', speech: '这是一把红黄相间的大雨伞', category: 'life', level: 'basic', bg: '#E3F2FD',
    svg: `<svg viewBox="0 0 120 120"><path d="M18,62 A42,40 0 0,1 102,62 Z" fill="#FF7043" stroke="#D84315" stroke-width="3.5"/><path d="M40,62 A20,40 0 0,1 80,62 Z" fill="#FFD54F"/><line x1="60" y1="18" x2="60" y2="92" stroke="#5D4037" stroke-width="5" stroke-linecap="round"/><path d="M60,92 A8,8 0 0,1 46,92" fill="none" stroke="#5D4037" stroke-width="5" stroke-linecap="round"/></svg>`
  },
  {
    id: 'house', name: '小房子', tag: '红屋顶', speech: '这是一座红屋顶的小房子', category: 'life', level: 'basic', bg: '#FFF8E1',
    svg: `<svg viewBox="0 0 120 120"><polygon points="60,18 18,54 102,54" fill="#FF7043" stroke="#D84315" stroke-width="3.5" stroke-linejoin="round"/><rect x="28" y="54" width="64" height="44" rx="4" fill="#FFF3E0" stroke="#FB8C00" stroke-width="3"/><rect x="50" y="68" width="20" height="30" rx="4" fill="#8D6E63"/><rect x="34" y="62" width="12" height="12" rx="2" fill="#81D4FA" stroke="#0288D1" stroke-width="2"/><rect x="74" y="62" width="12" height="12" rx="2" fill="#81D4FA" stroke="#0288D1" stroke-width="2"/></svg>`
  },
  {
    id: 'book', name: '故事书', tag: '打开的书', speech: '这是一本打开的故事书', category: 'life', level: 'basic', bg: '#F3E5F5',
    svg: `<svg viewBox="0 0 120 120"><path d="M20,30 Q40,24 60,34 L60,92 Q40,82 20,88 Z" fill="#FFFFFF" stroke="#7E57C2" stroke-width="3.5" stroke-linejoin="round"/><path d="M100,30 Q80,24 60,34 L60,92 Q80,82 100,88 Z" fill="#FFFFFF" stroke="#7E57C2" stroke-width="3.5" stroke-linejoin="round"/><line x1="28" y1="48" x2="50" y2="48" stroke="#CE93D8" stroke-width="4" stroke-linecap="round"/><line x1="28" y1="62" x2="48" y2="62" stroke="#CE93D8" stroke-width="4" stroke-linecap="round"/><circle cx="80" cy="58" r="10" fill="#FFD54F"/></svg>`
  },
  {
    id: 'ball', name: '彩色皮球', tag: '圆皮球', speech: '这是一个彩色的圆皮球', category: 'life', level: 'basic', bg: '#FFEBEE',
    svg: `<svg viewBox="0 0 120 120"><circle cx="60" cy="60" r="36" fill="#FF7043" stroke="#D84315" stroke-width="3.5"/><path d="M32,36 Q60,54 88,36" fill="none" stroke="#FFD54F" stroke-width="8" stroke-linecap="round"/><path d="M32,84 Q60,66 88,84" fill="none" stroke="#4FC3F7" stroke-width="8" stroke-linecap="round"/><circle cx="60" cy="60" r="8" fill="#FFFFFF"/></svg>`
  },
  {
    id: 'cup', name: '蓝水杯', tag: '喝水杯', speech: '这是一个蓝色的小水杯', category: 'life', level: 'basic', bg: '#E0F7FA',
    svg: `<svg viewBox="0 0 120 120"><path d="M84,48 C100,48 100,76 84,76" fill="none" stroke="#29B6F6" stroke-width="7" stroke-linecap="round"/><rect x="32" y="34" width="52" height="58" rx="12" fill="#4FC3F7" stroke="#0288D1" stroke-width="3.5"/><ellipse cx="58" cy="34" rx="26" ry="7" fill="#E1F5FE" stroke="#0288D1" stroke-width="3"/><circle cx="50" cy="60" r="3.5" fill="#FFFFFF"/><circle cx="66" cy="60" r="3.5" fill="#FFFFFF"/><path d="M52,70 Q58,76 64,70" fill="none" stroke="#FFFFFF" stroke-width="3" stroke-linecap="round"/></svg>`
  },
  {
    id: 'candle', name: '红蜡烛', tag: '亮火苗', speech: '这是一根点亮火苗的红蜡烛', category: 'life', level: 'basic', bg: '#FFF3E0',
    svg: `<svg viewBox="0 0 120 120"><path d="M60,16 C70,28 70,40 60,44 C50,40 50,28 60,16 Z" fill="#FFA726" stroke="#E65100" stroke-width="2.5"/><path d="M60,26 C64,32 64,38 60,41 C56,38 56,32 60,26 Z" fill="#FFF59D"/><line x1="60" y1="44" x2="60" y2="50" stroke="#4E342E" stroke-width="3"/><rect x="44" y="50" width="32" height="52" rx="6" fill="#FF5252" stroke="#C62828" stroke-width="3"/><path d="M44,56 Q52,64 60,56 Q68,66 76,56 V50 H44 Z" fill="#FFCDD2"/></svg>`
  },
  {
    id: 'lamp', name: '小台灯', tag: '照亮亮', speech: '这是一盏温暖发光的小台灯', category: 'life', level: 'basic', bg: '#FFFDE7',
    svg: `<svg viewBox="0 0 120 120"><polygon points="36,24 84,24 96,62 24,62" fill="#FFD54F" stroke="#F57F17" stroke-width="3.5" stroke-linejoin="round"/><rect x="55" y="62" width="10" height="28" fill="#8D6E63" stroke="#5D4037" stroke-width="2.5"/><rect x="36" y="88" width="48" height="12" rx="6" fill="#FF8A65" stroke="#D84315" stroke-width="3"/><line x1="74" y1="62" x2="74" y2="76" stroke="#5D4037" stroke-width="2.5"/><circle cx="74" cy="78" r="4" fill="#FF5252"/></svg>`
  },
  {
    id: 'bell', name: '金铃铛', tag: '叮当响', speech: '这是一个叮当响的金铃铛', category: 'life', level: 'basic', bg: '#FFFDE7',
    svg: `<svg viewBox="0 0 120 120"><circle cx="60" cy="22" r="7" fill="none" stroke="#F57F17" stroke-width="4"/><path d="M60,28 C38,28 32,48 30,68 L22,82 H98 L90,68 C88,48 82,28 60,28 Z" fill="#FFD54F" stroke="#F57F17" stroke-width="3.5" stroke-linejoin="round"/><circle cx="60" cy="88" r="10" fill="#FFA726" stroke="#E65100" stroke-width="3"/><path d="M44,44 Q42,58 40,68" fill="none" stroke="#FFF9C4" stroke-width="4" stroke-linecap="round"/></svg>`
  },
  {
    id: 'key', name: '金钥匙', tag: '开大门', speech: '这是一把亮闪闪的金钥匙', category: 'life', level: 'basic', bg: '#FFF8E1',
    svg: `<svg viewBox="0 0 120 120"><circle cx="38" cy="60" r="22" fill="#FFD54F" stroke="#F57F17" stroke-width="4"/><circle cx="38" cy="60" r="8" fill="#FFF8E1" stroke="#F57F17" stroke-width="3"/><rect x="58" y="54" width="46" height="12" rx="4" fill="#FFD54F" stroke="#F57F17" stroke-width="3.5"/><rect x="78" y="66" width="9" height="14" rx="2" fill="#FFD54F" stroke="#F57F17" stroke-width="3"/><rect x="92" y="66" width="9" height="18" rx="2" fill="#FFD54F" stroke="#F57F17" stroke-width="3"/></svg>`
  },
  {
    id: 'scissors', name: '小剪刀', tag: '咔嚓咔嚓', speech: '这是一把咔嚓咔嚓的小剪刀', category: 'life', level: 'basic', bg: '#E3F2FD',
    svg: `<svg viewBox="0 0 120 120"><line x1="42" y1="74" x2="88" y2="24" stroke="#90A4AE" stroke-width="10" stroke-linecap="round"/><line x1="78" y1="74" x2="32" y2="24" stroke="#B0BEC5" stroke-width="10" stroke-linecap="round"/><circle cx="60" cy="54" r="5" fill="#455A64"/><circle cx="38" cy="84" r="14" fill="none" stroke="#FF7043" stroke-width="7"/><circle cx="82" cy="84" r="14" fill="none" stroke="#FF7043" stroke-width="7"/></svg>`
  },
  {
    id: 'clock', name: '小闹钟', tag: '嘀嗒嘀嗒', speech: '这是一个嘀嗒嘀嗒走的小闹钟', category: 'life', level: 'basic', bg: '#FFEBEE',
    svg: `<svg viewBox="0 0 120 120"><circle cx="32" cy="30" r="12" fill="#FF7043" stroke="#D84315" stroke-width="3"/><circle cx="88" cy="30" r="12" fill="#FF7043" stroke="#D84315" stroke-width="3"/><line x1="36" y1="90" x2="28" y2="104" stroke="#5D4037" stroke-width="6" stroke-linecap="round"/><line x1="84" y1="90" x2="92" y2="104" stroke="#5D4037" stroke-width="6" stroke-linecap="round"/><circle cx="60" cy="62" r="34" fill="#FFFFFF" stroke="#FF5252" stroke-width="6"/><line x1="60" y1="62" x2="60" y2="40" stroke="#3E2723" stroke-width="4.5" stroke-linecap="round"/><line x1="60" y1="62" x2="76" y2="62" stroke="#FF5252" stroke-width="4" stroke-linecap="round"/><circle cx="60" cy="62" r="4.5" fill="#3E2723"/></svg>`
  },
  {
    id: 'mirror', name: '小镜子', tag: '照一照', speech: '这是一把可以照一照的小镜子', category: 'life', level: 'basic', bg: '#FCE4EC',
    svg: `<svg viewBox="0 0 120 120"><rect x="53" y="74" width="14" height="32" rx="7" fill="#FF80AB" stroke="#D81B60" stroke-width="3"/><circle cx="60" cy="48" r="32" fill="#FF80AB" stroke="#D81B60" stroke-width="3.5"/><circle cx="60" cy="48" r="24" fill="#E1F5FE" stroke="#81D4FA" stroke-width="2.5"/><line x1="46" y1="36" x2="58" y2="28" stroke="#FFFFFF" stroke-width="5" stroke-linecap="round"/><line x1="46" y1="48" x2="66" y2="34" stroke="#FFFFFF" stroke-width="4" stroke-linecap="round"/></svg>`
  },
  {
    id: 'bowl', name: '小饭碗', tag: '吃饭碗', speech: '这是一个盛饭吃的小饭碗', category: 'life', level: 'basic', bg: '#E3F2FD',
    svg: `<svg viewBox="0 0 120 120"><rect x="42" y="88" width="36" height="10" rx="4" fill="#42A5F5" stroke="#1976D2" stroke-width="3"/><path d="M18,52 H102 C100,82 82,92 60,92 C38,92 20,82 18,52 Z" fill="#FFFFFF" stroke="#1976D2" stroke-width="3.5" stroke-linejoin="round"/><path d="M22,64 H98" stroke="#64B5F6" stroke-width="6"/><circle cx="60" cy="76" r="5" fill="#FF80AB"/></svg>`
  },
  {
    id: 'spoon', name: '小勺子', tag: '舀饭吃', speech: '这是一把银色的小勺子', category: 'life', level: 'basic', bg: '#ECEFF1',
    svg: `<svg viewBox="0 0 120 120"><rect x="55" y="58" width="10" height="46" rx="5" fill="#CFD8DC" stroke="#607D8B" stroke-width="3"/><ellipse cx="60" cy="38" rx="18" ry="24" fill="#ECEFF1" stroke="#607D8B" stroke-width="3.5"/><ellipse cx="54" cy="32" rx="4" ry="9" fill="#FFFFFF" opacity="0.85" transform="rotate(-12 54 32)"/></svg>`
  },
  {
    id: 'drum', name: '小花鼓', tag: '咚咚咚', speech: '这是一个敲起来咚咚响的小花鼓', category: 'life', level: 'basic', bg: '#FFEBEE',
    svg: `<svg viewBox="0 0 120 120"><line x1="26" y1="22" x2="54" y2="44" stroke="#8D6E63" stroke-width="5" stroke-linecap="round"/><circle cx="24" cy="20" r="6" fill="#FFD54F" stroke="#F57F17" stroke-width="2"/><line x1="94" y1="22" x2="66" y2="44" stroke="#8D6E63" stroke-width="5" stroke-linecap="round"/><circle cx="96" cy="20" r="6" fill="#FFD54F" stroke="#F57F17" stroke-width="2"/><rect x="24" y="48" width="72" height="44" rx="10" fill="#EF5350" stroke="#C62828" stroke-width="3.5"/><ellipse cx="60" cy="48" rx="36" ry="12" fill="#FFF8E1" stroke="#C62828" stroke-width="3"/><polyline points="26,56 42,86 60,56 78,86 94,56" fill="none" stroke="#FFD54F" stroke-width="4" stroke-linejoin="round"/></svg>`
  },
  {
    id: 'toothbrush', name: '小牙刷', tag: '刷刷牙', speech: '这是一把天天刷牙用的小牙刷', category: 'life', level: 'basic', bg: '#E0F7FA',
    svg: `<svg viewBox="0 0 120 120"><rect x="22" y="54" width="76" height="14" rx="7" fill="#4FC3F7" stroke="#0288D1" stroke-width="3" transform="rotate(-32 60 60)"/><rect x="68" y="24" width="24" height="16" rx="4" fill="#FFFFFF" stroke="#0288D1" stroke-width="2.5" transform="rotate(-32 80 32)"/><circle cx="72" cy="24" r="5" fill="#FF80AB"/><circle cx="80" cy="20" r="6" fill="#FF80AB"/></svg>`
  },
  {
    id: 'shoe', name: '小鞋子', tag: '穿鞋出门', speech: '这是一只红色的小鞋子', category: 'life', level: 'basic', bg: '#FFEBEE',
    svg: `<svg viewBox="0 0 120 120"><path d="M22,82 V48 H50 L62,64 H88 C98,64 104,72 104,82 Z" fill="#FF6B6B" stroke="#C62828" stroke-width="3.5" stroke-linejoin="round"/><rect x="20" y="80" width="86" height="12" rx="6" fill="#FFFFFF" stroke="#90A4AE" stroke-width="3"/><line x1="56" y1="54" x2="66" y2="54" stroke="#FFFFFF" stroke-width="4" stroke-linecap="round"/><line x1="60" y1="62" x2="72" y2="62" stroke="#FFFFFF" stroke-width="4" stroke-linecap="round"/></svg>`
  },
  {
    id: 'hat', name: '小帽子', tag: '戴头上', speech: '这是一顶黄色的圆边小帽子', category: 'life', level: 'basic', bg: '#FFFDE7',
    svg: `<svg viewBox="0 0 120 120"><path d="M30,72 C30,38 44,28 60,28 C76,28 90,38 90,72 Z" fill="#FFD54F" stroke="#F57F17" stroke-width="3.5"/><rect x="30" y="60" width="60" height="12" fill="#FF7043"/><ellipse cx="60" cy="74" rx="46" ry="12" fill="#FFCA28" stroke="#F57F17" stroke-width="3.5"/></svg>`
  },
  {
    id: 'backpack', name: '小书包', tag: '背身上', speech: '这是一个蓝色的小书包', category: 'life', level: 'basic', bg: '#E3F2FD',
    svg: `<svg viewBox="0 0 120 120"><path d="M46,32 C46,18 74,18 74,32" fill="none" stroke="#1565C0" stroke-width="6" stroke-linecap="round"/><rect x="28" y="32" width="64" height="68" rx="18" fill="#42A5F5" stroke="#1565C0" stroke-width="3.5"/><rect x="38" y="58" width="44" height="28" rx="8" fill="#FFD54F" stroke="#F57F17" stroke-width="3"/><line x1="46" y1="68" x2="74" y2="68" stroke="#F57F17" stroke-width="3" stroke-linecap="round"/></svg>`
  },
  {
    id: 'bed', name: '小床', tag: '睡大觉', speech: '这是一张盖着粉被子的小床', category: 'life', level: 'basic', bg: '#FCE4EC',
    svg: `<svg viewBox="0 0 120 120"><rect x="16" y="40" width="12" height="58" rx="4" fill="#8D6E63" stroke="#5D4037" stroke-width="2.5"/><rect x="92" y="56" width="12" height="42" rx="4" fill="#8D6E63" stroke="#5D4037" stroke-width="2.5"/><rect x="28" y="54" width="24" height="14" rx="6" fill="#FFFFFF" stroke="#CFD8DC" stroke-width="2.5"/><rect x="48" y="56" width="44" height="22" rx="6" fill="#FF80AB" stroke="#D81B60" stroke-width="2.5"/><rect x="24" y="74" width="72" height="14" rx="4" fill="#A1887F" stroke="#5D4037" stroke-width="2.5"/></svg>`
  },
  {
    id: 'chair', name: '小椅子', tag: '坐下来', speech: '这是一把木头做的小椅子', category: 'life', level: 'basic', bg: '#FFF3E0',
    svg: `<svg viewBox="0 0 120 120"><rect x="34" y="20" width="52" height="40" rx="8" fill="#FFB74D" stroke="#E65100" stroke-width="3.5"/><rect x="28" y="58" width="64" height="14" rx="6" fill="#FFA726" stroke="#E65100" stroke-width="3.5"/><rect x="34" y="72" width="10" height="30" rx="4" fill="#E67E22" stroke="#B85D00" stroke-width="2.5"/><rect x="76" y="72" width="10" height="30" rx="4" fill="#E67E22" stroke="#B85D00" stroke-width="2.5"/></svg>`
  },
  {
    id: 'tshirt', name: '小衣服', tag: '短袖上衣', speech: '这是一件绿色的小衣服', category: 'life', level: 'basic', bg: '#E8F5E9',
    svg: `<svg viewBox="0 0 120 120"><path d="M40,26 L16,44 L28,60 L38,52 V96 H82 V52 L92,60 L104,44 L80,26 Q60,38 40,26 Z" fill="#66BB6A" stroke="#2E7D32" stroke-width="3.5" stroke-linejoin="round"/><circle cx="60" cy="56" r="9" fill="#FFD54F"/></svg>`
  },
  {
    id: 'pine', name: '青松树', tag: '尖尖树冠', speech: '这是一棵常绿的青松树', category: 'life', level: 'advanced', bg: '#E8F5E9',
    svg: `<svg viewBox="0 0 120 120"><rect x="52" y="84" width="16" height="22" rx="3" fill="#8D6E63" stroke="#5D4037" stroke-width="3"/><polygon points="60,16 32,52 88,52" fill="#43A047" stroke="#2E7D32" stroke-width="3" stroke-linejoin="round"/><polygon points="60,36 26,72 94,72" fill="#4CAF50" stroke="#2E7D32" stroke-width="3" stroke-linejoin="round"/><polygon points="60,54 22,90 98,90" fill="#66BB6A" stroke="#2E7D32" stroke-width="3" stroke-linejoin="round"/></svg>`
  },
  {
    id: 'willow', name: '绿柳树', tag: '长柳条', speech: '这是一棵垂着长长枝条的绿柳树', category: 'life', level: 'advanced', bg: '#F1F8E9',
    svg: `<svg viewBox="0 0 120 120"><rect x="53" y="54" width="14" height="50" rx="4" fill="#8D6E63" stroke="#5D4037" stroke-width="3"/><ellipse cx="60" cy="36" rx="36" ry="20" fill="#81C784" stroke="#388E3C" stroke-width="3"/><path d="M32,40 Q28,68 30,90 M44,44 Q42,72 44,94 M56,46 Q56,70 55,88 M68,46 Q70,72 68,92 M80,44 Q82,70 80,92 M90,40 Q94,66 90,88" fill="none" stroke="#4CAF50" stroke-width="4" stroke-linecap="round"/></svg>`
  },
  {
    id: 'bamboo', name: '绿竹子', tag: '一节一节', speech: '这是一根一节一节的绿竹子', category: 'life', level: 'advanced', bg: '#E8F5E9',
    svg: `<svg viewBox="0 0 120 120"><rect x="52" y="18" width="16" height="24" rx="4" fill="#66BB6A" stroke="#2E7D32" stroke-width="3"/><rect x="52" y="46" width="16" height="24" rx="4" fill="#66BB6A" stroke="#2E7D32" stroke-width="3"/><rect x="52" y="74" width="16" height="28" rx="4" fill="#66BB6A" stroke="#2E7D32" stroke-width="3"/><line x1="48" y1="44" x2="72" y2="44" stroke="#1B5E20" stroke-width="4" stroke-linecap="round"/><line x1="48" y1="72" x2="72" y2="72" stroke="#1B5E20" stroke-width="4" stroke-linecap="round"/><path d="M68,42 Q88,28 96,38 Q82,48 68,42 Z" fill="#43A047" stroke="#2E7D32" stroke-width="2"/><path d="M52,66 Q32,54 24,64 Q38,74 52,66 Z" fill="#43A047" stroke="#2E7D32" stroke-width="2"/><path d="M68,72 Q90,62 94,74 Q80,82 68,72 Z" fill="#81C784" stroke="#2E7D32" stroke-width="2"/></svg>`
  },
  {
    id: 'lotus', name: '粉荷花', tag: '水里开', speech: '这是一朵开在荷叶上的粉荷花', category: 'life', level: 'advanced', bg: '#FCE4EC',
    svg: `<svg viewBox="0 0 120 120"><ellipse cx="60" cy="88" rx="44" ry="14" fill="#66BB6A" stroke="#2E7D32" stroke-width="3"/><path d="M60,84 C34,82 18,62 28,48 C42,50 52,64 60,84 Z" fill="#F48FB1" stroke="#D81B60" stroke-width="2.5"/><path d="M60,84 C86,82 102,62 92,48 C78,50 68,64 60,84 Z" fill="#F48FB1" stroke="#D81B60" stroke-width="2.5"/><path d="M60,84 C42,72 36,42 46,32 C56,40 60,58 60,84 Z" fill="#FF80AB" stroke="#D81B60" stroke-width="2.5"/><path d="M60,84 C78,72 84,42 74,32 C64,40 60,58 60,84 Z" fill="#FF80AB" stroke="#D81B60" stroke-width="2.5"/><path d="M60,84 C48,64 48,34 60,22 C72,34 72,64 60,84 Z" fill="#FF9EB5" stroke="#D81B60" stroke-width="3"/></svg>`
  },
  {
    id: 'wheat', name: '金麦穗', tag: '黄麦子', speech: '这是一束金黄色的麦穗', category: 'life', level: 'advanced', bg: '#FFF8E1',
    svg: `<svg viewBox="0 0 120 120"><line x1="60" y1="26" x2="60" y2="104" stroke="#E6A100" stroke-width="4.5" stroke-linecap="round"/><g fill="#FFD54F" stroke="#D48806" stroke-width="2.5"><ellipse cx="48" cy="36" rx="8" ry="12" transform="rotate(-30 48 36)"/><ellipse cx="72" cy="36" rx="8" ry="12" transform="rotate(30 72 36)"/><ellipse cx="46" cy="54" rx="8" ry="12" transform="rotate(-30 46 54)"/><ellipse cx="74" cy="54" rx="8" ry="12" transform="rotate(30 74 54)"/><ellipse cx="48" cy="72" rx="8" ry="12" transform="rotate(-30 48 72)"/><ellipse cx="72" cy="72" rx="8" ry="12" transform="rotate(30 72 72)"/><ellipse cx="60" cy="24" rx="7" ry="11"/></g></svg>`
  },
  {
    id: 'acorn', name: '小橡果', tag: '戴帽子', speech: '这是一颗戴着小帽子的棕色橡果', category: 'life', level: 'advanced', bg: '#EFEBE9',
    svg: `<svg viewBox="0 0 120 120"><path d="M60,26 Q62,14 68,14" fill="none" stroke="#5D4037" stroke-width="5" stroke-linecap="round"/><path d="M32,52 C32,84 48,100 60,104 C72,100 88,84 88,52 Z" fill="#D7995B" stroke="#8D5524" stroke-width="3"/><path d="M26,52 C26,30 42,24 60,24 C78,24 94,30 94,52 Z" fill="#8D6E63" stroke="#5D4037" stroke-width="3"/><line x1="36" y1="40" x2="84" y2="40" stroke="#5D4037" stroke-width="2.5"/><line x1="48" y1="28" x2="44" y2="50" stroke="#5D4037" stroke-width="2"/><line x1="72" y1="28" x2="76" y2="50" stroke="#5D4037" stroke-width="2"/></svg>`
  },
  {
    id: 'clover', name: '四叶草', tag: '四片心叶', speech: '这是一棵绿色的四叶草', category: 'life', level: 'advanced', bg: '#E8F5E9',
    svg: `<svg viewBox="0 0 120 120"><path d="M60,58 Q60,88 70,104" fill="none" stroke="#2E7D32" stroke-width="5" stroke-linecap="round"/><circle cx="44" cy="40" r="18" fill="#66BB6A" stroke="#2E7D32" stroke-width="3"/><circle cx="76" cy="40" r="18" fill="#81C784" stroke="#2E7D32" stroke-width="3"/><circle cx="44" cy="68" r="18" fill="#81C784" stroke="#2E7D32" stroke-width="3"/><circle cx="76" cy="68" r="18" fill="#66BB6A" stroke="#2E7D32" stroke-width="3"/><circle cx="60" cy="54" r="7" fill="#FFF9C4"/></svg>`
  },
  {
    id: 'cactus', name: '仙人掌', tag: '花盆绿植', speech: '这是一盆绿色的仙人掌', category: 'life', level: 'advanced', bg: '#E8F5E9',
    svg: `<svg viewBox="0 0 120 120"><path d="M48,78 V32 A12,12 0 0,1 72,32 V78 Z" fill="#66BB6A" stroke="#2E7D32" stroke-width="3"/><path d="M48,58 H34 A8,8 0 0,1 26,50 V40 A6,6 0 0,1 38,40 V48 H48" fill="#66BB6A" stroke="#2E7D32" stroke-width="3" stroke-linejoin="round"/><path d="M72,54 H86 A8,8 0 0,0 94,46 V38 A6,6 0 0,0 82,38 V44 H72" fill="#66BB6A" stroke="#2E7D32" stroke-width="3" stroke-linejoin="round"/><circle cx="60" cy="20" r="6" fill="#FF80AB"/><polygon points="36,76 84,76 76,104 44,104" fill="#FF8A65" stroke="#D84315" stroke-width="3" stroke-linejoin="round"/><rect x="32" y="72" width="56" height="9" rx="4" fill="#FFAB91" stroke="#D84315" stroke-width="2.5"/></svg>`
  },
  {
    id: 'river', name: '小河流', tag: '弯弯河水', speech: '这是一条弯弯流淌的小河流', category: 'life', level: 'advanced', bg: '#E8F5E9',
    svg: `<svg viewBox="0 0 120 120"><rect x="14" y="20" width="92" height="80" rx="18" fill="#A5D6A7" stroke="#43A047" stroke-width="3"/><path d="M52,20 C78,40 28,58 58,76 C74,86 68,94 64,100" fill="none" stroke="#4FC3F7" stroke-width="22" stroke-linecap="round"/><path d="M52,20 C78,40 28,58 58,76 C74,86 68,94 64,100" fill="none" stroke="#E1F5FE" stroke-width="4" stroke-dasharray="8 8" stroke-linecap="round"/></svg>`
  },
  {
    id: 'waterfall', name: '大瀑布', tag: '飞流直下', speech: '这是一道从山上流下来的大瀑布', category: 'life', level: 'advanced', bg: '#E0F7FA',
    svg: `<svg viewBox="0 0 120 120"><rect x="16" y="22" width="30" height="72" rx="8" fill="#8D6E63" stroke="#5D4037" stroke-width="3"/><rect x="74" y="22" width="30" height="72" rx="8" fill="#8D6E63" stroke="#5D4037" stroke-width="3"/><rect x="40" y="24" width="40" height="68" fill="#4FC3F7"/><line x1="50" y1="30" x2="50" y2="82" stroke="#FFFFFF" stroke-width="4" stroke-linecap="round"/><line x1="60" y1="36" x2="60" y2="86" stroke="#E1F5FE" stroke-width="4" stroke-linecap="round"/><line x1="70" y1="28" x2="70" y2="80" stroke="#FFFFFF" stroke-width="4" stroke-linecap="round"/><ellipse cx="60" cy="94" rx="40" ry="12" fill="#29B6F6" stroke="#0288D1" stroke-width="3"/><circle cx="44" cy="92" r="6" fill="#FFFFFF" opacity="0.85"/><circle cx="74" cy="92" r="5" fill="#FFFFFF" opacity="0.85"/></svg>`
  },
  {
    id: 'spring', name: '清泉水', tag: '冒水泡', speech: '这是一眼咕嘟咕嘟冒泡的清泉水', category: 'life', level: 'advanced', bg: '#E0F7FA',
    svg: `<svg viewBox="0 0 120 120"><ellipse cx="60" cy="84" rx="42" ry="16" fill="#4FC3F7" stroke="#0288D1" stroke-width="3"/><path d="M60,82 V38 M60,42 Q42,26 32,48 M60,42 Q78,26 88,48 M60,52 Q46,40 40,58 M60,52 Q74,40 80,58" fill="none" stroke="#29B6F6" stroke-width="6" stroke-linecap="round"/><circle cx="34" cy="60" r="4" fill="#81D4FA"/><circle cx="86" cy="60" r="4" fill="#81D4FA"/><circle cx="60" cy="24" r="5" fill="#4FC3F7"/></svg>`
  },
  {
    id: 'well', name: '小水井', tag: '打井水', speech: '这是一口石头砌成的小水井', category: 'life', level: 'advanced', bg: '#EFEBE9',
    svg: `<svg viewBox="0 0 120 120"><rect x="30" y="34" width="6" height="40" fill="#8D6E63"/><rect x="84" y="34" width="6" height="40" fill="#8D6E63"/><polygon points="60,14 20,38 100,38" fill="#FF7043" stroke="#D84315" stroke-width="3" stroke-linejoin="round"/><line x1="60" y1="38" x2="60" y2="62" stroke="#5D4037" stroke-width="3"/><rect x="52" y="54" width="16" height="14" rx="3" fill="#4FC3F7" stroke="#0277BD" stroke-width="2.5"/><rect x="24" y="68" width="72" height="32" rx="8" fill="#B0BEC5" stroke="#607D8B" stroke-width="3"/><line x1="26" y1="84" x2="94" y2="84" stroke="#607D8B" stroke-width="2.5"/><line x1="48" y1="68" x2="48" y2="84" stroke="#607D8B" stroke-width="2.5"/><line x1="72" y1="84" x2="72" y2="100" stroke="#607D8B" stroke-width="2.5"/></svg>`
  },
  {
    id: 'breeze', name: '吹微风', tag: '呼呼吹', speech: '这是一阵吹动绿叶的小微风', category: 'life', level: 'advanced', bg: '#E0F7FA',
    svg: `<svg viewBox="0 0 120 120"><path d="M18,44 H72 A12,12 0 1,0 62,28" fill="none" stroke="#4FC3F7" stroke-width="7" stroke-linecap="round"/><path d="M14,64 H88 A12,12 0 1,1 78,80" fill="none" stroke="#29B6F6" stroke-width="7" stroke-linecap="round"/><path d="M26,84 H56 A9,9 0 1,1 48,96" fill="none" stroke="#81D4FA" stroke-width="6" stroke-linecap="round"/><path d="M84,26 Q98,18 104,28 Q94,36 84,26 Z" fill="#66BB6A" stroke="#2E7D32" stroke-width="2"/><path d="M88,88 Q102,82 106,92 Q96,98 88,88 Z" fill="#81C784" stroke="#2E7D32" stroke-width="2"/></svg>`
  },
  {
    id: 'lightning', name: '黄闪电', tag: '亮闪闪', speech: '这是一道黄色的明亮闪电', category: 'life', level: 'advanced', bg: '#EDE7F6',
    svg: `<svg viewBox="0 0 120 120"><polygon points="68,14 28,64 56,64 46,106 92,52 62,52" fill="#FFD54F" stroke="#F57F17" stroke-width="4" stroke-linejoin="round"/></svg>`
  },
  {
    id: 'bonfire', name: '大篝火', tag: '烧木头', speech: '这是一堆木头燃起的暖暖篝火', category: 'life', level: 'advanced', bg: '#FFF3E0',
    svg: `<svg viewBox="0 0 120 120"><path d="M60,18 C78,36 86,54 82,72 C78,86 70,90 60,90 C46,90 36,80 38,64 C40,50 52,36 60,18 Z" fill="#FF7043" stroke="#D84315" stroke-width="3"/><path d="M60,44 C70,56 72,68 68,78 C66,84 63,86 60,86 C54,86 48,78 50,68 C52,60 56,52 60,44 Z" fill="#FFD54F"/><rect x="22" y="84" width="76" height="12" rx="6" fill="#8D6E63" stroke="#5D4037" stroke-width="3" transform="rotate(12 60 90)"/><rect x="22" y="84" width="76" height="12" rx="6" fill="#A1887F" stroke="#5D4037" stroke-width="3" transform="rotate(-12 60 90)"/></svg>`
  },
  {
    id: 'volcano', name: '大火山', tag: '喷火啦', speech: '这是一座冒着红火苗的大火山', category: 'life', level: 'advanced', bg: '#FFEBEE',
    svg: `<svg viewBox="0 0 120 120"><path d="M60,14 C70,22 72,34 66,42 H54 C48,34 50,22 60,14 Z" fill="#FF7043"/><path d="M60,24 C65,30 65,36 62,42 H58 C55,36 55,30 60,24 Z" fill="#FFD54F"/><circle cx="44" cy="24" r="5" fill="#FF8A65"/><circle cx="78" cy="22" r="4" fill="#FFD54F"/><polygon points="14,100 44,42 76,42 106,100" fill="#8D6E63" stroke="#5D4037" stroke-width="3.5" stroke-linejoin="round"/><path d="M44,42 H76 L72,58 L64,52 L58,64 L50,52 Z" fill="#FF5252" stroke="#C62828" stroke-width="2" stroke-linejoin="round"/></svg>`
  },
  {
    id: 'sand', name: '金沙滩', tag: '挖沙子', speech: '这是一片堆着贝壳的金黄色沙滩', category: 'life', level: 'advanced', bg: '#FFFDE7',
    svg: `<svg viewBox="0 0 120 120"><path d="M12,94 Q60,52 108,94 Z" fill="#FFD54F" stroke="#F9A825" stroke-width="3" stroke-linejoin="round"/><circle cx="38" cy="82" r="2.5" fill="#F57F17"/><circle cx="56" cy="76" r="2.5" fill="#F57F17"/><circle cx="74" cy="84" r="2.5" fill="#F57F17"/><path d="M44,68 A16,14 0 0,1 76,68 Z" fill="#FFAB91" stroke="#E64A19" stroke-width="2.5"/><line x1="60" y1="54" x2="60" y2="68" stroke="#E64A19" stroke-width="2"/><line x1="52" y1="56" x2="55" y2="68" stroke="#E64A19" stroke-width="2"/><line x1="68" y1="56" x2="65" y2="68" stroke="#E64A19" stroke-width="2"/></svg>`
  },
  {
    id: 'field', name: '绿田野', tag: '种庄稼', speech: '这是一片一排排种满庄稼的绿田野', category: 'life', level: 'advanced', bg: '#F1F8E9',
    svg: `<svg viewBox="0 0 120 120"><circle cx="88" cy="30" r="12" fill="#FFD54F"/><path d="M14,60 Q60,44 106,60 L106,96 Q60,104 14,96 Z" fill="#81C784" stroke="#388E3C" stroke-width="3"/><path d="M22,96 L46,56 M46,98 L58,54 M74,98 L68,54 M98,96 L80,56" fill="none" stroke="#2E7D32" stroke-width="4" stroke-linecap="round"/><path d="M14,72 Q60,58 106,72" fill="none" stroke="#C5E1A5" stroke-width="3"/></svg>`
  },
  {
    id: 'island', name: '小海岛', tag: '椰子树岛', speech: '这是一座长着椰子树的小海岛', category: 'life', level: 'advanced', bg: '#E0F7FA',
    svg: `<svg viewBox="0 0 120 120"><rect x="12" y="80" width="96" height="22" rx="10" fill="#29B6F6"/><path d="M26,84 Q60,56 94,84 Z" fill="#FFD54F" stroke="#F57F17" stroke-width="3"/><path d="M58,72 Q54,50 64,34" fill="none" stroke="#8D6E63" stroke-width="7" stroke-linecap="round"/><path d="M64,34 Q42,26 32,40 Q48,38 64,34 Z" fill="#43A047"/><path d="M64,34 Q86,24 94,38 Q78,38 64,34 Z" fill="#66BB6A"/><path d="M64,34 Q54,14 42,22 Q54,28 64,34 Z" fill="#66BB6A"/><path d="M64,34 Q78,14 88,24 Q74,28 64,34 Z" fill="#43A047"/></svg>`
  },
  {
    id: 'crown', name: '金皇冠', tag: '闪闪金冠', speech: '这是一顶镶着宝石的金皇冠', category: 'life', level: 'advanced', bg: '#FFFDE7',
    svg: `<svg viewBox="0 0 120 120"><polygon points="18,86 24,38 46,60 60,26 74,60 96,38 102,86" fill="#FFD54F" stroke="#F57F17" stroke-width="3.5" stroke-linejoin="round"/><rect x="18" y="80" width="84" height="14" rx="5" fill="#FFCA28" stroke="#F57F17" stroke-width="3"/><circle cx="60" cy="24" r="5.5" fill="#FF5252"/><circle cx="24" cy="36" r="5" fill="#42A5F5"/><circle cx="96" cy="36" r="5" fill="#42A5F5"/><circle cx="60" cy="70" r="6" fill="#FF5252"/></svg>`
  },
  {
    id: 'pearl', name: '白珍珠', tag: '贝壳珍珠', speech: '这是一颗藏在贝壳里的白珍珠', category: 'life', level: 'advanced', bg: '#FCE4EC',
    svg: `<svg viewBox="0 0 120 120"><path d="M20,66 C18,34 40,22 60,22 C80,22 102,34 100,66 Z" fill="#F8BBD0" stroke="#EC407A" stroke-width="3"/><path d="M18,68 C22,94 42,100 60,100 C78,100 98,94 102,68 Z" fill="#F48FB1" stroke="#EC407A" stroke-width="3"/><circle cx="60" cy="64" r="18" fill="#FFFFFF" stroke="#CFD8DC" stroke-width="3"/><circle cx="53" cy="57" r="5" fill="#FFF9C4" opacity="0.8"/></svg>`
  },
  {
    id: 'gold_coin', name: '金硬币', tag: '圆金币', speech: '这是一枚亮闪闪的金黄色硬币', category: 'life', level: 'advanced', bg: '#FFF8E1',
    svg: `<svg viewBox="0 0 120 120"><circle cx="60" cy="60" r="38" fill="#FFD54F" stroke="#F57F17" stroke-width="4.5"/><circle cx="60" cy="60" r="28" fill="#FFCA28" stroke="#F57F17" stroke-width="2.5" stroke-dasharray="6 4"/><rect x="49" y="49" width="22" height="22" rx="3" fill="#FFF8E1" stroke="#F57F17" stroke-width="3"/></svg>`
  },
  {
    id: 'bridge', name: '石拱桥', tag: '弯弯桥洞', speech: '这是一座架在水上的石拱桥', category: 'life', level: 'advanced', bg: '#E0F7FA',
    svg: `<svg viewBox="0 0 120 120"><rect x="12" y="84" width="96" height="18" rx="8" fill="#4FC3F7"/><path d="M14,84 V56 Q60,36 106,56 V84 H84 A24,24 0 0,0 36,84 Z" fill="#D7CCC8" stroke="#795548" stroke-width="3.5" stroke-linejoin="round"/><path d="M14,56 Q60,36 106,56" fill="none" stroke="#8D6E63" stroke-width="6" stroke-linecap="round"/></svg>`
  },
  {
    id: 'castle', name: '大城堡', tag: '高高城墙', speech: '这是一座带红旗子的大城堡', category: 'life', level: 'advanced', bg: '#EDE7F6',
    svg: `<svg viewBox="0 0 120 120"><line x1="60" y1="14" x2="60" y2="30" stroke="#5D4037" stroke-width="3"/><polygon points="60,14 78,20 60,26" fill="#FF5252"/><rect x="44" y="30" width="32" height="24" fill="#FFE0B2" stroke="#E67E22" stroke-width="3"/><rect x="20" y="50" width="80" height="48" rx="4" fill="#FFF3E0" stroke="#E67E22" stroke-width="3"/><polygon points="16,50 28,32 40,50" fill="#7E57C2" stroke="#5E35B1" stroke-width="2.5"/><polygon points="80,50 92,32 104,50" fill="#7E57C2" stroke="#5E35B1" stroke-width="2.5"/><path d="M48,98 V74 A12,12 0 0,1 72,74 V98 Z" fill="#8D6E63" stroke="#5D4037" stroke-width="3"/></svg>`
  }
];

window.FLIP_CARDS = window.BABY_CARDS;
