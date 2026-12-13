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

## Prompt-to-animation AI (Cloudflare Pages)

The main app now calls `/api/animation-plan`. Cloudflare Pages runs `functions/api/animation-plan.js`, which uses the Cloudflare Workers AI binding (model `@cf/meta/llama-3.1-8b-instruct`) to interpret the user's Indonesian prompt into ordered animation scenes. No OpenAI API key is used.

**One-time Cloudflare setup is required:**
1. Open the Cloudflare Pages project connected to this repository.
2. Go to **Settings → Functions → Workers AI** (the menu wording can vary).
3. Add a Workers AI binding named exactly **AI**.
4. Save and allow the next GitHub push to deploy the Pages Function.

Workers AI availability and free usage are subject to Cloudflare account limits, model availability, and current pricing/quotas; it is not unlimited. If the AI binding is missing or the app is opened on GitHub Pages, the browser falls back to its local rule-based parser.

**Honest capability boundary:** the current browser renderer animates the uploaded character as a single image/sprite and composes procedural 2D scenery/objects. The AI plans scenes and actions; it does not yet generate new character poses or full AI video frames. The Wan 2.1 image-to-video backend remains a separate GPU-server requirement. Do not describe this build as unrestricted text-to-video generation.
