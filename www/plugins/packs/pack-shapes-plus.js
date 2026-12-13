/**
 * 内容包插件：进阶图形扩展包（6 张）
 * 遵循《宝宝游戏盒 · 万物皆插件与成长路线总图纸 v2.3》内容包协议。
 */
(function (global) {
  const pack = {
    id: 'shapes-plus',
    version: '2.3.0',
    title: '进阶图形扩展包',
    description: '6 张进阶几何图形（五边形、六边形、半圆形、梯形、十字形、螺旋纹）',
    tier: 'free',
    minAge: 4,
    defaultEnabled: false,
    cards: [
      {
        id: 'pentagon', name: '紫色五边形', tag: '五条边', speech: '这是一个紫色的五边形，有五条边', clue: '哪个图形像小房子的轮廓，一共有五条直直的边呀？', category: 'shapes', level: 'advanced', bg: '#F3E5F5',
        svg: `<svg viewBox="0 0 120 120"><polygon points="60,16 102,48 86,98 34,98 18,48" fill="#AB47BC" stroke="#6A1B9A" stroke-width="5" stroke-linejoin="round"/></svg>`
      },
      {
        id: 'hexagon', name: '橙黄六边形', tag: '像蜂巢', speech: '这是一个橙黄色的六边形，像小蜜蜂的蜂巢', clue: '哪个图形有六条边，长得像小蜜蜂住的蜂巢呀？', category: 'shapes', level: 'advanced', bg: '#FFF8E1',
        svg: `<svg viewBox="0 0 120 120"><polygon points="60,16 98,38 98,82 60,104 22,82 22,38" fill="#FFB300" stroke="#E65100" stroke-width="5" stroke-linejoin="round"/></svg>`
      },
      {
        id: 'semicircle', name: '青色半圆形', tag: '一半圆', speech: '这是一个青色的半圆形，像切开一半的西瓜', clue: '把圆形切开一半，像小拱桥一样的图形是什么呀？', category: 'shapes', level: 'advanced', bg: '#E0F7FA',
        svg: `<svg viewBox="0 0 120 120"><path d="M16,80 A44,44 0 0,1 104,80 Z" fill="#26C6DA" stroke="#00838F" stroke-width="5" stroke-linejoin="round"/></svg>`
      },
      {
        id: 'trapezoid', name: '绿色梯形', tag: '上窄下宽', speech: '这是一个绿色的梯形，上面窄下面宽', clue: '哪个图形上面短、下面长，像小梯子和小花盆呀？', category: 'shapes', level: 'advanced', bg: '#E8F5E9',
        svg: `<svg viewBox="0 0 120 120"><polygon points="36,28 84,28 104,92 16,92" fill="#66BB6A" stroke="#2E7D32" stroke-width="5" stroke-linejoin="round"/></svg>`
      },
      {
        id: 'cross_shape', name: '红色十字形', tag: '红十字', speech: '这是一个红色的十字形，像救护车上的标志', clue: '一横一竖交叉在一起，救护车上画的是什么图形呀？', category: 'shapes', level: 'advanced', bg: '#FFEBEE',
        svg: `<svg viewBox="0 0 120 120"><path d="M46,18 H74 V46 H102 V74 H74 V102 H46 V74 H18 V46 H46 Z" fill="#FF5252" stroke="#C62828" stroke-width="4.5" stroke-linejoin="round"/></svg>`
      },
      {
        id: 'spiral', name: '蓝色螺旋纹', tag: '转圈圈', speech: '这是一个一圈一圈转起来的蓝色螺旋纹', clue: '哪个图形一圈一圈绕起来，像小蜗牛背上的壳呀？', category: 'shapes', level: 'advanced', bg: '#E3F2FD',
        svg: `<svg viewBox="0 0 120 120"><path d="M60,60 C60,52 70,52 70,60 C70,72 50,74 48,60 C46,42 76,38 82,58 C88,82 42,92 34,64 C26,34 80,18 96,52" fill="none" stroke="#1E88E5" stroke-width="7" stroke-linecap="round"/></svg>`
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
