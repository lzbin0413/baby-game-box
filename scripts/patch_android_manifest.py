#!/usr/bin/env python3
"""
给 Capacitor 生成的 AndroidManifest.xml 补齐：
1. Android 11+ TTS_SERVICE 查询声明（兜底离线语音）
2. REQUEST_INSTALL_PACKAGES 权限（应用内下载 APK 后拉起安装）
3. UpdateFileProvider 声明（应用内安全传递下载的 APK 给系统安装器）
"""
from pathlib import Path

manifest = Path("android/app/src/main/AndroidManifest.xml")
if not manifest.exists():
    raise SystemExit("AndroidManifest.xml 不存在")

text = manifest.read_text(encoding="utf-8")

perm = '    <uses-permission android:name="android.permission.REQUEST_INSTALL_PACKAGES" />\n'
if "REQUEST_INSTALL_PACKAGES" not in text:
    text = text.replace("<application", perm + "\n    <application", 1)

provider = """        <provider
            android:name="com.babygamebox.app.UpdateFileProvider"
            android:authorities="${applicationId}.updateprovider"
            android:exported="false"
            android:grantUriPermissions="true">
            <meta-data
                android:name="android.support.FILE_PROVIDER_PATHS"
                android:resource="@xml/update_file_paths" />
        </provider>
"""
if "UpdateFileProvider" not in text:
    text = text.replace("</application>", provider + "    </application>", 1)

query = '    <queries><intent><action android:name="android.intent.action.TTS_SERVICE" /></intent></queries>\n'
if "TTS_SERVICE" not in text:
    text = text.replace("</manifest>", query + "</manifest>", 1)

manifest.write_text(text, encoding="utf-8")
print("[patch] Patched AndroidManifest.xml (TTS_SERVICE + REQUEST_INSTALL_PACKAGES + UpdateFileProvider)")
