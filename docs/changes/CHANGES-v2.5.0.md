# v2.5.0 增量说明（相对 v2.4.0）

- **新增 06 号国风玩法插件「五音小乐师」（`www/games/pentatonic-music/`）**：
  - 宫商角徵羽纯五声音阶（任意组合皆和谐不刺耳），Web Audio 纯离线实时合成 **编钟 / 古筝 / 木鱼** 三种民乐音色（零新增音频体积）。
  - 支持 **自由弹奏**（内置《茉莉花》五音示范）与 **听音仿敲**（2/3/4 拍声光序列，练听觉工作记忆与节奏感）。
- **新增 07 号国风玩法插件「皮影找影子」（`www/games/shadow-puppet/`）**：
  - 100% 复用共享 186 张内容包 SVG，传统发光皮影戏台幕布支持点选与拖拽双操作。
  - **一阶 · 皮影找真身**：幕布投射清晰黑影轮廓，选对后亮灯揭晓彩色真身；**二阶 · 双拼小木匠**：将大图切为左右两半（带剪影底槽），把缺失的右半片拼合还原，锻炼空间辨别与整体建构。
- **底座增量**：`www/shared/sound-engine.js` 新增 `playPentatonicNote()`；`www/core/harness.js`、`www/index.html` 与 `scripts/gen_audio.py`（总计 1,191 条离线 MP3）同步更新至 `2.5.0`。

## 发版命令（基于 v2.4.0 解压覆盖）
```bash
git add .
git commit -m "feat: v2.5.0 新增国风06号五音小乐师与07号皮影找影子"
git push origin main
git tag v2.5.0
git push origin v2.5.0
```
