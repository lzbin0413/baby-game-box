package com.babygamebox.app;

import android.content.Context;
import android.content.Intent;
import android.content.SharedPreferences;
import android.content.pm.PackageInfo;
import android.content.res.AssetManager;
import android.hardware.Sensor;
import android.hardware.SensorEvent;
import android.hardware.SensorEventListener;
import android.hardware.SensorManager;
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
import java.io.FileInputStream;
import java.io.FileOutputStream;
import java.io.InputStream;
import java.net.HttpURLConnection;
import java.net.URL;
import java.security.MessageDigest;
import java.util.ArrayList;
import java.util.List;
import java.util.Locale;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;
import java.util.concurrent.Future;
import java.util.concurrent.atomic.AtomicBoolean;
import java.util.concurrent.atomic.AtomicInteger;
import org.json.JSONArray;
import org.json.JSONObject;

public class MainActivity extends BridgeActivity implements SensorEventListener {
    private TextToSpeech tts;
    private volatile boolean ttsReady = false;

    private final ExecutorService downloadExecutor = Executors.newSingleThreadExecutor();
    private final AtomicBoolean downloading = new AtomicBoolean(false);
    private volatile File pendingInstallApk = null;
    private volatile String activeDownloadVersion = "";
    private volatile int activeDownloadPct = 0;
    private volatile long activeDownloadedBytes = 0L;
    private volatile long activeTotalBytes = -1L;
    private volatile int activeSpeedKbps = 0;

    // 2秒差量 Web OTA 热更新引擎（无需重装 APK，且带防变砖启动看门狗自动回滚）
    private static final String OTA_PREFS_NAME = "babybox_ota_v1";
    private final AtomicBoolean otaUpdating = new AtomicBoolean(false);

