/**
 * 互动反应配方插件：日常因果、动物喂养与三原色混色（16 组）
 * 供《听音找一找》三阶「卡片互动反应」模式调用，可独立扩充新配方。
 */
(function (global) {
  const reactions = [
    {
      id: 'water_fire',
      subjectId: 'fire',
      answerId: 'cup',
      distractorIds: ['book', 'car', 'ball', 'chair'],
      prompt: '小火苗烧起来啦！拿什么东西可以把它浇灭呀？',
      resultTitle: '滋啦！水把火浇灭啦 💨',
      resultSpeech: '水能把小火苗浇灭，冒出白烟啦',
      effect: 'extinguish',
      resultColor: '#81D4FA',
      resultEmoji: '💧💨'
    },
    {
      id: 'rain_sprout',
      subjectId: 'sprout',
      answerId: 'rain',
      distractorIds: ['scissors', 'shoe', 'car', 'stone'],
      prompt: '小嫩芽口渴啦！需要什么才能长大开花呀？',
      resultTitle: '叮咚！喝了雨水开花啦 🌸',
      resultSpeech: '小嫩芽喝了小雨滴，长出漂亮的花朵啦',
      effect: 'bloom',
      resultColor: '#A5D6A7',
      resultEmoji: '🌱🌸'
    },
    {
      id: 'umbrella_rain',
      subjectId: 'rain',
      answerId: 'umbrella',
      distractorIds: ['cake', 'drum', 'ball', 'apple'],
      prompt: '下雨啦滴答滴答！出门带什么才不会淋湿呀？',
      resultTitle: '撑开大雨伞，不怕淋雨啦 ☂️',
      resultSpeech: '撑开大雨伞，小雨滴都被挡在外面啦',
      effect: 'shield',
      resultColor: '#FFAB91',
      resultEmoji: '☂️✨'
    },
    {
      id: 'rabbit_carrot',
      subjectId: 'rabbit',
      answerId: 'carrot',
      distractorIds: ['fish', 'shoe', 'plane', 'key'],
      prompt: '小白兔肚子饿啦！它最爱吃什么蔬菜呀？',
      resultTitle: '咔嚓咔嚓！小白兔吃得好开心 🥕❤️',
      resultSpeech: '小白兔最爱吃脆脆的胡萝卜啦',
      effect: 'love',
      resultColor: '#FFCDD2',
      resultEmoji: '🐰❤️'
    },
    {
      id: 'cat_fish',
      subjectId: 'cat',
      answerId: 'fish',
      distractorIds: ['carrot', 'grass', 'umbrella', 'clock'],
      prompt: '小猫喵喵叫肚子饿啦！喂它吃什么最开心呀？',
      resultTitle: '喵喵！小猫吃到小蓝鱼啦 🐟❤️',
      resultSpeech: '小猫吃到了鲜美的小蓝鱼，喵喵真开心',
      effect: 'love',
      resultColor: '#FFE0B2',
      resultEmoji: '🐱❤️'
    },
    {
      id: 'cow_grass',
      subjectId: 'cow',
      answerId: 'grass',
      distractorIds: ['fish', 'cake', 'car', 'key'],
      prompt: '小奶牛哞哞叫！它在草地上最爱吃什么呀？',
      resultTitle: '哞哞！小奶牛吃饱绿青草啦 🌿❤️',
      resultSpeech: '小奶牛吃饱了绿油油的小青草，真满足',
      effect: 'love',
      resultColor: '#C8E6C9',
      resultEmoji: '🐮🌿'
    },
    {
      id: 'panda_bamboo',
      subjectId: 'panda',
      answerId: 'bamboo',
      distractorIds: ['icecream', 'bike', 'cup', 'fish'],
      prompt: '大熊猫饿啦！它最爱抱着什么嘎吱嘎吱吃呀？',
      resultTitle: '嘎吱嘎吱！大熊猫啃竹子真香 🎋❤️',
      resultSpeech: '大熊猫最爱抱着绿竹子嘎吱嘎吱吃啦',
      effect: 'love',
      resultColor: '#C8E6C9',
      resultEmoji: '🐼🎋'
    },
    {
      id: 'monkey_banana',
      subjectId: 'monkey',
      answerId: 'banana',
      distractorIds: ['fish', 'stone', 'clock', 'bus'],
      prompt: '调皮的小猴子荡秋千饿啦！给它拿什么水果吃呀？',
      resultTitle: '哇！小猴子剥开黄香蕉吃啦 🍌❤️',
      resultSpeech: '小猴子最爱吃香甜的黄香蕉啦',
      effect: 'love',
      resultColor: '#FFF59D',
      resultEmoji: '🐵🍌'
    },
    {
      id: 'bee_flower',
      subjectId: 'bee',
      answerId: 'flower',
      distractorIds: ['car', 'bowl', 'shoe', 'stone'],
      prompt: '小蜜蜂嗡嗡飞！它要飞到哪里去采甜甜的花蜜呀？',
      resultTitle: '嗡嗡嗡！采到甜甜花蜜啦 🍯✨',
      resultSpeech: '小蜜蜂飞到粉花朵上，采到甜甜的花蜜啦',
      effect: 'bloom',
      resultColor: '#FFF9C4',
      resultEmoji: '🐝🌸'
    },
    {
      id: 'house_key',
      subjectId: 'house',
      answerId: 'key',
      distractorIds: ['banana', 'ball', 'duck', 'spoon'],
      prompt: '回到小房子门口啦！用什么能把大门打开呀？',
      resultTitle: '咔哒！金钥匙打开大门啦 🔑✨',
      resultSpeech: '咔哒一声，金钥匙把小房子的门打开啦',
      effect: 'sparkle',
      resultColor: '#FFE082',
      resultEmoji: '🔑🏠'
    },
    {
      id: 'bowl_spoon',
      subjectId: 'bowl',
      answerId: 'spoon',
      distractorIds: ['scissors', 'umbrella', 'ball', 'car'],
      prompt: '香香的米饭盛在小饭碗里啦！用什么舀起来吃呀？',
      resultTitle: '啊呜一大口！真香呀 🥄🍚',
      resultSpeech: '拿着小勺子用小饭碗，大口吃饭真香呀',
      effect: 'sparkle',
      resultColor: '#BBDEFB',
      resultEmoji: '🥣🥄'
    },
    {
      id: 'cake_candle',
      subjectId: 'cake',
      answerId: 'candle',
      distractorIds: ['shoe', 'stone', 'scissors', 'plane'],
      prompt: '过生日啦！要在生日蛋糕上插上什么一起许愿呀？',
      resultTitle: '点亮红蜡烛，生日快乐 🎂🕯️',
      resultSpeech: '把红蜡烛插在生日蛋糕上，祝你生日快乐',
      effect: 'sparkle',
      resultColor: '#F8BBD0',
      resultEmoji: '🎂🕯️'
    },
    {
      id: 'sun_snow',
      subjectId: 'snow',
      answerId: 'sun',
      distractorIds: ['book', 'chair', 'fish', 'hat'],
      prompt: '冰冰的白雪花遇到谁，会融化变成小水滴呀？',
      resultTitle: '暖暖太阳一照，雪花融化啦 ☀️💧',
      resultSpeech: '暖暖的大太阳把白雪花晒化，变成小水滴啦',
      effect: 'melt',
      resultColor: '#B3E5FC',
      resultEmoji: '☀️💧'
    },
    {
      id: 'mix_red_yellow',
      subjectId: 'red',
      answerId: 'yellow',
      distractorIds: ['white_color', 'blue', 'green', 'purple'],
      prompt: '色彩小魔术！红色气球和谁碰在一起，会变成橙色呀？',
      resultTitle: '变色啦！红 + 黄 = 橙色 🟠✨',
      resultSpeech: '红色和黄色碰在一起，变成漂亮的橙色啦',
      effect: 'mix',
      resultColor: '#FFA726',
      resultEmoji: '🔴🟡→🟠'
    },
    {
      id: 'mix_blue_yellow',
      subjectId: 'blue',
      answerId: 'yellow',
      distractorIds: ['red', 'pink', 'white_color', 'purple'],
      prompt: '色彩小魔术！蓝色气球和谁碰在一起，会变成绿色呀？',
      resultTitle: '变色啦！蓝 + 黄 = 绿色 🟢✨',
      resultSpeech: '蓝色和黄色碰在一起，变成清新的绿色啦',
      effect: 'mix',
      resultColor: '#66BB6A',
      resultEmoji: '🔵🟡→🟢'
    },
    {
      id: 'mix_red_blue',
      subjectId: 'red',
      answerId: 'blue',
      distractorIds: ['yellow', 'green', 'white_color', 'orange_color'],
      prompt: '色彩小魔术！红色气球和谁碰在一起，会变成紫色呀？',
      resultTitle: '变色啦！红 + 蓝 = 紫色 🟣✨',
      resultSpeech: '红色和蓝色碰在一起，变成神秘的紫色啦',
      effect: 'mix',
      resultColor: '#AB47BC',
      resultEmoji: '🔴🔵→🟣'
    }
  ];

  if (global.BabyBox && typeof global.BabyBox.registerReactions === 'function') {
    global.BabyBox.registerReactions(reactions);
  } else {
    global.__BABYBOX_PENDING_REACTIONS__ = (global.__BABYBOX_PENDING_REACTIONS__ || []).concat(reactions);
  }
})(window);
