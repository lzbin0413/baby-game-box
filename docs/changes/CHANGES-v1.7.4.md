# v1.7.4 增量说明（相对 v1.7.3）

- `www/games/flip-card/index.html`：顶部快捷栏新增「按顺序猜 / 自由翻猜 / 听音找图」一键切换（点「🔒 防误触」可随快捷栏一并隐藏）；家长设置同步调整「按顺序猜」为推荐默认项。
- `www/games/flip-card/game.js`：默认玩法改为「按顺序猜（`strict`）」，保留 v5 已有分类/张数/声音偏好；浮标文案由「先猜这张 👇」修正为「猜猜这张 👇」，并清理翻背提示与顺序提醒中残留的“先”字口误。
- `scripts/gen_audio.py`：同步更新 `flip_strict.mp3` 与 `order_1~6.mp3` 语音文案，确保 CI 烘焙的离线中文 MP3 与界面提示一致。
- `package.json` / `www/shared/app-config.js`：版本号升至 `1.7.4`（不触碰工作流、原生代码及图标）。
- 发版方式：解压覆盖本增量包 → `git add . && git commit -m "feat: v1.7.4 默认按顺序猜并开放顶部模式快捷切换" && git push origin main && git tag v1.7.4 && git push origin v1.7.4`。
