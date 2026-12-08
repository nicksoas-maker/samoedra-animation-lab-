# SAMOEDRA AI Video Studio

SAMOEDRA adalah workspace produksi video YouTube panjang (hingga 10 menit) dan Shorts. Alur: riset topik, naskah sesuai durasi, storyboard multi-adegan dengan timecode, voice-over ElevenLabs, lalu paket produksi untuk Claude AI.

## Website dan Android
- Website: https://nicksoas-maker.github.io/samoedra-animation-lab-/
- Build 3.0: mendukung video panjang 3–10 menit (default 4 menit), rasio YouTube 16:9, storyboard multi-adegan hingga 28 scene, timeline/timecode, dan handoff produksi khusus video panjang.
- Android: APK debug tersedia sebagai artifact `samoedra-animation-lab-debug-apk` pada workflow **Build SAMOEDRA Android APK** di tab Actions.
- APK adalah pembungkus Android (WebView) untuk studio web; hasil unduhan disimpan melalui browser/perangkat.

## Alur
1. Riset peluang topik melalui saran penelusuran dan sampel video YouTube.
2. Pilih durasi video panjang atau Shorts, lalu buat dan edit naskah dengan struktur hook, bab pembahasan, payoff, dan penutup.
3. Buat storyboard multi-adegan berisi narasi, prompt visual, kamera, gerakan, transisi, desain suara, durasi, dan timecode.
4. Buat gambar tiap adegan (jika layanan gambar tersedia).
5. Buat voice-over MP3 melalui ElevenLabs.
6. Unduh paket proyek JSON yang menyertakan gambar dan audio base64, jika aset telah dibuat.
7. Unggah paket dan instruksi ke Claude atau alat produksi video yang mendukungnya.

## Integrasi
Frontend memakai Cloudflare Worker: `https://samoedra-animation-lab.nicksoas.workers.dev`

Secrets yang mungkin diperlukan pada Cloudflare Worker:
- `GEMINI_API_KEY` untuk penulisan naskah dan storyboard.
- `YOUTUBE_API_KEY` untuk riset YouTube.
- `OPENAI_API_KEY` untuk gambar AI (dan opsi TTS OpenAI di Worker).
- `ELEVENLABS_API_KEY` untuk voice-over ElevenLabs.

Jangan menaruh API key di frontend, repository publik, atau chat. Simpan sebagai Worker secret di Cloudflare.

## Batasan penting
- Riset YouTube memakai autocomplete/saran penelusuran dan sampel video publik. Skor peluang adalah estimasi, bukan volume pencarian resmi atau jaminan viral.
- API OpenAI dan ElevenLabs dapat memerlukan kredit/kuota berbayar.
- SAMOEDRA menyiapkan paket produksi dan instruksi terperinci untuk Claude; aplikasi tidak mengklaim Claude dapat merender MP4 melalui API otomatis. Animasi 3D melalui Blender bergantung pada ketersediaan Claude Code/workspace, Python, Blender, dan FFmpeg. Kemampuan membuat video bergantung pada produk/alat yang digunakan di sisi Claude.
- Upload ke YouTube dilakukan manual oleh pemilik channel.
- Periksa fakta, sumber, hak penggunaan visual, musik, dan suara sebelum publikasi.
