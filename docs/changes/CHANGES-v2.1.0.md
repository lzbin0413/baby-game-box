# v2.1.0 增量说明（相对 v2.0.0）

- **新增能力插件 `www/plugins/capabilities/cap-camera-motion.js`**：
  - 纯离线 96×72 离屏帧差质心追踪引擎，低功耗平滑跟随手部/身体摆动并识别抬手起竿动作，供所有后续体感游戏复用。
  - 专为平板横屏适配 **「顶部居中镜头 / 左侧边框镜头 / 右侧边框镜头」** 三档偏置补偿，并提供 **「🎯 居中校准」** 一键把宝宝舒适挥手区归零为屏幕中心。
  - 无镜头或拒绝授权时静默回退，零崩溃。
- **新增 03 号玩法插件「体感小渔夫」（`www/games/motion-fishing/`）**：
  - 严格按《万物皆插件总图纸 v2.0》接入 `BabyBox.ui.mountGameChrome` 与 `cap-eye-care`，大厅 `www/index.html` 仅新增 2 行插件注册即上线。
  - 8 种原创矢量海底朋友（红金鱼、蓝热带鱼、黄小丑鱼、橙螃蟹、粉章鱼、黄海星、绿海龟、蓝白鲸鱼），含磁吸咬钩、抬手/点屏起竿、5 条满桶通关庆祝、角落镜像小窗与「体感+触屏 / 仅触屏」无缝切换。
- **补齐安卓摄像头权限与离线音频**：
  - `scripts/patch_android_manifest.py`：自动补齐 `CAMERA` 权限与非强制硬件特性声明（`required="false"`），确保安卓 WebView 可正常拉起前置镜头。
  - `www/shared/sound-engine.js`：新增水花飞溅 `playSplash()` 与咬钩提示 `playBite()` 合成音效。
  - `scripts/gen_audio.py`：新增 11 条钓鱼离线中文提示音（总计 745 条 MP3，CI 自动烘焙）。
- **`package.json` / `www/shared/app-config.js`**：版本号升至 `2.1.0`。
- 发版方式：解压覆盖本增量包（基于 `v2.0.0`）→ `git add . && git commit -m "feat: v2.1.0 新增摄像头体感能力插件与03号体感小渔夫" && git push origin main && git tag v2.1.0 && git push origin v2.1.0`。
