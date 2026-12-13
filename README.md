# SAMOEDRA AI Animation Generator

Aplikasi utama SAMOEDRA dirancang sebagai generator video animasi berbasis AI: pengguna mengunggah satu gambar karakter, menulis cerita dalam Bahasa Indonesia, lalu sistem menyiapkan prompt gerak dan mengirimkannya ke model video generatif.

## Aplikasi
- Web: https://nicksoas-maker.github.io/samoedra-animation-lab-/
- Repository: https://github.com/nicksoas-maker/samoedra-animation-lab-

## Alur aplikasi
1. Pengguna mengunggah gambar karakter (JPG/PNG/WebP).
2. Pengguna menulis cerita bebas dalam Bahasa Indonesia.
3. Cloudflare Worker + Workers AI mengubah cerita menjadi instruksi image-to-video yang lebih rinci.
4. Backend GPU menjalankan Wan 2.1 Image-to-Video dengan gambar sebagai referensi karakter.
5. Aplikasi menampilkan dan menyediakan unduhan hasil video MP4.

## Status dan prasyarat penting

**Antarmuka baru dan alur integrasi sudah ada di `index.html` dan `wan-studio.js`.** Worker memiliki aksi `prepare-animation-prompt` untuk memahami cerita. Model video Wan 2.1 tetap harus berjalan pada server GPU yang dapat diakses melalui HTTPS.

Cloudflare Workers AI hanya mengerjakan pemahaman/penyusunan prompt. Cloudflare Worker bukan mesin render video dan tidak menjalankan Wan 2.1. Server GPU belum otomatis disediakan oleh GitHub Pages atau Cloudflare. Tanpa server GPU, aplikasi tidak dapat menghasilkan video.

## Menyiapkan backend Wan 2.1

Folder `wan-server/` berisi adapter FastAPI untuk Wan 2.1 I2V-14B. Ikuti `wan-server/README.md` untuk memasang repositori resmi Wan 2.1, bobot model, dependensi CUDA/PyTorch, dan menjalankan API.

API:
- `GET /health`
- `POST /v1/generate` (multipart: `image`, `prompt`, `size`)
- `GET /v1/jobs/{job_id}`
- `GET /v1/jobs/{job_id}/video`

Di aplikasi, buka **Pengaturan Koneksi AI** dan masukkan URL HTTPS server GPU. Token hanya diperlukan jika server mengaktifkan autentikasi. URL dan token disimpan di browser perangkat tersebut.

Wan 2.1 I2V-14B memerlukan GPU NVIDIA dan memori GPU yang memadai. Proses tidak berjalan langsung di HP Android. Biaya/kuota hosting GPU bergantung penyedia; jangan menganggap layanan GPU gratis atau tanpa batas.

## Komponen lama

Halaman dan modul produksi lain tetap dipertahankan di repositori, termasuk studio suara, storyboard, serta Android wrapper. Halaman utama tidak lagi menggunakan renderer canvas prosedural sebagai pembuat animasi.
