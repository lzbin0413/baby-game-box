# 宝宝游戏盒（Baby Game Box）

面向 2–5 岁幼儿的**纯离线、零广告、防误触**开源亲子启蒙游戏盒。  
架构：**原生零依赖前端 + Capacitor 安卓原生封壳 + GitHub Actions 自动编译 APK**（无需安装 Android Studio）。

## 目录全貌

```text
baby-game-box/
├── .github/workflows/build-apk.yml  # 推送自动编译 APK；打 v* 标签自动发 Release
├── android-overrides/
│   ├── MainActivity.java            # 屏幕常亮、沉浸全屏、防返回键误触、原生离线 TTS 桥接
│   └── res/                         # 正式版自适应 App 图标与横竖屏启动图
├── assets/                          # 1024px 图标与 2732px 启动图源文件
├── scripts/
│   └── gen_audio.py                 # Mac 本地一键批量生成温柔中文语音 MP3
├── www/
│   ├── index.html                   # 游戏盒大厅
│   ├── shared/                      # 公共模块：防误触外壳、三级音频引擎、30张SVG共享图库、彩带
│   ├── audio/                       # 离线 MP3 语音包目录（支持脚本生成或爸妈自录音）
│   └── games/
│       ├── registry.js              # 游戏注册表（新增游戏只需加一项）
│       ├── listen-find/             # 01 听音找一找（零记忆门槛纯点击，2~6张，含颜色/动物/水果/图形/交通）
│       └── flip-card/               # 02 宝宝翻翻乐（2张起步、换色防串场、听音找藏图/自由/顺序三模式）
├── capacitor.config.json
├── package.json
└── LICENSE (MIT)
```

## 快速上手（本地预览 / 局域网试玩）

```bash
cd baby-game-box
python3 -m http.server 8080 --directory www
```

浏览器打开 `http://localhost:8080`；同一 Wi-Fi 下手机/平板访问 `http://电脑IP:8080` 即可体验。

## 可选步骤：一键生成温柔中文语音包（强烈推荐）

在推送 GitHub 打包前运行一次，即可将 30 张卡片及提问/反馈语音打包进 APK，彻底摆脱不同平板离线 TTS 音色生硬的问题：

```bash
pip3 install edge-tts
python3 scripts/gen_audio.py
```

- 默认保留已有文件，可随时用爸妈自录 `{id}.mp3` 覆盖任意词条。
- 纯离线兜底：`python3 scripts/gen_audio.py --engine say`（仅 macOS）。

## 建仓库 & 自动编译安卓 APK

### 方式 A：使用 GitHub CLI（推荐给自动化 Agent / 命令行）

```bash
cd baby-game-box
git init
git add .
git commit -m "feat: baby game box v1.3.0"
git branch -M main
gh repo create baby-game-box --public --source=. --remote=origin --push
git tag v1.3.0
git push origin v1.3.0
```

### 方式 B：手动在 GitHub 新建空仓库后推送

```bash
cd baby-game-box
git init
git add .
git commit -m "feat: baby game box v1.3.0"
git branch -M main
git remote add origin https://github.com/你的用户名/baby-game-box.git
git push -u origin main
git tag v1.3.0
git push origin v1.3.0
```

推送后等待 GitHub **Actions → Build Android APK** 跑完（约 3–5 分钟）：
- 普通推送：在 Actions 页面底部 **Artifacts** 下载 `baby-game-box-apk`。
- 带 `v*` 标签推送：直接在仓库右侧 **Releases** 页面下载 `baby-game-box.apk`。

## 可选：配置正式版 APK 签名

默认未配置签名时会自动编出可直接安装的 Debug APK。如需正式 Release 签名，在本地生成一次密钥并填入仓库 **Settings → Secrets and variables → Actions**：

```bash
keytool -genkey -v -keystore release.keystore -alias babygamebox -keyalg RSA -keysize 2048 -validity 10000
base64 -i release.keystore | pbcopy
```

依次添加 4 个 Secret：
- `ANDROID_KEYSTORE_BASE64`（上一步复制的 Base64 内容）
- `ANDROID_KEYSTORE_PASSWORD`
- `ANDROID_KEY_ALIAS`（如 `babygamebox`）
- `ANDROID_KEY_PASSWORD`

配置完成后，工作流会自动切换为签名版 `assembleRelease` 编译。

## 如何新增第 3 个及更多小游戏

1. 在 `www/games/<游戏目录>/` 放入 `index.html`、`style.css`、`game.js`，引入 `../../shared/base.css`、`toddler-guard.js`、`sound-engine.js`（可选 `cards.js`、`confetti.js`）。
2. 在 `www/games/registry.js` 的 `GAME_REGISTRY` 数组中追加一条配置即可自动在大厅生效。

## 开源协议

MIT License
