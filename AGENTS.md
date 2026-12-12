# AGENTS.md
开工前先读：
1. 开发规范 `/Volumes/TiPlus/Zway/01-Projects/00-开发设计规范.md`
2. 图纸（设计真源）在 `/Volumes/TiPlus/Zway/01-Projects/儿童游戏开发/`（项目页、设计页），本仓不放副本。

本仓要点：
- 纯离线前端 `www/` + Capacitor 6.1.2 安卓壳；构建只走 `.github/workflows/build-apk.yml`（推 main 出 Artifacts，打 `v*` 标签出 Release `baby-game-box.apk`）。
- 发版：升 `package.json` version → commit → 打 `vX.Y.Z` 标签推送，其余（语音烘焙、版本号同步、签名）全自动；APK 挂 Releases，不进 git。
- 签名密钥在私有仓 `lzbin0413/baby-game-box-signing`，本仓与知识库都不放。
