/**
 * 内容包插件：自然万物探索包（进阶）（29 张）
 * 遵循《宝宝游戏盒 · 万物皆插件总图纸 v2.0》内容包协议，可独立增删插拔。
 */
(function (global) {
  const pack = {
    id: 'advanced-nature',
    version: '2.0.0',
    title: '自然万物探索包（进阶）',
    description: '29 张进阶自然景观、植物、器物与图形扩展卡片',
    tier: 'free',
    defaultEnabled: false,
    cards: [
      {
        id: 'dragon', name: '小青龙', tag: '飞呀飞', speech: '这是一条绿色的小青龙', clue: '传说里谁长着长胡须，能在云里飞呀？', category: 'animals', level: 'advanced', bg: '#E8F5E9',
        svg: `<svg viewBox="0 0 120 120"><path d="M40,34 L34,16 M37,24 L44,20" fill="none" stroke="#FFB74D" stroke-width="4.5" stroke-linecap="round"/><path d="M80,34 L86,16 M83,24 L76,20" fill="none" stroke="#FFB74D" stroke-width="4.5" stroke-linecap="round"/><ellipse cx="26" cy="54" rx="10" ry="7" fill="#66BB6A" stroke="#2E7D32" stroke-width="2.5"/><ellipse cx="94" cy="54" rx="10" ry="7" fill="#66BB6A" stroke="#2E7D32" stroke-width="2.5"/><rect x="30" y="34" width="60" height="58" rx="26" fill="#66BB6A" stroke="#2E7D32" stroke-width="3"/><ellipse cx="60" cy="74" rx="24" ry="16" fill="#C8E6C9"/><circle cx="46" cy="54" r="4.5" fill="#1B5E20"/><circle cx="74" cy="54" r="4.5" fill="#1B5E20"/><circle cx="47.2" cy="52.5" r="1.5" fill="#FFF"/><circle cx="75.2" cy="52.5" r="1.5" fill="#FFF"/><circle cx="52" cy="70" r="3" fill="#2E7D32"/><circle cx="68" cy="70" r="3" fill="#2E7D32"/><path d="M46,80 Q60,88 74,80" fill="none" stroke="#1B5E20" stroke-width="3" stroke-linecap="round"/><path d="M36,78 Q22,82 18,74 M84,78 Q98,82 102,74" fill="none" stroke="#FFB74D" stroke-width="3.5" stroke-linecap="round"/></svg>`
      },
      {
        id: 'snake', name: '小青蛇', tag: '扭呀扭', speech: '这是一条弯弯的小青蛇', clue: '谁没有小脚丫，扭呀扭着往前爬呀？', category: 'animals', level: 'advanced', bg: '#F1F8E9',
        svg: `<svg viewBox="0 0 120 120"><path d="M28,88 C22,72 48,70 54,84 C60,96 92,94 94,76 C96,58 70,58 66,46" fill="none" stroke="#66BB6A" stroke-width="18" stroke-linecap="round"/><path d="M28,88 C22,72 48,70 54,84 C60,96 92,94 94,76 C96,58 70,58 66,46" fill="none" stroke="#A5D6A7" stroke-width="6" stroke-dasharray="8 10" stroke-linecap="round"/><ellipse cx="58" cy="40" rx="20" ry="16" fill="#66BB6A" stroke="#2E7D32" stroke-width="3"/><circle cx="50" cy="36" r="4.2" fill="#FFF"/><circle cx="66" cy="36" r="4.2" fill="#FFF"/><circle cx="50" cy="36" r="2.2" fill="#1B5E20"/><circle cx="66" cy="36" r="2.2" fill="#1B5E20"/><path d="M58,56 V64 M58,64 L54,68 M58,64 L62,68" fill="none" stroke="#FF5252" stroke-width="2.5" stroke-linecap="round"/></svg>`
      },
      {
        id: 'pomegranate', name: '红石榴', tag: '红籽粒', speech: '这是一个红彤彤的大石榴', clue: '哪种红皮水果剥开来，里面全是红宝石籽粒呀？', category: 'fruits', level: 'advanced', bg: '#FFEBEE',
        svg: `<svg viewBox="0 0 120 120"><polygon points="48,32 44,18 54,26 60,16 66,26 76,18 72,32" fill="#E53935" stroke="#B71C1C" stroke-width="2.5" stroke-linejoin="round"/><circle cx="60" cy="64" r="34" fill="#EF5350" stroke="#B71C1C" stroke-width="3.5"/><circle cx="68" cy="68" r="14" fill="#FFCDD2"/><circle cx="64" cy="64" r="3.5" fill="#C62828"/><circle cx="72" cy="64" r="3.5" fill="#C62828"/><circle cx="68" cy="72" r="3.5" fill="#C62828"/><circle cx="62" cy="72" r="3" fill="#D32F2F"/></svg>`
      },
      {
        id: 'diamond', name: '青色菱形', tag: '四个尖角', speech: '这是一个青色的菱形', clue: '哪个图形有四个尖角，像漂亮的风筝一样呀？', category: 'shapes', level: 'advanced', bg: '#E0F7FA',
        svg: `<svg viewBox="0 0 120 120"><polygon points="60,16 96,60 60,104 24,60" fill="#26C6DA" stroke="#00838F" stroke-width="5" stroke-linejoin="round"/></svg>`
      },
      {
        id: 'oval', name: '紫色椭圆形', tag: '长圆圆', speech: '这是一个紫色的椭圆形', clue: '哪个图形长圆圆的，像一颗鸡蛋的形状呀？', category: 'shapes', level: 'advanced', bg: '#F3E5F5',
        svg: `<svg viewBox="0 0 120 120"><ellipse cx="60" cy="60" rx="40" ry="26" fill="#AB47BC" stroke="#6A1B9A" stroke-width="5"/><ellipse cx="46" cy="52" rx="8" ry="4" fill="#CE93D8" opacity="0.7" transform="rotate(-14 46 52)"/></svg>`
      },
      {
        id: 'pine', name: '青松树', tag: '尖尖树冠', speech: '这是一棵常绿的青松树', clue: '冬天也不掉叶子，尖尖树冠常绿的是什么树呀？', category: 'life', level: 'advanced', bg: '#E8F5E9',
        svg: `<svg viewBox="0 0 120 120"><rect x="52" y="84" width="16" height="22" rx="3" fill="#8D6E63" stroke="#5D4037" stroke-width="3"/><polygon points="60,16 32,52 88,52" fill="#43A047" stroke="#2E7D32" stroke-width="3" stroke-linejoin="round"/><polygon points="60,36 26,72 94,72" fill="#4CAF50" stroke="#2E7D32" stroke-width="3" stroke-linejoin="round"/><polygon points="60,54 22,90 98,90" fill="#66BB6A" stroke="#2E7D32" stroke-width="3" stroke-linejoin="round"/></svg>`
      },
      {
        id: 'willow', name: '绿柳树', tag: '长柳条', speech: '这是一棵垂着长长枝条的绿柳树', clue: '长在河边垂着长长绿枝条，像小辫子一样是什么树呀？', category: 'life', level: 'advanced', bg: '#F1F8E9',
        svg: `<svg viewBox="0 0 120 120"><rect x="53" y="54" width="14" height="50" rx="4" fill="#8D6E63" stroke="#5D4037" stroke-width="3"/><ellipse cx="60" cy="36" rx="36" ry="20" fill="#81C784" stroke="#388E3C" stroke-width="3"/><path d="M32,40 Q28,68 30,90 M44,44 Q42,72 44,94 M56,46 Q56,70 55,88 M68,46 Q70,72 68,92 M80,44 Q82,70 80,92 M90,40 Q94,66 90,88" fill="none" stroke="#4CAF50" stroke-width="4" stroke-linecap="round"/></svg>`
      },
      {
        id: 'bamboo', name: '绿竹子', tag: '一节一节', speech: '这是一根一节一节的绿竹子', clue: '一节一节直直往上长，大熊猫最爱吃的是什么呀？', category: 'life', level: 'advanced', bg: '#E8F5E9',
        svg: `<svg viewBox="0 0 120 120"><rect x="52" y="18" width="16" height="24" rx="4" fill="#66BB6A" stroke="#2E7D32" stroke-width="3"/><rect x="52" y="46" width="16" height="24" rx="4" fill="#66BB6A" stroke="#2E7D32" stroke-width="3"/><rect x="52" y="74" width="16" height="28" rx="4" fill="#66BB6A" stroke="#2E7D32" stroke-width="3"/><line x1="48" y1="44" x2="72" y2="44" stroke="#1B5E20" stroke-width="4" stroke-linecap="round"/><line x1="48" y1="72" x2="72" y2="72" stroke="#1B5E20" stroke-width="4" stroke-linecap="round"/><path d="M68,42 Q88,28 96,38 Q82,48 68,42 Z" fill="#43A047" stroke="#2E7D32" stroke-width="2"/><path d="M52,66 Q32,54 24,64 Q38,74 52,66 Z" fill="#43A047" stroke="#2E7D32" stroke-width="2"/><path d="M68,72 Q90,62 94,74 Q80,82 68,72 Z" fill="#81C784" stroke="#2E7D32" stroke-width="2"/></svg>`
      },
      {
        id: 'lotus', name: '粉荷花', tag: '水里开', speech: '这是一朵开在荷叶上的粉荷花', clue: '夏天开在池塘荷叶上，粉红优雅的是什么花呀？', category: 'life', level: 'advanced', bg: '#FCE4EC',
        svg: `<svg viewBox="0 0 120 120"><ellipse cx="60" cy="88" rx="44" ry="14" fill="#66BB6A" stroke="#2E7D32" stroke-width="3"/><path d="M60,84 C34,82 18,62 28,48 C42,50 52,64 60,84 Z" fill="#F48FB1" stroke="#D81B60" stroke-width="2.5"/><path d="M60,84 C86,82 102,62 92,48 C78,50 68,64 60,84 Z" fill="#F48FB1" stroke="#D81B60" stroke-width="2.5"/><path d="M60,84 C42,72 36,42 46,32 C56,40 60,58 60,84 Z" fill="#FF80AB" stroke="#D81B60" stroke-width="2.5"/><path d="M60,84 C78,72 84,42 74,32 C64,40 60,58 60,84 Z" fill="#FF80AB" stroke="#D81B60" stroke-width="2.5"/><path d="M60,84 C48,64 48,34 60,22 C72,34 72,64 60,84 Z" fill="#FF9EB5" stroke="#D81B60" stroke-width="3"/></svg>`
      },
      {
        id: 'wheat', name: '金麦穗', tag: '黄麦子', speech: '这是一束金黄色的麦穗', clue: '秋天田野里金黄金黄，能磨出面粉的是什么呀？', category: 'life', level: 'advanced', bg: '#FFF8E1',
        svg: `<svg viewBox="0 0 120 120"><line x1="60" y1="26" x2="60" y2="104" stroke="#E6A100" stroke-width="4.5" stroke-linecap="round"/><g fill="#FFD54F" stroke="#D48806" stroke-width="2.5"><ellipse cx="48" cy="36" rx="8" ry="12" transform="rotate(-30 48 36)"/><ellipse cx="72" cy="36" rx="8" ry="12" transform="rotate(30 72 36)"/><ellipse cx="46" cy="54" rx="8" ry="12" transform="rotate(-30 46 54)"/><ellipse cx="74" cy="54" rx="8" ry="12" transform="rotate(30 74 54)"/><ellipse cx="48" cy="72" rx="8" ry="12" transform="rotate(-30 48 72)"/><ellipse cx="72" cy="72" rx="8" ry="12" transform="rotate(30 72 72)"/><ellipse cx="60" cy="24" rx="7" ry="11"/></g></svg>`
      },
      {
        id: 'acorn', name: '小橡果', tag: '戴帽子', speech: '这是一颗戴着小帽子的棕色橡果', clue: '松鼠最爱收藏，戴着棕色小帽子的是什么果子呀？', category: 'life', level: 'advanced', bg: '#EFEBE9',
        svg: `<svg viewBox="0 0 120 120"><path d="M60,26 Q62,14 68,14" fill="none" stroke="#5D4037" stroke-width="5" stroke-linecap="round"/><path d="M32,52 C32,84 48,100 60,104 C72,100 88,84 88,52 Z" fill="#D7995B" stroke="#8D5524" stroke-width="3"/><path d="M26,52 C26,30 42,24 60,24 C78,24 94,30 94,52 Z" fill="#8D6E63" stroke="#5D4037" stroke-width="3"/><line x1="36" y1="40" x2="84" y2="40" stroke="#5D4037" stroke-width="2.5"/><line x1="48" y1="28" x2="44" y2="50" stroke="#5D4037" stroke-width="2"/><line x1="72" y1="28" x2="76" y2="50" stroke="#5D4037" stroke-width="2"/></svg>`
      },
      {
        id: 'clover', name: '四叶草', tag: '四片心叶', speech: '这是一棵绿色的四叶草', clue: '草地里四片心形叶子聚在一起，代表好运的是什么呀？', category: 'life', level: 'advanced', bg: '#E8F5E9',
        svg: `<svg viewBox="0 0 120 120"><path d="M60,58 Q60,88 70,104" fill="none" stroke="#2E7D32" stroke-width="5" stroke-linecap="round"/><circle cx="44" cy="40" r="18" fill="#66BB6A" stroke="#2E7D32" stroke-width="3"/><circle cx="76" cy="40" r="18" fill="#81C784" stroke="#2E7D32" stroke-width="3"/><circle cx="44" cy="68" r="18" fill="#81C784" stroke="#2E7D32" stroke-width="3"/><circle cx="76" cy="68" r="18" fill="#66BB6A" stroke="#2E7D32" stroke-width="3"/><circle cx="60" cy="54" r="7" fill="#FFF9C4"/></svg>`
      },
      {
        id: 'cactus', name: '仙人掌', tag: '花盆绿植', speech: '这是一盆绿色的仙人掌', clue: '长在花盆里浑身绿绿不怕渴，顶着小花的是什么呀？', category: 'life', level: 'advanced', bg: '#E8F5E9',
        svg: `<svg viewBox="0 0 120 120"><path d="M48,78 V32 A12,12 0 0,1 72,32 V78 Z" fill="#66BB6A" stroke="#2E7D32" stroke-width="3"/><path d="M48,58 H34 A8,8 0 0,1 26,50 V40 A6,6 0 0,1 38,40 V48 H48" fill="#66BB6A" stroke="#2E7D32" stroke-width="3" stroke-linejoin="round"/><path d="M72,54 H86 A8,8 0 0,0 94,46 V38 A6,6 0 0,0 82,38 V44 H72" fill="#66BB6A" stroke="#2E7D32" stroke-width="3" stroke-linejoin="round"/><circle cx="60" cy="20" r="6" fill="#FF80AB"/><polygon points="36,76 84,76 76,104 44,104" fill="#FF8A65" stroke="#D84315" stroke-width="3" stroke-linejoin="round"/><rect x="32" y="72" width="56" height="9" rx="4" fill="#FFAB91" stroke="#D84315" stroke-width="2.5"/></svg>`
      },
      {
        id: 'river', name: '小河流', tag: '弯弯河水', speech: '这是一条弯弯流淌的小河流', clue: '从山里流出来弯弯曲曲，流向大海的是什么呀？', category: 'life', level: 'advanced', bg: '#E8F5E9',
        svg: `<svg viewBox="0 0 120 120"><rect x="14" y="20" width="92" height="80" rx="18" fill="#A5D6A7" stroke="#43A047" stroke-width="3"/><path d="M52,20 C78,40 28,58 58,76 C74,86 68,94 64,100" fill="none" stroke="#4FC3F7" stroke-width="22" stroke-linecap="round"/><path d="M52,20 C78,40 28,58 58,76 C74,86 68,94 64,100" fill="none" stroke="#E1F5FE" stroke-width="4" stroke-dasharray="8 8" stroke-linecap="round"/></svg>`
      },
      {
        id: 'waterfall', name: '大瀑布', tag: '飞流直下', speech: '这是一道从山上流下来的大瀑布', clue: '水从高高山崖飞流直下，溅起白水花的是什么呀？', category: 'life', level: 'advanced', bg: '#E0F7FA',
        svg: `<svg viewBox="0 0 120 120"><rect x="16" y="22" width="30" height="72" rx="8" fill="#8D6E63" stroke="#5D4037" stroke-width="3"/><rect x="74" y="22" width="30" height="72" rx="8" fill="#8D6E63" stroke="#5D4037" stroke-width="3"/><rect x="40" y="24" width="40" height="68" fill="#4FC3F7"/><line x1="50" y1="30" x2="50" y2="82" stroke="#FFFFFF" stroke-width="4" stroke-linecap="round"/><line x1="60" y1="36" x2="60" y2="86" stroke="#E1F5FE" stroke-width="4" stroke-linecap="round"/><line x1="70" y1="28" x2="70" y2="80" stroke="#FFFFFF" stroke-width="4" stroke-linecap="round"/><ellipse cx="60" cy="94" rx="40" ry="12" fill="#29B6F6" stroke="#0288D1" stroke-width="3"/><circle cx="44" cy="92" r="6" fill="#FFFFFF" opacity="0.85"/><circle cx="74" cy="92" r="5" fill="#FFFFFF" opacity="0.85"/></svg>`
      },
      {
        id: 'spring', name: '清泉水', tag: '冒水泡', speech: '这是一眼咕嘟咕嘟冒泡的清泉水', clue: '从地下咕嘟咕嘟冒出清凉水泡的是什么呀？', category: 'life', level: 'advanced', bg: '#E0F7FA',
        svg: `<svg viewBox="0 0 120 120"><ellipse cx="60" cy="84" rx="42" ry="16" fill="#4FC3F7" stroke="#0288D1" stroke-width="3"/><path d="M60,82 V38 M60,42 Q42,26 32,48 M60,42 Q78,26 88,48 M60,52 Q46,40 40,58 M60,52 Q74,40 80,58" fill="none" stroke="#29B6F6" stroke-width="6" stroke-linecap="round"/><circle cx="34" cy="60" r="4" fill="#81D4FA"/><circle cx="86" cy="60" r="4" fill="#81D4FA"/><circle cx="60" cy="24" r="5" fill="#4FC3F7"/></svg>`
      },
      {
        id: 'well', name: '小水井', tag: '打井水', speech: '这是一口石头砌成的小水井', clue: '石头砌成圆圆的口，能用桶打水上来的是什么呀？', category: 'life', level: 'advanced', bg: '#EFEBE9',
        svg: `<svg viewBox="0 0 120 120"><rect x="30" y="34" width="6" height="40" fill="#8D6E63"/><rect x="84" y="34" width="6" height="40" fill="#8D6E63"/><polygon points="60,14 20,38 100,38" fill="#FF7043" stroke="#D84315" stroke-width="3" stroke-linejoin="round"/><line x1="60" y1="38" x2="60" y2="62" stroke="#5D4037" stroke-width="3"/><rect x="52" y="54" width="16" height="14" rx="3" fill="#4FC3F7" stroke="#0277BD" stroke-width="2.5"/><rect x="24" y="68" width="72" height="32" rx="8" fill="#B0BEC5" stroke="#607D8B" stroke-width="3"/><line x1="26" y1="84" x2="94" y2="84" stroke="#607D8B" stroke-width="2.5"/><line x1="48" y1="68" x2="48" y2="84" stroke="#607D8B" stroke-width="2.5"/><line x1="72" y1="84" x2="72" y2="100" stroke="#607D8B" stroke-width="2.5"/></svg>`
      },
      {
        id: 'breeze', name: '吹微风', tag: '呼呼吹', speech: '这是一阵吹动绿叶的小微风', clue: '看不见摸不着，却能把树叶吹动呼呼响的是什么呀？', category: 'life', level: 'advanced', bg: '#E0F7FA',
        svg: `<svg viewBox="0 0 120 120"><path d="M18,44 H72 A12,12 0 1,0 62,28" fill="none" stroke="#4FC3F7" stroke-width="7" stroke-linecap="round"/><path d="M14,64 H88 A12,12 0 1,1 78,80" fill="none" stroke="#29B6F6" stroke-width="7" stroke-linecap="round"/><path d="M26,84 H56 A9,9 0 1,1 48,96" fill="none" stroke="#81D4FA" stroke-width="6" stroke-linecap="round"/><path d="M84,26 Q98,18 104,28 Q94,36 84,26 Z" fill="#66BB6A" stroke="#2E7D32" stroke-width="2"/><path d="M88,88 Q102,82 106,92 Q96,98 88,88 Z" fill="#81C784" stroke="#2E7D32" stroke-width="2"/></svg>`
      },
      {
        id: 'lightning', name: '黄闪电', tag: '亮闪闪', speech: '这是一道黄色的明亮闪电', clue: '打雷下雨时天空一闪而过，亮闪闪像锯齿的是什么呀？', category: 'life', level: 'advanced', bg: '#EDE7F6',
        svg: `<svg viewBox="0 0 120 120"><polygon points="68,14 28,64 56,64 46,106 92,52 62,52" fill="#FFD54F" stroke="#F57F17" stroke-width="4" stroke-linejoin="round"/></svg>`
      },
      {
        id: 'bonfire', name: '大篝火', tag: '烧木头', speech: '这是一堆木头燃起的暖暖篝火', clue: '露营晚上架起木头点着，大家围坐取暖的是什么呀？', category: 'life', level: 'advanced', bg: '#FFF3E0',
        svg: `<svg viewBox="0 0 120 120"><path d="M60,18 C78,36 86,54 82,72 C78,86 70,90 60,90 C46,90 36,80 38,64 C40,50 52,36 60,18 Z" fill="#FF7043" stroke="#D84315" stroke-width="3"/><path d="M60,44 C70,56 72,68 68,78 C66,84 63,86 60,86 C54,86 48,78 50,68 C52,60 56,52 60,44 Z" fill="#FFD54F"/><rect x="22" y="84" width="76" height="12" rx="6" fill="#8D6E63" stroke="#5D4037" stroke-width="3" transform="rotate(12 60 90)"/><rect x="22" y="84" width="76" height="12" rx="6" fill="#A1887F" stroke="#5D4037" stroke-width="3" transform="rotate(-12 60 90)"/></svg>`
      },
      {
        id: 'volcano', name: '大火山', tag: '喷火啦', speech: '这是一座冒着红火苗的大火山', clue: '山顶冒着滚烫红火苗，隆隆响的是什么山呀？', category: 'life', level: 'advanced', bg: '#FFEBEE',
        svg: `<svg viewBox="0 0 120 120"><path d="M60,14 C70,22 72,34 66,42 H54 C48,34 50,22 60,14 Z" fill="#FF7043"/><path d="M60,24 C65,30 65,36 62,42 H58 C55,36 55,30 60,24 Z" fill="#FFD54F"/><circle cx="44" cy="24" r="5" fill="#FF8A65"/><circle cx="78" cy="22" r="4" fill="#FFD54F"/><polygon points="14,100 44,42 76,42 106,100" fill="#8D6E63" stroke="#5D4037" stroke-width="3.5" stroke-linejoin="round"/><path d="M44,42 H76 L72,58 L64,52 L58,64 L50,52 Z" fill="#FF5252" stroke="#C62828" stroke-width="2" stroke-linejoin="round"/></svg>`
      },
      {
        id: 'sand', name: '金沙滩', tag: '挖沙子', speech: '这是一片堆着贝壳的金黄色沙滩', clue: '大海边金黄细软，能捡贝壳堆城堡的是什么呀？', category: 'life', level: 'advanced', bg: '#FFFDE7',
        svg: `<svg viewBox="0 0 120 120"><path d="M12,94 Q60,52 108,94 Z" fill="#FFD54F" stroke="#F9A825" stroke-width="3" stroke-linejoin="round"/><circle cx="38" cy="82" r="2.5" fill="#F57F17"/><circle cx="56" cy="76" r="2.5" fill="#F57F17"/><circle cx="74" cy="84" r="2.5" fill="#F57F17"/><path d="M44,68 A16,14 0 0,1 76,68 Z" fill="#FFAB91" stroke="#E64A19" stroke-width="2.5"/><line x1="60" y1="54" x2="60" y2="68" stroke="#E64A19" stroke-width="2"/><line x1="52" y1="56" x2="55" y2="68" stroke="#E64A19" stroke-width="2"/><line x1="68" y1="56" x2="65" y2="68" stroke="#E64A19" stroke-width="2"/></svg>`
      },
      {
        id: 'field', name: '绿田野', tag: '种庄稼', speech: '这是一片一排排种满庄稼的绿田野', clue: '一排排整齐种满绿色庄稼的宽阔大地是什么呀？', category: 'life', level: 'advanced', bg: '#F1F8E9',
        svg: `<svg viewBox="0 0 120 120"><circle cx="88" cy="30" r="12" fill="#FFD54F"/><path d="M14,60 Q60,44 106,60 L106,96 Q60,104 14,96 Z" fill="#81C784" stroke="#388E3C" stroke-width="3"/><path d="M22,96 L46,56 M46,98 L58,54 M74,98 L68,54 M98,96 L80,56" fill="none" stroke="#2E7D32" stroke-width="4" stroke-linecap="round"/><path d="M14,72 Q60,58 106,72" fill="none" stroke="#C5E1A5" stroke-width="3"/></svg>`
      },
      {
        id: 'island', name: '小海岛', tag: '椰子树岛', speech: '这是一座长着椰子树的小海岛', clue: '四面都是蓝蓝海水，上面长着椰子树的是什么呀？', category: 'life', level: 'advanced', bg: '#E0F7FA',
        svg: `<svg viewBox="0 0 120 120"><rect x="12" y="80" width="96" height="22" rx="10" fill="#29B6F6"/><path d="M26,84 Q60,56 94,84 Z" fill="#FFD54F" stroke="#F57F17" stroke-width="3"/><path d="M58,72 Q54,50 64,34" fill="none" stroke="#8D6E63" stroke-width="7" stroke-linecap="round"/><path d="M64,34 Q42,26 32,40 Q48,38 64,34 Z" fill="#43A047"/><path d="M64,34 Q86,24 94,38 Q78,38 64,34 Z" fill="#66BB6A"/><path d="M64,34 Q54,14 42,22 Q54,28 64,34 Z" fill="#66BB6A"/><path d="M64,34 Q78,14 88,24 Q74,28 64,34 Z" fill="#43A047"/></svg>`
      },
      {
        id: 'crown', name: '金皇冠', tag: '闪闪金冠', speech: '这是一顶镶着宝石的金皇冠', clue: '童话里国王和公主戴在头顶，镶着宝石的是什么呀？', category: 'life', level: 'advanced', bg: '#FFFDE7',
        svg: `<svg viewBox="0 0 120 120"><polygon points="18,86 24,38 46,60 60,26 74,60 96,38 102,86" fill="#FFD54F" stroke="#F57F17" stroke-width="3.5" stroke-linejoin="round"/><rect x="18" y="80" width="84" height="14" rx="5" fill="#FFCA28" stroke="#F57F17" stroke-width="3"/><circle cx="60" cy="24" r="5.5" fill="#FF5252"/><circle cx="24" cy="36" r="5" fill="#42A5F5"/><circle cx="96" cy="36" r="5" fill="#42A5F5"/><circle cx="60" cy="70" r="6" fill="#FF5252"/></svg>`
      },
      {
        id: 'pearl', name: '白珍珠', tag: '贝壳珍珠', speech: '这是一颗藏在贝壳里的白珍珠', clue: '藏在大海贝壳里，白白圆圆亮晶晶的是什么呀？', category: 'life', level: 'advanced', bg: '#FCE4EC',
        svg: `<svg viewBox="0 0 120 120"><path d="M20,66 C18,34 40,22 60,22 C80,22 102,34 100,66 Z" fill="#F8BBD0" stroke="#EC407A" stroke-width="3"/><path d="M18,68 C22,94 42,100 60,100 C78,100 98,94 102,68 Z" fill="#F48FB1" stroke="#EC407A" stroke-width="3"/><circle cx="60" cy="64" r="18" fill="#FFFFFF" stroke="#CFD8DC" stroke-width="3"/><circle cx="53" cy="57" r="5" fill="#FFF9C4" opacity="0.8"/></svg>`
      },
      {
        id: 'gold_coin', name: '金硬币', tag: '圆金币', speech: '这是一枚亮闪闪的金黄色硬币', clue: '圆圆金黄色中间有个小方孔，亮闪闪的是什么呀？', category: 'life', level: 'advanced', bg: '#FFF8E1',
        svg: `<svg viewBox="0 0 120 120"><circle cx="60" cy="60" r="38" fill="#FFD54F" stroke="#F57F17" stroke-width="4.5"/><circle cx="60" cy="60" r="28" fill="#FFCA28" stroke="#F57F17" stroke-width="2.5" stroke-dasharray="6 4"/><rect x="49" y="49" width="22" height="22" rx="3" fill="#FFF8E1" stroke="#F57F17" stroke-width="3"/></svg>`
      },
      {
        id: 'bridge', name: '石拱桥', tag: '弯弯桥洞', speech: '这是一座架在水上的石拱桥', clue: '弯弯的像彩虹一样架在小河上，方便过河的是什么呀？', category: 'life', level: 'advanced', bg: '#E0F7FA',
        svg: `<svg viewBox="0 0 120 120"><rect x="12" y="84" width="96" height="18" rx="8" fill="#4FC3F7"/><path d="M14,84 V56 Q60,36 106,56 V84 H84 A24,24 0 0,0 36,84 Z" fill="#D7CCC8" stroke="#795548" stroke-width="3.5" stroke-linejoin="round"/><path d="M14,56 Q60,36 106,56" fill="none" stroke="#8D6E63" stroke-width="6" stroke-linecap="round"/></svg>`
      },
      {
        id: 'castle', name: '大城堡', tag: '高高城墙', speech: '这是一座带红旗子的大城堡', clue: '高高城墙插着小红旗，童话故事里的建筑是什么呀？', category: 'life', level: 'advanced', bg: '#EDE7F6',
        svg: `<svg viewBox="0 0 120 120"><line x1="60" y1="14" x2="60" y2="30" stroke="#5D4037" stroke-width="3"/><polygon points="60,14 78,20 60,26" fill="#FF5252"/><rect x="44" y="30" width="32" height="24" fill="#FFE0B2" stroke="#E67E22" stroke-width="3"/><rect x="20" y="50" width="80" height="48" rx="4" fill="#FFF3E0" stroke="#E67E22" stroke-width="3"/><polygon points="16,50 28,32 40,50" fill="#7E57C2" stroke="#5E35B1" stroke-width="2.5"/><polygon points="80,50 92,32 104,50" fill="#7E57C2" stroke="#5E35B1" stroke-width="2.5"/><path d="M48,98 V74 A12,12 0 0,1 72,74 V98 Z" fill="#8D6E63" stroke="#5D4037" stroke-width="3"/></svg>`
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
