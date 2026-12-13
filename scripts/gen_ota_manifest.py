#!/usr/bin/env python3
"""
生成 www/ota-manifest.json（供 App 端 2 秒差量热更新与家里局域网秒传使用）
- 自动扫描 www/ 下全部网页、游戏脚本、SVG 内容包与样式（严格排除 audio/ 目录与自身，保护 APK 内置 1,450 条离线 MP3）
- 为每个文件计算 SHA-256 与字节大小，平板端只拉取哈希变化的文件，通常仅几十 KB
"""
import hashlib
import json
from datetime import datetime, timezone
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
WWW_DIR = ROOT / "www"
PKG_JSON = ROOT / "package.json"
OUT_FILE = WWW_DIR / "ota-manifest.json"

# 仅当 android-overrides/MainActivity.java 或 Capacitor 原生插件发生改动时才抬高此号
NATIVE_VERSION = "2.8.0"


def sha256_file(path: Path) -> str:
    h = hashlib.sha256()
    with path.open("rb") as f:
        for chunk in iter(lambda: f.read(65536), b""):
            h.update(chunk)
    return h.hexdigest()


def build_manifest() -> dict:
    pkg = json.loads(PKG_JSON.read_text(encoding="utf-8"))
    version = str(pkg.get("version", "1.0.0")).strip()

    files = {}
    total_bytes = 0
    for p in sorted(WWW_DIR.rglob("*")):
        if not p.is_file():
            continue
        rel = p.relative_to(WWW_DIR).as_posix()
        if rel == "ota-manifest.json" or rel.startswith("audio/") or rel.startswith("."):
            continue
        size = p.stat().st_size
        files[rel] = {
            "sha256": sha256_file(p),
            "size": size,
        }
        total_bytes += size

    manifest = {
        "version": version,
        "nativeVersion": NATIVE_VERSION,
        "generatedAt": datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ"),
        "fileCount": len(files),
        "totalBytes": total_bytes,
        "files": files,
    }
    OUT_FILE.write_text(json.dumps(manifest, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    print(f"[ota-manifest] v{version} (native {NATIVE_VERSION}): {len(files)} files, {total_bytes / 1024:.1f} KB -> {OUT_FILE}")
    return manifest


if __name__ == "__main__":
    build_manifest()
