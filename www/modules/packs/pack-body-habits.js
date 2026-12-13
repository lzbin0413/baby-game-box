/**
 * 内容包插件：3岁身体五官、情绪与生活自理包（24 张）
 * 专为 2.5~3.5 岁打造：覆盖身体部位、情绪命名与日常卫生安全自理，3岁档默认开启。
 */
(function (global) {
  const pack = {
    id: 'body-habits',
    version: '2.7.0',
    title: '3岁身体·情绪·自理包',
    description: '24 张3岁核心成长卡（10身体五官 + 6小情绪 + 8卫生安全自理）',
    tier: 'free',
    minAge: 2,
    defaultEnabled: true,
    cards: [
      {
        id: 'body_eye', name: '小眼睛', tag: '看世界', speech: '这是一双亮晶晶的小眼睛，用来看绘本和看世界', clue: '长在脸蛋上面，一眨一眨帮我们看东西的是什么呀？', category: 'body', level: 'basic', bg: '#E3F2FD',
        svg: `<svg viewBox="0 0 120 120"><ellipse cx="36" cy="60" rx="22" ry="18" fill="#FFFFFF" stroke="#5D4037" stroke-width="4"/><ellipse cx="84" cy="60" rx="22" ry="18" fill="#FFFFFF" stroke="#5D4037" stroke-width="4"/><circle cx="38" cy="60" r="10" fill="#3E2723"/><circle cx="82" cy="60" r="10" fill="#3E2723"/><circle cx="42" cy="56" r="3.5" fill="#FFFFFF"/><circle cx="86" cy="56" r="3.5" fill="#FFFFFF"/><path d="M18,40 Q36,30 54,40 M66,40 Q84,30 102,40" fill="none" stroke="#5D4037" stroke-width="4" stroke-linecap="round"/></svg>`
      },
      {
        id: 'body_ear', name: '小耳朵', tag: '听声音', speech: '这是一只弯弯的小耳朵，用来听音乐和听爸爸妈妈说话', clue: '长在脑袋两边，帮我们听音乐、听故事的是什么呀？', category: 'body', level: 'basic', bg: '#FFF3E0',
        svg: `<svg viewBox="0 0 120 120"><path d="M44,24 C74,16 96,38 92,66 C88,92 66,104 48,96 C38,90 36,78 44,72 C52,66 56,54 48,46 C40,38 36,28 44,24 Z" fill="#FFCCBC" stroke="#D87A56" stroke-width="4.5" stroke-linejoin="round"/><path d="M52,38 C70,34 80,48 76,66 C72,78 62,84 54,80" fill="none" stroke="#D87A56" stroke-width="4" stroke-linecap="round"/><path d="M22,46 Q14,60 22,74 M30,52 Q24,60 30,68" fill="none" stroke="#FF9F43" stroke-width="4" stroke-linecap="round"/></svg>`
      },
      {
        id: 'body_nose', name: '小鼻子', tag: '闻花香', speech: '这是一个挺挺的小鼻子，用来呼吸空气和闻花香', clue: '长在脸蛋正中间，能闻出饭菜香不香的是什么呀？', category: 'body', level: 'basic', bg: '#FCE4EC',
        svg: `<svg viewBox="0 0 120 120"><path d="M56,22 C54,44 38,62 34,76 C30,88 42,98 60,96 C78,98 90,88 86,76 C82,62 66,44 64,22" fill="#FFCCBC" stroke="#D87A56" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/><ellipse cx="47" cy="84" rx="5.5" ry="4" fill="#A15C44"/><ellipse cx="73" cy="84" rx="5.5" ry="4" fill="#A15C44"/></svg>`
      },
      {
        id: 'body_mouth', name: '小嘴巴', tag: '爱说话', speech: '这是一张红润润的小嘴巴，用来吃饭、喝水和唱歌', clue: '红润润的，用来吃饭、喝温水、唱歌说话的是什么呀？', category: 'body', level: 'basic', bg: '#FFEBEE',
        svg: `<svg viewBox="0 0 120 120"><path d="M20,56 Q40,36 60,48 Q80,36 100,56 Q80,96 60,94 Q40,96 20,56 Z" fill="#FF6B81" stroke="#C2185B" stroke-width="4" stroke-linejoin="round"/><path d="M32,58 Q60,64 88,58 Q80,76 60,76 Q40,76 32,58 Z" fill="#FFFFFF"/><ellipse cx="60" cy="82" rx="14" ry="7" fill="#FF8A80"/></svg>`
      },
      {
        id: 'body_hand', name: '小小手', tag: '五根手指', speech: '这是一只张开五根手指的小小手，能画画也能鼓掌', clue: '长着五根手指头，会画画、拍皮球、鼓掌的是什么呀？', category: 'body', level: 'basic', bg: '#FFF8E1',
        svg: `<svg viewBox="0 0 120 120"><path d="M34,66 V34 A6,6 0 0,1 46,34 V54 V24 A6,6 0 0,1 58,24 V52 V22 A6,6 0 0,1 70,22 V54 V30 A6,6 0 0,1 82,30 V66 L94,56 A6,6 0 0,1 102,65 L84,92 C78,100 68,104 58,104 C42,104 34,92 34,76 Z" fill="#FFCCBC" stroke="#D87A56" stroke-width="4" stroke-linejoin="round"/></svg>`
      },
      {
        id: 'body_foot', name: '小小脚', tag: '五个脚趾', speech: '这是一只肉嘟嘟的小小脚，能走路也能蹦蹦跳', clue: '穿在小鞋子里，带我们走路跑步蹦蹦跳的是什么呀？', category: 'body', level: 'basic', bg: '#FFF3E0',
        svg: `<svg viewBox="0 0 120 120"><circle cx="38" cy="30" r="9.5" fill="#FFCCBC" stroke="#D87A56" stroke-width="3"/><circle cx="55" cy="24" r="7" fill="#FFCCBC" stroke="#D87A56" stroke-width="3"/><circle cx="69" cy="28" r="6" fill="#FFCCBC" stroke="#D87A56" stroke-width="3"/><circle cx="81" cy="35" r="5.5" fill="#FFCCBC" stroke="#D87A56" stroke-width="3"/><circle cx="90" cy="44" r="5" fill="#FFCCBC" stroke="#D87A56" stroke-width="3"/><path d="M36,46 C28,58 34,82 42,94 C50,104 70,104 76,92 C82,80 86,62 82,52 C74,44 48,40 36,46 Z" fill="#FFCCBC" stroke="#D87A56" stroke-width="4" stroke-linejoin="round"/></svg>`
      },
      {
        id: 'body_tooth', name: '白牙齿', tag: '嚼食物', speech: '这是一颗白白亮亮的小牙齿，用来嚼碎好吃的食物', clue: '长在小嘴巴里白白硬硬的，帮我们把饭菜嚼碎的是什么呀？', category: 'body', level: 'basic', bg: '#E0F7FA',
        svg: `<svg viewBox="0 0 120 120"><path d="M36,24 C22,26 18,46 24,66 C28,82 32,98 42,98 C50,98 54,82 60,82 C66,82 70,98 78,98 C88,98 92,82 96,66 C102,46 98,26 84,24 C72,22 66,30 60,30 C54,30 48,22 36,24 Z" fill="#FFFFFF" stroke="#64B5F6" stroke-width="4.5" stroke-linejoin="round"/><circle cx="48" cy="52" r="3.5" fill="#3E2723"/><circle cx="72" cy="52" r="3.5" fill="#3E2723"/><path d="M52,62 Q60,69 68,62" fill="none" stroke="#42A5F5" stroke-width="3.5" stroke-linecap="round"/></svg>`
      },
      {
        id: 'body_belly', name: '圆肚子', tag: '暖暖肚皮', speech: '这是一个圆滚滚暖呼呼的小肚子，要盖好被子别着凉', clue: '吃饱饭后鼓鼓的，晚上睡觉要盖好小被子别着凉的是哪里呀？', category: 'body', level: 'basic', bg: '#FFF8E1',
        svg: `<svg viewBox="0 0 120 120"><path d="M28,20 H92 V40 L84,46 V98 H36 V46 L28,40 Z" fill="#FFE0B2" stroke="#D87A56" stroke-width="4" stroke-linejoin="round"/><path d="M28,20 H92 V42 H28 Z" fill="#66BB6A" stroke="#2E7D32" stroke-width="3.5"/><path d="M36,84 H84 V98 H36 Z" fill="#42A5F5" stroke="#1565C0" stroke-width="3.5"/><circle cx="60" cy="64" r="5" fill="#D87A56"/></svg>`
      },
      {
        id: 'body_hair', name: '黑头发', tag: '梳梳头', speech: '这是一头乌黑柔顺的小头发，每天梳得整整齐齐', clue: '长在小脑袋顶上黑黑软软的，每天要用梳子梳的是什么呀？', category: 'body', level: 'basic', bg: '#FCE4EC',
        svg: `<svg viewBox="0 0 120 120"><circle cx="24" cy="48" r="14" fill="#3E2723"/><circle cx="96" cy="48" r="14" fill="#3E2723"/><circle cx="32" cy="46" r="5.5" fill="#FF5277"/><circle cx="88" cy="46" r="5.5" fill="#FF5277"/><circle cx="60" cy="64" r="32" fill="#FFE0B2" stroke="#D87A56" stroke-width="3.5"/><path d="M28,58 C28,30 44,22 60,22 C76,22 92,30 92,58 Q76,46 60,54 Q44,46 28,58 Z" fill="#3E2723"/><circle cx="48" cy="68" r="3.5" fill="#3E2723"/><circle cx="72" cy="68" r="3.5" fill="#3E2723"/><path d="M54,78 Q60,84 66,78" fill="none" stroke="#D84315" stroke-width="3" stroke-linecap="round"/></svg>`
      },
      {
        id: 'body_cheek', name: '红脸蛋', tag: '圆圆笑脸', speech: '这是两团红扑扑的小脸蛋，捏起来软软的', clue: '长在嘴巴两边红扑扑的，开心笑起来鼓鼓的是哪里呀？', category: 'body', level: 'basic', bg: '#FFEBEE',
        svg: `<svg viewBox="0 0 120 120"><circle cx="60" cy="60" r="38" fill="#FFE0B2" stroke="#D87A56" stroke-width="4"/><circle cx="44" cy="52" r="4" fill="#3E2723"/><circle cx="76" cy="52" r="4" fill="#3E2723"/><circle cx="36" cy="66" r="10" fill="#FF8A80" opacity="0.8"/><circle cx="84" cy="66" r="10" fill="#FF8A80" opacity="0.8"/><path d="M50,72 Q60,82 70,72" fill="none" stroke="#D84315" stroke-width="3.5" stroke-linecap="round"/></svg>`
      },
      {
        id: 'emo_happy', name: '开心笑脸', tag: '笑哈哈', speech: '这是开心的笑脸，嘴巴弯弯笑哈哈', clue: '玩得很高兴、眯着眼睛大笑的是哪种小表情呀？', category: 'emotion', level: 'basic', bg: '#FFFDE7',
        svg: `<svg viewBox="0 0 120 120"><circle cx="60" cy="60" r="40" fill="#FFD54F" stroke="#F57F17" stroke-width="4.5"/><path d="M36,50 Q44,40 52,50 M68,50 Q76,40 84,50" fill="none" stroke="#3E2723" stroke-width="4.5" stroke-linecap="round"/><circle cx="34" cy="64" r="6" fill="#FF8A80" opacity="0.7"/><circle cx="86" cy="64" r="6" fill="#FF8A80" opacity="0.7"/><path d="M38,66 Q60,92 82,66 Z" fill="#FF5252" stroke="#B71C1C" stroke-width="3" stroke-linejoin="round"/></svg>`
      },
      {
        id: 'emo_angry', name: '生气鼓脸', tag: '气鼓鼓', speech: '这是生气的小表情，深呼吸呼一呼，气就会慢慢消掉哦', clue: '皱着眉毛、脸蛋气得红彤彤鼓起来的是哪种表情呀？', category: 'emotion', level: 'basic', bg: '#FFEBEE',
        svg: `<svg viewBox="0 0 120 120"><circle cx="60" cy="60" r="40" fill="#FF8A65" stroke="#D84315" stroke-width="4.5"/><line x1="34" y1="42" x2="52" y2="50" stroke="#3E2723" stroke-width="5" stroke-linecap="round"/><line x1="86" y1="42" x2="68" y2="50" stroke="#3E2723" stroke-width="5" stroke-linecap="round"/><circle cx="44" cy="56" r="4.5" fill="#3E2723"/><circle cx="76" cy="56" r="4.5" fill="#3E2723"/><path d="M44,82 Q60,70 76,82" fill="none" stroke="#3E2723" stroke-width="4.5" stroke-linecap="round"/><path d="M90,26 L98,18 M96,32 L106,30" stroke="#D84315" stroke-width="4" stroke-linecap="round"/></svg>`
      },
      {
        id: 'emo_sad', name: '伤心哭泣', tag: '掉眼泪', speech: '这是伤心掉眼泪的小表情，伤心时可以找爸爸妈妈抱一抱', clue: '眼角滴下蓝色小泪珠、嘴巴往下弯的是哪种表情呀？', category: 'emotion', level: 'basic', bg: '#E3F2FD',
        svg: `<svg viewBox="0 0 120 120"><circle cx="60" cy="60" r="40" fill="#90CAF9" stroke="#1976D2" stroke-width="4.5"/><circle cx="44" cy="52" r="4.5" fill="#263238"/><circle cx="76" cy="52" r="4.5" fill="#263238"/><path d="M40,62 C40,62 34,72 34,76 A6,6 0 0,0 46,76 C46,72 40,62 40,62 Z" fill="#29B6F6"/><path d="M80,62 C80,62 74,72 74,76 A6,6 0 0,0 86,76 C86,72 80,62 80,62 Z" fill="#29B6F6"/><path d="M46,84 Q60,72 74,84" fill="none" stroke="#1A237E" stroke-width="4.5" stroke-linecap="round"/></svg>`
      },
      {
        id: 'emo_scared', name: '害怕发抖', tag: '吓一跳', speech: '这是有点害怕的小表情，怕的时候告诉大人，就会变勇敢哦', clue: '睁着大大的圆眼睛、嘴巴张成圆圆的吓一跳是哪种表情呀？', category: 'emotion', level: 'basic', bg: '#EDE7F6',
        svg: `<svg viewBox="0 0 120 120"><circle cx="60" cy="60" r="40" fill="#CE93D8" stroke="#6A1B9A" stroke-width="4.5"/><circle cx="44" cy="50" r="9" fill="#FFFFFF" stroke="#4A148C" stroke-width="3"/><circle cx="76" cy="50" r="9" fill="#FFFFFF" stroke="#4A148C" stroke-width="3"/><circle cx="44" cy="50" r="4" fill="#263238"/><circle cx="76" cy="50" r="4" fill="#263238"/><ellipse cx="60" cy="78" rx="10" ry="12" fill="#4A148C"/></svg>`
      },
      {
        id: 'emo_shy', name: '害羞脸红', tag: '不好意思', speech: '这是害羞不好意思的小表情，小脸蛋红扑扑的真可爱', clue: '小脸蛋红彤彤的、微笑着有点不好意思的是哪种表情呀？', category: 'emotion', level: 'basic', bg: '#FCE4EC',
        svg: `<svg viewBox="0 0 120 120"><circle cx="60" cy="60" r="40" fill="#FFE0B2" stroke="#EC407A" stroke-width="4.5"/><path d="M38,52 Q44,46 50,52 M70,52 Q76,46 82,52" fill="none" stroke="#5D4037" stroke-width="4" stroke-linecap="round"/><ellipse cx="36" cy="66" rx="11" ry="7" fill="#FF80AB" opacity="0.85"/><ellipse cx="84" cy="66" rx="11" ry="7" fill="#FF80AB" opacity="0.85"/><path d="M52,72 Q60,78 68,72" fill="none" stroke="#C2185B" stroke-width="3.5" stroke-linecap="round"/></svg>`
      },
      {
        id: 'emo_sleepy', name: '困困打哈欠', tag: '想睡觉', speech: '这是困困想睡觉的小表情，打个大哈欠就要去睡觉啦', clue: '闭着弯弯小眼睛、头上飘着睡觉小符号的是哪种表情呀？', category: 'emotion', level: 'basic', bg: '#E8EAF6',
        svg: `<svg viewBox="0 0 120 120"><circle cx="56" cy="64" r="36" fill="#FFE082" stroke="#F9A825" stroke-width="4"/><path d="M38,60 Q45,66 52,60 M62,60 Q69,66 76,60" fill="none" stroke="#5D4037" stroke-width="4" stroke-linecap="round"/><circle cx="56" cy="78" r="8" fill="#FF8A65" stroke="#D84315" stroke-width="2.5"/><text x="90" y="34" font-size="22" font-weight="900" fill="#5C6BC0">Z</text><text x="102" y="22" font-size="16" font-weight="900" fill="#7986CB">z</text></svg>`
      },
      {
        id: 'habit_wash', name: '洗洗手', tag: '讲卫生', speech: '吃饭前和回家后，都要用流动的清水洗洗手哦', clue: '饭前便后、外面玩完回家，打开水龙头要做什么呀？', category: 'habits', level: 'basic', bg: '#E0F7FA',
        svg: `<svg viewBox="0 0 120 120"><path d="M18,30 H64 A12,12 0 0,1 76,42 V50 H62 V42 H18 Z" fill="#90A4AE" stroke="#455A64" stroke-width="3.5"/><path d="M69,52 C69,52 62,66 62,72 A7,7 0 0,0 76,72 C76,66 69,52 69,52 Z" fill="#4FC3F7"/><ellipse cx="52" cy="86" rx="22" ry="12" fill="#FFCCBC" stroke="#D87A56" stroke-width="3.5"/><circle cx="38" cy="76" r="7" fill="#FFFFFF" stroke="#4FC3F7" stroke-width="2.5"/><circle cx="80" cy="84" r="8" fill="#FFFFFF" stroke="#4FC3F7" stroke-width="2.5"/></svg>`
      },
      {
        id: 'habit_potty', name: '小马桶', tag: '自己上厕所', speech: '这是一个干净的小马桶，想尿尿拉臭臭时要自己坐上去哦', clue: '宝宝想上厕所时，要自己乖乖坐上去的是什么呀？', category: 'habits', level: 'basic', bg: '#E8F5E9',
        svg: `<svg viewBox="0 0 120 120"><rect x="30" y="20" width="24" height="44" rx="8" fill="#FFFFFF" stroke="#66BB6A" stroke-width="4"/><path d="M36,60 H92 C92,84 78,94 60,94 C44,94 36,84 36,60 Z" fill="#FFFFFF" stroke="#66BB6A" stroke-width="4"/><rect x="44" y="90" width="36" height="12" rx="5" fill="#A5D6A7" stroke="#43A047" stroke-width="3"/><ellipse cx="66" cy="58" rx="26" ry="7" fill="#E8F5E9" stroke="#43A047" stroke-width="3"/></svg>`
      },
      {
        id: 'habit_towel', name: '擦手巾', tag: '擦干小手', speech: '这是一块软软的擦手巾，洗完手要把水擦干干', clue: '洗完手手湿漉漉的，用来把小手擦干的是什么呀？', category: 'habits', level: 'basic', bg: '#FFF3E0',
        svg: `<svg viewBox="0 0 120 120"><line x1="18" y1="24" x2="102" y2="24" stroke="#8D6E63" stroke-width="6" stroke-linecap="round"/><rect x="30" y="24" width="60" height="72" rx="10" fill="#FFCC80" stroke="#EF6C00" stroke-width="4"/><line x1="34" y1="78" x2="86" y2="78" stroke="#FFFFFF" stroke-width="6"/><circle cx="60" cy="52" r="10" fill="#FFF8E1"/><path d="M36,96 V104 M48,96 V104 M60,96 V104 M72,96 V104 M84,96 V104" stroke="#EF6C00" stroke-width="4" stroke-linecap="round"/></svg>`
      },
      {
        id: 'habit_kettle', name: '保温水壶', tag: '喝温水', speech: '这是一个装满温水的保温水壶，口渴了要多喝温水哦', clue: '出门背在身上，装满暖暖温水帮我们解渴的是什么呀？', category: 'habits', level: 'basic', bg: '#E3F2FD',
        svg: `<svg viewBox="0 0 120 120"><rect x="46" y="18" width="28" height="16" rx="5" fill="#FF7043" stroke="#D84315" stroke-width="3"/><rect x="36" y="34" width="48" height="68" rx="16" fill="#4FC3F7" stroke="#0288D1" stroke-width="4"/><circle cx="60" cy="66" r="14" fill="#FFFFFF" opacity="0.9"/><path d="M60,57 C60,57 54,65 54,69 A6,6 0 0,0 66,69 C66,65 60,57 60,57 Z" fill="#29B6F6"/></svg>`
      },
      {
        id: 'habit_soap', name: '香香皂', tag: '搓泡泡', speech: '这是一块粉色的香香皂，搓出白泡泡把细菌赶跑', clue: '洗手时拿在手里搓呀搓，能搓出好多香香白泡泡的是什么呀？', category: 'habits', level: 'basic', bg: '#FCE4EC',
        svg: `<svg viewBox="0 0 120 120"><rect x="24" y="42" width="72" height="44" rx="22" fill="#FF80AB" stroke="#D81B60" stroke-width="4"/><rect x="36" y="52" width="48" height="24" rx="12" fill="#F8BBD0" opacity="0.75"/><circle cx="30" cy="30" r="9" fill="#E1F5FE" stroke="#4FC3F7" stroke-width="2.5"/><circle cx="88" cy="28" r="11" fill="#E1F5FE" stroke="#4FC3F7" stroke-width="2.5"/><circle cx="96" cy="52" r="7" fill="#E1F5FE" stroke="#4FC3F7" stroke-width="2.5"/></svg>`
      },
      {
        id: 'habit_pillow', name: '软枕头', tag: '好好睡觉', speech: '这是一个软绵绵的小枕头，头枕在上面香香睡大觉', clue: '放在小床上软绵绵的，睡觉时垫在小脑袋下面的是什么呀？', category: 'habits', level: 'basic', bg: '#EDE7F6',
        svg: `<svg viewBox="0 0 120 120"><path d="M22,36 Q60,24 98,36 Q106,60 98,84 Q60,96 22,84 Q14,60 22,36 Z" fill="#B39DDB" stroke="#5E35B1" stroke-width="4" stroke-linejoin="round"/><polygon points="60,42 64,53 76,55 67,63 69,75 60,69 51,75 53,63 44,55 56,53" fill="#FFF59D" stroke="#FBC02D" stroke-width="2" stroke-linejoin="round"/></svg>`
      },
      {
        id: 'habit_traffic', name: '红绿灯', tag: '红停绿行', speech: '这是马路边的红绿灯，红灯停，绿灯行，黄灯等一等', clue: '站在十字路口，告诉我们红灯停、绿灯行的是什么呀？', category: 'habits', level: 'basic', bg: '#ECEFF1',
        svg: `<svg viewBox="0 0 120 120"><rect x="38" y="14" width="44" height="92" rx="14" fill="#37474F" stroke="#263238" stroke-width="4"/><circle cx="60" cy="34" r="11" fill="#FF5252"/><circle cx="60" cy="60" r="11" fill="#FFD54F"/><circle cx="60" cy="86" r="11" fill="#48C78E"/></svg>`
      },
      {
        id: 'habit_crosswalk', name: '斑马线', tag: '安全过马路', speech: '这是马路上白白的斑马线，过马路要牵好大人的手走斑马线', clue: '马路上一条一条白白横纹，过马路时必须走在哪里呀？', category: 'habits', level: 'basic', bg: '#ECEFF1',
        svg: `<svg viewBox="0 0 120 120"><polygon points="24,18 96,18 110,102 10,102" fill="#546E7A" stroke="#37474F" stroke-width="4" stroke-linejoin="round"/><rect x="34" y="28" width="52" height="10" rx="3" fill="#FFFFFF"/><rect x="30" y="48" width="60" height="12" rx="3" fill="#FFFFFF"/><rect x="24" y="72" width="72" height="14" rx="3" fill="#FFFFFF"/></svg>`
      }
    ]
  };

  if (global.BabyBox && typeof global.BabyBox.registerPack === 'function') {
    global.BabyBox.registerPack(pack);
  } else {
    global.__BABYBOX_PENDING_PACKS__ = global.__BABYBOX_PENDING_PACKS__ || [];
    global.__BABYBOX_PENDING_PACKS__.push(pack);
  }
})(window);
