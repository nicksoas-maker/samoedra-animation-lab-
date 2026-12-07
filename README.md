# SAMOEDRA ANIMATION LAB

Starter Android project (Kotlin + Jetpack Compose) for the SAMOEDRA ANIMATION LAB MVP.

## Build an APK using GitHub (from an Android phone)

1. Extract this ZIP on your phone.
2. Open https://github.com and create a **new empty repository** named `samoedra-animation-lab`.
3. Upload the *contents* of this folder (not the ZIP itself) to the repository. GitHub's mobile website supports **Add file → Upload files**; for many files, GitHub in a mobile browser may be cumbersome. You can also use the GitHub app or a mobile Git client.
4. Open the repository's **Actions** tab and enable Actions if prompted.
5. The workflow `Build Android APK` runs on pushes to `main` or when started manually.
6. When it completes, open the workflow run and download the `samoedra-animation-lab-debug-apk` artifact. The APK is inside the downloaded artifact ZIP.

## Important limitations

- This is a real Android starter app with a working navigation/dashboard prototype, not the finished AI animation engine.
- The current buttons are UI entry points/demo interactions. AI image/video generation, voice generation, cloud sync, and automatic rendering are not connected yet.
- A phone-only setup can control the app, but high-quality AI video generation needs substantial compute. This starter does not promise unlimited free AI generation.
- GitHub Actions builds the APK; GitHub does not host or run the AI generation engine for free without limits.

## Local build (optional)

Requires Android SDK and Gradle 8.9:
```bash
gradle assembleDebug
```
APK output: `app/build/outputs/apk/debug/app-debug.apk`
