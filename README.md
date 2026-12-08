# SAMOEDRA AI Shorts Studio

SAMOEDRA adalah workspace produksi konten dengan alur tiga layanan: ChatGPT/OpenAI untuk riset, naskah, dan storyboard; ElevenLabs untuk voice-over; Claude AI untuk tahap produksi video.

## Website dan Android
- Website: https://nicksoas-maker.github.io/samoedra-animation-lab-/
- Android: APK debug tersedia sebagai artifact `samoedra-animation-lab-debug-apk` pada workflow **Build SAMOEDRA Android APK** di tab Actions.
- APK adalah pembungkus Android (WebView) untuk studio web; hasil unduhan disimpan melalui browser/perangkat.

## Alur
1. Riset peluang topik melalui saran penelusuran dan sampel video YouTube.
2. Buat dan edit naskah pendek.
3. Buat storyboard berisi narasi, prompt visual, kamera, gerakan, dan durasi.
4. Buat gambar tiap adegan (jika layanan gambar tersedia).
5. Buat voice-over MP3 melalui ElevenLabs.
6. Unduh paket proyek JSON yang menyertakan gambar dan audio base64, jika aset telah dibuat.
7. Unggah paket dan instruksi ke Claude atau alat produksi video yang mendukungnya.

## Integrasi
Frontend memakai Cloudflare Worker: `https://samoedra-animation-lab.nicksoas.workers.dev`

Secrets yang mungkin diperlukan pada Cloudflare Worker:
- `OPENAI_API_KEY` untuk penulisan, storyboard, dan gambar.
- `YOUTUBE_API_KEY` untuk riset YouTube.
- `ELEVENLABS_API_KEY` untuk voice-over ElevenLabs.

Jangan menaruh API key di frontend, repository publik, atau chat. Simpan sebagai Worker secret di Cloudflare.

## Batasan penting
- Riset YouTube memakai autocomplete/saran penelusuran dan sampel video publik. Skor peluang adalah estimasi, bukan volume pencarian resmi atau jaminan viral.
- API OpenAI dan ElevenLabs dapat memerlukan kredit/kuota berbayar.
- SAMOEDRA menyiapkan paket untuk Claude; aplikasi tidak mengklaim Claude dapat merender MP4 melalui API otomatis. Kemampuan membuat video bergantung pada produk/alat yang digunakan di sisi Claude.
- Upload ke YouTube dilakukan manual oleh pemilik channel.
- Periksa fakta, sumber, hak penggunaan visual, musik, dan suara sebelum publikasi.
