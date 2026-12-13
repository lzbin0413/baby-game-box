/**
 * 内容包插件：数字 1~10 具象点卡包（10 张）
 * 遵循《宝宝游戏盒 · 万物皆插件与成长路线总图纸 v2.3》内容包协议。
 */
(function (global) {
  const pack = {
    id: 'numbers-10',
    version: '2.3.0',
    title: '数字 1~10 具象点卡包',
    description: '10 张数物对应点卡，帮助 3 岁以上宝宝建立数量与数字符号关联',
    tier: 'free',
    minAge: 3,
    defaultEnabled: true,
    cards: [
      {
        id: 'num_1', name: '数字1', tag: '1个圆点', speech: '这是数字一，一共有一个小圆点', clue: '像铅笔一样细又直，数数排第一的是数字几呀？', category: 'numbers', level: 'basic', bg: '#FFEBEE',
        svg: `<svg viewBox="0 0 120 120"><rect x="18" y="10" width="84" height="64" rx="20" fill="#FFFFFF" opacity="0.72"/><text x="60" y="59" text-anchor="middle" font-size="56" font-weight="900" font-family="Nunito, PingFang SC, sans-serif" fill="#FF6B6B" stroke="#FFFFFF" stroke-width="3" paint-order="stroke">1</text><circle cx="60" cy="95" r="6.5" fill="#FF6B6B" stroke="#FFFFFF" stroke-width="2"/></svg>`
      },
      {
        id: 'num_2', name: '数字2', tag: '2个圆点', speech: '这是数字二，一共有二个小圆点', clue: '像小鸭子浮在水面，一加一等于数字几呀？', category: 'numbers', level: 'basic', bg: '#FFF3E0',
        svg: `<svg viewBox="0 0 120 120"><rect x="18" y="10" width="84" height="64" rx="20" fill="#FFFFFF" opacity="0.72"/><text x="60" y="59" text-anchor="middle" font-size="56" font-weight="900" font-family="Nunito, PingFang SC, sans-serif" fill="#FFA726" stroke="#FFFFFF" stroke-width="3" paint-order="stroke">2</text><circle cx="46" cy="95" r="6.5" fill="#FFA726" stroke="#FFFFFF" stroke-width="2"/><circle cx="74" cy="95" r="6.5" fill="#FFA726" stroke="#FFFFFF" stroke-width="2"/></svg>`
      },
      {
        id: 'num_3', name: '数字3', tag: '3个圆点', speech: '这是数字三，一共有三个小圆点', clue: '像小耳朵弯两弯，三角形有几条边呀？', category: 'numbers', level: 'basic', bg: '#FFFDE7',
        svg: `<svg viewBox="0 0 120 120"><rect x="18" y="10" width="84" height="64" rx="20" fill="#FFFFFF" opacity="0.72"/><text x="60" y="59" text-anchor="middle" font-size="56" font-weight="900" font-family="Nunito, PingFang SC, sans-serif" fill="#FFD54F" stroke="#FFFFFF" stroke-width="3" paint-order="stroke">3</text><circle cx="38" cy="95" r="6.5" fill="#FFD54F" stroke="#FFFFFF" stroke-width="2"/><circle cx="60" cy="95" r="6.5" fill="#FFD54F" stroke="#FFFFFF" stroke-width="2"/><circle cx="82" cy="95" r="6.5" fill="#FFD54F" stroke="#FFFFFF" stroke-width="2"/></svg>`
      },
      {
        id: 'num_4', name: '数字4', tag: '4个圆点', speech: '这是数字四，一共有四个小圆点', clue: '像小红旗迎风飘，正方形有几条边呀？', category: 'numbers', level: 'basic', bg: '#E8F5E9',
        svg: `<svg viewBox="0 0 120 120"><rect x="18" y="10" width="84" height="64" rx="20" fill="#FFFFFF" opacity="0.72"/><text x="60" y="59" text-anchor="middle" font-size="56" font-weight="900" font-family="Nunito, PingFang SC, sans-serif" fill="#66BB6A" stroke="#FFFFFF" stroke-width="3" paint-order="stroke">4</text><circle cx="30" cy="95" r="6.5" fill="#66BB6A" stroke="#FFFFFF" stroke-width="2"/><circle cx="50" cy="95" r="6.5" fill="#66BB6A" stroke="#FFFFFF" stroke-width="2"/><circle cx="70" cy="95" r="6.5" fill="#66BB6A" stroke="#FFFFFF" stroke-width="2"/><circle cx="90" cy="95" r="6.5" fill="#66BB6A" stroke="#FFFFFF" stroke-width="2"/></svg>`
      },
      {
        id: 'num_5', name: '数字5', tag: '5个圆点', speech: '这是数字五，一共有五个小圆点', clue: '像小秤钩挂东西，一只小手有几根手指头呀？', category: 'numbers', level: 'basic', bg: '#E0F7FA',
        svg: `<svg viewBox="0 0 120 120"><rect x="18" y="10" width="84" height="64" rx="20" fill="#FFFFFF" opacity="0.72"/><text x="60" y="59" text-anchor="middle" font-size="56" font-weight="900" font-family="Nunito, PingFang SC, sans-serif" fill="#26C6DA" stroke="#FFFFFF" stroke-width="3" paint-order="stroke">5</text><circle cx="24" cy="95" r="6.5" fill="#26C6DA" stroke="#FFFFFF" stroke-width="2"/><circle cx="42" cy="95" r="6.5" fill="#26C6DA" stroke="#FFFFFF" stroke-width="2"/><circle cx="60" cy="95" r="6.5" fill="#26C6DA" stroke="#FFFFFF" stroke-width="2"/><circle cx="78" cy="95" r="6.5" fill="#26C6DA" stroke="#FFFFFF" stroke-width="2"/><circle cx="96" cy="95" r="6.5" fill="#26C6DA" stroke="#FFFFFF" stroke-width="2"/></svg>`
      },
      {
        id: 'num_6', name: '数字6', tag: '6个圆点', speech: '这是数字六，一共有六个小圆点', clue: '像小哨子嘟嘟吹，五后面紧跟着数字几呀？', category: 'numbers', level: 'basic', bg: '#E3F2FD',
        svg: `<svg viewBox="0 0 120 120"><rect x="18" y="10" width="84" height="64" rx="20" fill="#FFFFFF" opacity="0.72"/><text x="60" y="59" text-anchor="middle" font-size="56" font-weight="900" font-family="Nunito, PingFang SC, sans-serif" fill="#42A5F5" stroke="#FFFFFF" stroke-width="3" paint-order="stroke">6</text><circle cx="36" cy="86" r="6.5" fill="#42A5F5" stroke="#FFFFFF" stroke-width="2"/><circle cx="60" cy="86" r="6.5" fill="#42A5F5" stroke="#FFFFFF" stroke-width="2"/><circle cx="84" cy="86" r="6.5" fill="#42A5F5" stroke="#FFFFFF" stroke-width="2"/><circle cx="36" cy="104" r="6.5" fill="#42A5F5" stroke="#FFFFFF" stroke-width="2"/><circle cx="60" cy="104" r="6.5" fill="#42A5F5" stroke="#FFFFFF" stroke-width="2"/><circle cx="84" cy="104" r="6.5" fill="#42A5F5" stroke="#FFFFFF" stroke-width="2"/></svg>`
      },
      {
        id: 'num_7', name: '数字7', tag: '7个圆点', speech: '这是数字七，一共有七个小圆点', clue: '像小镰刀割青草，彩虹有几种颜色、一周有几天呀？', category: 'numbers', level: 'basic', bg: '#EDE7F6',
        svg: `<svg viewBox="0 0 120 120"><rect x="18" y="10" width="84" height="64" rx="20" fill="#FFFFFF" opacity="0.72"/><text x="60" y="59" text-anchor="middle" font-size="56" font-weight="900" font-family="Nunito, PingFang SC, sans-serif" fill="#7E57C2" stroke="#FFFFFF" stroke-width="3" paint-order="stroke">7</text><circle cx="30" cy="86" r="6.5" fill="#7E57C2" stroke="#FFFFFF" stroke-width="2"/><circle cx="50" cy="86" r="6.5" fill="#7E57C2" stroke="#FFFFFF" stroke-width="2"/><circle cx="70" cy="86" r="6.5" fill="#7E57C2" stroke="#FFFFFF" stroke-width="2"/><circle cx="90" cy="86" r="6.5" fill="#7E57C2" stroke="#FFFFFF" stroke-width="2"/><circle cx="38" cy="104" r="6.5" fill="#7E57C2" stroke="#FFFFFF" stroke-width="2"/><circle cx="60" cy="104" r="6.5" fill="#7E57C2" stroke="#FFFFFF" stroke-width="2"/><circle cx="82" cy="104" r="6.5" fill="#7E57C2" stroke="#FFFFFF" stroke-width="2"/></svg>`
      },
      {
        id: 'num_8', name: '数字8', tag: '8个圆点', speech: '这是数字八，一共有八个小圆点', clue: '像两个圆葫芦叠一起，小章鱼有几条腿呀？', category: 'numbers', level: 'basic', bg: '#FCE4EC',
        svg: `<svg viewBox="0 0 120 120"><rect x="18" y="10" width="84" height="64" rx="20" fill="#FFFFFF" opacity="0.72"/><text x="60" y="59" text-anchor="middle" font-size="56" font-weight="900" font-family="Nunito, PingFang SC, sans-serif" fill="#EC407A" stroke="#FFFFFF" stroke-width="3" paint-order="stroke">8</text><circle cx="30" cy="86" r="6.5" fill="#EC407A" stroke="#FFFFFF" stroke-width="2"/><circle cx="50" cy="86" r="6.5" fill="#EC407A" stroke="#FFFFFF" stroke-width="2"/><circle cx="70" cy="86" r="6.5" fill="#EC407A" stroke="#FFFFFF" stroke-width="2"/><circle cx="90" cy="86" r="6.5" fill="#EC407A" stroke="#FFFFFF" stroke-width="2"/><circle cx="30" cy="104" r="6.5" fill="#EC407A" stroke="#FFFFFF" stroke-width="2"/><circle cx="50" cy="104" r="6.5" fill="#EC407A" stroke="#FFFFFF" stroke-width="2"/><circle cx="70" cy="104" r="6.5" fill="#EC407A" stroke="#FFFFFF" stroke-width="2"/><circle cx="90" cy="104" r="6.5" fill="#EC407A" stroke="#FFFFFF" stroke-width="2"/></svg>`
      },
      {
        id: 'num_9', name: '数字9', tag: '9个圆点', speech: '这是数字九，一共有九个小圆点', clue: '像小气球拴着绳，八后面紧跟着数字几呀？', category: 'numbers', level: 'basic', bg: '#FBE9E7',
        svg: `<svg viewBox="0 0 120 120"><rect x="18" y="10" width="84" height="64" rx="20" fill="#FFFFFF" opacity="0.72"/><text x="60" y="59" text-anchor="middle" font-size="56" font-weight="900" font-family="Nunito, PingFang SC, sans-serif" fill="#FF7043" stroke="#FFFFFF" stroke-width="3" paint-order="stroke">9</text><circle cx="24" cy="86" r="6.5" fill="#FF7043" stroke="#FFFFFF" stroke-width="2"/><circle cx="42" cy="86" r="6.5" fill="#FF7043" stroke="#FFFFFF" stroke-width="2"/><circle cx="60" cy="86" r="6.5" fill="#FF7043" stroke="#FFFFFF" stroke-width="2"/><circle cx="78" cy="86" r="6.5" fill="#FF7043" stroke="#FFFFFF" stroke-width="2"/><circle cx="96" cy="86" r="6.5" fill="#FF7043" stroke="#FFFFFF" stroke-width="2"/><circle cx="30" cy="104" r="6.5" fill="#FF7043" stroke="#FFFFFF" stroke-width="2"/><circle cx="50" cy="104" r="6.5" fill="#FF7043" stroke="#FFFFFF" stroke-width="2"/><circle cx="70" cy="104" r="6.5" fill="#FF7043" stroke="#FFFFFF" stroke-width="2"/><circle cx="90" cy="104" r="6.5" fill="#FF7043" stroke="#FFFFFF" stroke-width="2"/></svg>`
      },
      {
        id: 'num_10', name: '数字10', tag: '10个圆点', speech: '这是数字十，一共有十个小圆点', clue: '两只小手合起来，一共有几根手指头呀？', category: 'numbers', level: 'basic', bg: '#E0F2F1',
        svg: `<svg viewBox="0 0 120 120"><rect x="18" y="10" width="84" height="64" rx="20" fill="#FFFFFF" opacity="0.72"/><text x="60" y="59" text-anchor="middle" font-size="48" font-weight="900" font-family="Nunito, PingFang SC, sans-serif" fill="#26A69A" stroke="#FFFFFF" stroke-width="3" paint-order="stroke">10</text><circle cx="24" cy="86" r="6.5" fill="#26A69A" stroke="#FFFFFF" stroke-width="2"/><circle cx="42" cy="86" r="6.5" fill="#26A69A" stroke="#FFFFFF" stroke-width="2"/><circle cx="60" cy="86" r="6.5" fill="#26A69A" stroke="#FFFFFF" stroke-width="2"/><circle cx="78" cy="86" r="6.5" fill="#26A69A" stroke="#FFFFFF" stroke-width="2"/><circle cx="96" cy="86" r="6.5" fill="#26A69A" stroke="#FFFFFF" stroke-width="2"/><circle cx="24" cy="104" r="6.5" fill="#26A69A" stroke="#FFFFFF" stroke-width="2"/><circle cx="42" cy="104" r="6.5" fill="#26A69A" stroke="#FFFFFF" stroke-width="2"/><circle cx="60" cy="104" r="6.5" fill="#26A69A" stroke="#FFFFFF" stroke-width="2"/><circle cx="78" cy="104" r="6.5" fill="#26A69A" stroke="#FFFFFF" stroke-width="2"/><circle cx="96" cy="104" r="6.5" fill="#26A69A" stroke="#FFFFFF" stroke-width="2"/></svg>`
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
