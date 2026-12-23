package com.segel.app;

import android.annotation.SuppressLint;
import android.app.Activity;
import android.app.AlertDialog;
import android.app.AlarmManager;
import android.app.NotificationChannel;
import android.app.NotificationManager;
import android.app.PendingIntent;
import android.content.Context;
import android.content.DialogInterface;
import android.content.Intent;
import android.content.SharedPreferences;
import android.graphics.Color;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.provider.Settings;
import android.view.ViewGroup;
import android.webkit.JavascriptInterface;
import android.webkit.JsResult;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebSettings;
import android.webkit.WebChromeClient;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.Toast;
import org.json.JSONArray;
import org.json.JSONObject;
import java.io.IOException;
import java.io.InputStream;
import java.util.HashMap;

public class MainActivity extends Activity {
    private static final String HOST = "hessba.local";
    private static final String BASE = "https://" + HOST + "/";
    public static final String CHANNEL_ID = "lessons";
    public static final String PREFS = "hesabti";
    public static final String KEY_SCHEDULE = "schedule";
    private WebView web;

    @SuppressLint("SetJavaScriptEnabled")
    @Override
    protected void onCreate(Bundle state) {
        super.onCreate(state);
        createChannel();
        WeeklyBackup.ensure(this);

        web = new WebView(this);
        web.setLayoutParams(new ViewGroup.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.MATCH_PARENT));
        web.setBackgroundColor(Color.parseColor("#F3F4F8"));

        WebSettings s = web.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setDatabaseEnabled(true);
        s.setAllowFileAccess(false);
        s.setAllowContentAccess(false);
        s.setSupportZoom(false);
        s.setBuiltInZoomControls(false);
        s.setTextZoom(100);

        web.addJavascriptInterface(new Bridge(), "SegelAndroid");

        // Without this, alert()/confirm() inside the WebView show nothing and confirm() just
        // returns false. The app uses its own confirm sheet now; this is the safety net.
        web.setWebChromeClient(new WebChromeClient() {
            @Override
            public boolean onJsAlert(WebView view, String url, String message, final JsResult result) {
                new AlertDialog.Builder(MainActivity.this)
                    .setMessage(message)
                    .setPositiveButton("حسناً", new DialogInterface.OnClickListener() {
                        public void onClick(DialogInterface d, int w) { result.confirm(); }
                    })
                    .setOnCancelListener(new DialogInterface.OnCancelListener() {
                        public void onCancel(DialogInterface d) { result.cancel(); }
                    })
                    .show();
                return true;
            }

            @Override
            public boolean onJsConfirm(WebView view, String url, String message, final JsResult result) {
                new AlertDialog.Builder(MainActivity.this)
                    .setMessage(message)
                    .setPositiveButton("موافق", new DialogInterface.OnClickListener() {
                        public void onClick(DialogInterface d, int w) { result.confirm(); }
                    })
                    .setNegativeButton("إلغاء", new DialogInterface.OnClickListener() {
                        public void onClick(DialogInterface d, int w) { result.cancel(); }
                    })
                    .setOnCancelListener(new DialogInterface.OnCancelListener() {
                        public void onCancel(DialogInterface d) { result.cancel(); }
                    })
                    .show();
                return true;
            }
        });

        web.setWebViewClient(new WebViewClient() {
            /** App pages stay in the WebView; any other link (WhatsApp, tel, mail, web) leaves the app. */
            @Override
            public boolean shouldOverrideUrlLoading(WebView view, WebResourceRequest req) {
                return handleUrl(req.getUrl() == null ? "" : req.getUrl().toString());
            }

            @Override
            public boolean shouldOverrideUrlLoading(WebView view, String url) {
                return handleUrl(url);
            }

            @Override
            public WebResourceResponse shouldInterceptRequest(WebView view, WebResourceRequest req) {
                String url = req.getUrl().toString();
                if (url.startsWith(BASE)) {
                    String path = url.substring(BASE.length());
                    int q = path.indexOf('?');
                    if (q >= 0) path = path.substring(0, q);
                    if (path.isEmpty()) path = "index.html";
                    try {
                        InputStream in = getAssets().open(path);
                        HashMap<String, String> h = new HashMap<String, String>();
                        h.put("Cache-Control", "no-store");
                        return new WebResourceResponse(mimeOf(path), "utf-8", 200, "OK", h, in);
                    } catch (IOException e) {
                        return new WebResourceResponse("text/plain", "utf-8", 404, "Not Found", new HashMap<String, String>(), null);
                    }
                }
                return null;
            }
        });

