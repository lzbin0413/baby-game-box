/**
 * 能力插件：Open Core 商业授权切口（cap-entitlement）
 * 免费层：01 翻翻乐 / 02 听音找一找（tier: 'free'）。
 * 完整层：03 起全部玩法（tier: 'pro'），凭一次性激活码解锁（联网核销一次，之后纯离线）。
 * 核销服务：Cloudflare Workers（见 baby-game-box-signing 私有仓 worker/ 目录）。
 */
(function (global) {
  const LICENSE_STORAGE_KEY = 'babybox_license_v2';

  function getEntitlementUrl() {
    try {
      return (global.APP_CONFIG && global.APP_CONFIG.entitlementUrl) || '';
    } catch (_) {
      return '';
    }
  }

  const cap = {
    id: 'entitlement',
    version: '2.9.3',
    title: '完整版激活管理',
    description: '一次性激活码核销（联网一次，之后离线永久解锁）',
    tier: 'free',
    init(BabyBox) {
      const saved = BabyBox.storage.get(LICENSE_STORAGE_KEY, { proUnlocked: false, deviceId: '' });
      if (!saved.deviceId) {
        saved.deviceId = 'dv_' + Math.random().toString(36).slice(2, 10) + Date.now().toString(36);
        BabyBox.storage.set(LICENSE_STORAGE_KEY, saved);
      }

      function persist(next) {
        Object.assign(saved, next);
        BabyBox.storage.set(LICENSE_STORAGE_KEY, saved);
      }

      function normalizeCode(raw) {
        return String(raw || '').trim().toUpperCase().replace(/[\s-]+/g, '');
      }

      BabyBox.entitlement.setProvider({
        name: 'activation-v1',
        isUnlocked(item) {
          if (!item || (item.tier || 'free') === 'free') return true;
          return !!saved.proUnlocked;
        },
        getBadge(item) {
          if (!item || (item.tier || 'free') === 'free') return '';
          return saved.proUnlocked ? '' : '🔒 完整版';
        }
      });

      // —— 对外接口：家长中心激活入口 ——
      BabyBox.entitlement.getActivationState = function () {
        return {
          proUnlocked: !!saved.proUnlocked,
          codeMasked: saved.codeMasked || '',
          redeemedAt: saved.redeemedAt || ''
        };
      };

      BabyBox.entitlement.activate = async function (rawCode) {
        const code = normalizeCode(rawCode);
        if (code.length < 8) throw new Error('激活码格式不对，请检查后重试');
        const url = getEntitlementUrl();
        if (!url) throw new Error('激活服务暂未开通，请联系客服');
        let resp;
        try {
          resp = await fetch(url.replace(/\/$/, '') + '/redeem', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ code: code, deviceId: saved.deviceId })
          });
        } catch (e) {
          throw new Error('联网失败，请连接 Wi-Fi 后再试');
        }
        if (!resp.ok) {
          let msg = '激活失败（' + resp.status + '）';
          try {
            const j = await resp.json();
            if (j && j.error) msg = j.error;
          } catch (_) {}
          throw new Error(msg);
        }
        const data = await resp.json();
        if (!data || !data.ok || !data.token) throw new Error(data && data.error ? data.error : '激活失败');
        persist({
          proUnlocked: true,
          token: data.token,
          codeMasked: code.slice(0, 4) + '****' + code.slice(-4),
          redeemedAt: data.redeemedAt || new Date().toISOString()
        });
        return { ok: true, codeMasked: saved.codeMasked };
      };
    }
  };

  if (global.BabyBox && typeof global.BabyBox.registerCapability === 'function') {
    global.BabyBox.registerCapability(cap);
  } else {
    global.__BABYBOX_PENDING_CAPS__ = global.__BABYBOX_PENDING_CAPS__ || [];
    global.__BABYBOX_PENDING_CAPS__.push(cap);
  }
})(window);
