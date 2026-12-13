# v2.9.2 → v2.9.5 增量说明（彬哥侧同步包，全文件覆盖式）

本包为 GitHub main (2dc9212, v2.9.5) 全量源码快照，直接覆盖合并即可。
APK 已在 GitHub Releases（baby-game-box.apk），网盘不传 APK。

## 本轮三条主线

### 1. Open Core 激活码锁版切口（v2.9.3，机制已建好、当前停用）
- 11 款游戏 manifest 加 `tier: 'free' | 'pro'` 字段；`www/shared/cards.js` 过滤 pro，家长中心「🔑 完整版激活」输码解锁。
- 新增 `www/plugins/capabilities/cap-entitlement.js`（provider `activation-v1`）：POST {code, deviceId} 到 `APP_CONFIG.entitlementUrl`（Cloudflare Workers），一次性核销，同设备幂等、跨设备拒绝。
- 核销服务：Cloudflare Worker `bgb-entitlement` + KV，域名 `https://entitlement.ruchengedu.ggff.net`（workers.dev 国内被 SNI 阻断）。代码与 30 个激活码（activation-codes-001.csv，已用 1 个自测）在私有仓 baby-game-box-signing，密钥不外传。
- **当前状态（彬哥指示）：商业化搁置，v2.9.5 全部 tier=free 对朋友全解锁；切回 pro 重发即可启动商业化。**

### 2. 重大构建隐患修复（v2.9.4）：www/plugins → www/modules
- **Capacitor 6.1.2 的 Cordova 兼容层（node_modules/@capacitor/cli/dist/cordova.js removePluginFiles()）每次 cap sync 都把 webDir 下的 plugins/ 整目录删掉**——v1.8.2 起所有 APK 都没打包插件（卡片包/能力插件全靠装机后热更悄悄补发，断网首装必坏、OTA manifest 却声称有这些文件）。
- 修复：目录改名 www/plugins → www/modules（capabilities/packs/voices 三个子目录原样），同步更新 index.html 引用、scripts/gen_audio.py PACKS_DIR；ota-manifest 由 gen_ota_manifest.py 自动重生成。以后禁止在 www/ 下建 plugins/ 目录。

### 3. 仓库与发版策略（v2.9.5）
- 仓库公开；发版只走 GitHub Releases，旧 Release/Tag 已全部删除，当前只留 v2.9.5（朋友版全解锁）。
- 已装 v2.9.2 的设备会静默热更到 v2.9.5 内容（nativeVersion 2.8.0 未变，走 OTA 不用重装）。
- 发版流程不变：升 package.json version → tag vX.Y.Z → CI 自动烘焙语音/签名/出 APK。

## 其余
- app-config.js：version 2.9.5 + entitlementUrl 已填正式域名。
- 语音包 1450 mp3 烘焙机制、热更引擎、消费级净化均无变化。
