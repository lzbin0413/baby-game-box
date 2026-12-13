/**
 * 兼容桥接层：144 张卡片已按《万物皆插件总图纸 v2.0》拆分为独立内容包插件
 * （www/plugins/packs/pack-*.js），由 BabyBox.getCards() 统一管理。
 * 本文件仅保留旧全局引用 window.BABY_CARDS / window.FLIP_CARDS 防止外部脚本报错。
 */
(function (global) {
  function syncLegacyCards() {
    if (global.BabyBox && typeof global.BabyBox.getCards === 'function') {
      const cards = global.BabyBox.getCards({ respectEnabledPacks: false });
      global.BABY_CARDS = cards;
      global.FLIP_CARDS = cards;
    }
  }
  syncLegacyCards();
  if (global.BabyBox && typeof global.BabyBox.on === 'function') {
    global.BabyBox.on('pack:registered', syncLegacyCards);
  }
})(window);
