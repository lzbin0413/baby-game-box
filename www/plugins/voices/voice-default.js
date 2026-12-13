/**
 * 语音包插件：内置离线中文女声 + 爸妈自录音扩展槽位
 * 替换或新增语音包：复制本文件改 id 与 baseRelPath 即可热插拔生效。
 */
(function (global) {
  const packs = [
    {
      id: 'ai-xiaoyi',
      version: '2.0.0',
      title: '温柔中文女声（内置离线）',
      description: '全套 734 条离线烘焙中文语音，断网零延迟播放',
      tier: 'free',
      baseRelPath: 'audio/'
    },
    {
      id: 'parent-custom',
      version: '2.0.0',
      title: '爸妈自录音（优先读自录）',
      description: '将自录 {id}.mp3 放入 www/audio/parent/ 后启用，缺片自动回退内置女声',
      tier: 'free',
      baseRelPath: 'audio/parent/'
    }
  ];

  packs.forEach((p) => {
    if (global.BabyBox && typeof global.BabyBox.registerVoicePack === 'function') {
      global.BabyBox.registerVoicePack(p);
    } else {
      global.__BABYBOX_PENDING_VOICES__ = global.__BABYBOX_PENDING_VOICES__ || [];
      global.__BABYBOX_PENDING_VOICES__.push(p);
    }
  });
})(window);
