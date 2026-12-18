# Vistaar

Vistaar is an independent app based on the open-source [fortysev-en/vistaar](https://github.com/fortysev-en/vistaar) project (MIT License). The APK provides the native remote-friendly Android TV / Google TV app and a touch-first mobile UI. On a phone, it opens the mobile screens: Home, JioTV, TV, Guide, and More, with **one Guide tab**. Android TV keeps the native app and EPG.

The mobile Guide includes date switching, show/channel search, live-now emphasis, reminders, and a watch preview. The Android TV app includes live channel browsing, search, favourites, playback, and a time-grid guide with catch-up where available. Free/Jio catalogue details shown in the mobile prototype are sample UI data; live playback and account-backed channels are provided by the native Android TV flow.

Vistaar is unofficial and is not affiliated with or endorsed by Jio. Use only an account you are entitled to use. It does not bypass plan checks or DRM. Free channel streams come from third-party playlists and may be unavailable or region-restricted.

## Build and test

Requirements: JDK 17, Android SDK platform 34, and Android build tools. Set `sdk.dir` in `local.properties`, or set `ANDROID_HOME` / `ANDROID_SDK_ROOT`.

```sh
./gradlew testDebugUnitTest assembleDebug
```

The installable debug APK is created at `app/build/outputs/apk/debug/app-debug.apk`.

## GitHub Actions APK

The **Build Android APK** workflow runs on pushes to `main` and `arena/**`, pull requests to `main`, and manual dispatch. It runs Android unit tests, builds the APK, and uploads it as the `vistaar-mobile-apk` artifact. Open the successful run under **Actions → Build Android APK** and download that artifact.

## Source

- Native Android TV application and tests: `app/src/main/java/com/vistaar/tv/`
- Touch-first mobile UI: `index.html`, `app.js`, `styles.css` (synced into the APK during build)
- Android build workflow: `.github/workflows/android-apk.yml`
- Upstream MIT licence notice: `LICENSE`
