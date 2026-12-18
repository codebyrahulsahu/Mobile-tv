# Vistaar Mobile TV Guide

A responsive, mobile-first Vistaar UI prototype with a populated TV discovery experience and a time-wise TV Guide. The bottom navigation keeps Home, JioTV, TV, Guide, and More.

## Run locally

Open `index.html` in a browser, or serve the repository root with any static file server, for example:

```sh
python3 -m http.server 8000 --bind 0.0.0.0
```

## Guide interactions

- Browse the seven-day schedule using the date selector.
- Search by channel number, channel name, language, or show title.
- Select the live Morning Headlines row to open the watch-player preview.
- Set or remove reminders for upcoming programmes; reminder selections persist in local storage.
- Use Live now to return to the current schedule and highlight the live programme.

Programme listings are sample EPG data for the UI prototype.

## Android APK in GitHub Actions

A lightweight Android WebView shell packages the same offline web UI into an installable APK. Every push to `main` or an `arena/**` branch, pull request targeting `main`, and manual workflow run builds a debug APK.

1. Open the repository's **Actions** tab and select **Build Android APK**.
2. Open the successful run and download the **vistaar-mobile-apk** artifact.
3. Extract `app-debug.apk` and install it on an Android device (allow installation from your file manager if prompted).

For a local build with JDK 17, Android SDK platform 35, and Gradle 8.13 installed, run `gradle assembleDebug`. The APK is written to `app/build/outputs/apk/debug/app-debug.apk`.
