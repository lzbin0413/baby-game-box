# v1.8.1 增量说明（相对 v1.8.0）

- **`www/games/flip-card/{index.html,game.js}` & `www/games/listen-find/{index.html,game.js}`**：
  - 在「⚙️ 家长设置」弹窗中新增可选 **「按五行筛选（不限 / 木 / 火 / 土 / 金 / 水）」** 维度，实时显示当前匹配卡片张数，方便按同气自然物陪宝宝做联想启蒙。
  - 支持与场景分类组合筛选；若某分类与五行交集不足以发满当前张数，会自动回退为「混合 + 所选五行」或重置五行，绝不出现空牌局。
  - 开启五行筛选后，右上角「⚙️ 设置」按钮自动显示当前维度（如 `⚙️ 木`），方便家长一眼识别当前状态，宝宝主界面保持零干扰。
- **`package.json` / `www/shared/app-config.js`**：版本号升至 `1.8.1`（不触碰图库、音频脚本、构建工作流、原生代码及图标）。
- 发版方式：解压覆盖本增量包 → `git add . && git commit -m "feat: v1.8.1 家长设置新增按五行筛选维度" && git push origin main && git tag v1.8.1 && git push origin v1.8.1`。
