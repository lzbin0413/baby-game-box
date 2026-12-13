# v1.7.3 增量说明（相对 v1.7.2）

- **卡片正面极简满幅重做（`www/games/flip-card/` 与 `www/games/listen-find/` 同步优化）**：
  1. 去掉正面白色底框，卡片专属柔和背景色直接铺满整张卡面，SVG 图形大幅放大占据主体。
  2. 取消正面左上角序号标识。
  3. 取消正面右上角多余喇叭图标。
  4. 移除卡片正面内部的全部文字与标签，改为在每张卡片正下方外部显示极小、低对比度的成人辅助提示字（翻背时自动隐藏防剧透）。
- `package.json` / `www/shared/app-config.js`：版本号升至 `1.7.3`（不触碰工作流、原生代码及图标）。
- 发版方式：解压覆盖本增量包 → `git add . && git commit -m "style: v1.7.3 卡片正面满幅去杂优化" && git push origin main && git tag v1.7.3 && git push origin v1.7.3`。
