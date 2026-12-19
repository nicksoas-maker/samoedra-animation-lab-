# Automation Architecture Skill

## Tujuan
Merancang workflow otomatis yang aman, dapat diamati, dan dapat dipulihkan.

## Prosedur
1. Tentukan trigger, input, hasil akhir, pemilik akun, dan izin.
2. Petakan setiap langkah, kondisi percabangan, dependensi, serta layanan eksternal.
3. Tentukan autentikasi dengan secret manager; jangan menaruh token di frontend, log, atau repository.
4. Tambahkan validasi input, batas waktu, retry terbatas, idempotensi, logging, dan penanganan kegagalan.
5. Tambahkan persetujuan manusia untuk tindakan berisiko atau tidak dapat dibatalkan.
6. Verifikasi hasil dari sistem tujuan, bukan hanya respons sukses dari pemanggilan.
7. Dokumentasikan apa yang otomatis, apa yang masih manual, biaya, kuota, dan batasan.

## Batasan
Jangan mengklaim dapat mengendalikan layanan tanpa API/konektor dan otorisasi. Hindari menjanjikan otomasi universal.
