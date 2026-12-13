# v1.7.2 增量说明（相对 v1.7.1）

- `www/shared/updater.js`：新增国内加速镜像开关（默认开启，可切换直连）、3 个内置加速节点自动顺次重试与自定义加速前缀支持；检查更新在 GitHub API 不可达时自动回退镜像读取最新版本。
- `www/index.html`：在家长说明弹窗内新增「🚀 国内加速镜像」开关与自定义前缀保存入口；更新弹窗展示当前下载通道与节点状态。
- `package.json` / `www/shared/app-config.js`：版本号升至 `1.7.2`（不改动 `.github/workflows/build-apk.yml` 及任何原生/图标文件）。
- 发版方式：解压覆盖本增量包 → `git add . && git commit -m "feat: v1.7.2 更新增加国内加速镜像开关" && git push origin main && git tag v1.7.2 && git push origin v1.7.2`。
