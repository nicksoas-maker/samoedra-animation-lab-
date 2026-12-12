# SAMOEDRA Voice Studio — mesin suara Indonesia dengan referensi aksen Klaten

Voice Studio memiliki dua cara pemutaran:

1. **Pratinjau perangkat**: memakai SpeechSynthesis Android/browser. Gratis dan langsung berjalan jika perangkat memiliki suara yang cocok.
2. **Generate Audio WAV**: memakai proxy Cloudflare Worker menuju server **Laras TTS** yang di-host sendiri. Laras menghasilkan Bahasa Indonesia dan mendukung voice reference (kloning suara dari sampel yang diizinkan).

## Batas yang harus dipahami

- Laras adalah engine Bahasa Indonesia, **bukan model dialek Klaten**.
- Agar hasil punya nuansa Klaten, siapkan rekaman referensi suara Bahasa Indonesia yang memang dibawakan dengan logat Klaten. Hasil tetap harus diuji dengar; tidak dijamin identik.
- Gunakan rekaman suara sendiri atau suara yang pemiliknya memberi izin.
- Kode Laras berlisensi MIT/Apache-2.0. Bobot Pocket TTS Indonesian yang dirujuk proyek Laras berlisensi CC-BY-4.0; ikuti kewajiban atribusi dan lisensi pada repositori Laras/NOTICE.
- Server TTS membutuhkan CPU/RAM dan harus tetap aktif. Cloudflare Worker hanya menjadi proxy, bukan tempat menjalankan model berat. Hosting gratis yang selalu aktif tidak dijamin tersedia.

Proyek Laras: https://github.com/Urdemonlord/laras-tts

## Menyiapkan server Laras

Ikuti instruksi resmi Laras untuk mengunduh model dan menjalankan Docker. Contoh ringkas dari README Laras:

```bash
git clone https://github.com/Urdemonlord/laras-tts
cd laras-tts
scripts/unduh-model.sh
docker compose up -d
```

Uji server di mesin yang sama:

```bash
curl -X POST http://localhost:8080/tts \
  -H 'content-type: application/json' \
  -d '{"text":"Sugeng enjing, piye kabarmu dina iki?"}' \
  -o hasil.wav -D -
```

Pastikan server merespons audio WAV. Untuk akses dari Cloudflare Worker, sediakan URL HTTPS publik yang aman menuju endpoint `/tts` (misalnya melalui reverse proxy/TLS). Jangan membuka server tanpa pembatasan akses.

## Referensi suara laki-laki/perempuan

Rekam sampel 10–15 detik per suara, tanpa musik latar dan dengan artikulasi jelas. Simpan di server Laras, lalu atur jalur berkas referensi pada variabel Worker berikut:

- `JAVANESE_TTS_VOICE_MALE` — path berkas referensi suara laki-laki di server Laras.
- `JAVANESE_TTS_VOICE_FEMALE` — path berkas referensi suara perempuan di server Laras.
- `JAVANESE_TTS_VOICE` — fallback jika hanya ada satu referensi suara.

Jalur tersebut adalah path lokal di mesin Laras, bukan URL audio. Jika tidak diatur, Laras menggunakan suara default yang dikonfigurasi di server.

## Cloudflare Worker

Di Cloudflare Dashboard → Workers & Pages → worker `samoedra-animation-lab` → Settings → Variables and Secrets, atur:

- `JAVANESE_TTS_URL` — URL HTTPS lengkap, contoh `https://tts.domainmu.id/tts`.
- `JAVANESE_TTS_TOKEN` — opsional, hanya jika reverse proxy/server TTS memang memeriksa Bearer token.
- `JAVANESE_TTS_VOICE_MALE`, `JAVANESE_TTS_VOICE_FEMALE`, atau `JAVANESE_TTS_VOICE` — opsional, sesuai path referensi di server.

Worker mengirim `POST { "text": "...", "voice": "...", "takes": 1 }` dan meneruskan hasil audio WAV/MP3 ke halaman Voice Studio. Setelah mengubah `cloudflare-worker.js`, deploy ulang Worker melalui workflow/deployment yang sudah dipakai repo.

## Status implementasi

- Halaman Voice Studio: tersedia.
- Pemeriksaan status konfigurasi Worker: ditambahkan.
- Adapter Worker untuk format API Laras `/tts`: ditambahkan pada branch kerja.
- Server Laras, sampel suara, dan URL HTTPS publik: **belum dipasang oleh perubahan kode ini**. Generate Audio belum dapat dipakai sampai tiga hal tersebut tersedia.
- Logat Klaten: perlu rekaman sampel dan uji dengar; belum boleh diklaim sebagai aksen Klaten yang sudah tervalidasi.

