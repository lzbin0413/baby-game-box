/**
 * 内容包插件：国风甲骨象形字宝库（12 字：日、月、山、水、木、火、雨、鱼、鸟、田、门、人）
 * 供 08 号《甲骨寻宝记》与全站卡片玩法复用（4~5 岁档自动启用）。
 */
(function (global) {
  const oracleChars = [
    {
      id: 'oracle_ri', name: '日字', char: '日', pinyin: 'rì', tag: '太阳', speech: '太阳圆圆的，中间一点光，慢慢变成了甲骨文的日，再变成今天的日字', clue: '哪个象形字像天上圆圆发光的大太阳呀？', category: 'oracle', level: 'advanced', bg: '#FFF8E1',
      picSvg: `<svg viewBox="0 0 120 120"><g stroke="#FFA726" stroke-width="6" stroke-linecap="round"><line x1="60" y1="12" x2="60" y2="24"/><line x1="60" y1="96" x2="60" y2="108"/><line x1="12" y1="60" x2="24" y2="60"/><line x1="96" y1="60" x2="108" y2="60"/><line x1="26" y1="26" x2="35" y2="35"/><line x1="85" y1="85" x2="94" y2="94"/><line x1="94" y1="26" x2="85" y2="35"/><line x1="35" y1="85" x2="26" y2="94"/></g><circle cx="60" cy="60" r="28" fill="#FFD54F" stroke="#F57F17" stroke-width="4"/></svg>`,
      oracleSvg: `<svg viewBox="0 0 120 120"><path d="M60,22 C84,22 96,40 94,60 C92,82 78,98 60,98 C40,98 26,82 26,60 C26,38 38,22 60,22 Z" fill="none" stroke="#4E2F1A" stroke-width="9" stroke-linecap="round"/><circle cx="60" cy="60" r="7" fill="#4E2F1A"/></svg>`,
      svg: `<svg viewBox="0 0 120 120"><path d="M60,22 C84,22 96,40 94,60 C92,82 78,98 60,98 C40,98 26,82 26,60 C26,38 38,22 60,22 Z" fill="none" stroke="#4E2F1A" stroke-width="9" stroke-linecap="round"/><circle cx="60" cy="60" r="7" fill="#4E2F1A"/></svg>`
    },
    {
      id: 'oracle_yue', name: '月字', char: '月', pinyin: 'yuè', tag: '月亮', speech: '弯弯的月牙挂在夜空，慢慢变成了甲骨文的月，再变成今天的月字', clue: '哪个象形字像夜空中弯弯的月牙呀？', category: 'oracle', level: 'advanced', bg: '#EDE7F6',
      picSvg: `<svg viewBox="0 0 120 120"><path d="M76,20 A38,38 0 1,0 92,86 A29,29 0 1,1 76,20 Z" fill="#FFD54F" stroke="#F57F17" stroke-width="4" stroke-linejoin="round"/><circle cx="84" cy="36" r="4" fill="#FFF59D"/><circle cx="94" cy="54" r="3" fill="#FFF59D"/></svg>`,
      oracleSvg: `<svg viewBox="0 0 120 120"><path d="M74,20 C42,26 30,52 36,78 C42,96 60,102 80,96 C62,88 56,74 56,58 C56,42 64,28 74,20 Z" fill="none" stroke="#4E2F1A" stroke-width="8.5" stroke-linejoin="round" stroke-linecap="round"/><line x1="42" y1="58" x2="54" y2="58" stroke="#4E2F1A" stroke-width="7" stroke-linecap="round"/></svg>`,
      svg: `<svg viewBox="0 0 120 120"><path d="M74,20 C42,26 30,52 36,78 C42,96 60,102 80,96 C62,88 56,74 56,58 C56,42 64,28 74,20 Z" fill="none" stroke="#4E2F1A" stroke-width="8.5" stroke-linejoin="round" stroke-linecap="round"/><line x1="42" y1="58" x2="54" y2="58" stroke="#4E2F1A" stroke-width="7" stroke-linecap="round"/></svg>`
    },
    {
      id: 'oracle_shan', name: '山字', char: '山', pinyin: 'shān', tag: '高山', speech: '三座并排的高高山峰，慢慢变成了甲骨文的山，再变成今天的山字', clue: '哪个象形字像三座高高尖尖的山峰呀？', category: 'oracle', level: 'advanced', bg: '#E8F5E9',
      picSvg: `<svg viewBox="0 0 120 120"><polygon points="14,94 34,44 54,94" fill="#81C784" stroke="#2E7D32" stroke-width="3.5" stroke-linejoin="round"/><polygon points="66,94 86,44 106,94" fill="#81C784" stroke="#2E7D32" stroke-width="3.5" stroke-linejoin="round"/><polygon points="36,94 60,24 84,94" fill="#4CAF50" stroke="#1B5E20" stroke-width="4" stroke-linejoin="round"/></svg>`,
      oracleSvg: `<svg viewBox="0 0 120 120"><path d="M18,92 L32,48 L46,84 L60,24 L74,84 L88,48 L102,92 Z" fill="none" stroke="#4E2F1A" stroke-width="8.5" stroke-linejoin="round" stroke-linecap="round"/></svg>`,
      svg: `<svg viewBox="0 0 120 120"><path d="M18,92 L32,48 L46,84 L60,24 L74,84 L88,48 L102,92 Z" fill="none" stroke="#4E2F1A" stroke-width="8.5" stroke-linejoin="round" stroke-linecap="round"/></svg>`
    },
    {
      id: 'oracle_shui', name: '水字', char: '水', pinyin: 'shuǐ', tag: '流水', speech: '弯弯曲曲流淌的河水和两边水点，变成了甲骨文的水，再变成今天的水字', clue: '哪个象形字像弯弯流淌的河水和小水花呀？', category: 'oracle', level: 'advanced', bg: '#E3F2FD',
      picSvg: `<svg viewBox="0 0 120 120"><path d="M60,16 C46,38 74,56 60,78 C52,90 56,98 60,104" fill="none" stroke="#29B6F6" stroke-width="10" stroke-linecap="round"/><path d="M34,26 C26,42 40,56 32,74" fill="none" stroke="#4FC3F7" stroke-width="7" stroke-linecap="round"/><path d="M86,26 C78,42 92,56 84,74" fill="none" stroke="#4FC3F7" stroke-width="7" stroke-linecap="round"/><circle cx="32" cy="88" r="5" fill="#29B6F6"/><circle cx="88" cy="88" r="5" fill="#29B6F6"/></svg>`,
      oracleSvg: `<svg viewBox="0 0 120 120"><path d="M60,18 C46,38 74,60 60,82 C54,92 58,98 60,104" fill="none" stroke="#4E2F1A" stroke-width="8.5" stroke-linecap="round"/><path d="M34,30 C28,38 34,46 30,54 M32,68 C26,76 32,84 28,92 M86,30 C80,38 86,46 82,54 M84,68 C78,76 84,84 80,92" fill="none" stroke="#4E2F1A" stroke-width="7.5" stroke-linecap="round"/></svg>`,
      svg: `<svg viewBox="0 0 120 120"><path d="M60,18 C46,38 74,60 60,82 C54,92 58,98 60,104" fill="none" stroke="#4E2F1A" stroke-width="8.5" stroke-linecap="round"/><path d="M34,30 C28,38 34,46 30,54 M32,68 C26,76 32,84 28,92 M86,30 C80,38 86,46 82,54 M84,68 C78,76 84,84 80,92" fill="none" stroke="#4E2F1A" stroke-width="7.5" stroke-linecap="round"/></svg>`
    },
    {
      id: 'oracle_mu', name: '木字', char: '木', pinyin: 'mù', tag: '大树', speech: '上面是树枝，下面是树根，直直的大树变成了甲骨文的木，再变成今天的木字', clue: '哪个象形字上面长着树枝、下面扎着树根，像一棵树呀？', category: 'oracle', level: 'advanced', bg: '#F1F8E9',
      picSvg: `<svg viewBox="0 0 120 120"><rect x="53" y="56" width="14" height="46" rx="4" fill="#8D6E63" stroke="#5D4037" stroke-width="3"/><circle cx="60" cy="40" r="24" fill="#66BB6A" stroke="#2E7D32" stroke-width="3.5"/><circle cx="40" cy="52" r="16" fill="#81C784" stroke="#2E7D32" stroke-width="3"/><circle cx="80" cy="52" r="16" fill="#81C784" stroke="#2E7D32" stroke-width="3"/></svg>`,
      oracleSvg: `<svg viewBox="0 0 120 120"><line x1="60" y1="20" x2="60" y2="100" stroke="#4E2F1A" stroke-width="9" stroke-linecap="round"/><path d="M24,34 Q42,54 60,54 Q78,54 96,34" fill="none" stroke="#4E2F1A" stroke-width="8.5" stroke-linecap="round"/><path d="M26,96 Q44,74 60,72 Q76,74 94,96" fill="none" stroke="#4E2F1A" stroke-width="8.5" stroke-linecap="round"/></svg>`,
      svg: `<svg viewBox="0 0 120 120"><line x1="60" y1="20" x2="60" y2="100" stroke="#4E2F1A" stroke-width="9" stroke-linecap="round"/><path d="M24,34 Q42,54 60,54 Q78,54 96,34" fill="none" stroke="#4E2F1A" stroke-width="8.5" stroke-linecap="round"/><path d="M26,96 Q44,74 60,72 Q76,74 94,96" fill="none" stroke="#4E2F1A" stroke-width="8.5" stroke-linecap="round"/></svg>`
    },
    {
      id: 'oracle_huo', name: '火字', char: '火', pinyin: 'huǒ', tag: '火苗', speech: '跳动的火焰和飞起的火星，变成了甲骨文的火，再变成今天的火字', clue: '哪个象形字像往上跳动的小火苗呀？', category: 'oracle', level: 'advanced', bg: '#FFF3E0',
      picSvg: `<svg viewBox="0 0 120 120"><path d="M60,16 C82,38 92,58 88,78 C84,96 72,104 60,104 C44,104 32,92 32,74 C32,56 44,44 46,32 C52,40 54,44 54,44 C54,32 58,22 60,16 Z" fill="#FF7043" stroke="#D84315" stroke-width="3.5"/><path d="M60,50 C70,62 74,74 70,86 C68,94 64,98 60,98 C52,98 46,90 46,80 C46,70 54,60 60,50 Z" fill="#FFD54F"/></svg>`,
      oracleSvg: `<svg viewBox="0 0 120 120"><path d="M24,96 C30,72 42,58 60,34 C78,58 90,72 96,96" fill="none" stroke="#4E2F1A" stroke-width="8.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M40,94 Q60,72 80,94" fill="none" stroke="#4E2F1A" stroke-width="8" stroke-linecap="round"/><path d="M28,44 L36,54 M92,44 L84,54" stroke="#4E2F1A" stroke-width="8" stroke-linecap="round"/></svg>`,
      svg: `<svg viewBox="0 0 120 120"><path d="M24,96 C30,72 42,58 60,34 C78,58 90,72 96,96" fill="none" stroke="#4E2F1A" stroke-width="8.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M40,94 Q60,72 80,94" fill="none" stroke="#4E2F1A" stroke-width="8" stroke-linecap="round"/><path d="M28,44 L36,54 M92,44 L84,54" stroke="#4E2F1A" stroke-width="8" stroke-linecap="round"/></svg>`
    },
    {
      id: 'oracle_yu_rain', name: '雨字', char: '雨', pinyin: 'yǔ', tag: '下雨', speech: '高高的天空乌云下飘落一滴滴雨点，变成了甲骨文的雨，再变成今天的雨字', clue: '哪个象形字像云朵下面落下一滴滴雨点呀？', category: 'oracle', level: 'advanced', bg: '#E0F7FA',
      picSvg: `<svg viewBox="0 0 120 120"><path d="M24,54 H96 A14,14 0 0,0 96,26 A20,20 0 0,0 56,22 A16,16 0 0,0 24,54 Z" fill="#90CAF9" stroke="#1E88E5" stroke-width="3.5"/><line x1="36" y1="66" x2="32" y2="84" stroke="#29B6F6" stroke-width="6" stroke-linecap="round"/><line x1="60" y1="66" x2="56" y2="86" stroke="#29B6F6" stroke-width="6" stroke-linecap="round"/><line x1="84" y1="66" x2="80" y2="84" stroke="#29B6F6" stroke-width="6" stroke-linecap="round"/><line x1="48" y1="86" x2="44" y2="102" stroke="#4FC3F7" stroke-width="5" stroke-linecap="round"/><line x1="72" y1="86" x2="68" y2="102" stroke="#4FC3F7" stroke-width="5" stroke-linecap="round"/></svg>`,
      oracleSvg: `<svg viewBox="0 0 120 120"><line x1="20" y1="24" x2="100" y2="24" stroke="#4E2F1A" stroke-width="8.5" stroke-linecap="round"/><path d="M24,42 H96 V64" fill="none" stroke="#4E2F1A" stroke-width="7.5" stroke-linecap="round" stroke-linejoin="round"/><line x1="24" y1="42" x2="24" y2="64" stroke="#4E2F1A" stroke-width="7.5" stroke-linecap="round"/><line x1="38" y1="58" x2="38" y2="74" stroke="#4E2F1A" stroke-width="7" stroke-linecap="round"/><line x1="60" y1="58" x2="60" y2="74" stroke="#4E2F1A" stroke-width="7" stroke-linecap="round"/><line x1="82" y1="58" x2="82" y2="74" stroke="#4E2F1A" stroke-width="7" stroke-linecap="round"/><line x1="38" y1="84" x2="38" y2="98" stroke="#4E2F1A" stroke-width="7" stroke-linecap="round"/><line x1="60" y1="84" x2="60" y2="98" stroke="#4E2F1A" stroke-width="7" stroke-linecap="round"/><line x1="82" y1="84" x2="82" y2="98" stroke="#4E2F1A" stroke-width="7" stroke-linecap="round"/></svg>`,
      svg: `<svg viewBox="0 0 120 120"><line x1="20" y1="24" x2="100" y2="24" stroke="#4E2F1A" stroke-width="8.5" stroke-linecap="round"/><path d="M24,42 H96 V64" fill="none" stroke="#4E2F1A" stroke-width="7.5" stroke-linecap="round" stroke-linejoin="round"/><line x1="24" y1="42" x2="24" y2="64" stroke="#4E2F1A" stroke-width="7.5" stroke-linecap="round"/><line x1="38" y1="58" x2="38" y2="74" stroke="#4E2F1A" stroke-width="7" stroke-linecap="round"/><line x1="60" y1="58" x2="60" y2="74" stroke="#4E2F1A" stroke-width="7" stroke-linecap="round"/><line x1="82" y1="58" x2="82" y2="74" stroke="#4E2F1A" stroke-width="7" stroke-linecap="round"/><line x1="38" y1="84" x2="38" y2="98" stroke="#4E2F1A" stroke-width="7" stroke-linecap="round"/><line x1="60" y1="84" x2="60" y2="98" stroke="#4E2F1A" stroke-width="7" stroke-linecap="round"/><line x1="82" y1="84" x2="82" y2="98" stroke="#4E2F1A" stroke-width="7" stroke-linecap="round"/></svg>`
    },
    {
      id: 'oracle_yu_fish', name: '鱼字', char: '鱼', pinyin: 'yú', tag: '小鱼', speech: '尖尖鱼头、画满鱼鳞的身子和叉开的鱼尾，变成了甲骨文的鱼，再变成今天的鱼字', clue: '哪个象形字有鱼头、鱼身和小鱼尾巴呀？', category: 'oracle', level: 'advanced', bg: '#E3F2FD',
      picSvg: `<svg viewBox="0 0 120 120"><polygon points="60,82 40,104 60,96 80,104" fill="#42A5F5" stroke="#1565C0" stroke-width="3" stroke-linejoin="round"/><ellipse cx="60" cy="52" rx="24" ry="34" fill="#4FC3F7" stroke="#1565C0" stroke-width="3.5"/><circle cx="52" cy="36" r="4" fill="#FFFFFF"/><circle cx="52" cy="36" r="2" fill="#1A237E"/><path d="M40,54 Q60,64 80,54" fill="none" stroke="#FFFFFF" stroke-width="4"/></svg>`,
      oracleSvg: `<svg viewBox="0 0 120 120"><path d="M60,16 L40,42 C34,58 42,74 60,80 C78,74 86,58 80,42 Z" fill="none" stroke="#4E2F1A" stroke-width="8" stroke-linejoin="round"/><line x1="42" y1="54" x2="78" y2="54" stroke="#4E2F1A" stroke-width="6"/><line x1="60" y1="40" x2="60" y2="78" stroke="#4E2F1A" stroke-width="6"/><path d="M60,80 L40,104 M60,80 L80,104 M44,98 H76" fill="none" stroke="#4E2F1A" stroke-width="7.5" stroke-linecap="round"/></svg>`,
      svg: `<svg viewBox="0 0 120 120"><path d="M60,16 L40,42 C34,58 42,74 60,80 C78,74 86,58 80,42 Z" fill="none" stroke="#4E2F1A" stroke-width="8" stroke-linejoin="round"/><line x1="42" y1="54" x2="78" y2="54" stroke="#4E2F1A" stroke-width="6"/><line x1="60" y1="40" x2="60" y2="78" stroke="#4E2F1A" stroke-width="6"/><path d="M60,80 L40,104 M60,80 L80,104 M44,98 H76" fill="none" stroke="#4E2F1A" stroke-width="7.5" stroke-linecap="round"/></svg>`
    },
    {
      id: 'oracle_niao', name: '鸟字', char: '鸟', pinyin: 'niǎo', tag: '小鸟', speech: '尖嘴小脑袋、圆滚滚身子加小爪子，变成了甲骨文的鸟，再变成今天的鸟字', clue: '哪个象形字像一只昂着头的小鸟呀？', category: 'oracle', level: 'advanced', bg: '#FCE4EC',
      picSvg: `<svg viewBox="0 0 120 120"><polygon points="32,42 18,46 32,52" fill="#FF9800"/><circle cx="48" cy="44" r="18" fill="#FF80AB" stroke="#C2185B" stroke-width="3"/><circle cx="44" cy="40" r="3.5" fill="#263238"/><ellipse cx="64" cy="68" rx="26" ry="20" fill="#FF80AB" stroke="#C2185B" stroke-width="3"/><polygon points="84,66 106,54 96,76" fill="#F48FB1" stroke="#C2185B" stroke-width="3"/><line x1="56" y1="88" x2="54" y2="102" stroke="#8D6E63" stroke-width="4" stroke-linecap="round"/><line x1="70" y1="88" x2="72" y2="102" stroke="#8D6E63" stroke-width="4" stroke-linecap="round"/></svg>`,
      oracleSvg: `<svg viewBox="0 0 120 120"><path d="M30,36 L44,28 C58,24 68,36 62,48 C76,52 88,62 94,76 L58,80 C44,80 38,68 42,54" fill="none" stroke="#4E2F1A" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/><circle cx="49" cy="39" r="4" fill="#4E2F1A"/><line x1="56" y1="80" x2="52" y2="100" stroke="#4E2F1A" stroke-width="7.5" stroke-linecap="round"/><line x1="70" y1="79" x2="72" y2="100" stroke="#4E2F1A" stroke-width="7.5" stroke-linecap="round"/></svg>`,
      svg: `<svg viewBox="0 0 120 120"><path d="M30,36 L44,28 C58,24 68,36 62,48 C76,52 88,62 94,76 L58,80 C44,80 38,68 42,54" fill="none" stroke="#4E2F1A" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/><circle cx="49" cy="39" r="4" fill="#4E2F1A"/><line x1="56" y1="80" x2="52" y2="100" stroke="#4E2F1A" stroke-width="7.5" stroke-linecap="round"/><line x1="70" y1="79" x2="72" y2="100" stroke="#4E2F1A" stroke-width="7.5" stroke-linecap="round"/></svg>`
    },
    {
      id: 'oracle_tian', name: '田字', char: '田', pinyin: 'tián', tag: '农田', speech: '横竖田埂隔开的一块块方正农田，变成了甲骨文的田，再变成今天的田字', clue: '哪个象形字方方正正，中间画着十字田埂呀？', category: 'oracle', level: 'advanced', bg: '#F1F8E9',
      picSvg: `<svg viewBox="0 0 120 120"><rect x="20" y="20" width="80" height="80" rx="10" fill="#A5D6A7" stroke="#388E3C" stroke-width="5"/><line x1="60" y1="20" x2="60" y2="100" stroke="#8D6E63" stroke-width="8"/><line x1="20" y1="60" x2="100" y2="60" stroke="#8D6E63" stroke-width="8"/></svg>`,
      oracleSvg: `<svg viewBox="0 0 120 120"><rect x="22" y="22" width="76" height="76" rx="10" fill="none" stroke="#4E2F1A" stroke-width="8.5"/><line x1="60" y1="22" x2="60" y2="98" stroke="#4E2F1A" stroke-width="8"/><line x1="22" y1="60" x2="98" y2="60" stroke="#4E2F1A" stroke-width="8"/></svg>`,
      svg: `<svg viewBox="0 0 120 120"><rect x="22" y="22" width="76" height="76" rx="10" fill="none" stroke="#4E2F1A" stroke-width="8.5"/><line x1="60" y1="22" x2="60" y2="98" stroke="#4E2F1A" stroke-width="8"/><line x1="22" y1="60" x2="98" y2="60" stroke="#4E2F1A" stroke-width="8"/></svg>`
    },
    {
      id: 'oracle_men', name: '门字', char: '门', pinyin: 'mén', tag: '大门', speech: '左右两扇对开的大木门，慢慢变成了甲骨文的门，再变成今天的门字', clue: '哪个象形字像左右两扇可以推开的大门呀？', category: 'oracle', level: 'advanced', bg: '#FFF3E0',
      picSvg: `<svg viewBox="0 0 120 120"><rect x="20" y="22" width="38" height="78" rx="4" fill="#D4883A" stroke="#6D4327" stroke-width="4"/><rect x="62" y="22" width="38" height="78" rx="4" fill="#D4883A" stroke="#6D4327" stroke-width="4"/><circle cx="50" cy="62" r="4.5" fill="#FFD54F"/><circle cx="70" cy="62" r="4.5" fill="#FFD54F"/><rect x="14" y="16" width="92" height="10" rx="4" fill="#8D5524"/></svg>`,
      oracleSvg: `<svg viewBox="0 0 120 120"><path d="M24,100 V24 H52 V56 H24 M96,100 V24 H68 V56 H96" fill="none" stroke="#4E2F1A" stroke-width="8.5" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
      svg: `<svg viewBox="0 0 120 120"><path d="M24,100 V24 H52 V56 H24 M96,100 V24 H68 V56 H96" fill="none" stroke="#4E2F1A" stroke-width="8.5" stroke-linecap="round" stroke-linejoin="round"/></svg>`
    },
    {
      id: 'oracle_ren', name: '人字', char: '人', pinyin: 'rén', tag: '走路的人', speech: '侧面迈开步子往前走的小人，变成了甲骨文的人，再变成今天的人字', clue: '哪个象形字像一个迈开腿往前走的小人呀？', category: 'oracle', level: 'advanced', bg: '#FFFDE7',
      picSvg: `<svg viewBox="0 0 120 120"><circle cx="62" cy="28" r="14" fill="#FFCCBC" stroke="#D84315" stroke-width="3.5"/><path d="M60,42 L54,72 L36,100 M54,72 L76,100 M58,52 L40,68 M58,52 L78,66" fill="none" stroke="#42A5F5" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
      oracleSvg: `<svg viewBox="0 0 120 120"><path d="M68,20 C62,48 48,78 28,100 M54,56 C64,74 76,88 92,100" fill="none" stroke="#4E2F1A" stroke-width="9.5" stroke-linecap="round"/></svg>`,
      svg: `<svg viewBox="0 0 120 120"><path d="M68,20 C62,48 48,78 28,100 M54,56 C64,74 76,88 92,100" fill="none" stroke="#4E2F1A" stroke-width="9.5" stroke-linecap="round"/></svg>`
    }
  ];

  const pack = {
    id: 'oracle-chars',
    version: '2.6.0',
    title: '国风甲骨象形字包',
    description: '12 个经典自然象形汉字，含图画 → 甲骨文 → 楷书演变',
    tier: 'free',
    minAge: 4,
    defaultEnabled: false,
    cards: oracleChars
  };

  global.ORACLE_CHAR_PACK = oracleChars;
  if (global.BabyBox && typeof global.BabyBox.registerPack === 'function') {
    global.BabyBox.registerPack(pack);
  } else {
    global.__BABYBOX_PENDING_PACKS__ = global.__BABYBOX_PENDING_PACKS__ || [];
    global.__BABYBOX_PENDING_PACKS__.push(pack);
  }
})(window);
