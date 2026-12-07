# SAMOEDRA ANIMATION LAB — Mode Gratis

## Yang bisa dipakai sekarang
- Generator cerita dan storyboard berbasis template berjalan langsung di perangkat, tanpa API key.
- Text-to-Speech memakai suara bawaan browser/perangkat.
- Ekspor prototipe video tersedia dalam format WebM berupa kartu teks/gradien.
- Mode lokal tidak membutuhkan Cloudflare, Gemini, billing, atau kuota AI cloud.

Catatan: generator lokal bukan model AI generatif. Versi ini belum membuat gambar anime, animasi karakter sungguhan, suara AI profesional, atau MP4.

## Mengaktifkan AI Gemini (opsional)
Konfigurasi Worker dan GitHub Actions sudah disiapkan. Untuk mengaktifkannya, pemilik akun perlu menambahkan tiga GitHub Actions secrets. Jangan pernah mengirim API key melalui chat atau menaruhnya di file frontend/GitHub.

Di repository GitHub, buka **Settings → Secrets and variables → Actions → New repository secret**, lalu tambahkan:

1. `GEMINI_API_KEY` — API key dari Google AI Studio.
2. `CLOUDFLARE_API_TOKEN` — token Cloudflare dengan izin Workers Scripts: Edit untuk akun yang benar.
3. `CLOUDFLARE_ACCOUNT_ID` — Account ID Cloudflare.

Setelah ketiga secret tersimpan:
1. Buka tab **Actions** di repository.
2. Pilih workflow **Deploy SAMOEDRA AI Worker**.
3. Tekan **Run workflow** dan tunggu sampai status hijau.
4. Worker akan dipublikasikan dengan nama `samoedra-ai`. URL umumnya berbentuk `https://samoedra-ai.<subdomain-akun>.workers.dev`.
5. Buka file `ai-config.js` di GitHub, isi URL Worker yang benar:
   `window.SAMOEDRA_AI_ENDPOINT = "https://samoedra-ai.SUBDOMAIN.workers.dev";`
   Ganti SUBDOMAIN dengan subdomain Workers akun Cloudflare, lalu commit perubahan.

Jika belum memiliki subdomain Workers, Cloudflare mungkin meminta aktivasi domain Workers.dev di dashboard. URL tidak bisa ditebak sebelum akun Cloudflare diketahui.

## Biaya dan batas layanan
Mode lokal gratis dan tidak bergantung pada layanan cloud. Penggunaan Gemini/Cloudflare mengikuti kuota, kebijakan, dan kemungkinan biaya dari masing-masing penyedia; jangan menganggap layanan cloud selalu gratis atau tanpa batas.

## Keamanan
API key Gemini hanya disimpan sebagai secret Worker. Jangan menaruhnya di `ai-config.js`, HTML, JavaScript frontend, APK, atau commit GitHub.
