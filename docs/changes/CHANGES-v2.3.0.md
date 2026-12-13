# v2.3.0 全量汇总升级包说明（单包直达：可直接覆盖 v1.7.1 及之后任意版本）

> 压缩包根目录附带完整设计真源 **`BLUEPRINT-v2.3-万物皆插件与成长路线总图纸.md`**，请移入知识库 `/Volumes/TiPlus/Zway/01-Projects/儿童游戏开发/`（本仓按 `AGENTS.md` 不保留副本）。

## 本次 v2.3.0 核心新增（并已包含 v1.7.2 ~ v2.1.0 全部升级）
1. **大厅「认知年龄档位（2/3/4/5岁）」总控（`www/core/harness.js` + `www/index.html`）**：
   - 以年龄代表认知级别，一键切换自动联动默认开启的内容包、科学护眼限时，以及各游戏的默认张数和进阶玩法，小龄玩透可随时跳级。
2. **拟书化硬件护眼（`android-overrides/MainActivity.java` + `www/plugins/capabilities/cap-paper-eye.js`）**：
   - 原生层新增 `AndroidDisplay` 桥接：利用设备光线传感器（`Sensor.TYPE_LIGHT`）进软件自动调节护眼柔光亮度，请求 60Hz 平稳刷新率减少抖动发热，退出立即恢复平板系统默认设置。
   - 渲染层全局注入暖宣纸柔光与纸质微纹理（支持「宣纸拟书 / 柔和护眼 / 关闭」三档）。
3. **防绕过科学使用管控与本地成长看板（`www/plugins/capabilities/cap-eye-care.js` + `www/index.html`）**：
   - 按 WHO / AAP 建议随年龄自动配置单次与每日限时；冷却截止时间与今日总时长写入 `localStorage`，划掉后台重开依然锁定休息屏，须等待倒计时或由家长长按+口算验证加时。
   - 家长中心内置今日额度进度条、近 7 天使用时长柱状图、各游戏局数与「宝宝最常点错 Top 5 卡片」。
4. **内容包大扩充至 186 张 + 16 组互动反应配方（`www/plugins/packs/`）**：
   - 全部 144 张原有卡片补齐 `clue` 生活用途/特征谜面。
   - 新增 `pack-numbers-10.js`（数字 1~10 具象点卡）、`pack-letters-az.js`（字母 A~Z 趣味启蒙）、`pack-shapes-plus.js`（6 张进阶图形）和 `pack-reactions.js`（16 组日常因果与三原色混色反应）。
5. **《听音找一找》升级为三阶互动学习（`www/games/listen-find/`）**：
   - 支持一阶听名找图、二阶听用途/特征猜谜、三阶卡片互动反应（点击或拖拽道具卡到主角卡触发泼水灭火、浇水开花、动物喂养、三原色融合等特效动画与因果语音）。
6. **包含 v2.0.0 万物皆插件重构与 v2.1.0 03 号「体感小渔夫」**：
   - 一次解压覆盖即可从 `v1.7.1` 直达 `v2.3.0`；不改动 `.github/workflows/build-apk.yml`、`AGENTS.md` 及图标文件。

## 发版命令
```bash
git add .
git commit -m "feat!: v2.3.0 万物皆插件底座、年龄总控、拟书护眼、使用统计、186卡与三阶听音反应"
git push origin main
git tag v2.3.0
git push origin v2.3.0
```
