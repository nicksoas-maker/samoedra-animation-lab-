# SAMOEDRA 3.0 — Setup integrasi video panjang

## Layanan yang digunakan
- **OpenAI (ChatGPT API):** naskah video panjang dan storyboard multi-adegan.
- **Cloudflare Workers AI (FLUX.1 schnell):** provider utama untuk gambar AI melalui binding `AI`; memakai kuota Workers AI akun Cloudflare dan tidak memerlukan `OPENAI_API_KEY` untuk jalur ini.
- **OpenAI:** provider gambar cadangan opsional (memerlukan akses dan kuota API).
- **ElevenLabs:** voice-over MP3.
- **Claude AI:** menerima paket proyek dan instruksi produksi. Render MP4 tidak otomatis dijamin oleh integrasi Claude; gunakan kemampuan video yang benar-benar tersedia pada akun/alat yang dipakai.

## Cloudflare Worker secrets
Tambahkan secrets berikut di Cloudflare Worker:
1. `OPENAI_API_KEY` — opsional untuk fitur OpenAI dan fallback gambar; tidak diperlukan untuk chat Workers AI atau gambar FLUX Cloudflare.
2. `ELEVENLABS_API_KEY` — untuk menghasilkan voice-over MP3.
3. `AGENT_ACCESS_KEY` dan `GITHUB_TOKEN` — hanya jika ingin memakai Mode Agen Otonom untuk memeriksa dan mengubah file repository. Simpan keduanya sebagai Worker Secrets.

Jangan memasukkan API key ke file frontend, APK, GitHub publik, atau chat. Atur melalui Cloudflare Dashboard → Workers & Pages → SAMOEDRA Worker → Settings → Variables and Secrets.

## Penggunaan
1. Buka website SAMOEDRA.
2. Masukkan topik dan buat naskah melalui OpenAI/ChatGPT API, lalu edit jika perlu.
3. Masukkan ElevenLabs Voice ID dan buat voice-over.
4. Buat storyboard dan gambar berdasarkan naskah serta durasi audio.
5. Siapkan paket Claude. File JSON memuat aset gambar/audio sebagai base64; file dapat menjadi besar. Unggah file JSON dan instruksi ke Claude, lalu lampirkan jika platform meminta aset terpisah.

## Batasan dan biaya
- Workers AI FLUX.1 schnell menggunakan kuota Workers AI akun Cloudflare; kuota gratis terbatas dan dapat berubah sesuai paket/ketentuan Cloudflare. OpenAI API dan ElevenLabs tunduk pada kuota dan ketentuan akun masing-masing; jangan menganggap selalu gratis.
- Riset YouTube tidak memperoleh angka volume pencarian resmi. Skor peluang merupakan estimasi.
- Paket Claude adalah handoff aset, timeline, timecode, dan instruksi produksi long-form. Aplikasi mendukung target 3–10 menit, dengan default 4 menit dan rasio 16:9. SAMOEDRA tidak menyatakan bahwa Claude API dapat menghasilkan MP4 jika fitur itu tidak tersedia.
- Video final dan upload YouTube dilakukan pada layanan produksi yang mendukungnya dan secara manual oleh pengguna.

## Otak AI dan automation

- SAMOEDRA AI Core menerima riwayat percakapan terbaru agar konteks tidak hilang di setiap pesan. Riwayat ini tersimpan lokal di browser pengguna.
- Mode Agen Otonom bekerja pada repository GitHub yang telah ditetapkan. Agen dapat membaca daftar file yang diizinkan, memeriksa kode, menulis perubahan, membuat commit, lalu membaca ulang hasilnya untuk verifikasi.
- Agen memerlukan Worker Secrets `AGENT_ACCESS_KEY` dan `GITHUB_TOKEN`, serta binding Workers AI `AI`. Setiap tugas dijalankan setelah pengguna menekan tombol. Batas kerja per permintaan adalah lima langkah untuk menjaga waktu eksekusi dan biaya tetap terkendali.
- Agen repository bukan automation universal untuk semua aplikasi eksternal. Integrasi email, kalender, YouTube publishing, dan layanan lain memerlukan konektor/izin terpisah.

## Pemeriksaan
Workflow GitHub Actions memvalidasi sintaks Worker dan studio.js, lalu memeriksa konfigurasi OpenAI. Workflow website dan Android berjalan terpisah.

## Video panjang dan animasi 3D

- Pilih durasi 3–10 menit; default NYW adalah 4 menit.
- Pilih rasio 16:9 untuk YouTube video panjang. Shorts 9:16 tetap tersedia.
- Storyboard long-form dibuat menjadi banyak adegan berurutan dengan timecode, kamera, motion, transisi, dan sound design.
- Instruksi Claude meminta visual bergerak, variasi shot, subtitle sinkron, dan tidak menggunakan slideshow gambar diam.
- Animasi 3D berbasis Blender hanya dapat dijalankan jika lingkungan Claude yang dipakai menyediakan workspace/terminal, Python, Blender (`bpy`), dan FFmpeg. SAMOEDRA menyiapkan arahan; ia tidak merender Blender/MP4 sendiri.

## Skill internal SAMOEDRA AI

Skill reusable berada di `agent/skills/*.md`. Daftar ini kini mencakup 27 panduan:
- AI Agent Orchestration
- Tool Execution
- Advanced Problem Solving
- Browser Automation
- Workflow Automation
- Prompt Engineering
- Image Generation
- Video Production
- 2D Animation
- API Integration
- Automation Architecture
- Content Writing
- Creative Storytelling
- Data Analysis
- Debugging
- Learning Explanation
- Mobile Product Design
- Product Management
- Quality Assurance
- Research & Fact Check
- Security & Privacy
- Self Extension
- Software Development
- Strategic Planning
- Visual Direction
- Web App UX
- YouTube Production

Mode Agen memuat dokumen skill dari repository sebagai konteks panduan. Dokumen skill bukan modul executable dengan sendirinya: tindakan nyata hanya dapat dilakukan jika runtime memiliki tool yang sesuai, kredensial/izin yang diperlukan, dan jalur eksekusi yang terimplementasi. Skill Browser Automation, misalnya, tidak memberi browser runtime secara otomatis. Skill Tool Execution mengharuskan agen memeriksa tool yang benar-benar tersedia dan memverifikasi hasil.

AI Brain harus memilih panduan yang relevan terhadap tujuan pengguna, mengurutkan pekerjaan berdasarkan dependensi, menjalankan hanya tindakan yang didukung, lalu memverifikasi dan melaporkan hasil serta blocker secara jujur. Voice Over tetap menjadi skill internal tersembunyi dan hanya digunakan saat diminta secara eksplisit.

Prinsip skill: prosedur harus menyebutkan prasyarat, batas kemampuan, langkah verifikasi, dan cara melaporkan kegagalan. Skill tidak boleh menginstruksikan pembocoran secret, akses tanpa izin, atau klaim hasil yang belum diverifikasi.
