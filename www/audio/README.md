# 离线语音目录（支持爸妈自录音 / 脚本批量生成）

游戏优先播放本目录的 MP3 文件；找不到对应 MP3 时自动回退到安卓原生离线 TTS，无需全部配齐也能运行。

## 一键批量生成温柔中文语音（Mac 本地）

```bash
pip3 install edge-tts
python3 scripts/gen_audio.py
```

- 默认跳过已存在文件，**不会覆盖**爸爸妈妈自己录的 MP3。
- `--mode basic`：仅生成 30 个基础卡片名（`cat.mp3` 等）。
- `--mode full`（默认）：同时生成提问与反馈语音（`find_*.mp3`、`where_*.mp3`、`this_*.mp3`、`done.mp3`）。
- 如需自己录音替换，按 `www/shared/cards.js` 中的卡片 `id` 命名为 `{id}.mp3` 放入本目录即可。