        setContentView(web);
        if (state != null) web.restoreState(state);
        else web.loadUrl(BASE + "index.html");
    }

    private void createChannel() {
        if (Build.VERSION.SDK_INT >= 26) {
            NotificationManager nm = (NotificationManager) getSystemService(Context.NOTIFICATION_SERVICE);
            NotificationChannel ch = new NotificationChannel(CHANNEL_ID, "تنبيهات الحصص", NotificationManager.IMPORTANCE_HIGH);
            ch.setDescription("تنبيه قبل الحصة وفي معادها");
            ch.enableVibration(true);
            nm.createNotificationChannel(ch);
        }
    }

    public class Bridge {
        @JavascriptInterface
        public void setSchedule(String json) {
            SharedPreferences sp = getSharedPreferences(PREFS, MODE_PRIVATE);
            sp.edit().putString(KEY_SCHEDULE, json == null ? "[]" : json).apply();
            AlarmScheduler.applyAll(MainActivity.this, json);
        }

        @JavascriptInterface
        public void notifyNow(String title, String body) {
            AlarmScheduler.post(MainActivity.this, title, body, (int) (System.currentTimeMillis() & 0xFFFFFF));
        }

        @JavascriptInterface
        public void requestNotifPermission() {
            runOnUiThread(new Runnable() {
                public void run() {
                    if (Build.VERSION.SDK_INT >= 33) {
                        requestPermissions(new String[]{"android.permission.POST_NOTIFICATIONS"}, 71);
                    }
                    if (Build.VERSION.SDK_INT >= 31) {
                        AlarmManager am = (AlarmManager) getSystemService(Context.ALARM_SERVICE);
                        if (!am.canScheduleExactAlarms()) {
                            try {
                                Intent i = new Intent(Settings.ACTION_REQUEST_SCHEDULE_EXACT_ALARM, Uri.parse("package:" + getPackageName()));
                                startActivity(i);
                            } catch (Exception ignored) { }
                        }
                    }
                }
            });
        }

        @JavascriptInterface
        public String platform() {
            return "android";
        }

        /** Opens WhatsApp itself (never the WebView). Number is already normalised by the web layer. */
        @JavascriptInterface
        public boolean openWhatsApp(String phone, String text) {
            final String p = phone == null ? "" : phone;
            final String t = text == null ? "" : text;
            runOnUiThread(new Runnable() {
                public void run() {
                    if (!launchWhatsApp(p, t)) toast("مش لاقي تطبيق واتساب على الجهاز");
                }
            });
            return true;
        }

        /** Any other outside link: phone dialer, mail, or a real browser. */
        @JavascriptInterface
        public void openUrl(String url) {
            final String u = url == null ? "" : url;
            runOnUiThread(new Runnable() {
                public void run() { openExternally(u); }
            });
        }

        /** The web layer pushes its data here on every save, so a weekly alarm can back it up with the app closed. */
        @JavascriptInterface
        public void syncData(String json) {
            WeeklyBackup.saveMirror(MainActivity.this, json);
        }

        @JavascriptInterface
        public String backupNow() {
            String name = WeeklyBackup.runBackup(MainActivity.this);
            return name == null ? "" : name;
        }

        @JavascriptInterface
        public String listBackups() {
            return BackupStore.list(MainActivity.this).toString();
        }

        @JavascriptInterface
        public String readBackup(String uriOrPath) {
            return BackupStore.read(MainActivity.this, uriOrPath);
        }

        @JavascriptInterface
        public long lastBackupTime() {
            return WeeklyBackup.lastBackup(MainActivity.this);
        }

        @JavascriptInterface
        public String backupFolder() {
            return "Documents/" + BackupStore.FOLDER;
        }
    }

    /** true = the URL was taken over (it must not load in the WebView). */
    private boolean handleUrl(String url) {
        if (url == null || url.isEmpty()) return false;
        if (url.startsWith(BASE) || url.startsWith("about:") || url.startsWith("javascript:")) return false;
        openExternally(url);
        return true;
    }

    /** Hands a link to the app that owns it: WhatsApp, the dialer, mail, or the browser. */
    private void openExternally(String url) {
        if (url == null || url.isEmpty()) return;
        try {
            Uri uri = Uri.parse(url);
            String scheme = uri.getScheme() == null ? "" : uri.getScheme().toLowerCase();
            String host = uri.getHost() == null ? "" : uri.getHost().toLowerCase();
            if ((scheme.equals("http") || scheme.equals("https")) && isWhatsAppHost(host)) {
                if (launchWhatsApp(phoneFromWa(uri), textFromWa(uri))) return;
            }
            Intent i = new Intent(Intent.ACTION_VIEW, uri);
            i.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
            startActivity(i);
        } catch (Exception e) {
            toast("مش لاقي تطبيق يفتح اللينك ده");
        }
    }

    private static boolean isWhatsAppHost(String host) {
        return host.equals("wa.me") || host.endsWith(".wa.me") || host.equals("api.whatsapp.com");
    }

    /** wa.me/201234567890 -> the number. */
    private static String phoneFromWa(Uri uri) {
        String q = uri.getQueryParameter("phone");
        if (q != null && !q.isEmpty()) return q;
        String path = uri.getPath();
        if (path == null) return "";
        String p = path.replace("/", "");
        int slash = p.indexOf('/');
        if (slash > 0) p = p.substring(0, slash);
        return p;
    }

    private static String textFromWa(Uri uri) {
        String t = uri.getQueryParameter("text");
        return t == null ? "" : t;
    }

    /**
     * Opens WhatsApp with the chat ready: the app's own package first (normal then Business),
     * then any app that answers whatsapp://, then the web link in a real browser.
     */
    private boolean launchWhatsApp(String phone, String text) {
        String p = Wa.normalize(phone);
        String t = text == null ? "" : text;
        Uri wa = Uri.parse(Wa.uri(p, t));
        String[] pkgs = { "com.whatsapp", "com.whatsapp.w4b" };
        for (String pkg : pkgs) {
            try {
                Intent i = new Intent(Intent.ACTION_VIEW, wa);
                i.setPackage(pkg);
                i.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
                startActivity(i);
                return true;
            } catch (Exception ignored) { }
        }
        try {
            Intent i = new Intent(Intent.ACTION_VIEW, wa);
            i.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
            startActivity(i);
            return true;
        } catch (Exception ignored) { }
        try {
            String web = "https://wa.me/" + p + (t.isEmpty() ? "" : "?text=" + Uri.encode(t));
            Intent i = new Intent(Intent.ACTION_VIEW, Uri.parse(web));
            i.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
            startActivity(i);
            return true;
        } catch (Exception ignored) { }
        return false;
    }

    private void toast(final String msg) {
        runOnUiThread(new Runnable() {
            public void run() {
                Toast.makeText(MainActivity.this, msg, Toast.LENGTH_LONG).show();
            }
        });
    }

    private static String mimeOf(String path) {
        String p = path.toLowerCase();
        if (p.endsWith(".html")) return "text/html";
        if (p.endsWith(".js")) return "application/javascript";
        if (p.endsWith(".css")) return "text/css";
        if (p.endsWith(".png")) return "image/png";
        if (p.endsWith(".json") || p.endsWith(".webmanifest")) return "application/manifest+json";
        if (p.endsWith(".svg")) return "image/svg+xml";
        return "application/octet-stream";
    }

    @Override
    public void onBackPressed() {
        web.evaluateJavascript("(function(){var h=location.hash;if(h&&h.indexOf('#/')===0&&h!=='#/home'){location.hash='#/home';return '1';}return '0';})()", value -> {
            if (value == null || value.indexOf("1") < 0) {
                if (web.canGoBack()) web.goBack(); else finish();
            }
        });
    }

    @Override
    protected void onSaveInstanceState(Bundle out) {
        super.onSaveInstanceState(out);
        web.saveState(out);
    }
}
