package com.segel.app;

import android.app.AlarmManager;
import android.app.Notification;
import android.app.NotificationManager;
import android.app.PendingIntent;
import android.content.BroadcastReceiver;
import android.content.Context;
import android.content.Intent;
import android.content.SharedPreferences;
import android.os.Build;
import org.json.JSONArray;
import org.json.JSONObject;

public class AlarmScheduler {

    static void applyAll(Context ctx, String json) {
        AlarmManager am = (AlarmManager) ctx.getSystemService(Context.ALARM_SERVICE);
        JSONArray arr;
        try { arr = new JSONArray(json == null ? "[]" : json); } catch (Exception e) { return; }
        long now = System.currentTimeMillis();
        int count = 0;
        for (int i = 0; i < arr.length() && count < 200; i++) {
            try {
                JSONObject o = arr.getJSONObject(i);
                long at = o.getLong("at");
                if (at <= now + 1000) continue;
                String id = o.optString("id", String.valueOf(i));
                String title = o.optString("title", "حسابتي");
                String body = o.optString("body", "");
                int code = id.hashCode() & 0x7FFFFFF;
                Intent in = new Intent(ctx, ReminderReceiver.class);
                in.putExtra("title", title);
                in.putExtra("body", body);
                in.putExtra("code", code);
                int flags = PendingIntent.FLAG_UPDATE_CURRENT;
                if (Build.VERSION.SDK_INT >= 23) flags |= PendingIntent.FLAG_IMMUTABLE;
                PendingIntent pi = PendingIntent.getBroadcast(ctx, code, in, flags);
                boolean exact = true;
                if (Build.VERSION.SDK_INT >= 31) exact = am.canScheduleExactAlarms();
                if (exact) {
                    am.setExactAndAllowWhileIdle(AlarmManager.RTC_WAKEUP, at, pi);
                } else {
                    am.setAndAllowWhileIdle(AlarmManager.RTC_WAKEUP, at, pi);
                }
                count++;
            } catch (Exception ignored) { }
        }
    }

    static void post(Context ctx, String title, String body, int code) {
        try {
            Intent open = new Intent(ctx, MainActivity.class);
            int flags = PendingIntent.FLAG_UPDATE_CURRENT;
            if (Build.VERSION.SDK_INT >= 23) flags |= PendingIntent.FLAG_IMMUTABLE;
            PendingIntent pi = PendingIntent.getActivity(ctx, code, open, flags);
            Notification.Builder b = (Build.VERSION.SDK_INT >= 26)
                    ? new Notification.Builder(ctx, MainActivity.CHANNEL_ID)
                    : new Notification.Builder(ctx);
            b.setContentTitle(title == null ? "حسابتي" : title)
             .setContentText(body == null ? "" : body)
             .setSmallIcon(android.R.drawable.ic_popup_reminder)
             .setAutoCancel(true)
             .setContentIntent(pi)
             .setWhen(System.currentTimeMillis())
             .setShowWhen(true);
            if (Build.VERSION.SDK_INT >= 21) b.setColor(0xFF4B4DF7);
            NotificationManager nm = (NotificationManager) ctx.getSystemService(Context.NOTIFICATION_SERVICE);
            nm.notify(code, b.build());
        } catch (Exception ignored) { }
    }

    public static class ReminderReceiver extends BroadcastReceiver {
        @Override
        public void onReceive(Context ctx, Intent intent) {
            String title = intent.getStringExtra("title");
            String body = intent.getStringExtra("body");
            int code = intent.getIntExtra("code", 1);
            post(ctx, title, body, code);
        }
    }

    public static class BootReceiver extends BroadcastReceiver {
        @Override
        public void onReceive(Context ctx, Intent intent) {
            SharedPreferences sp = ctx.getSharedPreferences(MainActivity.PREFS, Context.MODE_PRIVATE);
            applyAll(ctx, sp.getString(MainActivity.KEY_SCHEDULE, "[]"));
        }
    }
}
