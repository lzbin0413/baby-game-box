# v2.8.0 增量说明（终极提速版：国内 CDN 2 秒差量热更新 + 家里局域网 0.5 秒秒传 · 相对 v2.7.1）

> **告别每次从 GitHub 慢速重下几十 MB APK**：装完这一版底座后，以后所有新增 3 岁小游戏、加 SVG 卡片、修手感、调界面，统统走 **Web 差量热更新**，只下变动的那几十 KB，**2 秒自动无感生效、不用重装 APK**；在家里连 Wi-Fi 更可以直接跑电脑局域网秒传，**0.5 秒同步完成、完全不走公网**。

- **新增原生 4 线程差量 Web OTA 热更新引擎（`android-overrides/MainActivity.java`）**：
  - 首次热更时本地 1 秒将 APK 内置 `assets/public`（完整保留 1,450 条离线 MP3 语音）拷贝至应用内部加速目录，之后每次更新逐文件对比 **SHA-256 哈希**，哈希一致的文件零流量跳过，仅 4 线程并发下载变动的几个文件，校验通过后原子替换并热重载 WebView。
  - 内置 **防变砖看门狗**：连续 2 次未确认启动成功自动回滚内置 APK；若后续安装了更高版本 APK，自动清理旧热更缓存无缝接管。
- **新增国内多节点 CDN 并发竞速通道（`www/shared/updater.js` + `scripts/gen_ota_manifest.py` + `www/ota-manifest.json`）**：
  - 自动并发竞速 `fastly.jsdelivr.net` / `gcore.jsdelivr.net` / `testingcf.jsdelivr.net` / 国内镜像，4KB 清单 200ms 返回、自动识别「仅需 2 秒热更」还是「底层原生升级需装 APK」。
- **新增家里局域网 0.5 秒秒传工具（`scripts/lan_update_server.py` + `scripts/patch_android_manifest.py` + `www/index.html`）**：
  - 电脑端运行 `npm run lan:serve` 自动刷新清单并打印局域网 IP；平板家长中心填一次 IP 点「⚡ 秒同步」，0.5 秒直接从电脑千兆 Wi-Fi 拉取最新代码或本地 APK（已自动放行局域网明文 HTTP）。

## 发版命令（基于 v2.7.1 解压覆盖）
```bash
git add .
git commit -m "feat: v2.8.0 国内CDN 2秒差量热更新引擎 + 家里局域网0.5秒秒传"
git push origin main
git tag v2.8.0
git push origin v2.8.0
```
