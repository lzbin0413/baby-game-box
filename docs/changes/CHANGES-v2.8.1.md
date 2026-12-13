# v2.8.1 增量说明（商业级消费端 App 体验净化 · 相对 v2.8.0）

- **家长中心与更新弹窗 100% 消费级净化（`www/index.html` + `www/shared/updater.js`）**：
  - 彻底移除「国内加速镜像」「自定义前缀」「局域网 IP 秒传」「浏览器下载」「微内核挂载数」等极客/开发者元素，页面只保留家长关心的 6 项核心管理（年龄段、首页玩法、护眼显示、限时成长记录、词库管理、语音播报）。
  - 更新交互精简为「发现新版本 → 立即更新」一键直达：网页内容走后台静默差量热更（2 秒自动刷新），原生更新走后台断点续传，全程无任何技术黑话。
- **商业化平滑切换预留（`www/shared/app-config.js`）**：
  - 预留 `otaBaseUrl` 与 `apkBaseUrl` 两个标准配置位：当前 0 成本阶段后台自动静默竞速高速 CDN；商业化上线时只需填入自有国内 OSS / COS / R2 域名，App 端无需改一行代码即可彻底脱离 GitHub，实现全网毫秒级满速更新。
- **应用商店合规恢复纯 HTTPS（`scripts/patch_android_manifest.py`）**：
  - 移除局域网所需的明文 HTTP 放行配置（`usesCleartextTraffic`），确保安卓 APK 符合华为/小米/OPPO/vivo 等国内应用商店安全审核规范。

## 发版命令（基于 v2.8.0 解压覆盖）
```bash
git rm -f scripts/lan_update_server.py 2>/dev/null || true
git add .
git commit -m "refactor: v2.8.1 商业级App体验净化（移除极客局域网与镜像UI，预留商业CDN/OSS无缝切口）"
git push origin main
git tag v2.8.1
git push origin v2.8.1
```
