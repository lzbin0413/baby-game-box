// 由 scripts/sync_version.py 自动同步，与 package.json 版本保持一致
// 商业化部署时，只需填入自有国内对象存储/CDN（阿里云 OSS / 腾讯云 COS / Cloudflare R2）地址即可彻底脱离 GitHub：
//   otaBaseUrl: 'https://cdn.example.com/baby-game-box/www/',
//   apkBaseUrl: 'https://cdn.example.com/baby-game-box/releases/'
window.APP_CONFIG = {
  version: '2.9.6',
  otaBaseUrl: 'https://entitlement.ruchengedu.ggff.net/ota/',
  apkBaseUrl: '',
  // 完整版激活码核销服务（Cloudflare Workers），已部署
  entitlementUrl: 'https://entitlement.ruchengedu.ggff.net',
  repo: 'lzbin0413/baby-game-box',
  apkAssetName: 'baby-game-box.apk'
};
