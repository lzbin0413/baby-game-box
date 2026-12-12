# 宝宝游戏盒（Baby Game Box v1.5.0）

面向 2–5 岁幼儿的**纯离线、零广告、防误触**开源亲子启蒙游戏盒。  
架构：**原生零依赖前端 + Capacitor 安卓原生封壳 + GitHub Actions 自动烘焙中文语音并编译 APK**。

## v1.5.0 核心内容

- **60 张原创 SVG 卡片（6 大类）**：动物 12 张、水果美食 12 张、交通工具 10 张、生活自然 10 张、图形 8 张、颜色 8 张，每张均配趣味拟声/短语与右上角 `🔊` 提示。
- **点正面随时读出声音**：无论在认牌阶段、猜牌已翻开状态还是通关结束后，点任意卡片正面都会立刻弹跳、冒星光并读出中文（并修复了移动端快速连点被吞事件及浏览器语音切句吞音问题）。
- **每张卡背面各不相同**：8 套独立花纹与可爱图案卡背（小太阳/小云朵/小树叶/小花朵/小星星/小彩虹/小爱心/小月亮），同轮每张不重样。
- **100% 离线中文语音包自动打包**：GitHub Actions 编译 APK 时自动执行 `scripts/gen_audio.py --engine auto --mode full --require-audio`（微软 `edge-tts` 温柔女声优先，遇限流自动降级 `gTTS`），共烘焙 312 条离线中文 MP3 并写入 `www/audio/manifest.js`，装进平板零依赖必发声。

## 本地预览（电脑 / 局域网）

```bash
cd baby-game-box
# 可选：先在本地烘焙温柔离线 MP3 语音包（不跑也能走浏览器自带中文语音）
pip3 install edge-tts gTTS
python3 scripts/gen_audio.py
# 启动预览
python3 -m http.server 8080 --directory www
```

浏览器打开 `http://localhost:8080`；同 Wi-Fi 下手机/平板访问 `http://电脑IP:8080`。

## 建仓库 & 自动编译含语音包 APK

```bash
cd baby-game-box
git init
git add .
git commit -m "feat: baby game box v1.5.0"
git branch -M main
gh repo create baby-game-box --public --source=. --remote=origin --push
git tag v1.5.0
git push origin v1.5.0
```

等待 GitHub **Actions → Build Android APK** 跑绿（约 3–5 分钟），在 **Releases** 或 **Artifacts** 下载 `baby-game-box.apk` 传到平板安装即可。

## 开源协议

MIT License
