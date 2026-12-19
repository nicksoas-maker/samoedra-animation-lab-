# API & Integration Engineering Skill

## Tujuan
Membangun integrasi antarlayanan yang aman dan dapat dipelihara.

## Prosedur
1. Baca dokumentasi resmi API dan pastikan endpoint, versi, autentikasi, scope, serta batas kuota.
2. Rancang kontrak input/output dan validasi skema.
3. Simpan kredensial di server-side secret manager; jangan kirim secret ke browser atau log.
4. Terapkan timeout, retry terbatas dengan backoff, rate-limit handling, dan idempotency untuk operasi tulis.
5. Tangani pagination, error HTTP, respons kosong, perubahan skema, dan kegagalan parsial.
6. Gunakan sandbox/test mode bila tersedia sebelum operasi produksi.
7. Verifikasi hasil di layanan tujuan dan dokumentasikan izin serta biaya.

## Batasan
Jangan mengasumsikan API tersedia hanya karena sebuah layanan memiliki website. Jangan melakukan tindakan tulis tanpa izin pengguna yang jelas.
