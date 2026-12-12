package com.babygamebox.app;

import android.content.Intent;
import android.content.pm.PackageInfo;
import android.media.AudioAttributes;
import android.media.AudioManager;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.provider.Settings;
import android.speech.tts.TextToSpeech;
import android.view.View;
import android.view.WindowManager;
import android.webkit.JavascriptInterface;
import android.webkit.WebSettings;
import android.webkit.WebView;
import androidx.activity.OnBackPressedCallback;
import androidx.core.content.FileProvider;
import com.getcapacitor.BridgeActivity;
import java.io.BufferedInputStream;
import java.io.File;
import java.io.FileOutputStream;
import java.io.InputStream;
import java.net.HttpURLConnection;
import java.net.URL;
import java.util.Locale;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;
import java.util.concurrent.atomic.AtomicBoolean;
import org.json.JSONObject;

public class MainActivity extends BridgeActivity {
    private TextToSpeech tts;
    private volatile boolean ttsReady = false;

    private final ExecutorService downloadExecutor = Executors.newSingleThreadExecutor();
    private final AtomicBoolean downloading = new AtomicBoolean(false);
    private volatile File pendingInstallApk = null;

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);

        // 音量键直接调节媒体音量，避免调成铃声音量导致游戏听不到声音
        setVolumeControlStream(AudioManager.STREAM_MUSIC);

        // 保持屏幕常亮，避免宝宝思考时黑屏
        getWindow().addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);

        // 初始化安卓原生离线语音引擎（严格校验中文语音包是否真正可用）
        tts = new TextToSpeech(this, status -> {
            if (status == TextToSpeech.SUCCESS && tts != null) {
                Locale[] candidates = new Locale[] {
                    Locale.SIMPLIFIED_CHINESE,
                    Locale.CHINA,
                    Locale.CHINESE,
                    Locale.TRADITIONAL_CHINESE
                };
                boolean supported = false;
                for (Locale loc : candidates) {
                    int res = tts.setLanguage(loc);
                    if (res != TextToSpeech.LANG_MISSING_DATA && res != TextToSpeech.LANG_NOT_SUPPORTED) {
                        supported = true;
                        break;
                    }
                }
                if (supported) {
                    tts.setAudioAttributes(
                        new AudioAttributes.Builder()
                            .setUsage(AudioAttributes.USAGE_MEDIA)
                            .setContentType(AudioAttributes.CONTENT_TYPE_SPEECH)
                            .build()
                    );
                    tts.setSpeechRate(0.92f);
                    tts.setPitch(1.06f);
                    ttsReady = true;
                }
            }
        });

        // 配置 WebView：允许自动播放离线 MP3 与音效，并注入原生 TTS / 自动更新桥接
        if (this.bridge != null && this.bridge.getWebView() != null) {
            WebView webView = this.bridge.getWebView();
            WebSettings settings = webView.getSettings();
            settings.setMediaPlaybackRequiresUserGesture(false);
            webView.addJavascriptInterface(new NativeTTSBridge(), "AndroidTTS");
            webView.addJavascriptInterface(new NativeUpdaterBridge(), "AndroidUpdater");
        }

        // 屏蔽系统返回键误触（防止低龄宝宝侧滑或误点退出游戏）
        getOnBackPressedDispatcher().addCallback(this, new OnBackPressedCallback(true) {
            @Override
            public void handleOnBackPressed() {
                // 吞掉返回事件；家长可通过底部上滑回到桌面或切换应用
            }
        });

        enableImmersiveMode();
    }

    @Override
    public void onResume() {
        super.onResume();
        // 家长从「允许安装未知应用」设置页返回后，自动续装已下载好的 APK
        if (pendingInstallApk != null && pendingInstallApk.exists()) {
            if (Build.VERSION.SDK_INT < Build.VERSION_CODES.O || getPackageManager().canRequestPackageInstalls()) {
                File apk = pendingInstallApk;
                pendingInstallApk = null;
                launchApkInstaller(apk);
            }
        }
    }

    @Override
    public void onWindowFocusChanged(boolean hasFocus) {
        super.onWindowFocusChanged(hasFocus);
        if (hasFocus) {
            enableImmersiveMode();
        }
    }

    @SuppressWarnings("deprecation")
    private void enableImmersiveMode() {
        View decorView = getWindow().getDecorView();
        decorView.setSystemUiVisibility(
            View.SYSTEM_UI_FLAG_IMMERSIVE_STICKY
                | View.SYSTEM_UI_FLAG_LAYOUT_STABLE
                | View.SYSTEM_UI_FLAG_LAYOUT_HIDE_NAVIGATION
                | View.SYSTEM_UI_FLAG_LAYOUT_FULLSCREEN
                | View.SYSTEM_UI_FLAG_HIDE_NAVIGATION
                | View.SYSTEM_UI_FLAG_FULLSCREEN
        );
    }

    private void evalUpdaterJs(String jsCall) {
        runOnUiThread(() -> {
            if (this.bridge != null && this.bridge.getWebView() != null) {
                this.bridge.getWebView().evaluateJavascript(jsCall, null);
            }
        });
    }

    private void launchApkInstaller(File apkFile) {
        runOnUiThread(() -> {
            try {
                Uri apkUri = FileProvider.getUriForFile(
                    MainActivity.this,
                    getPackageName() + ".updateprovider",
                    apkFile
                );
                Intent intent = new Intent(Intent.ACTION_VIEW);
                intent.setDataAndType(apkUri, "application/vnd.android.package-archive");
                intent.addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION | Intent.FLAG_ACTIVITY_NEW_TASK);
                startActivity(intent);
                evalUpdaterJs("window.AppUpdater && window.AppUpdater._onInstallLaunched()");
            } catch (Exception e) {
                String msg = e.getMessage() != null ? e.getMessage() : "拉起安装器失败";
                evalUpdaterJs("window.AppUpdater && window.AppUpdater._onError(" + JSONObject.quote(msg) + ")");
            }
        });
    }

    private HttpURLConnection openWithRedirects(String urlStr, int maxRedirects) throws Exception {
        String currentUrl = urlStr;
        for (int i = 0; i <= maxRedirects; i++) {
            HttpURLConnection conn = (HttpURLConnection) new URL(currentUrl).openConnection();
            conn.setInstanceFollowRedirects(false);
            conn.setConnectTimeout(15000);
            conn.setReadTimeout(30000);
            conn.setRequestProperty("User-Agent", "BabyGameBox-Android-Updater");
            int code = conn.getResponseCode();
            if (code == HttpURLConnection.HTTP_MOVED_PERM
                || code == HttpURLConnection.HTTP_MOVED_TEMP
                || code == HttpURLConnection.HTTP_SEE_OTHER
                || code == 307
                || code == 308) {
                String location = conn.getHeaderField("Location");
                conn.disconnect();
                if (location == null || location.isEmpty()) {
                    throw new Exception("下载重定向地址为空");
                }
                currentUrl = new URL(new URL(currentUrl), location).toString();
                continue;
            }
            if (code >= 200 && code < 300) {
                return conn;
            }
            conn.disconnect();
            throw new Exception("下载失败（HTTP " + code + "）");
        }
        throw new Exception("下载重定向次数过多");
    }

    @Override
    public void onDestroy() {
        ttsReady = false;
        downloadExecutor.shutdownNow();
        if (tts != null) {
            tts.stop();
            tts.shutdown();
            tts = null;
        }
        super.onDestroy();
    }

    public class NativeTTSBridge {
        @JavascriptInterface
        public boolean isAvailable() {
            return ttsReady && tts != null;
        }

        @JavascriptInterface
        public void speak(String text) {
            if (ttsReady && tts != null && text != null && !text.isEmpty()) {
                tts.speak(text, TextToSpeech.QUEUE_FLUSH, null, "baby_tts_" + System.currentTimeMillis());
            }
        }

        @JavascriptInterface
        public void stop() {
            if (tts != null) {
                tts.stop();
            }
        }
    }

    public class NativeUpdaterBridge {
        @JavascriptInterface
        public String getAppVersion() {
            try {
                PackageInfo info = getPackageManager().getPackageInfo(getPackageName(), 0);
                return info.versionName != null ? info.versionName : "";
            } catch (Exception e) {
                return "";
            }
        }

        @JavascriptInterface
        public boolean canInstallApk() {
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
                return getPackageManager().canRequestPackageInstalls();
            }
            return true;
        }

        @JavascriptInterface
        public void openInstallPermissionSettings() {
            runOnUiThread(() -> {
                if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
                    try {
                        Intent intent = new Intent(
                            Settings.ACTION_MANAGE_UNKNOWN_APP_SOURCES,
                            Uri.parse("package:" + getPackageName())
                        );
                        intent.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
                        startActivity(intent);
                    } catch (Exception e) {
                        String msg = e.getMessage() != null ? e.getMessage() : "无法打开权限设置页";
                        evalUpdaterJs("window.AppUpdater && window.AppUpdater._onError(" + JSONObject.quote(msg) + ")");
                    }
                }
            });
        }

        @JavascriptInterface
        public void openInBrowser(String url) {
            if (url == null || url.isEmpty()) return;
            runOnUiThread(() -> {
                try {
                    Intent intent = new Intent(Intent.ACTION_VIEW, Uri.parse(url));
                    intent.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
                    startActivity(intent);
                } catch (Exception ignored) {}
            });
        }

        @JavascriptInterface
        public void downloadAndInstall(String apkUrl) {
            if (apkUrl == null || apkUrl.isEmpty()) {
                evalUpdaterJs("window.AppUpdater && window.AppUpdater._onError('安装包下载地址为空')");
                return;
            }
            if (!downloading.compareAndSet(false, true)) {
                return;
            }

            downloadExecutor.execute(() -> {
                HttpURLConnection conn = null;
                try {
                    evalUpdaterJs("window.AppUpdater && window.AppUpdater._onProgress(0)");
                    File dir = new File(getCacheDir(), "updates");
                    if (!dir.exists()) {
                        dir.mkdirs();
                    }
                    File outFile = new File(dir, "baby-game-box-update.apk");
                    if (outFile.exists()) {
                        outFile.delete();
                    }

                    conn = openWithRedirects(apkUrl, 6);
                    long total = Build.VERSION.SDK_INT >= Build.VERSION_CODES.N ? conn.getContentLengthLong() : conn.getContentLength();
                    long downloaded = 0;
                    int lastPct = -1;
                    long lastEmit = 0;

                    try (InputStream in = new BufferedInputStream(conn.getInputStream());
                         FileOutputStream out = new FileOutputStream(outFile)) {
                        byte[] buf = new byte[16384];
                        int n;
                        while ((n = in.read(buf)) != -1) {
                            out.write(buf, 0, n);
                            downloaded += n;
                            long now = System.currentTimeMillis();
                            if (total > 0) {
                                int pct = (int) Math.min(100, (downloaded * 100L) / total);
                                if (pct != lastPct && (pct == 100 || pct - lastPct >= 2 || now - lastEmit >= 180)) {
                                    lastPct = pct;
                                    lastEmit = now;
                                    evalUpdaterJs("window.AppUpdater && window.AppUpdater._onProgress(" + pct + ")");
                                }
                            } else if (now - lastEmit >= 350) {
                                lastEmit = now;
                                evalUpdaterJs("window.AppUpdater && window.AppUpdater._onProgress(-1)");
                            }
                        }
                        out.flush();
                    }

                    evalUpdaterJs("window.AppUpdater && window.AppUpdater._onProgress(100)");

                    if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O && !getPackageManager().canRequestPackageInstalls()) {
                        pendingInstallApk = outFile;
                        evalUpdaterJs("window.AppUpdater && window.AppUpdater._onNeedPermission()");
                    } else {
                        launchApkInstaller(outFile);
                    }
                } catch (Exception e) {
                    String msg = e.getMessage() != null ? e.getMessage() : "网络下载失败，请尝试浏览器下载";
                    evalUpdaterJs("window.AppUpdater && window.AppUpdater._onError(" + JSONObject.quote(msg) + ")");
                } finally {
                    if (conn != null) {
                        conn.disconnect();
                    }
                    downloading.set(false);
                }
            });
        }
    }
}
