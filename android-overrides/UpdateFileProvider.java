package com.babygamebox.app;

import androidx.core.content.FileProvider;

/**
 * 独立 FileProvider 子类，专用于应用内自动更新安装 APK，避免与 Capacitor 默认 FileProvider 冲突
 */
public class UpdateFileProvider extends FileProvider {
}
