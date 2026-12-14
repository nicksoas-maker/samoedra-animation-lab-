# Samoedra AI — Chat Edition

Aplikasi percakapan sederhana dengan pilihan OpenAI (ChatGPT), Anthropic (Claude), dan Google (Gemini).

## Isi
- Antarmuka chat responsif untuk ponsel dan desktop.
- Riwayat percakapan disimpan di browser perangkat.
- Pilihan provider/model dasar.
- Backend Cloudflare Worker; API key tidak diletakkan di frontend.
- Riwayat pesan terakhir dikirim sebagai konteks percakapan.

## Deploy frontend
Deploy folder `v2/chat` sebagai Cloudflare Pages project (Build command kosong; output directory `v2/chat` jika deploy dari root repo). Setelah Worker aktif, buka aplikasi → Pengaturan koneksi → isi URL Worker.

## Deploy backend
1. Buat Cloudflare Worker baru.
2. Salin isi `worker.js` ke editor Worker dan deploy.
3. Pada Worker Settings → Variables and Secrets, tambahkan API key provider yang ingin dipakai sebagai **Secret**:
   - `OPENAI_API_KEY`
   - `ANTHROPIC_API_KEY`
   - `GEMINI_API_KEY`
4. Opsional: tambahkan variable `OPENAI_MODEL`, `ANTHROPIC_MODEL`, `GEMINI_MODEL` untuk mengganti model default.
5. Opsional: set `ALLOWED_ORIGIN` ke URL frontend Pages untuk membatasi CORS.

## Catatan
Setidaknya satu API key provider harus aktif dan memiliki kuota/kredit. Memilih provider tanpa secret yang sesuai akan menampilkan pesan kesalahan yang jelas. Aplikasi ini tidak mengklaim menyediakan AI gratis.