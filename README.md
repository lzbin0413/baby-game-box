# 宝宝游戏盒（Baby Game Box v1.6.0）

面向 2–5 岁幼儿的**纯离线、零广告、防误触**开源亲子启蒙游戏盒。  
仓库地址：`https://github.com/lzbin0413/baby-game-box`

## v1.6.0 新增：每次打开自动检查更新

- **后台静默检测（离线零打扰）**：每次打开游戏大厅自动检测 `lzbin0413/baby-game-box` 最新 GitHub Release；断网或无法直连时静默跳过，绝不弹窗打扰宝宝。
- **防宝宝误触的更新入口**：检测到新版本后，大厅右上角会出现 `⬆️ vX.X.X` 提示按钮（需**家长长按 1.2 秒**才会打开更新弹窗），也可长按「🔒 家长说明」随时手动点击「检查更新」。
- **应用内一键下载并拉起安装**：安卓 APK 内置原生下载器（支持自动跟随 GitHub 重定向、显示下载进度、引导开启「允许安装未知应用」权限并在返回后自动续装），同时提供「浏览器下载」兜底。
- **版本号自动同步**：打 `vX.Y.Z` 标签推送时，CI 会自动将版本号同步到 `package.json`、`www/shared/app-config.js` 和安卓 `versionName` / `versionCode`。

> **重要提示（实现无卸载直接覆盖更新）**：若未配置签名密钥，GitHub Actions 每次编 Debug APK 会生成随机签名，安卓会提示签名冲突需先卸载旧版。只需按下方步骤一次性配置 4 个签名 Secret，以后即可在平板内直接覆盖安装更新。

## 一次性配置固定签名（强烈推荐，支持直接覆盖更新）

在 Mac 终端生成一次密钥（妥善本地保存，勿提交进仓库）：

```bash
keytool -genkey -v -keystore release.keystore -alias babygamebox -keyalg RSA -keysize 2048 -validity 10000
base64 -i release.keystore | pbcopy
```

打开仓库 **Settings → Secrets and variables → Actions → New repository secret**，添加 4 个变量：
- `ANDROID_KEYSTORE_BASE64`（刚复制的 Base64）
- `ANDROID_KEYSTORE_PASSWORD`
- `ANDROID_KEY_ALIAS`（`babygamebox`）
- `ANDROID_KEY_PASSWORD`

## 推送更新并发布新版本（触发平板自动更新）

```bash
cd baby-game-box
git add .
git commit -m "feat: baby game box v1.6.0 自动检查更新"
git push origin main
git tag v1.6.0
git push origin v1.6.0
```

以后每次发新版本，只需把 tag 递增（如 `git tag v1.6.1 && git push origin v1.6.1`），CI 跑完自动发布 Release，平板下次打开就会提示升级。

## 本地预览

```bash
cd baby-game-box
python3 -m http.server 8080 --directory www
```

## 开源协议

MIT License
