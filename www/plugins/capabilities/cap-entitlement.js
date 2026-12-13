/**
 * 能力插件：Open Core 商业授权切口（cap-entitlement）
 * 当前开源版默认放行全部免费模块（tier: 'free'），并在开发模式放行本地测试模块。
 * 未来商业化只需在此插件内接入激活码 / 应用内购校验，无需修改任何小游戏或内容包代码。
 */
(function (global) {
  const LICENSE_STORAGE_KEY = 'babybox_license_v2';

  const cap = {
    id: 'entitlement',
    version: '2.0.0',
    title: '扩展授权管理（Open Core 切口）',
    description: '统一管控免费开源模块与未来商业扩展包的解锁状态',
    tier: 'free',
    init(BabyBox) {
      const saved = BabyBox.storage.get(LICENSE_STORAGE_KEY, { proUnlocked: false });

      BabyBox.entitlement.setProvider({
        name: 'open-core-v2',
        isUnlocked(item) {
          if (!item || (item.tier || 'free') === 'free') return true;
          return !!saved.proUnlocked;
        },
        getBadge(item) {
          if (!item || (item.tier || 'free') === 'free') return '';
          return saved.proUnlocked ? 'Pro 已解锁' : 'Pro 扩展';
        }
      });
    }
  };

  if (global.BabyBox && typeof global.BabyBox.registerCapability === 'function') {
    global.BabyBox.registerCapability(cap);
  } else {
    global.__BABYBOX_PENDING_CAPS__ = global.__BABYBOX_PENDING_CAPS__ || [];
    global.__BABYBOX_PENDING_CAPS__.push(cap);
  }
})(window);
