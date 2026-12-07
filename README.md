# SAMOEDRA ANIMATION LAB

Aplikasi studio animasi mobile-first dengan dua jalur:
- **Web/PWA**: editor naskah, pemecah storyboard, penyimpanan lokal, ekspor JSON, dan narasi TTS dari browser.
- **Android**: prototipe dashboard Kotlin + Jetpack Compose.

## Membuat APK gratis melalui GitHub Actions
1. Buka tab **Actions** pada repository.
2. Jika diminta, tekan **I understand my workflows, go ahead and enable them**.
3. Workflow **Build SAMOEDRA Android APK** akan berjalan otomatis setiap ada perubahan ke branch `main`.
4. Setelah selesai, buka hasil workflow dan unduh artifact `samoedra-animation-lab-debug-apk`.
5. Ekstrak ZIP artifact, lalu pasang file `app-debug.apk` di Android. Izinkan pemasangan dari sumber ini jika diminta.

## Menjalankan versi web
Aktifkan GitHub Pages dari Settings → Pages → Deploy from a branch → `main` → `/(root)` → Save. Setelah deployment selesai, alamatnya:
https://nicksoas-maker.github.io/samoedra-animation-lab-/

## Batasan MVP
Versi ini belum terhubung ke layanan AI pembuat gambar/video. Storyboard dibuat dari teks secara lokal; narasi memakai text-to-speech bawaan browser. Fitur video MP4 otomatis dan generator AI belum tersedia. Tidak ada biaya API pada fitur lokal yang sudah ada, tetapi layanan AI/video eksternal dapat berbiaya.
