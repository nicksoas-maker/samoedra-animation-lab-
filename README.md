# SAMOEDRA Animation Lab

Studio produksi video berbasis AI dengan antarmuka mobile-first. Modul Wan 2.1 digunakan untuk mengubah gambar menjadi klip video bergerak.

## Aplikasi
- Web: https://nicksoas-maker.github.io/samoedra-animation-lab-/
- Wan 2.1 Image-to-Video: https://nicksoas-maker.github.io/samoedra-animation-lab-/wan-studio.html
- Repository: https://github.com/nicksoas-maker/samoedra-animation-lab-

## Alur produksi
1. Siapkan naskah dan voice-over.
2. Buat storyboard dan gambar untuk setiap adegan.
3. Buka **Wan 2.1 I2V Studio**, unggah foto, lalu tulis gerakan yang diinginkan.
4. Server GPU menjalankan Wan 2.1 I2V-14B dan mengembalikan MP4.
5. Susun klip hasil, voice-over, musik, dan subtitle menjadi video panjang.

## Wan 2.1 integration
Folder `wan-server/` berisi adapter FastAPI untuk model resmi Wan 2.1. Lihat [panduan pemasangan server](wan-server/README.md).

**Penting:** Wan 2.1 bukan model yang berjalan langsung di HP Android. Aplikasi HP adalah pengendali; inferensi harus berjalan di server/komputer dengan GPU NVIDIA, CUDA, kode Wan 2.1, dan bobot model I2V-14B. Server belum otomatis di-hosting oleh GitHub Pages atau Cloudflare. Sebelum digunakan, siapkan server GPU, jalankan API, lalu masukkan URL HTTPS dan token (jika diaktifkan) pada halaman Wan Studio.

API yang disediakan:
- `GET /health`
- `POST /v1/generate` (multipart: image, prompt, size)
- `GET /v1/jobs/{job_id}`
- `GET /v1/jobs/{job_id}/video`

Server membatasi satu proses generasi pada satu waktu untuk mengurangi risiko kehabisan VRAM. Job tersimpan di memori dan akan hilang jika proses server restart.

## Komponen lain
- `voice-studio.html`: studio suara.
- `studio.js` dan `cloudflare-worker.js`: alur produksi yang sudah ada.
- Android wrapper menggunakan WebView dan membuka aplikasi web.

## Build Android
Workflow GitHub Actions `.github/workflows/build-android.yml` membuat debug APK dari proyek Android. Workflow build tidak berarti Wan GPU backend sudah tersedia.

## Lisensi
Wan 2.1 upstream: https://github.com/Wan-Video/Wan2.1 — periksa lisensi dan ketentuan model upstream sebelum penggunaan. Adapter SAMOEDRA disediakan sebagai kode integrasi.
