# Valentine Site — Mobile Sharing

Simple Valentine web page you can install/share on mobile as a PWA.

Quick start (from Windows PowerShell or cmd) — serve the folder:

```bash
cd c:\website
python -m http.server 8000
```

Then open on your phone (or emulator) at `http://<your-pc-ip>:8000`.

Install/add to home screen:

- Android / Chrome: open the site, use the browser menu -> "Add to Home screen" (or you'll see a prompt).
- iOS / Safari: open the site, tap the Share button -> "Add to Home Screen".

Notes:

- The site includes a `manifest.json` and a minimal `service-worker.js` so Android should prompt installability. iOS requires manual Add-to-Home steps.

If you want a true native APK or shareable bundle, this project can be wrapped with Capacitor to produce Android and iOS projects.

Capacitor quick steps (on your development machine):

1. Install dependencies:

```bash
cd c:\website
npm install
```

2. Initialize Capacitor (only if you haven't):

```bash
npx cap init valentine com.example.valentine --web-dir .
```

3. Add Android (requires Android Studio):

```bash
npx cap add android
npx cap open android
```

4. Each time you change web files, sync them to native projects:

```bash
npx cap sync
```

5. Build the native app using Android Studio (Windows/Linux) or Xcode (macOS for iOS).

Notes:

- Capacitor requires Node.js and npm. Android builds require Android Studio and SDKs. iOS builds require a Mac with Xcode.
- This repo uses `webDir: '.'` in `capacitor.config.json` so the web assets are the project root — you may change to `www` and copy files there if you prefer separation.
- After `npx cap add android` you'll have an `android/` folder you can open and build in Android Studio, and produce an APK or bundle for distribution.
