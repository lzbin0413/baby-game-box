#!/usr/bin/env python3
"""
同步版本号（单一真源）：
- 若传入参数（例如 GitHub Release Tag `v1.6.1`），自动同步到 package.json、www/shared/app-config.js 与 android/app/build.gradle
- 否则读取 package.json 中的 version 同步到 app-config.js 与 android/app/build.gradle
"""
import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
PKG_PATH = ROOT / "package.json"
APP_CFG_PATH = ROOT / "www" / "shared" / "app-config.js"
GRADLE_PATH = ROOT / "android" / "app" / "build.gradle"


def parse_semver(ver: str):
    clean = ver.strip().lstrip("vV").split("-")[0]
    m = re.match(r"^(\d+)\.(\d+)\.(\d+)$", clean)
    if not m:
        return None
    major, minor, patch = int(m.group(1)), int(m.group(2)), int(m.group(3))
    code = major * 10000 + minor * 100 + patch
    return f"{major}.{minor}.{patch}", code


def main():
    pkg = json.loads(PKG_PATH.read_text(encoding="utf-8"))
    raw = sys.argv[1] if len(sys.argv) > 1 and sys.argv[1].strip() else pkg.get("version", "1.0.0")
    parsed = parse_semver(raw)
    if not parsed:
        # 非标准版本号（例如分支名），退回 package.json
        parsed = parse_semver(pkg.get("version", "1.0.0"))
        if not parsed:
            raise SystemExit(f"无法解析版本号：{raw}")

    version_name, version_code = parsed

    # 1. Sync package.json
    if pkg.get("version") != version_name:
        pkg["version"] = version_name
        PKG_PATH.write_text(json.dumps(pkg, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")

    # 2. Sync www/shared/app-config.js
    if APP_CFG_PATH.exists():
        cfg = APP_CFG_PATH.read_text(encoding="utf-8")
        cfg = re.sub(r"version:\s*'[^']*'", f"version: '{version_name}'", cfg)
        APP_CFG_PATH.write_text(cfg, encoding="utf-8")

    # 3. Sync android/app/build.gradle (when android project exists)
    if GRADLE_PATH.exists():
        gradle = GRADLE_PATH.read_text(encoding="utf-8")
        gradle = re.sub(r"versionCode\s+\d+", f"versionCode {version_code}", gradle)
        gradle = re.sub(r'versionName\s+"[^"]*"', f'versionName "{version_name}"', gradle)
        GRADLE_PATH.write_text(gradle, encoding="utf-8")
        print(f"[version] Synced Android build.gradle -> versionName={version_name}, versionCode={version_code}")
    else:
        print(f"[version] Synced web/package.json -> version={version_name} (code={version_code})")


if __name__ == "__main__":
    main()
