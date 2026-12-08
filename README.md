# SAMOEDRA AI Video Studio

SAMOEDRA adalah studio alur kerja pembuatan video panjang YouTube untuk berbagai topik. Aplikasi berfokus pada lima tahap yang saling terhubung.

## Website
- Aplikasi: https://nicksoas-maker.github.io/samoedra-animation-lab-/
- Repositori: https://github.com/nicksoas-maker/samoedra-animation-lab-

## Alur produksi
1. **Script — ChatGPT/Gemini**: masukkan topik bebas, pilih durasi (standar 4 menit), lalu buat dan edit naskah.
2. **Voice-over — ElevenLabs**: hasilkan MP3 dari naskah. Audio menjadi acuan durasi akhir.
3. **Storyboard & gambar — ChatGPT/AI**: setelah audio dibuat, susun adegan berdasarkan naskah dan panjang audio. Setiap adegan memiliki kutipan narasi, timecode, prompt visual, kamera, gerakan, transisi, dan desain suara. Gambar dibuat tanpa teks atau nomor di dalam visual.
4. **Prompt Claude — ChatGPT**: siapkan paket proyek JSON berisi naskah, timecode, storyboard, gambar, dan audio, ditambah instruksi produksi.
5. **Gabungkan di Claude AI**: unggah file JSON dan instruksi yang diunduh; gunakan audio dan gambar yang disertakan sebagai bahan video. Claude/workspace yang digunakan harus mendukung proses penyusunan dan render video.

## Format standar
- Video panjang YouTube horizontal 16:9.
- Durasi awal 4 menit; tersedia pilihan 3, 5, 6, 8, dan 10 menit.
- Topik bebas, tidak dibatasi weton atau kategori tertentu.
- Tidak ada alur Shorts, riset peluang konten, fitur publikasi, atau pemeriksaan video di antarmuka utama.

## Cara memakai
1. Masukkan topik dan pilih durasi.
2. Buat naskah, lalu periksa/edit.
3. Masukkan ElevenLabs Voice ID dan buat voice-over MP3.
4. Setelah audio tersedia, buat storyboard.
5. Buat gambar untuk semua adegan bila diperlukan.
6. Buat paket Claude. Unduh kedua file yang disiapkan, lalu unggah ke Claude AI. JSON berisi aset audio dan gambar dalam bentuk base64; ukuran file dapat besar.
7. Minta Claude menggabungkan audio dan visual sesuai prompt. Jangan anggap MP4 sudah jadi sebelum proses render benar-benar selesai.

## Integrasi dan konfigurasi
Frontend menggunakan Cloudflare Worker: `https://samoedra-animation-lab.nicksoas.workers.dev`.

Simpan API key hanya sebagai Worker secrets, jangan di frontend atau repository:
- `GEMINI_API_KEY` untuk naskah dan storyboard.
- `OPENAI_API_KEY` untuk gambar AI (atau fallback ilustrasi jika layanan gambar tidak tersedia).
- `ELEVENLABS_API_KEY` untuk voice-over ElevenLabs.

Pilihan model Gemini dapat diatur melalui `GEMINI_TEXT_MODEL`; model gambar melalui `OPENAI_IMAGE_MODEL`. Worker yang sudah terpasang harus memiliki secrets tersebut agar fitur berjalan. API gambar dan ElevenLabs dapat menggunakan kuota/kredit berbayar.

## Batasan penting
- Storyboard membagi kutipan naskah ke dalam timecode berdasarkan durasi audio; ini bukan transkrip word-level alignment. Claude harus menyelaraskan subtitle dan edit akhir dengan audio MP3 asli.
- Aplikasi menyiapkan paket dan instruksi; aplikasi tidak mengendalikan Claude secara langsung dan tidak mengklaim telah merender MP4.
- Render MP4, animasi kamera/objek, atau animasi 3D hanya dapat dilakukan jika fitur/workspace Claude dan alat yang tersedia mendukungnya.
- Verifikasi fakta, sumber, hak penggunaan visual, musik, dan suara sebelum publikasi.
