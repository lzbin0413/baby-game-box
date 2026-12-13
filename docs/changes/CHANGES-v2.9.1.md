# v2.9.1 热修复说明（修复大厅顶部三张卡片卡住与无法上下滑动 · 支持 2 秒热更新）

- **修复大厅顶部 3 个游戏被截断卡住（`www/index.html`）**：
  - 根因：`.games-stage` 原使用 `align-items: center` 且缺少 `min-height: 0`，当游戏超过一屏高度时，顶部第一排 3 个卡片溢出到负滚动区无法划出。
  - 修复：改为 `flex-direction: column; justify-content: flex-start; min-height: 0;` + `.games-grid { margin: auto 0; }`，少于一屏时依然居中，超出一屏时严格从顶部完整滚动。
- **修复平板端大厅无法上下滑动与防误点**：
  - 为 `.games-stage`、`.games-grid`、`.game-tile` 显式放行 `touch-action: pan-y` 与 `-webkit-overflow-scrolling: touch`，并拦截单指 `touchmove` 防止全局防误触脚本误杀滚动，同时在滑动超过 10px 时抑制误点进入游戏。

## 发版命令（基于 v2.9.0 解压覆盖）
```bash
git add .
git commit -m "fix: v2.9.1 修复大厅顶部三张卡片截断卡住与无法上下滑动问题"
git push origin main
git tag v2.9.1
git push origin v2.9.1
```
