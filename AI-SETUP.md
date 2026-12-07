# SAMOEDRA ANIMATION LAB — Mode Gratis

## Cara memakai tanpa biaya
Aplikasi sekarang memiliki generator cerita lokal. Jika URL Worker AI di `ai-config.js` kosong, tombol **Buat ide + storyboard dengan AI** akan membuat cerita dan storyboard dari kombinasi template langsung di perangkat.

- Tidak memerlukan API key, Cloudflare Worker, billing, atau kuota layanan AI.
- Dapat digunakan tanpa koneksi internet setelah aplikasi terbuka/terpasang.
- Hasilnya adalah generator berbasis template, **bukan model AI generatif**.
- Narasi suara memakai Text-to-Speech bawaan browser/perangkat.
- Ekspor video prototipe menghasilkan WebM bergaya kartu teks/gradien, bukan video anime bergerak.

## AI cloud opsional
Jika suatu saat ingin hasil cerita generatif, backend Cloudflare Worker dan Gemini API dapat disambungkan secara opsional. Ini bukan syarat untuk menggunakan mode gratis lokal. Kuota gratis dan ketentuan penyedia dapat berubah; jangan menganggap layanan cloud selalu gratis atau tanpa batas.

Jangan pernah menaruh API key di file frontend, GitHub, atau APK. Simpan hanya sebagai secret di backend.

## Batas kemampuan saat ini
Pembuatan gambar anime, animasi karakter sungguhan, suara AI profesional, dan ekspor MP4 belum tersedia dalam versi ini.
