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
4. Workflow akan menerbitkan Worker bernama `samoedra-animation-lab`. Alamat yang saat ini dikonfigurasi di aplikasi adalah `https://samoedra-animation-lab.nicksoas.workers.dev`.
5. Pastikan alamat Worker yang diberikan Cloudflare sama persis dengan nilai di `ai-config.js`. Jika subdomain akun Cloudflare berbeda, ubah nilai `window.SAMOEDRA_AI_ENDPOINT` agar sama persis dengan URL yang ditampilkan di dashboard Cloudflare.
6. Buka website, pilih bahasa, lalu tekan tombol **Buat cerita + storyboard gratis**. Jika Worker dan Gemini aktif, aplikasi akan menampilkan hasil cerita AI. Jika gagal, baca pesan statusnya.

Jika domain Workers.dev belum aktif pada akun Cloudflare, aktifkan dahulu di dashboard Cloudflare. Jangan menganggap URL sudah aktif hanya karena sudah ditulis di konfigurasi frontend.

## Biaya dan batas layanan
Mode lokal gratis dan tidak bergantung pada layanan cloud. Penggunaan Gemini/Cloudflare mengikuti kuota, kebijakan, dan kemungkinan biaya dari masing-masing penyedia; jangan menganggap layanan cloud selalu gratis atau tanpa batas.

## Keamanan
API key Gemini hanya disimpan sebagai secret Worker. Jangan menaruhnya di `ai-config.js`, HTML, JavaScript frontend, APK, atau commit GitHub.
