# Vistaar

Vistaar is an independent Android TV / Google TV client based on the open-source [fortysev-en/vistaar](https://github.com/fortysev-en/vistaar) project (MIT License). This repository now builds the native Kotlin Android app rather than packaging the static UI prototype in a WebView.

The app supports free live channels, Jio TV channels for an account you are entitled to use, channel search and favourites, a full-screen player, and an electronic programme guide with date selection and catch-up where available. The main header has **one Guide tab**; other Guide buttons are shortcuts into the same screen, not additional tabs.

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

- Native Android application and tests: `app/`
- Shared static UI prototype: `index.html`, `app.js`, `styles.css`
- Android build workflow: `.github/workflows/android-apk.yml`
- Upstream MIT licence notice: `LICENSE`
