package com.segel.app;

import android.content.ContentResolver;
import android.content.ContentUris;
import android.content.ContentValues;
import android.content.Context;
import android.database.Cursor;
import android.net.Uri;
import android.os.Build;
import android.os.Environment;
import android.provider.MediaStore;

import org.json.JSONArray;
import org.json.JSONObject;

import java.io.File;
import java.io.FileOutputStream;
import java.io.InputStream;
import java.io.OutputStream;
import java.text.SimpleDateFormat;
import java.util.ArrayList;
import java.util.Collections;
import java.util.Date;
import java.util.List;
import java.util.Locale;

/**
 * Weekly backups of the teacher's data, written to a folder she can open from any
 * file manager, so the copies survive an uninstall.
 *
 * Android 10+ writes through MediaStore into Documents/Segel (no permission needed,
 * visible in Files, survives uninstall). Android 9 and below write straight to
 * Environment.getExternalStoragePublicDirectory(DIRECTORY_DOCUMENTS)/Segel.
 */
public class BackupStore {
    public static final String FOLDER = "Segel";
    public static final String PREFIX = "segel-backup-";
    public static final int KEEP = 5;

    private static boolean legacy() {
        return Build.VERSION.SDK_INT < 29;
    }

    private static File legacyDir() {
        File dir = new File(Environment.getExternalStoragePublicDirectory(Environment.DIRECTORY_DOCUMENTS), FOLDER);
        if (!dir.exists()) dir.mkdirs();
        return dir;
    }

    private static String stamp(long millis) {
        return new SimpleDateFormat("yyyy-MM-dd", Locale.US).format(new Date(millis));
    }

    /** Write one dated copy and prune to the newest KEEP files. Returns the name, or null on failure. */
    public static String write(Context ctx, String json) {
        if (json == null || json.length() < 2) return null;
        long now = System.currentTimeMillis();
        String name = PREFIX + stamp(now) + ".json";
        try {
            if (legacy()) {
                File f = new File(legacyDir(), name);
                FileOutputStream out = new FileOutputStream(f);
                out.write(json.getBytes("UTF-8"));
                out.close();
            } else {
                ContentResolver cr = ctx.getContentResolver();
                deleteIfExists(ctx, name);
                ContentValues v = new ContentValues();
                v.put(MediaStore.MediaColumns.DISPLAY_NAME, name);
                v.put(MediaStore.MediaColumns.MIME_TYPE, "application/json");
                v.put(MediaStore.MediaColumns.RELATIVE_PATH, Environment.DIRECTORY_DOCUMENTS + "/" + FOLDER);
                Uri item = cr.insert(MediaStore.Downloads.EXTERNAL_CONTENT_URI, v);
                if (item == null) return null;
                OutputStream os = cr.openOutputStream(item);
                if (os == null) return null;
                os.write(json.getBytes("UTF-8"));
                os.close();
            }
            prune(ctx);
            return name;
        } catch (Exception e) {
            return null;
        }
    }

    private static void deleteIfExists(Context ctx, String name) {
        if (legacy()) {
            File f = new File(legacyDir(), name);
            if (f.exists()) f.delete();
            return;
        }
        Uri uri = findByName(ctx, name);
        if (uri != null) ctx.getContentResolver().delete(uri, null, null);
    }

    private static Uri findByName(Context ctx, String name) {
        Uri collection = MediaStore.Downloads.EXTERNAL_CONTENT_URI;
        String[] proj = {MediaStore.MediaColumns._ID, MediaStore.MediaColumns.DISPLAY_NAME};
        String sel = MediaStore.MediaColumns.RELATIVE_PATH + " LIKE ? AND " + MediaStore.MediaColumns.DISPLAY_NAME + "=?";
        String[] args = {"%" + FOLDER + "%", name};
        Cursor c = ctx.getContentResolver().query(collection, proj, sel, args, null);
        if (c == null) return null;
        try {
            if (c.moveToFirst()) {
                long id = c.getLong(0);
                return ContentUris.withAppendedId(collection, id);
            }
        } finally { c.close(); }
        return null;
    }

    /** Newest first: [{name, uri, date, size}] */
    public static JSONArray list(Context ctx) {
        JSONArray out = new JSONArray();
        try {
            if (legacy()) {
                File[] files = legacyDir().listFiles();
                if (files == null) return out;
                List<File> sorted = new ArrayList<>();
                for (File f : files) if (f.getName().startsWith(PREFIX)) sorted.add(f);
                Collections.sort(sorted, (a, b) -> Long.compare(b.lastModified(), a.lastModified()));
                for (File f : sorted) {
                    JSONObject o = new JSONObject();
                    o.put("name", f.getName());
                    o.put("uri", f.getAbsolutePath());
                    o.put("date", f.lastModified());
                    o.put("size", f.length());
                    out.put(o);
                }
                return out;
            }
            Uri collection = MediaStore.Downloads.EXTERNAL_CONTENT_URI;
            String[] proj = {MediaStore.MediaColumns._ID, MediaStore.MediaColumns.DISPLAY_NAME,
                    MediaStore.MediaColumns.DATE_MODIFIED, MediaStore.MediaColumns.SIZE};
            String sel = MediaStore.MediaColumns.RELATIVE_PATH + " LIKE ?";
            String[] args = {"%" + FOLDER + "%"};
            Cursor c = ctx.getContentResolver().query(collection, proj, sel, args,
                    MediaStore.MediaColumns.DATE_MODIFIED + " DESC");
            if (c == null) return out;
            try {
                while (c.moveToNext()) {
                    String name = c.getString(1);
                    if (name == null || !name.startsWith(PREFIX)) continue;
                    JSONObject o = new JSONObject();
                    o.put("name", name);
                    o.put("uri", ContentUris.withAppendedId(collection, c.getLong(0)).toString());
                    o.put("date", c.getLong(2) * 1000L);
                    o.put("size", c.getLong(3));
                    out.put(o);
                }
            } finally { c.close(); }
        } catch (Exception ignored) { }
        return out;
    }

    /** Read one backup back as text, or null. */
    public static String read(Context ctx, String uriOrPath) {
        try {
            InputStream in;
            if (uriOrPath.startsWith("content:")) {
                in = ctx.getContentResolver().openInputStream(Uri.parse(uriOrPath));
            } else {
                in = new java.io.FileInputStream(new File(uriOrPath));
            }
            if (in == null) return null;
            java.io.ByteArrayOutputStream bos = new java.io.ByteArrayOutputStream();
            byte[] buf = new byte[8192];
            int n;
            while ((n = in.read(buf)) > 0) bos.write(buf, 0, n);
            in.close();
            return new String(bos.toByteArray(), "UTF-8");
        } catch (Exception e) {
            return null;
        }
    }

    /** Keep the newest KEEP files, delete the rest. */
    public static void prune(Context ctx) {
        try {
            JSONArray all = list(ctx);
            for (int i = KEEP; i < all.length(); i++) {
                JSONObject o = all.getJSONObject(i);
                String uri = o.getString("uri");
                if (uri.startsWith("content:")) {
                    ctx.getContentResolver().delete(Uri.parse(uri), null, null);
                } else {
                    new File(uri).delete();
                }
            }
        } catch (Exception ignored) { }
    }

    public static long newest(Context ctx) {
        try {
            JSONArray all = list(ctx);
            if (all.length() == 0) return 0L;
            return all.getJSONObject(0).optLong("date", 0L);
        } catch (Exception e) { return 0L; }
    }
}
