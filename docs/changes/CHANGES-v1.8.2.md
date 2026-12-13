# v1.8.2 增量说明（相对 v1.8.1）

- **彻底修复《听音找一找》切关抢语音 Bug（同步优化《宝宝翻翻乐》）**：
  - `www/shared/sound-engine.js`：升级至 v2.2，为 `SoundEngine.speak()` 增加精准 `onEnd` 播报完成回调（MP3 监听 `ended`、Web Speech 监听 `onend`、原生 TTS 自动按字数估算并配安全防卡超时）。
  - `www/games/listen-find/game.js`：答对后必须等整句语音彻底念完且满足最短庆祝动画时间，再停顿 650ms 才切下一关；点错提示也等说完再重问，彻底不截断声音。
  - `www/games/flip-card/game.js`：「听音找藏图」答对/点错、最后一张翻完庆祝以及「逐张读一遍」同步改用语音结束回调串联，绝不抢拍。
- **去掉五行筛选，回归原 6 大分类 + 基础/进阶分层（共 144 张卡片）**：
  - `www/shared/cards.js`：移除 `wuxing` 维度；保留原 6 大日常分类（动物 / 果蔬 / 交通 / 图形 / 颜色 / 生活），筛选出 29 张偏难的自然/器物/图形卡片归为 `level: 'advanced'`（进阶），同时为 3 岁日常基础词库再新增 24 张高频生活卡片（小乌龟、长颈鹿、小蜜蜂、小企鹅、小狮子、小螃蟹、大菠萝、小面包、荷包蛋、牛奶盒、大包子、紫茄子、救护车、大卡车、直升机、滑板车、红色长方形、小牙刷、小鞋子、小帽子、小书包、小床、小椅子、小衣服），基础词库达 115 张、总计 144 张。
  - `www/games/flip-card/index.html` & `www/games/listen-find/index.html`：取消「按五行筛选」，家长设置改为「词库难度：基础（3岁日常，默认）/ 含进阶 / 仅进阶」。
- `scripts/gen_audio.py`：自动解析全部 144 张卡片（共 732 条离线中文 MP3）。
- `package.json` / `www/shared/app-config.js`：版本号升至 `1.8.2`。
- 发版方式：解压覆盖本增量包 → `git add . && git commit -m "fix: v1.8.2 修听音找一找抢音并重整144张基础/进阶词库" && git push origin main && git tag v1.8.2 && git push origin v1.8.2`。
