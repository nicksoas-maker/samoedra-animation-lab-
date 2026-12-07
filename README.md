# SAMOEDRA ANIMATION LAB

Studio animasi mobile-first untuk Android dan web.

## Fitur versi 0.2
- Editor ide dan naskah.
- Pemecah naskah menjadi storyboard.
- Editor judul, deskripsi, prompt visual, dan durasi setiap adegan.
- Narasi text-to-speech dari browser.
- Simpan proyek pada perangkat dan unduh data JSON.
- Render storyboard menjadi video vertikal 9:16 (WebM) dari browser.
- PWA dengan ikon api hitam dan dukungan cache offline.

## Website
Aktifkan GitHub Pages melalui Settings → Pages → Deploy from a branch → `main` → `/(root)`.
Alamat: https://nicksoas-maker.github.io/samoedra-animation-lab-/

## APK Android
Workflow GitHub Actions membangun APK debug. Buka tab Actions, pilih workflow **Build SAMOEDRA Android APK**, tunggu status selesai, lalu unduh artifact `samoedra-animation-lab-debug-apk`. Ekstrak ZIP dan pasang `app-debug.apk` pada HP Android.

## Batasan yang perlu diketahui
Versi ini belum memiliki AI generatif untuk membuat gambar/karakter atau video dari prompt. Render video saat ini menyusun kartu adegan dari teks dan menghasilkan WebM, bukan MP4. Fitur lokal tidak memakai API berbayar. Integrasi AI eksternal memerlukan layanan/model yang tersedia dan dapat memiliki batas gratis atau biaya.


## Generator Fakta Menarik 39 Detik (Gemini)
- Buka `fakta.html` dari halaman utama.
- Generator meminta Gemini membuat hook, narasi, 6 adegan, prompt visual, dan daftar sumber.
- Durasi storyboard divalidasi agar totalnya 39 detik.
- AI hanya membuat naskah dan storyboard; pembuatan gambar AI dan ekspor video final 39 detik belum termasuk pada fitur ini.
- Sebelum digunakan, deploy `cloudflare-worker.js` memakai `wrangler.toml` ke Cloudflare Workers.
- Di Cloudflare Worker → Settings → Variables and Secrets, tambahkan `GEMINI_API_KEY` sebagai **Secret**. Jangan pernah menaruh API key di `app.js`, `fakta.js`, atau `ai-config.js`.
- Setelah Worker aktif, isi `window.SAMOEDRA_AI_ENDPOINT` di `ai-config.js` dengan URL Worker, misalnya `https://samoedra-ai.<akun>.workers.dev`.
- Model default Worker adalah `gemini-3.5-flash-lite`; dapat diubah melalui variable Worker `GEMINI_MODEL` jika model lain tersedia untuk akun.
- Kuota gratis, ketersediaan model, dan batas penggunaan mengikuti kebijakan Google AI Studio/Gemini API. AI-generated facts and sources must be checked before publication.


## SAMOEDRA AI Shorts Studio 1.1 — Riset Peluang YouTube
- Pilih kategori atau masukkan kata kunci, lalu cari sampel video publik menggunakan YouTube Data API.
- Gemini menganalisis judul, tanggal publikasi, dan jumlah tayangan sampel untuk menyarankan 5 ide Shorts orisinal beserta angle, hook, skor editorial AI, dan judul video pendukung.
- Skor editorial bukan metrik resmi YouTube, bukan volume pencarian, bukan tren terukur, dan bukan prediksi viral. Jumlah tayangan sampel juga tidak membuktikan permintaan pencarian.
- Saat memilih ide, topik dan sudut pandang otomatis diteruskan ke generator naskah.
- Generator naskah kini menampilkan judul, hook, estimasi durasi, catatan verifikasi, dan sumber yang disarankan. Sumber dan fakta tetap wajib diperiksa manusia sebelum publikasi.
- Worker mendukung action `analyze-youtube`; durasi storyboard sekarang dinormalisasi agar totalnya sama persis dengan target durasi (bukan sekadar perkiraan). Default Gemini teks menggunakan `gemini-3.5-flash-lite`. Deploy ulang Cloudflare Worker setelah perubahan `cloudflare-worker.js`. Workflow GitHub Actions membutuhkan secret yang sudah dikonfigurasi: `GEMINI_API_KEY`, `CLOUDFLARE_API_TOKEN`, `CLOUDFLARE_ACCOUNT_ID`, serta `YOUTUBE_API_KEY` untuk riset YouTube.


## Deploy otomatis Cloudflare dari GitHub
Untuk menjalankan workflow deploy Worker, tambahkan dua secret di **GitHub repository → Settings → Secrets and variables → Actions → New repository secret**:
- `CLOUDFLARE_API_TOKEN` — token Cloudflare dengan izin edit/deploy Workers untuk akun yang benar.
- `CLOUDFLARE_ACCOUNT_ID` — Account ID Cloudflare.

Kedua nilai ini harus tersedia sebagai **GitHub Actions repository secrets**; menyimpannya hanya di Cloudflare Worker tidak membuatnya tersedia bagi GitHub Actions. `GEMINI_API_KEY` dan `YOUTUBE_API_KEY` boleh tetap disimpan sebagai Worker secrets di dashboard Cloudflare. Jangan menaruh token rahasia di source code atau membagikannya lewat chat.
\n\n## Produksi video dengan AI\n- Buat storyboard, lalu gunakan **Buat visual tiap adegan** untuk mememinta Gemini 3.1 Flash Image menghasilkan gambar vertikal per adegan jika kuota akun tersedia. Jika model gambar tidak memiliki kuota gratis, aplikasi mencoba layanan gambar publik lalu memakai ilustrasi SVG vektor bawaan agar render tetap dapat berjalan. Akses model dan billing mengikuti akun Google AI Studio/Gemini API; tidak dijamin tersedia pada kuota gratis.\n- Gunakan **Buat voice-over AI** untuk membuat narasi melalui Gemini TTS (default `gemini-3.5-flash-lite-preview-tts`).\n- Render menggabungkan gambar AI tiap adegan, gerakan kamera sederhana, teks narasi, dan voice-over AI menjadi video vertikal 1080×1920. Browser yang mendukung MediaRecorder MP4 akan menghasilkan MP4; browser Android yang hanya mendukung WebM akan menghasilkan WebM. Periksa format unduhan yang ditampilkan aplikasi.\n- Opsional: set Worker variables `GEMINI_IMAGE_MODEL` dan `GEMINI_TTS_MODEL` bila model default tidak tersedia.\n