# سجل | Segel

دفتر المدرّس الخصوصي: الطلاب، الحصص، المدفوعات، والمتأخرين — يشتغل من غير نت.

## What it is
A static, offline-first web app (no build step, no framework, no backend).
- `index.html`, `styles.css`, `core.js`, `app.js`, `sw.js`, `manifest.webmanifest`, `icons/`
- Data lives on the device (localStorage), with JSON backup/restore and CSV export inside the app.
- `hesabti-1.0.0.apk` is the Android build (WebView shell with native alarms for reminders).

## Deploy
Import this repository in Vercel as a static project. No framework preset, no build command,
output directory is the repository root. `vercel.json` only sets clean URLs and the
service-worker cache header.

## Install on a phone
- iPhone: open the https link in Safari → Share → Add to Home Screen.
- Android: open the link in Chrome → Install app, or install the APK directly.
