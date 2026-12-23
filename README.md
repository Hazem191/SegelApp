# سِجِل — Segel

دفتر المدرّس الخصوصي: الطلاب، الحصص، المدفوعات، والمتأخرين — تطبيق واحد يشتغل من غير إنترنت.

A private-tutor notebook: students, lessons, payments and who is behind — one offline-first app.

## What is in here

```
web/      the app itself — plain HTML, CSS and JavaScript, no framework, no build step
android/  a thin Android wrapper (WebView) that adds real system notifications, weekly
          automatic backups and native WhatsApp hand-off
docs/     the printable user guide (source HTML, A4 print styles)
```

## How it works

- **No backend, no accounts.** All data lives in the device's `localStorage` under the key
  `hesabti.v1`. Nothing is sent anywhere unless the user exports a backup or shares a report.
- **Offline first.** `sw.js` caches the shell; the app opens and works with no network.
- **Money model** (`web/core.js`): a student is billed either per attended lesson or a fixed
  amount per calendar month. Payments are allocated to charges oldest-first (FIFO); a student
  turns "late" once `settings.lateDays` have passed since the oldest unpaid charge. The first
  charge of a monthly student is never dated before their start date.
- **Arabic first.** RTL by default, with an English switch; theme is auto/light/dark.
- **Android extras** (`android/src`): scheduled lesson reminders (`AlarmScheduler`), weekly
  backup to `Documents/Segel` keeping the last five (`WeeklyBackup`, `BackupStore`), and
  WhatsApp links opened through the WhatsApp app instead of inside the WebView (`Wa`).

## Run it

Open `web/index.html` over http (a static server, or any static host). A service worker needs
`http://localhost` or https; opening the file directly still runs the app, just without offline
caching.

## Build the Android app

```bash
cd android
bash build.sh          # needs ANDROID_SDK, JAVA_HOME, and KEYSTORE_PASS for signing
```

`build.sh` copies the web app from `../web` into `assets/` and produces a signed APK.
It expects `build-tools/34.0.0` and `platforms/android-34` inside your SDK.

## Deploy the web app

Any static host. `web/vercel.json` only sets clean URLs and a no-cache header for the service
worker. The Android build is served next to it as a plain file.

## Notes

- Data never leaves the device on its own; iOS does not allow an installed web app to write
  files by itself, so automatic backups are Android-only and iOS uses the manual export.
- The app ships with no analytics, no third-party scripts and no network calls.
