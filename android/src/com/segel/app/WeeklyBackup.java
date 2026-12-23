package com.segel.app;

import android.app.AlarmManager;
import android.app.PendingIntent;
import android.content.BroadcastReceiver;
import android.content.Context;
import android.content.Intent;
import android.content.SharedPreferences;
import android.os.Build;
import android.util.Log;

import java.io.File;
import java.io.FileInputStream;
import java.io.FileOutputStream;
import java.io.ByteArrayOutputStream;

/**
 * Keeps a private mirror of the app's data on disk, so a weekly alarm can copy it
 * into the visible Segel folder even when the app has been closed for days.
 * The web layer pushes the JSON here on every save.
 */
public class WeeklyBackup extends BroadcastReceiver {
    public static final String ACTION = "com.segel.app.WEEKLY_BACKUP";
    private static final long WEEK = 7L * 24L * 60L * 60L * 1000L;
    private static final String PREFS = "hesabti";
    private static final String KEY_LAST = "lastAutoBackup";
    private static final String KEY_NEXT = "nextAutoBackup";

    @Override
    public void onReceive(Context ctx, Intent intent) {
        runBackup(ctx);
        scheduleNext(ctx);
    }

    /** Copy the mirrored data into the visible folder. Returns the file name or null. */
    public static String runBackup(Context ctx) {
        try {
            String json = readMirror(ctx);
            if (json == null) return null;
            String name = BackupStore.write(ctx, json);
            if (name != null) {
                SharedPreferences sp = ctx.getSharedPreferences(PREFS, Context.MODE_PRIVATE);
                sp.edit().putLong(KEY_LAST, System.currentTimeMillis()).apply();
            }
            return name;
        } catch (Exception e) {
            Log.w("Segel", "backup failed", e);
            return null;
        }
    }

    public static void saveMirror(Context ctx, String json) {
        try {
            FileOutputStream out = new FileOutputStream(new File(ctx.getFilesDir(), "data.json"));
            out.write(json.getBytes("UTF-8"));
            out.close();
        } catch (Exception ignored) { }
    }

    public static String readMirror(Context ctx) {
        try {
            File f = new File(ctx.getFilesDir(), "data.json");
            if (!f.exists()) return null;
            FileInputStream in = new FileInputStream(f);
            ByteArrayOutputStream bos = new ByteArrayOutputStream();
            byte[] buf = new byte[8192];
            int n;
            while ((n = in.read(buf)) > 0) bos.write(buf, 0, n);
            in.close();
            return new String(bos.toByteArray(), "UTF-8");
        } catch (Exception e) { return null; }
    }

    public static long lastBackup(Context ctx) {
        return ctx.getSharedPreferences(PREFS, Context.MODE_PRIVATE).getLong(KEY_LAST, 0L);
    }

    /** Called at app start: make sure an alarm exists, and catch up if a week went by. */
    public static void ensure(Context ctx) {
        SharedPreferences sp = ctx.getSharedPreferences(PREFS, Context.MODE_PRIVATE);
        long next = sp.getLong(KEY_NEXT, 0L);
        long now = System.currentTimeMillis();
        if (next == 0L || next < now - WEEK) {
            scheduleNext(ctx);
        }
        if (lastBackup(ctx) == 0L || now - lastBackup(ctx) > WEEK) {
            if (readMirror(ctx) != null) runBackup(ctx);
        }
    }

    public static void scheduleNext(Context ctx) {
        AlarmManager am = (AlarmManager) ctx.getSystemService(Context.ALARM_SERVICE);
        long when = System.currentTimeMillis() + WEEK;
        PendingIntent pi = pending(ctx);
        try {
            if (Build.VERSION.SDK_INT >= 23) {
                am.setAndAllowWhileIdle(AlarmManager.RTC_WAKEUP, when, pi);
            } else {
                am.set(AlarmManager.RTC_WAKEUP, when, pi);
            }
        } catch (Exception ignored) { }
        ctx.getSharedPreferences(PREFS, Context.MODE_PRIVATE).edit().putLong(KEY_NEXT, when).apply();
    }

    private static PendingIntent pending(Context ctx) {
        Intent i = new Intent(ctx, WeeklyBackup.class);
        i.setAction(ACTION);
        int flags = PendingIntent.FLAG_UPDATE_CURRENT;
        if (Build.VERSION.SDK_INT >= 23) flags |= PendingIntent.FLAG_IMMUTABLE;
        return PendingIntent.getBroadcast(ctx, 4242, i, flags);
    }
}
