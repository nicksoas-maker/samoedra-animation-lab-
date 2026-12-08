# SAMOEDRA 3.0 — Setup integrasi video panjang

## Layanan yang digunakan
- **Gemini:** naskah video panjang dan storyboard multi-adegan.
- **OpenAI:** gambar AI dan opsi text-to-speech jika API key tersedia.
- **ElevenLabs:** voice-over MP3.
- **Claude AI:** menerima paket proyek dan instruksi produksi. Render MP4 tidak otomatis dijamin oleh integrasi Claude; gunakan kemampuan video yang benar-benar tersedia pada akun/alat yang dipakai.

## Cloudflare Worker secrets
Tambahkan secrets berikut di Cloudflare Worker:
1. `GEMINI_API_KEY` — untuk naskah video panjang dan storyboard.
2. `YOUTUBE_API_KEY` — untuk riset sampel video dan saran penelusuran YouTube.
3. `OPENAI_API_KEY` — untuk gambar AI dan opsi TTS OpenAI.
4. `ELEVENLABS_API_KEY` — untuk menghasilkan voice-over MP3.

Jangan memasukkan API key ke file frontend, APK, GitHub publik, atau chat. Atur melalui Cloudflare Dashboard → Workers & Pages → SAMOEDRA Worker → Settings → Variables and Secrets.

## Penggunaan
1. Buka website SAMOEDRA.
2. Riset topik atau masukkan topik sendiri.
3. Buat naskah, lalu edit jika perlu.
4. Buat storyboard.
5. (Opsional) Buat gambar tiap adegan.
6. Masukkan ElevenLabs Voice ID dan buat voice-over.
7. Siapkan paket Claude. File JSON memuat aset gambar/audio sebagai base64; file dapat menjadi besar. Unggah file JSON dan instruksi ke Claude, lalu lampirkan jika platform meminta aset terpisah.

## Batasan dan biaya
- API OpenAI, YouTube Data API, dan ElevenLabs tunduk pada kuota dan ketentuan akun masing-masing; jangan menganggap selalu gratis.
- Riset YouTube tidak memperoleh angka volume pencarian resmi. Skor peluang merupakan estimasi.
- Paket Claude adalah handoff aset, timeline, timecode, dan instruksi produksi long-form. Aplikasi mendukung target 3–10 menit, dengan default 4 menit dan rasio 16:9. SAMOEDRA tidak menyatakan bahwa Claude API dapat menghasilkan MP4 jika fitur itu tidak tersedia.
- Video final dan upload YouTube dilakukan pada layanan produksi yang mendukungnya dan secara manual oleh pengguna.

## Pemeriksaan
Workflow GitHub Actions memvalidasi sintaks Worker dan studio.js saat Worker dideploy. Workflow website dan Android berjalan terpisah.

## Video panjang dan animasi 3D

- Pilih durasi 3–10 menit; default NYW adalah 4 menit.
- Pilih rasio 16:9 untuk YouTube video panjang. Shorts 9:16 tetap tersedia.
- Storyboard long-form dibuat menjadi banyak adegan berurutan dengan timecode, kamera, motion, transisi, dan sound design.
- Instruksi Claude meminta visual bergerak, variasi shot, subtitle sinkron, dan tidak menggunakan slideshow gambar diam.
- Animasi 3D berbasis Blender hanya dapat dijalankan jika lingkungan Claude yang dipakai menyediakan workspace/terminal, Python, Blender (`bpy`), dan FFmpeg. SAMOEDRA menyiapkan arahan; ia tidak merender Blender/MP4 sendiri.
