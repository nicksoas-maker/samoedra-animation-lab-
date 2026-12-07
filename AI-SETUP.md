# SAMOEDRA ANIMATION LAB — Mode Gratis

## Yang bisa dipakai sekarang
- Generator cerita dan storyboard template berjalan langsung di perangkat, tanpa API key. Genre, bahasa, dan tema khusus dapat dipilih.
- Text-to-Speech memakai suara bawaan browser/perangkat.
- Ekspor video WebM 30 detik dengan adegan 2D bergaya anime: karakter ilustratif, latar berlapis, efek cahaya/energi, gerakan kamera, partikel, dan teks adegan.
- Mode lokal tidak membutuhkan Cloudflare, Gemini, billing, atau kuota AI cloud.

Catatan: generator lokal bukan model AI generatif. Renderer lokal menggambar ilustrasi 2D secara prosedural; bukan model text-to-image, bukan animasi karakter frame-by-frame profesional, dan bukan MP4. Untuk gambar anime unik yang dihasilkan AI, perlu layanan model gambar terpisah.

## Mengaktifkan AI Gemini untuk penulisan cerita (opsional)
Konfigurasi Worker dan GitHub Actions sudah disiapkan. Untuk mengaktifkannya, pemilik akun perlu menambahkan tiga GitHub Actions secrets. Jangan pernah mengirim API key melalui chat atau menaruhnya di file frontend/GitHub.

Di repository GitHub, buka **Settings → Secrets and variables → Actions → New repository secret**, lalu tambahkan:

1. `GEMINI_API_KEY` — API key dari Google AI Studio.
2. `CLOUDFLARE_API_TOKEN` — token Cloudflare dengan izin Workers Scripts: Edit untuk akun yang benar.
3. `CLOUDFLARE_ACCOUNT_ID` — Account ID Cloudflare.

Setelah ketiga secret tersimpan:
1. Buka tab **Actions** di repository.
2. Pilih workflow **Deploy SAMOEDRA AI Worker**.
3. Tekan **Run workflow** dan tunggu sampai status hijau.
4. Worker akan dipublikasikan dengan nama `samoedra-animation-lab`. URL umumnya berbentuk `https://samoedra-animation-lab.nicksoas.workers.dev`.
5. Buka file `ai-config.js` di GitHub, isi URL Worker yang benar:
   `window.SAMOEDRA_AI_ENDPOINT = "https://samoedra-animation-lab.nicksoas.workers.dev";`
   Ganti SUBDOMAIN dengan subdomain Workers akun Cloudflare, lalu commit perubahan.

Jika belum memiliki subdomain Workers, Cloudflare mungkin meminta aktivasi domain Workers.dev di dashboard. URL tidak bisa ditebak sebelum akun Cloudflare diketahui.

## Biaya dan batas layanan
Mode lokal gratis dan tidak bergantung pada layanan cloud. Penggunaan Gemini/Cloudflare mengikuti kuota, kebijakan, dan kemungkinan biaya dari masing-masing penyedia; jangan menganggap layanan cloud selalu gratis atau tanpa batas.

## Keamanan
API key Gemini hanya disimpan sebagai secret Worker. Jangan menaruhnya di `ai-config.js`, HTML, JavaScript frontend, APK, atau commit GitHub.
