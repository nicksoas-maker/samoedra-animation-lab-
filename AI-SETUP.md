# Menghubungkan AI SAMOEDRA

## Status
Frontend sudah memiliki tombol generator yang memanggil backend. Backend ini menggunakan Gemini 2.5 Flash untuk membuat ide cerita, naskah bilingual, dan storyboard 30 detik. **AI belum aktif sampai Worker dipasang dan API key dimasukkan sebagai secret.**

## 1. Buat backend Cloudflare Worker
1. Masuk ke Cloudflare Dashboard → Workers & Pages → Create → Worker.
2. Beri nama misalnya `samoedra-ai`.
3. Buka Quick Edit, ganti kode dengan isi file `cloudflare-worker.js`, lalu Deploy.
4. Pada Worker → Settings → Variables and Secrets, tambahkan secret bernama `GEMINI_API_KEY`.
5. Buat API key Gemini melalui Google AI Studio. Jangan masukkan key ke GitHub atau file frontend.

## 2. Hubungkan URL Worker ke aplikasi
Buka `ai-config.js` di GitHub, isi:
```js
window.SAMOEDRA_AI_ENDPOINT = "https://samoedra-ai.NAMA-AKUN.workers.dev";
```
Ganti dengan URL Worker milikmu, lalu commit perubahan. GitHub Pages akan memperbarui aplikasi.

## 3. Uji
Buka aplikasi, tekan **Buat ide + storyboard dengan AI**. Worker akan mengirim cerita anime bilingual dan adegan dengan total durasi 30 detik.

## Catatan batas kemampuan
- Gemini API memiliki kuota dan ketentuan gratis yang dapat berubah; tidak dijamin tanpa batas.
- Integrasi saat ini hanya untuk teks cerita dan storyboard.
- Gambar anime AI, animasi gerak/video AI, suara AI profesional, dan MP4 native belum terhubung.
- Renderer prototipe saat ini menghasilkan WebM dari teks, bukan film anime bergambar.
- API key hanya disimpan sebagai secret Worker, bukan di repository publik.
