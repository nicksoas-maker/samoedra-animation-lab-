# SAMOEDRA Voice Studio — koneksi mesin TTS Jawa

Voice Studio memakai dua jalur:

1. **Pratinjau perangkat**: SpeechSynthesis Android/browser. Gratis, tetapi pilihan suara mengikuti perangkat dan bukan jaminan logat Klaten.
2. **Generate Audio Jawa**: proxy Cloudflare Worker ke mesin TTS yang di-host sendiri. Endpoint ini mengembalikan audio WAV/MP3 yang dapat diputar dan diunduh.

## Status penting

Halaman dan jalur proxy sudah ditambahkan ke repositori. Mesin model TTS Jawa belum dipasang/di-host, sehingga tombol Generate Audio Jawa akan memberi pesan konfigurasi sampai `JAVANESE_TTS_URL` diisi. Tidak ada API TTS berbayar yang otomatis digunakan.

## Kontrak endpoint mesin TTS

Worker mengirim POST JSON ke `JAVANESE_TTS_URL`:

```json
{
  "text": "Sugeng enjing, piye kabarmu?",
  "language": "jv",
  "dialect": "klaten",
  "speaker": "male",
  "speed": 1.0,
  "format": "wav"
}
```

Endpoint harus membalas bytes audio secara langsung dengan header `Content-Type: audio/wav` atau `audio/mpeg`. Respons JSON/base64 tidak diterima oleh proxy ini. Jika endpoint memerlukan autentikasi, pasang secret `JAVANESE_TTS_TOKEN`; Worker akan mengirim `Authorization: Bearer <token>`.

## Cloudflare Worker secrets

Tambahkan melalui Cloudflare Dashboard → Workers & Pages → worker `samoedra-animation-lab` → Settings → Variables and Secrets:

- `JAVANESE_TTS_URL` — URL HTTPS endpoint TTS yang kompatibel.
- `JAVANESE_TTS_TOKEN` — opsional, token endpoint TTS.

Setelah mengubah `cloudflare-worker.js`, deploy ulang Worker. Mengubah GitHub saja tidak otomatis mengubah Worker kecuali pipeline deploy memang disiapkan.

## Lisensi dan pemilihan model

Jangan menganggap semua repositori yang menyebut “open source” mengizinkan penggunaan komersial. Beberapa checkpoint Jawa yang ditemukan memiliki batasan non-komersial. Contohnya model MMS Javanese berlisensi CC-BY-NC-4.0; repositori TTS-Indonesia-Gratis juga menulis “DO NOT USE FOR COMMERCIAL PURPOSES”. Jangan memasang bobot tersebut untuk konten monetisasi/produk komersial tanpa izin yang sesuai.

Model Jawa umum juga belum tentu punya aksen Klaten. Untuk klaim “logat Klaten”, perlu uji dengar penutur Klaten dan/atau data pelatihan yang memang mewakili dialek itu.

## Batas keamanan

- Worker membatasi teks sampai 12.000 karakter dan audio sampai 25 MB.
- Endpoint harus HTTPS.
- Jangan menaruh token TTS di HTML/frontend.
- Gunakan endpoint privat milik sendiri; jangan mengirim naskah sensitif ke layanan pihak ketiga tanpa memahami kebijakan datanya.
