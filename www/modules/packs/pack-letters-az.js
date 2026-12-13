/**
 * 内容包插件：字母 A~Z 趣味启蒙包（26 张）
 * 遵循《宝宝游戏盒 · 万物皆插件与成长路线总图纸 v2.3》内容包协议。
 */
(function (global) {
  const pack = {
    id: 'letters-az',
    version: '2.3.0',
    title: '字母 A~Z 趣味启蒙包',
    description: '26 张大小写对照字母卡，搭配日常联想记忆，适合 4~5 岁符号启蒙',
    tier: 'free',
    minAge: 4,
    defaultEnabled: false,
    cards: [
      {
        id: 'letter_a', name: '字母A', tag: '红苹果', speech: '这是字母A，红苹果的A', clue: '代表红苹果的英文字母，是哪一个呀？', category: 'letters', level: 'advanced', bg: '#FFEBEE',
        svg: `<svg viewBox="0 0 120 120"><circle cx="60" cy="56" r="42" fill="#FFFFFF" opacity="0.78" stroke="#FF5252" stroke-width="4" stroke-dasharray="10 6"/><text x="48" y="72" text-anchor="middle" font-size="54" font-weight="900" font-family="Nunito, Arial Rounded MT Bold, sans-serif" fill="#FF5252">A</text><text x="84" y="72" text-anchor="middle" font-size="34" font-weight="800" font-family="Nunito, Arial Rounded MT Bold, sans-serif" fill="#FF5252" opacity="0.82">a</text></svg>`
      },
      {
        id: 'letter_b', name: '字母B', tag: '小棕熊', speech: '这是字母B，小棕熊的B', clue: '代表小棕熊的英文字母，是哪一个呀？', category: 'letters', level: 'advanced', bg: '#EFEBE9',
        svg: `<svg viewBox="0 0 120 120"><circle cx="60" cy="56" r="42" fill="#FFFFFF" opacity="0.78" stroke="#A16B47" stroke-width="4" stroke-dasharray="10 6"/><text x="48" y="72" text-anchor="middle" font-size="54" font-weight="900" font-family="Nunito, Arial Rounded MT Bold, sans-serif" fill="#A16B47">B</text><text x="84" y="72" text-anchor="middle" font-size="34" font-weight="800" font-family="Nunito, Arial Rounded MT Bold, sans-serif" fill="#A16B47" opacity="0.82">b</text></svg>`
      },
      {
        id: 'letter_c', name: '字母C', tag: '小花猫', speech: '这是字母C，小花猫的C', clue: '代表小花猫的英文字母，是哪一个呀？', category: 'letters', level: 'advanced', bg: '#FFF3E0',
        svg: `<svg viewBox="0 0 120 120"><circle cx="60" cy="56" r="42" fill="#FFFFFF" opacity="0.78" stroke="#FFA726" stroke-width="4" stroke-dasharray="10 6"/><text x="48" y="72" text-anchor="middle" font-size="54" font-weight="900" font-family="Nunito, Arial Rounded MT Bold, sans-serif" fill="#FFA726">C</text><text x="84" y="72" text-anchor="middle" font-size="34" font-weight="800" font-family="Nunito, Arial Rounded MT Bold, sans-serif" fill="#FFA726" opacity="0.82">c</text></svg>`
      },
      {
        id: 'letter_d', name: '字母D', tag: '小狗狗', speech: '这是字母D，小狗狗的D', clue: '代表小狗狗的英文字母，是哪一个呀？', category: 'letters', level: 'advanced', bg: '#EFEBE9',
        svg: `<svg viewBox="0 0 120 120"><circle cx="60" cy="56" r="42" fill="#FFFFFF" opacity="0.78" stroke="#8D6E63" stroke-width="4" stroke-dasharray="10 6"/><text x="48" y="72" text-anchor="middle" font-size="54" font-weight="900" font-family="Nunito, Arial Rounded MT Bold, sans-serif" fill="#8D6E63">D</text><text x="84" y="72" text-anchor="middle" font-size="34" font-weight="800" font-family="Nunito, Arial Rounded MT Bold, sans-serif" fill="#8D6E63" opacity="0.82">d</text></svg>`
      },
      {
        id: 'letter_e', name: '字母E', tag: '大象', speech: '这是字母E，大象的E', clue: '代表大象的英文字母，是哪一个呀？', category: 'letters', level: 'advanced', bg: '#E8EAF6',
        svg: `<svg viewBox="0 0 120 120"><circle cx="60" cy="56" r="42" fill="#FFFFFF" opacity="0.78" stroke="#5C6BC0" stroke-width="4" stroke-dasharray="10 6"/><text x="48" y="72" text-anchor="middle" font-size="54" font-weight="900" font-family="Nunito, Arial Rounded MT Bold, sans-serif" fill="#5C6BC0">E</text><text x="84" y="72" text-anchor="middle" font-size="34" font-weight="800" font-family="Nunito, Arial Rounded MT Bold, sans-serif" fill="#5C6BC0" opacity="0.82">e</text></svg>`
      },
      {
        id: 'letter_f', name: '字母F', tag: '小蓝鱼', speech: '这是字母F，小蓝鱼的F', clue: '代表小蓝鱼的英文字母，是哪一个呀？', category: 'letters', level: 'advanced', bg: '#E3F2FD',
        svg: `<svg viewBox="0 0 120 120"><circle cx="60" cy="56" r="42" fill="#FFFFFF" opacity="0.78" stroke="#29B6F6" stroke-width="4" stroke-dasharray="10 6"/><text x="48" y="72" text-anchor="middle" font-size="54" font-weight="900" font-family="Nunito, Arial Rounded MT Bold, sans-serif" fill="#29B6F6">F</text><text x="84" y="72" text-anchor="middle" font-size="34" font-weight="800" font-family="Nunito, Arial Rounded MT Bold, sans-serif" fill="#29B6F6" opacity="0.82">f</text></svg>`
      },
      {
        id: 'letter_g', name: '字母G', tag: '紫葡萄', speech: '这是字母G，紫葡萄的G', clue: '代表紫葡萄的英文字母，是哪一个呀？', category: 'letters', level: 'advanced', bg: '#F3E5F5',
        svg: `<svg viewBox="0 0 120 120"><circle cx="60" cy="56" r="42" fill="#FFFFFF" opacity="0.78" stroke="#AB47BC" stroke-width="4" stroke-dasharray="10 6"/><text x="48" y="72" text-anchor="middle" font-size="54" font-weight="900" font-family="Nunito, Arial Rounded MT Bold, sans-serif" fill="#AB47BC">G</text><text x="84" y="72" text-anchor="middle" font-size="34" font-weight="800" font-family="Nunito, Arial Rounded MT Bold, sans-serif" fill="#AB47BC" opacity="0.82">g</text></svg>`
      },
      {
        id: 'letter_h', name: '字母H', tag: '小房子', speech: '这是字母H，小房子的H', clue: '代表小房子的英文字母，是哪一个呀？', category: 'letters', level: 'advanced', bg: '#FBE9E7',
        svg: `<svg viewBox="0 0 120 120"><circle cx="60" cy="56" r="42" fill="#FFFFFF" opacity="0.78" stroke="#FF7043" stroke-width="4" stroke-dasharray="10 6"/><text x="48" y="72" text-anchor="middle" font-size="54" font-weight="900" font-family="Nunito, Arial Rounded MT Bold, sans-serif" fill="#FF7043">H</text><text x="84" y="72" text-anchor="middle" font-size="34" font-weight="800" font-family="Nunito, Arial Rounded MT Bold, sans-serif" fill="#FF7043" opacity="0.82">h</text></svg>`
      },
      {
        id: 'letter_i', name: '字母I', tag: '冰淇淋', speech: '这是字母I，冰淇淋的I', clue: '代表冰淇淋的英文字母，是哪一个呀？', category: 'letters', level: 'advanced', bg: '#FCE4EC',
        svg: `<svg viewBox="0 0 120 120"><circle cx="60" cy="56" r="42" fill="#FFFFFF" opacity="0.78" stroke="#FF80AB" stroke-width="4" stroke-dasharray="10 6"/><text x="48" y="72" text-anchor="middle" font-size="54" font-weight="900" font-family="Nunito, Arial Rounded MT Bold, sans-serif" fill="#FF80AB">I</text><text x="84" y="72" text-anchor="middle" font-size="34" font-weight="800" font-family="Nunito, Arial Rounded MT Bold, sans-serif" fill="#FF80AB" opacity="0.82">i</text></svg>`
      },
      {
        id: 'letter_j', name: '字母J', tag: '果汁杯', speech: '这是字母J，果汁杯的J', clue: '代表果汁杯的英文字母，是哪一个呀？', category: 'letters', level: 'advanced', bg: '#FFF8E1',
        svg: `<svg viewBox="0 0 120 120"><circle cx="60" cy="56" r="42" fill="#FFFFFF" opacity="0.78" stroke="#FFB300" stroke-width="4" stroke-dasharray="10 6"/><text x="48" y="72" text-anchor="middle" font-size="54" font-weight="900" font-family="Nunito, Arial Rounded MT Bold, sans-serif" fill="#FFB300">J</text><text x="84" y="72" text-anchor="middle" font-size="34" font-weight="800" font-family="Nunito, Arial Rounded MT Bold, sans-serif" fill="#FFB300" opacity="0.82">j</text></svg>`
      },
      {
        id: 'letter_k', name: '字母K', tag: '金钥匙', speech: '这是字母K，金钥匙的K', clue: '代表金钥匙的英文字母，是哪一个呀？', category: 'letters', level: 'advanced', bg: '#FFFDE7',
        svg: `<svg viewBox="0 0 120 120"><circle cx="60" cy="56" r="42" fill="#FFFFFF" opacity="0.78" stroke="#F9A825" stroke-width="4" stroke-dasharray="10 6"/><text x="48" y="72" text-anchor="middle" font-size="54" font-weight="900" font-family="Nunito, Arial Rounded MT Bold, sans-serif" fill="#F9A825">K</text><text x="84" y="72" text-anchor="middle" font-size="34" font-weight="800" font-family="Nunito, Arial Rounded MT Bold, sans-serif" fill="#F9A825" opacity="0.82">k</text></svg>`
      },
      {
        id: 'letter_l', name: '字母L', tag: '小狮子', speech: '这是字母L，小狮子的L', clue: '代表小狮子的英文字母，是哪一个呀？', category: 'letters', level: 'advanced', bg: '#FFF3E0',
        svg: `<svg viewBox="0 0 120 120"><circle cx="60" cy="56" r="42" fill="#FFFFFF" opacity="0.78" stroke="#FB8C00" stroke-width="4" stroke-dasharray="10 6"/><text x="48" y="72" text-anchor="middle" font-size="54" font-weight="900" font-family="Nunito, Arial Rounded MT Bold, sans-serif" fill="#FB8C00">L</text><text x="84" y="72" text-anchor="middle" font-size="34" font-weight="800" font-family="Nunito, Arial Rounded MT Bold, sans-serif" fill="#FB8C00" opacity="0.82">l</text></svg>`
      },
      {
        id: 'letter_m', name: '字母M', tag: '弯月亮', speech: '这是字母M，弯月亮的M', clue: '代表弯月亮的英文字母，是哪一个呀？', category: 'letters', level: 'advanced', bg: '#EDE7F6',
        svg: `<svg viewBox="0 0 120 120"><circle cx="60" cy="56" r="42" fill="#FFFFFF" opacity="0.78" stroke="#7E57C2" stroke-width="4" stroke-dasharray="10 6"/><text x="48" y="72" text-anchor="middle" font-size="54" font-weight="900" font-family="Nunito, Arial Rounded MT Bold, sans-serif" fill="#7E57C2">M</text><text x="84" y="72" text-anchor="middle" font-size="34" font-weight="800" font-family="Nunito, Arial Rounded MT Bold, sans-serif" fill="#7E57C2" opacity="0.82">m</text></svg>`
      },
      {
        id: 'letter_n', name: '字母N', tag: '小鸟窝', speech: '这是字母N，小鸟窝的N', clue: '代表小鸟窝的英文字母，是哪一个呀？', category: 'letters', level: 'advanced', bg: '#E8F5E9',
        svg: `<svg viewBox="0 0 120 120"><circle cx="60" cy="56" r="42" fill="#FFFFFF" opacity="0.78" stroke="#66BB6A" stroke-width="4" stroke-dasharray="10 6"/><text x="48" y="72" text-anchor="middle" font-size="54" font-weight="900" font-family="Nunito, Arial Rounded MT Bold, sans-serif" fill="#66BB6A">N</text><text x="84" y="72" text-anchor="middle" font-size="34" font-weight="800" font-family="Nunito, Arial Rounded MT Bold, sans-serif" fill="#66BB6A" opacity="0.82">n</text></svg>`
      },
      {
        id: 'letter_o', name: '字母O', tag: '大橙子', speech: '这是字母O，大橙子的O', clue: '代表大橙子的英文字母，是哪一个呀？', category: 'letters', level: 'advanced', bg: '#FFF3E0',
        svg: `<svg viewBox="0 0 120 120"><circle cx="60" cy="56" r="42" fill="#FFFFFF" opacity="0.78" stroke="#FF9800" stroke-width="4" stroke-dasharray="10 6"/><text x="48" y="72" text-anchor="middle" font-size="54" font-weight="900" font-family="Nunito, Arial Rounded MT Bold, sans-serif" fill="#FF9800">O</text><text x="84" y="72" text-anchor="middle" font-size="34" font-weight="800" font-family="Nunito, Arial Rounded MT Bold, sans-serif" fill="#FF9800" opacity="0.82">o</text></svg>`
      },
      {
        id: 'letter_p', name: '字母P', tag: '大熊猫', speech: '这是字母P，大熊猫的P', clue: '代表大熊猫的英文字母，是哪一个呀？', category: 'letters', level: 'advanced', bg: '#ECEFF1',
        svg: `<svg viewBox="0 0 120 120"><circle cx="60" cy="56" r="42" fill="#FFFFFF" opacity="0.78" stroke="#455A64" stroke-width="4" stroke-dasharray="10 6"/><text x="48" y="72" text-anchor="middle" font-size="54" font-weight="900" font-family="Nunito, Arial Rounded MT Bold, sans-serif" fill="#455A64">P</text><text x="84" y="72" text-anchor="middle" font-size="34" font-weight="800" font-family="Nunito, Arial Rounded MT Bold, sans-serif" fill="#455A64" opacity="0.82">p</text></svg>`
      },
      {
        id: 'letter_q', name: '字母Q', tag: '小皇冠', speech: '这是字母Q，小皇冠的Q', clue: '代表小皇冠的英文字母，是哪一个呀？', category: 'letters', level: 'advanced', bg: '#FFFDE7',
        svg: `<svg viewBox="0 0 120 120"><circle cx="60" cy="56" r="42" fill="#FFFFFF" opacity="0.78" stroke="#F57F17" stroke-width="4" stroke-dasharray="10 6"/><text x="48" y="72" text-anchor="middle" font-size="54" font-weight="900" font-family="Nunito, Arial Rounded MT Bold, sans-serif" fill="#F57F17">Q</text><text x="84" y="72" text-anchor="middle" font-size="34" font-weight="800" font-family="Nunito, Arial Rounded MT Bold, sans-serif" fill="#F57F17" opacity="0.82">q</text></svg>`
      },
      {
        id: 'letter_r', name: '字母R', tag: '小白兔', speech: '这是字母R，小白兔的R', clue: '代表小白兔的英文字母，是哪一个呀？', category: 'letters', level: 'advanced', bg: '#FCE4EC',
        svg: `<svg viewBox="0 0 120 120"><circle cx="60" cy="56" r="42" fill="#FFFFFF" opacity="0.78" stroke="#EC407A" stroke-width="4" stroke-dasharray="10 6"/><text x="48" y="72" text-anchor="middle" font-size="54" font-weight="900" font-family="Nunito, Arial Rounded MT Bold, sans-serif" fill="#EC407A">R</text><text x="84" y="72" text-anchor="middle" font-size="34" font-weight="800" font-family="Nunito, Arial Rounded MT Bold, sans-serif" fill="#EC407A" opacity="0.82">r</text></svg>`
      },
      {
        id: 'letter_s', name: '字母S', tag: '大太阳', speech: '这是字母S，大太阳的S', clue: '代表大太阳的英文字母，是哪一个呀？', category: 'letters', level: 'advanced', bg: '#FFF8E1',
        svg: `<svg viewBox="0 0 120 120"><circle cx="60" cy="56" r="42" fill="#FFFFFF" opacity="0.78" stroke="#FFA000" stroke-width="4" stroke-dasharray="10 6"/><text x="48" y="72" text-anchor="middle" font-size="54" font-weight="900" font-family="Nunito, Arial Rounded MT Bold, sans-serif" fill="#FFA000">S</text><text x="84" y="72" text-anchor="middle" font-size="34" font-weight="800" font-family="Nunito, Arial Rounded MT Bold, sans-serif" fill="#FFA000" opacity="0.82">s</text></svg>`
      },
      {
        id: 'letter_t', name: '字母T', tag: '大老虎', speech: '这是字母T，大老虎的T', clue: '代表大老虎的英文字母，是哪一个呀？', category: 'letters', level: 'advanced', bg: '#FBE9E7',
        svg: `<svg viewBox="0 0 120 120"><circle cx="60" cy="56" r="42" fill="#FFFFFF" opacity="0.78" stroke="#F4511E" stroke-width="4" stroke-dasharray="10 6"/><text x="48" y="72" text-anchor="middle" font-size="54" font-weight="900" font-family="Nunito, Arial Rounded MT Bold, sans-serif" fill="#F4511E">T</text><text x="84" y="72" text-anchor="middle" font-size="34" font-weight="800" font-family="Nunito, Arial Rounded MT Bold, sans-serif" fill="#F4511E" opacity="0.82">t</text></svg>`
      },
      {
        id: 'letter_u', name: '字母U', tag: '大雨伞', speech: '这是字母U，大雨伞的U', clue: '代表大雨伞的英文字母，是哪一个呀？', category: 'letters', level: 'advanced', bg: '#E3F2FD',
        svg: `<svg viewBox="0 0 120 120"><circle cx="60" cy="56" r="42" fill="#FFFFFF" opacity="0.78" stroke="#1E88E5" stroke-width="4" stroke-dasharray="10 6"/><text x="48" y="72" text-anchor="middle" font-size="54" font-weight="900" font-family="Nunito, Arial Rounded MT Bold, sans-serif" fill="#1E88E5">U</text><text x="84" y="72" text-anchor="middle" font-size="34" font-weight="800" font-family="Nunito, Arial Rounded MT Bold, sans-serif" fill="#1E88E5" opacity="0.82">u</text></svg>`
      },
      {
        id: 'letter_v', name: '字母V', tag: '小汽车', speech: '这是字母V，小汽车的V', clue: '代表小汽车的英文字母，是哪一个呀？', category: 'letters', level: 'advanced', bg: '#FFEBEE',
        svg: `<svg viewBox="0 0 120 120"><circle cx="60" cy="56" r="42" fill="#FFFFFF" opacity="0.78" stroke="#E53935" stroke-width="4" stroke-dasharray="10 6"/><text x="48" y="72" text-anchor="middle" font-size="54" font-weight="900" font-family="Nunito, Arial Rounded MT Bold, sans-serif" fill="#E53935">V</text><text x="84" y="72" text-anchor="middle" font-size="34" font-weight="800" font-family="Nunito, Arial Rounded MT Bold, sans-serif" fill="#E53935" opacity="0.82">v</text></svg>`
      },
      {
        id: 'letter_w', name: '字母W', tag: '红西瓜', speech: '这是字母W，红西瓜的W', clue: '代表红西瓜的英文字母，是哪一个呀？', category: 'letters', level: 'advanced', bg: '#E8F5E9',
        svg: `<svg viewBox="0 0 120 120"><circle cx="60" cy="56" r="42" fill="#FFFFFF" opacity="0.78" stroke="#43A047" stroke-width="4" stroke-dasharray="10 6"/><text x="48" y="72" text-anchor="middle" font-size="54" font-weight="900" font-family="Nunito, Arial Rounded MT Bold, sans-serif" fill="#43A047">W</text><text x="84" y="72" text-anchor="middle" font-size="34" font-weight="800" font-family="Nunito, Arial Rounded MT Bold, sans-serif" fill="#43A047" opacity="0.82">w</text></svg>`
      },
      {
        id: 'letter_x', name: '字母X', tag: '小木琴', speech: '这是字母X，小木琴的X', clue: '代表小木琴的英文字母，是哪一个呀？', category: 'letters', level: 'advanced', bg: '#E0F2F1',
        svg: `<svg viewBox="0 0 120 120"><circle cx="60" cy="56" r="42" fill="#FFFFFF" opacity="0.78" stroke="#00897B" stroke-width="4" stroke-dasharray="10 6"/><text x="48" y="72" text-anchor="middle" font-size="54" font-weight="900" font-family="Nunito, Arial Rounded MT Bold, sans-serif" fill="#00897B">X</text><text x="84" y="72" text-anchor="middle" font-size="34" font-weight="800" font-family="Nunito, Arial Rounded MT Bold, sans-serif" fill="#00897B" opacity="0.82">x</text></svg>`
      },
      {
        id: 'letter_y', name: '字母Y', tag: '黄小鸭', speech: '这是字母Y，黄小鸭的Y', clue: '代表黄小鸭的英文字母，是哪一个呀？', category: 'letters', level: 'advanced', bg: '#FFFDE7',
        svg: `<svg viewBox="0 0 120 120"><circle cx="60" cy="56" r="42" fill="#FFFFFF" opacity="0.78" stroke="#FBC02D" stroke-width="4" stroke-dasharray="10 6"/><text x="48" y="72" text-anchor="middle" font-size="54" font-weight="900" font-family="Nunito, Arial Rounded MT Bold, sans-serif" fill="#FBC02D">Y</text><text x="84" y="72" text-anchor="middle" font-size="34" font-weight="800" font-family="Nunito, Arial Rounded MT Bold, sans-serif" fill="#FBC02D" opacity="0.82">y</text></svg>`
      },
      {
        id: 'letter_z', name: '字母Z', tag: '斑马', speech: '这是字母Z，斑马的Z', clue: '代表斑马的英文字母，是哪一个呀？', category: 'letters', level: 'advanced', bg: '#ECEFF1',
        svg: `<svg viewBox="0 0 120 120"><circle cx="60" cy="56" r="42" fill="#FFFFFF" opacity="0.78" stroke="#37474F" stroke-width="4" stroke-dasharray="10 6"/><text x="48" y="72" text-anchor="middle" font-size="54" font-weight="900" font-family="Nunito, Arial Rounded MT Bold, sans-serif" fill="#37474F">Z</text><text x="84" y="72" text-anchor="middle" font-size="34" font-weight="800" font-family="Nunito, Arial Rounded MT Bold, sans-serif" fill="#37474F" opacity="0.82">z</text></svg>`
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
