#!/usr/bin/env python3
from pathlib import Path

manifest = Path("android/app/src/main/AndroidManifest.xml")
if manifest.exists():
    text = manifest.read_text(encoding="utf-8")
    query = '    <queries><intent><action android:name="android.intent.action.TTS_SERVICE" /></intent></queries>\n'
    if "TTS_SERVICE" not in text:
        text = text.replace("</manifest>", query + "</manifest>")
        manifest.write_text(text, encoding="utf-8")
        print("[patch] Added Android 11+ TTS_SERVICE query to AndroidManifest.xml")
