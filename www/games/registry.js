/**
 * 兼容桥接层：各玩法插件已通过各自目录的 manifest.js 向 BabyBox.registerGame() 自注册。
 * 本文件仅维持 window.GAME_REGISTRY 兼容引用。
 */
(function (global) {
  if (global.BabyBox && typeof global.BabyBox.getGames === 'function') {
    global.GAME_REGISTRY = global.BabyBox.getGames();
  }
})(window);
