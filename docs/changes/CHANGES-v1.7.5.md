# v1.7.5 增量说明（相对 v1.7.4）

- `www/games/listen-find/{index.html,style.css,game.js}`：与《宝宝翻翻乐》设计 100% 统一：
  - 统一暖色绘本背景与漂浮光晕、卡片满幅彩底尺寸（支持 2~6 张）、卡片外部下方极小成人辅助字、星光粒子点击反馈与弹跳动画。
  - 统一顶部一键声音开关、快捷分类/张数条与「🔒 防误触」隐藏按钮，家长设置补齐「完整描述语音」与「顶部快捷栏」开关。
  - 与翻翻乐共享同一套 60 张卡片图库（`www/shared/cards.js`）。
- `www/games/flip-card/game.js`：顺手修复 `v1.7.4` 中 `#quickModeRow` 点击事件误写在 `syncQuickControls()` 内导致重复绑定的小问题。
- `package.json` / `www/shared/app-config.js`：版本号升至 `1.7.5`。
- 发版方式：解压覆盖本增量包 → `git add . && git commit -m "style: v1.7.5 统一听音找一找与翻翻乐卡片及界面设计" && git push origin main && git tag v1.7.5 && git push origin v1.7.5`。
