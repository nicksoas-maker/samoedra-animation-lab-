# SAMOEDRA AI SHORTS STUDIO

Studio mobile-first untuk riset ide, penulisan naskah, storyboard, voice-over, visual adegan, dan render video YouTube Shorts.

## Website dan Android

- Website: https://nicksoas-maker.github.io/samoedra-animation-lab-/
- APK Android: unduh artifact `samoedra-animation-lab-debug-apk` dari workflow **Build SAMOEDRA Android APK** di tab Actions repository ini. APK membuka studio web SAMOEDRA yang sama melalui WebView; ekspor video dan JSON di Android disimpan ke folder `Download/SAMOEDRA`.
- APK terbaru berhasil dibangun pada 7 Desember 2026 tersedia di [GitHub Actions run](https://github.com/nicksoas-maker/samoedra-animation-lab-/actions/runs/47822529140). Unduh artifact ZIP, ekstrak, lalu pasang `app-debug.apk`.

## Alur produksi

1. Pilih kategori atau masukkan kata kunci.
2. Riset sampel video publik YouTube berdasarkan bahasa dan jumlah tayangan.
3. Gemini menganalisis sampel dan menyarankan ide, hook, serta angle.
4. Pilih ide atau masukkan topik sendiri.
5. Buat naskah dengan hook, alur, klimaks, dan penutup.
6. Buat storyboard 4–8 adegan. Durasi adegan dinormalisasi agar jumlahnya sama persis dengan target durasi.
7. Buat voice-over dengan Gemini TTS; audio PCM dikonversi ke WAV untuk preview dan render.
8. Siapkan visual per adegan. Gemini Flash Image digunakan jika kuota akun mengizinkan; jika tidak, aplikasi mencoba layanan gambar publik dan terakhir membuat ilustrasi SVG vektor bawaan.
9. Render video vertikal 1080 × 1920. Browser yang mendukung MediaRecorder MP4 menghasilkan MP4; browser yang hanya mendukung WebM menghasilkan WebM.
10. Unduh video dan file proyek JSON.

## Integrasi dan pengaturan

Frontend menggunakan Cloudflare Worker berikut sebagai endpoint:
`https://samoedra-animation-lab.nicksoas.workers.dev`

GitHub Actions mendeploy Worker dan memasang secrets. Repository harus memiliki:
- `CLOUDFLARE_API_TOKEN`
- `CLOUDFLARE_ACCOUNT_ID`
- `GEMINI_API_KEY`
- `YOUTUBE_API_KEY`

Jangan menaruh API key di file frontend atau membagikannya melalui chat. Worker menyimpan API key sebagai secret.

Model teks memakai Gemini Flash dengan fallback model yang tersedia. Voice-over memakai `gemini-2.5-flash-preview-tts`. Model gambar memakai `gemini-3.1-flash-image` jika kuota tersedia.

## Batasan yang harus diketahui

- Kuota gratis Gemini untuk model gambar dapat bernilai nol. Dalam kondisi itu aplikasi menggunakan ilustrasi vektor fallback, bukan foto AI realistis. Untuk gambar AI penuh, akun Google mungkin memerlukan kuota atau billing.
- Riset YouTube menggunakan YouTube Data API untuk mengambil sampel video; hasilnya bukan data volume pencarian resmi dan skor ide AI bukan prediksi viral.
- Upload otomatis ke channel YouTube belum diaktifkan. YouTube API key hanya digunakan untuk riset; upload memerlukan OAuth 2.0 dan izin channel.
- Ekspor MP4 bergantung pada dukungan browser. Jika browser Android tidak mendukung MediaRecorder MP4, file yang dihasilkan adalah WebM.
- Periksa fakta dan sumber sebelum mempublikasikan konten.

## Pemeriksaan koneksi

Di aplikasi, tekan **Uji koneksi Gemini & YouTube**. Pemeriksaan ini menguji respons Gemini dan YouTube Data API secara langsung. GitHub Actions juga memeriksa deployment Worker, sintaks JavaScript, storyboard, voice-over, dan visual fallback.
