# v2.0.0 架构重构与汇总增量说明（可直接覆盖 v1.7.1 及之后任意版本）

> 压缩包根目录附带设计总图纸 **`BLUEPRINT-v2.0-万物皆插件总图纸.md`**，请移入知识库 `/Volumes/TiPlus/Zway/01-Projects/儿童游戏开发/` 作为设计真源（本仓按 `AGENTS.md` 不保留副本）。

## 一、底层重构：万物皆插件（BabyBox Harness v2.0）
- **微内核与统一外壳**：新增 `www/core/harness.js`（插件注册中心、事件总线、命名空间存储、Open Core 商业授权切口 `entitlement`、统一游戏外壳 SDK `BabyBox.ui.mountGameChrome`）与 `www/core/game-shell.css`，彻底消除两款游戏之间重复粘贴的顶栏/弹窗/防误触代码。
- **内容包插件化**：将 144 张卡片拆分为 `www/plugins/packs/pack-basic-daily.js`（3岁日常基础包 115 张，默认开启）与 `www/plugins/packs/pack-advanced-nature.js`（自然万物探索包 29 张，默认关闭、家长一键启停）；`scripts/gen_audio.py` 自动扫描全部内容包生成 734 条离线中文 MP3。
- **语音包插件化**：新增 `www/plugins/voices/voice-default.js` 与 `sound-engine.js` 多级回退机制，支持内置离线女声与「爸妈自录音」无缝切换。
- **能力插件化**：新增 `www/plugins/capabilities/cap-eye-care.js`（护眼定时休息提醒，自动覆盖所有游戏）与 `cap-entitlement.js`（为未来 Open Core 收费扩展包预留零侵入切口）。
- **玩法插件清单化**：`flip-card` 与 `listen-find` 各自独立 `manifest.js` 自注册，重写 `game.js` 仅留纯玩法逻辑。

## 二、汇总并保留 v1.7.2 ~ v1.9.1 全部产品升级（相对 v1.7.1 一次覆盖到位）
- 应用内更新新增国内加速镜像开关、多节点顺次重试与自定义前缀（`www/shared/updater.js` + `www/index.html`）。
- 卡片正面极简满幅彩底重做（去白框、去序号、去喇叭、文字移至卡片外正下方极小提示字），《翻翻乐》与《听音找一找》100% 视觉统一。
- 《宝宝翻翻乐》默认切回「按顺序猜」、顶部快捷栏开放模式切换，新增「👀 移动盯牌（上下分轨弧线换位 + 3 档速度 + 优先听音考刚动过的卡）」。
- 彻底修复《听音找一找》话没念完就跳下一关的 Bug（`SoundEngine.speak` 精准 `onEnd` 回调串联）。
- 不改动 `.github/workflows/build-apk.yml`、`AGENTS.md`、`android-overrides/` 及图标文件。

## 发版命令
```bash
git add .
git commit -m "feat!: v2.0.0 万物皆插件架构重构与全功能升级"
git push origin main
git tag v2.0.0
git push origin v2.0.0
```