    // 拟书护眼硬件显示控制（环境光自动柔光亮度 + 60Hz 平稳刷新率，退出即恢复系统默认）
    private SensorManager sensorManager;
    private Sensor lightSensor;
    private volatile boolean displayAutoBrightness = true;
    private volatile float displayManualBrightness = 0.42f;
    private volatile boolean displayLock60Hz = true;
    private volatile float lastAmbientLux = -1f;
    private volatile float appliedBrightness = -1f;
    private long lastLuxApplyMs = 0L;

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);

        // 音量键直接调节媒体音量，避免调成铃声音量导致游戏听不到声音
        setVolumeControlStream(AudioManager.STREAM_MUSIC);

        // 保持屏幕常亮，避免宝宝思考时黑屏
        getWindow().addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);

        // 初始化环境光传感器（无需敏感权限，部分平板无光感时自动降级柔和定值亮度）
        try {
            sensorManager = (SensorManager) getSystemService(Context.SENSOR_SERVICE);
            if (sensorManager != null) {
                lightSensor = sensorManager.getDefaultSensor(Sensor.TYPE_LIGHT);
            }
        } catch (Exception ignored) {}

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

        // 配置 WebView：允许自动播放离线 MP3 与音效，并注入原生 TTS / 自动更新 / 护眼显示桥接
        if (this.bridge != null && this.bridge.getWebView() != null) {
            WebView webView = this.bridge.getWebView();
            WebSettings settings = webView.getSettings();
            settings.setMediaPlaybackRequiresUserGesture(false);
            webView.addJavascriptInterface(new NativeTTSBridge(), "AndroidTTS");
            webView.addJavascriptInterface(new NativeUpdaterBridge(), "AndroidUpdater");
            webView.addJavascriptInterface(new NativeDisplayBridge(), "AndroidDisplay");
        }

        // 屏蔽系统返回键误触（防止低龄宝宝侧滑或误点退出游戏）
        getOnBackPressedDispatcher().addCallback(this, new OnBackPressedCallback(true) {
            @Override
            public void handleOnBackPressed() {
                // 吞掉返回事件；家长可通过底部上滑回到桌面或切换应用
            }
        });

        maybeActivateWebOtaOnBoot();
        enableImmersiveMode();
        applyWindowDisplayParams();
    }

    @Override
    public void onResume() {
        super.onResume();
        registerLightSensorIfNeeded();
        applyWindowDisplayParams();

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
    public void onPause() {
        unregisterLightSensor();
        super.onPause();
    }

    private void registerLightSensorIfNeeded() {
        if (displayAutoBrightness && sensorManager != null && lightSensor != null) {
            try {
                sensorManager.registerListener(this, lightSensor, SensorManager.SENSOR_DELAY_NORMAL);
            } catch (Exception ignored) {}
        }
    }

    private void unregisterLightSensor() {
        if (sensorManager != null) {
            try {
                sensorManager.unregisterListener(this);
            } catch (Exception ignored) {}
        }
    }

    /**
     * 将环境光强(Lux)平滑映射为适合幼儿护眼阅读的窗口亮度 [0.22, 0.68]
     */
    private float luxToComfortBrightness(float lux) {
        if (lux < 0f) return 0.42f;
        if (lux <= 15f) return 0.24f;
        if (lux <= 80f) return 0.34f;
        if (lux <= 250f) return 0.44f;
        if (lux <= 600f) return 0.54f;
        if (lux <= 1500f) return 0.62f;
        return 0.68f;
    }

    @Override
    public void onSensorChanged(SensorEvent event) {
        if (event == null || event.sensor == null || event.sensor.getType() != Sensor.TYPE_LIGHT) return;
        if (event.values == null || event.values.length == 0) return;

        float lux = event.values[0];
        lastAmbientLux = lux;
        if (!displayAutoBrightness) return;

        long now = System.currentTimeMillis();
        if (now - lastLuxApplyMs < 1500L) return;

        float target = luxToComfortBrightness(lux);
        if (appliedBrightness < 0f || Math.abs(target - appliedBrightness) >= 0.04f) {
            lastLuxApplyMs = now;
            appliedBrightness = target;
            applyWindowDisplayParams();
        }
    }

    @Override
    public void onAccuracyChanged(Sensor sensor, int accuracy) {
        // 无需处理
    }

    private void applyWindowDisplayParams() {
        runOnUiThread(() -> {
            try {
                WindowManager.LayoutParams lp = getWindow().getAttributes();
                if (displayAutoBrightness) {
                    float b = appliedBrightness > 0f ? appliedBrightness : luxToComfortBrightness(lastAmbientLux);
                    lp.screenBrightness = Math.max(0.18f, Math.min(0.75f, b));
                } else if (displayManualBrightness > 0f) {
                    lp.screenBrightness = Math.max(0.18f, Math.min(0.85f, displayManualBrightness));
                } else {
                    lp.screenBrightness = WindowManager.LayoutParams.BRIGHTNESS_OVERRIDE_NONE;
                }

                // Android 6.0+ 请求平稳 60Hz 刷新率（减少高刷动态变频抖动并降低发热）
                if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.M) {
                    lp.preferredRefreshRate = displayLock60Hz ? 60.0f : 0.0f;
                }
                getWindow().setAttributes(lp);
            } catch (Exception ignored) {}
        });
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

    private HttpURLConnection openWithRedirects(String urlStr, int maxRedirects, long rangeStart) throws Exception {
        String currentUrl = urlStr;
        for (int i = 0; i <= maxRedirects; i++) {
            HttpURLConnection conn = (HttpURLConnection) new URL(currentUrl).openConnection();
            conn.setInstanceFollowRedirects(false);
            conn.setConnectTimeout(10000);
            conn.setReadTimeout(15000);
            conn.setRequestProperty("User-Agent", "BabyGameBox-Android-Updater");
            conn.setRequestProperty("Accept-Encoding", "identity");
            if (rangeStart > 0L) {
                conn.setRequestProperty("Range", "bytes=" + rangeStart + "-");
            }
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
            if ((code >= 200 && code < 300) || code == 416) {
                return conn;
            }
            conn.disconnect();
            throw new Exception("下载失败（HTTP " + code + "）");
        }
        throw new Exception("下载重定向次数过多");
    }

    private long parseTotalFromContentRange(String contentRange) {
        if (contentRange == null || contentRange.isEmpty()) return -1L;
        int slash = contentRange.lastIndexOf('/');
        if (slash < 0 || slash + 1 >= contentRange.length()) return -1L;
        String tail = contentRange.substring(slash + 1).trim();
        if ("*".equals(tail)) return -1L;
        try {
            return Long.parseLong(tail);
        } catch (Exception ignored) {
            return -1L;
        }
    }

    private void cleanupOldUpdateFiles(File dir, String keepPrefix) {
        File[] files = dir.listFiles();
        if (files == null) return;
        for (File f : files) {
            if (f != null && f.isFile() && !f.getName().startsWith(keepPrefix)) {
                try { f.delete(); } catch (Exception ignored) {}
            }
        }
    }

    private String getInstalledApkVersion() {
        try {
            PackageInfo info = getPackageManager().getPackageInfo(getPackageName(), 0);
            return info.versionName != null ? info.versionName : "";
        } catch (Exception e) {
            return "";
        }
    }

    private File getOtaActiveDir() {
        return new File(new File(getFilesDir(), "ota_www"), "active");
    }

    private void deleteRecursive(File target) {
        if (target == null || !target.exists()) return;
        if (target.isDirectory()) {
            File[] children = target.listFiles();
            if (children != null) {
                for (File c : children) {
                    deleteRecursive(c);
                }
            }
        }
        try { target.delete(); } catch (Exception ignored) {}
    }

    private void copyAssetTree(AssetManager am, String assetPath, File outTarget) throws Exception {
        String[] children = am.list(assetPath);
        if (children != null && children.length > 0) {
            if (!outTarget.exists() && !outTarget.mkdirs()) {
                throw new Exception("无法创建热更新目录：" + outTarget.getName());
            }
            for (String child : children) {
                String childAsset = assetPath.isEmpty() ? child : (assetPath + "/" + child);
                copyAssetTree(am, childAsset, new File(outTarget, child));
            }
        } else {
            File parent = outTarget.getParentFile();
            if (parent != null && !parent.exists()) {
                parent.mkdirs();
            }
            try (InputStream in = am.open(assetPath);
                 FileOutputStream out = new FileOutputStream(outTarget)) {
                byte[] buf = new byte[32768];
                int n;
                while ((n = in.read(buf)) != -1) {
                    out.write(buf, 0, n);
                }
                out.flush();
            }
        }
    }

    private String computeSha256(File file) {
        if (file == null || !file.exists() || !file.isFile()) return "";
        try (InputStream in = new BufferedInputStream(new FileInputStream(file), 32768)) {
            MessageDigest md = MessageDigest.getInstance("SHA-256");
            byte[] buf = new byte[32768];
            int n;
            while ((n = in.read(buf)) != -1) {
                md.update(buf, 0, n);
            }
            byte[] digest = md.digest();
            StringBuilder sb = new StringBuilder(digest.length * 2);
            for (byte b : digest) {
                sb.append(String.format("%02x", b & 0xff));
            }
            return sb.toString();
        } catch (Exception e) {
            return "";
        }
    }

    private void maybeActivateWebOtaOnBoot() {
        try {
            SharedPreferences sp = getSharedPreferences(OTA_PREFS_NAME, MODE_PRIVATE);
            String otaVer = sp.getString("ota_version", "");
            String seededApkVer = sp.getString("apk_version", "");
            String curApkVer = getInstalledApkVersion();
            File activeDir = getOtaActiveDir();

            // 若用户安装了新版 APK，自动清理旧版热更新缓存，避免旧文件覆盖新 APK
            if (!seededApkVer.isEmpty() && !seededApkVer.equals(curApkVer)) {
                deleteRecursive(activeDir);
                sp.edit().clear().apply();
                return;
            }

            if (otaVer.isEmpty()) return;

            File indexFile = new File(activeDir, "index.html");
            int unconfirmed = sp.getInt("boot_unconfirmed", 0);
            if (!indexFile.exists() || indexFile.length() < 500L || unconfirmed >= 2) {
                // 启动自检失败 2 次自动回滚至内置 APK，确保永不变砖
                deleteRecursive(activeDir);
                sp.edit().clear().apply();
                return;
            }

            sp.edit().putInt("boot_unconfirmed", unconfirmed + 1).apply();
            if (this.bridge != null) {
                this.bridge.setServerBasePath(activeDir.getAbsolutePath());
            }
        } catch (Exception ignored) {}
    }

    @Override
    public void onDestroy() {
        unregisterLightSensor();
        ttsReady = false;
        downloadExecutor.shutdownNow();
        if (tts != null) {
            tts.stop();
            tts.shutdown();
            tts = null;
        }
        super.onDestroy();
    }

    public class NativeDisplayBridge {
        @JavascriptInterface
        public boolean isAvailable() {
            return true;
        }

        @JavascriptInterface
        public void setEyeCare(boolean autoBrightness, float manualBrightness, boolean lock60Hz) {
            displayAutoBrightness = autoBrightness;
            displayManualBrightness = manualBrightness;
            displayLock60Hz = lock60Hz;
            if (autoBrightness) {
                registerLightSensorIfNeeded();
            } else {
                unregisterLightSensor();
            }
            applyWindowDisplayParams();
        }

        @JavascriptInterface
        public void restoreSystemDefaults() {
            displayAutoBrightness = false;
            displayManualBrightness = -1f;
            displayLock60Hz = false;
            unregisterLightSensor();
            applyWindowDisplayParams();
        }

        @JavascriptInterface
        public float getAmbientLux() {
            return lastAmbientLux;
        }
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
        public String getOtaVersion() {
            try {
                SharedPreferences sp = getSharedPreferences(OTA_PREFS_NAME, MODE_PRIVATE);
                String seededApk = sp.getString("apk_version", "");
                if (!seededApk.equals(getInstalledApkVersion())) return "";
                File indexFile = new File(getOtaActiveDir(), "index.html");
                if (!indexFile.exists()) return "";
                return sp.getString("ota_version", "");
            } catch (Exception e) {
                return "";
            }
        }

        @JavascriptInterface
        public void confirmOtaBootOk() {
            try {
                SharedPreferences sp = getSharedPreferences(OTA_PREFS_NAME, MODE_PRIVATE);
                if (sp.getInt("boot_unconfirmed", 0) > 0) {
                    sp.edit().putInt("boot_unconfirmed", 0).apply();
                }
            } catch (Exception ignored) {}
        }

        @JavascriptInterface
        public boolean isOtaSupported() {
            return true;
        }

        @JavascriptInterface
        public void resetWebOta() {
            try {
                deleteRecursive(getOtaActiveDir());
                getSharedPreferences(OTA_PREFS_NAME, MODE_PRIVATE).edit().clear().apply();
                runOnUiThread(() -> {
                    if (MainActivity.this.bridge != null) {
                        MainActivity.this.bridge.setServerAssetPath("public");
                    }
                });
            } catch (Exception ignored) {}
        }

        @JavascriptInterface
        public void applyWebOta(String baseUrl, String targetVersion, String filesJson) {
            if (baseUrl == null || baseUrl.isEmpty() || filesJson == null || filesJson.isEmpty()) {
                evalUpdaterJs("window.AppUpdater && window.AppUpdater._onOtaError('热更新参数为空')");
                return;
            }
            if (!otaUpdating.compareAndSet(false, true)) {
                return;
            }

            final String cleanBase = baseUrl.endsWith("/") ? baseUrl : (baseUrl + "/");
            downloadExecutor.execute(() -> {
                ExecutorService pool = Executors.newFixedThreadPool(4);
                try {
                    SharedPreferences sp = getSharedPreferences(OTA_PREFS_NAME, MODE_PRIVATE);
                    String curApkVer = getInstalledApkVersion();
                    File activeDir = getOtaActiveDir();

                    // 首次热更新时，将 APK 内置 public（含全部离线 MP3 语音）本地秒级拷贝一次，之后仅差量覆写
                    if (!new File(activeDir, "index.html").exists() || !curApkVer.equals(sp.getString("apk_version", ""))) {
                        evalUpdaterJs("window.AppUpdater && window.AppUpdater._onOtaProgress(0, 1, '首次准备离线加速空间…')");
                        deleteRecursive(activeDir);
                        copyAssetTree(getAssets(), "public", activeDir);
                        sp.edit().putString("apk_version", curApkVer).apply();
                    }

                    JSONArray arr = new JSONArray(filesJson);
                    List<JSONObject> toDownload = new ArrayList<>();
                    for (int i = 0; i < arr.length(); i++) {
                        JSONObject item = arr.getJSONObject(i);
                        String relPath = item.optString("path", "").trim();
                        String expectedSha = item.optString("sha256", "").trim();
                        if (relPath.isEmpty() || relPath.contains("..") || relPath.startsWith("/") || relPath.startsWith("audio/")) {
                            continue;
                        }
                        File localFile = new File(activeDir, relPath);
                        if (!expectedSha.isEmpty() && localFile.exists()) {
                            String curSha = computeSha256(localFile);
                            if (expectedSha.equalsIgnoreCase(curSha)) {
                                continue; // 哈希完全一致，零流量跳过！
                            }
                        }
                        toDownload.add(item);
                    }

                    final int totalNeed = toDownload.size();
                    if (totalNeed == 0) {
                        sp.edit()
                            .putString("apk_version", curApkVer)
                            .putString("ota_version", targetVersion != null ? targetVersion : "")
                            .putInt("boot_unconfirmed", 0)
                            .apply();
                        evalUpdaterJs("window.AppUpdater && window.AppUpdater._onOtaDone(" + JSONObject.quote(targetVersion) + ", 0)");
                        runOnUiThread(() -> {
                            if (MainActivity.this.bridge != null) {
                                MainActivity.this.bridge.setServerBasePath(activeDir.getAbsolutePath());
                            }
                        });
                        return;
                    }

                    evalUpdaterJs("window.AppUpdater && window.AppUpdater._onOtaProgress(0, " + totalNeed + ", '发现 " + totalNeed + " 个变动文件，正在4线程并发拉取…')");
                    final AtomicInteger doneCount = new AtomicInteger(0);
                    List<Future<?>> futures = new ArrayList<>();

                    for (JSONObject item : toDownload) {
                        final String relPath = item.getString("path");
                        final String expectedSha = item.optString("sha256", "");
                        futures.add(pool.submit(() -> {
                            HttpURLConnection conn = null;
                            File dst = new File(activeDir, relPath);
                            File tmp = new File(dst.getParentFile(), dst.getName() + ".ota_tmp");
                            try {
                                File parent = dst.getParentFile();
                                if (parent != null && !parent.exists()) parent.mkdirs();

                                String fileUrl = cleanBase + relPath + "?v=" + System.currentTimeMillis();
                                conn = openWithRedirects(fileUrl, 4, 0L);
                                try (InputStream in = new BufferedInputStream(conn.getInputStream(), 32768);
                                     FileOutputStream out = new FileOutputStream(tmp)) {
                                    byte[] buf = new byte[32768];
                                    int n;
                                    while ((n = in.read(buf)) != -1) {
                                        out.write(buf, 0, n);
                                    }
                                    out.flush();
                                }

                                if (tmp.length() <= 0L) {
                                    throw new Exception("空文件：" + relPath);
                                }
                                if (!expectedSha.isEmpty()) {
                                    String gotSha = computeSha256(tmp);
                                    if (!expectedSha.equalsIgnoreCase(gotSha)) {
                                        throw new Exception("文件校验失败：" + relPath);
                                    }
                                }
                                if (dst.exists()) dst.delete();
                                if (!tmp.renameTo(dst)) {
                                    throw new Exception("文件写入失败：" + relPath);
                                }

                                int finished = doneCount.incrementAndGet();
                                evalUpdaterJs(
                                    "window.AppUpdater && window.AppUpdater._onOtaProgress("
                                        + finished + ", " + totalNeed + ", "
                                        + JSONObject.quote("差量同步：" + finished + " / " + totalNeed) + ")"
                                );
                            } catch (Exception ex) {
                                if (tmp.exists()) {
                                    try { tmp.delete(); } catch (Exception ignored) {}
                                }
                                throw new RuntimeException(ex.getMessage() != null ? ex.getMessage() : ("拉取失败：" + relPath), ex);
                            } finally {
                                if (conn != null) conn.disconnect();
                            }
                        }));
                    }

                    for (Future<?> fut : futures) {
                        fut.get();
                    }

                    sp.edit()
                        .putString("apk_version", curApkVer)
                        .putString("ota_version", targetVersion != null ? targetVersion : "")
                        .putInt("boot_unconfirmed", 0)
                        .apply();

                    evalUpdaterJs("window.AppUpdater && window.AppUpdater._onOtaDone(" + JSONObject.quote(targetVersion) + ", " + totalNeed + ")");
                    runOnUiThread(() -> {
                        if (MainActivity.this.bridge != null) {
                            MainActivity.this.bridge.setServerBasePath(activeDir.getAbsolutePath());
                        }
                    });
                } catch (Exception e) {
                    Throwable cause = e.getCause() != null ? e.getCause() : e;
                    String msg = cause.getMessage() != null ? cause.getMessage() : "热更新同步失败";
                    evalUpdaterJs("window.AppUpdater && window.AppUpdater._onOtaError(" + JSONObject.quote(msg) + ")");
                } finally {
                    pool.shutdownNow();
                    otaUpdating.set(false);
                }
            });
        }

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
        public boolean isDownloading() {
            return downloading.get();
        }

        @JavascriptInterface
        public String getDownloadStatusJson() {
            try {
                JSONObject obj = new JSONObject();
                obj.put("downloading", downloading.get());
                obj.put("version", activeDownloadVersion);
                obj.put("pct", activeDownloadPct);
                obj.put("downloaded", activeDownloadedBytes);
                obj.put("total", activeTotalBytes);
                obj.put("speedKbps", activeSpeedKbps);
                return obj.toString();
            } catch (Exception e) {
                return "{}";
            }
        }

        @JavascriptInterface
        public void downloadAndInstall(String apkUrl) {
            downloadAndInstallVersion(apkUrl, "latest");
        }

        @JavascriptInterface
        public void downloadAndInstallVersion(String apkUrl, String versionTag) {
            if (apkUrl == null || apkUrl.isEmpty()) {
                evalUpdaterJs("window.AppUpdater && window.AppUpdater._onError('安装包下载地址为空')");
                return;
            }
            if (!downloading.compareAndSet(false, true)) {
                // 已在下载中：直接回推当前实时进度，绝不打断或重头再来
                evalUpdaterJs(
                    "window.AppUpdater && window.AppUpdater._onProgress("
                        + activeDownloadPct + "," + activeDownloadedBytes + ","
                        + activeTotalBytes + "," + activeSpeedKbps + ")"
                );
                return;
            }

            final String safeVer = (versionTag != null && !versionTag.trim().isEmpty())
                ? versionTag.trim().replaceAll("[^0-9A-Za-z._-]", "_")
                : "latest";
            activeDownloadVersion = safeVer;

            downloadExecutor.execute(() -> {
                HttpURLConnection conn = null;
                try {
                    File dir = new File(getCacheDir(), "updates");
                    if (!dir.exists()) {
                        dir.mkdirs();
                    }
                    String baseName = "baby-game-box-" + safeVer;
                    cleanupOldUpdateFiles(dir, baseName);

                    File finalApk = new File(dir, baseName + ".apk");
                    File partFile = new File(dir, baseName + ".apk.part");

                    // 若目标版本已完整下载在本地缓存，直接秒拉起安装（零等待）
                    if (finalApk.exists() && finalApk.length() > 100_000L) {
                        activeDownloadPct = 100;
                        activeDownloadedBytes = finalApk.length();
                        activeTotalBytes = finalApk.length();
                        activeSpeedKbps = 0;
                        evalUpdaterJs(
                            "window.AppUpdater && window.AppUpdater._onProgress(100,"
                                + activeDownloadedBytes + "," + activeTotalBytes + ",0)"
                        );
                        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O && !getPackageManager().canRequestPackageInstalls()) {
                            pendingInstallApk = finalApk;
                            evalUpdaterJs("window.AppUpdater && window.AppUpdater._onNeedPermission()");
                        } else {
                            launchApkInstaller(finalApk);
                        }
                        return;
                    }

                    long existingBytes = partFile.exists() ? partFile.length() : 0L;
                    conn = openWithRedirects(apkUrl, 6, existingBytes);
                    int code = conn.getResponseCode();

                    // 若断点超出文件大小（416），清理坏缓存并重新从 0 请求
                    if (code == 416) {
                        conn.disconnect();
                        if (partFile.exists()) partFile.delete();
                        existingBytes = 0L;
                        conn = openWithRedirects(apkUrl, 6, 0L);
                        code = conn.getResponseCode();
                    }

                    boolean appendMode = (code == HttpURLConnection.HTTP_PARTIAL && existingBytes > 0L);
                    if (!appendMode && existingBytes > 0L) {
                        // 当前节点不支持 Range，清空重写
                        if (partFile.exists()) partFile.delete();
                        existingBytes = 0L;
                    }

                    long contentLen = Build.VERSION.SDK_INT >= Build.VERSION_CODES.N
                        ? conn.getContentLengthLong()
                        : conn.getContentLength();
                    long total = -1L;
                    if (appendMode) {
                        total = parseTotalFromContentRange(conn.getHeaderField("Content-Range"));
                        if (total <= 0L && contentLen > 0L) {
                            total = existingBytes + contentLen;
                        }
                    } else if (contentLen > 0L) {
                        total = contentLen;
                    }

                    long downloaded = existingBytes;
                    activeDownloadedBytes = downloaded;
                    activeTotalBytes = total;
                    activeDownloadPct = total > 0L ? (int) Math.min(99, (downloaded * 100L) / total) : 0;
                    activeSpeedKbps = 0;
                    evalUpdaterJs(
                        "window.AppUpdater && window.AppUpdater._onProgress("
                            + activeDownloadPct + "," + downloaded + "," + total + ",0)"
                    );

                    int lastPct = activeDownloadPct;
                    long lastEmit = System.currentTimeMillis();
                    long speedWindowStart = lastEmit;
                    long speedWindowBytes = 0L;
                    int slowSeconds = 0;

                    try (InputStream in = new BufferedInputStream(conn.getInputStream(), 65536);
                         FileOutputStream out = new FileOutputStream(partFile, appendMode)) {
                        byte[] buf = new byte[65536];
                        int n;
                        while ((n = in.read(buf)) != -1) {
                            out.write(buf, 0, n);
                            downloaded += n;
                            speedWindowBytes += n;
                            long now = System.currentTimeMillis();

                            long winElapsed = now - speedWindowStart;
                            if (winElapsed >= 1000L) {
                                int kbps = (int) ((speedWindowBytes * 1000L) / (winElapsed * 1024L));
                                activeSpeedKbps = kbps;
                                if (kbps < 12) {
                                    slowSeconds += (int) Math.max(1L, winElapsed / 1000L);
                                } else {
                                    slowSeconds = 0;
                                }
                                speedWindowStart = now;
                                speedWindowBytes = 0L;
                                // 连续 10 秒龟速 (<12 KB/s) 自动中断切换更快镜像（已下内容保留在 .part 断点续传）
                                if (slowSeconds >= 10) {
                                    out.flush();
                                    throw new Exception("当前节点过慢（<12KB/s），正在切换更快节点续传");
                                }
                            }

                            activeDownloadedBytes = downloaded;
                            activeTotalBytes = total;
                            if (total > 0L) {
                                int pct = (int) Math.min(100, (downloaded * 100L) / total);
                                activeDownloadPct = pct;
                                if (pct != lastPct && (pct == 100 || pct - lastPct >= 1 || now - lastEmit >= 250L)) {
                                    lastPct = pct;
                                    lastEmit = now;
                                    evalUpdaterJs(
                                        "window.AppUpdater && window.AppUpdater._onProgress("
                                            + pct + "," + downloaded + "," + total + "," + activeSpeedKbps + ")"
                                    );
                                }
                            } else if (now - lastEmit >= 350L) {
                                lastEmit = now;
                                evalUpdaterJs(
                                    "window.AppUpdater && window.AppUpdater._onProgress(-1,"
                                        + downloaded + ",-1," + activeSpeedKbps + ")"
                                );
                            }
                        }
                        out.flush();
                    }

                    if (total > 0L && downloaded < total) {
                        // 下载未完中断：保留 .part 供下个节点断点续传
                        throw new Exception("连接提前中断，正在断点续传");
                    }

                    if (finalApk.exists()) {
                        finalApk.delete();
                    }
                    if (!partFile.renameTo(finalApk)) {
                        throw new Exception("安装包保存失败");
                    }

                    activeDownloadPct = 100;
                    activeDownloadedBytes = finalApk.length();
                    activeTotalBytes = finalApk.length();
                    evalUpdaterJs(
                        "window.AppUpdater && window.AppUpdater._onProgress(100,"
                            + activeDownloadedBytes + "," + activeTotalBytes + "," + activeSpeedKbps + ")"
                    );

                    if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O && !getPackageManager().canRequestPackageInstalls()) {
                        pendingInstallApk = finalApk;
                        evalUpdaterJs("window.AppUpdater && window.AppUpdater._onNeedPermission()");
                    } else {
                        launchApkInstaller(finalApk);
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
