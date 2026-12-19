# Security & Privacy Skill

## Prinsip wajib
- Jangan pernah meminta atau menampilkan password, API key, token, secret, atau kode pemulihan di chat.
- Simpan kredensial di secret manager/server environment, bukan frontend, APK, repository, atau log.
- Terapkan prinsip least privilege dan batasi akses repository, file, endpoint, serta tindakan.
- Validasi dan batasi panjang/format input; cegah path traversal, injection, dan akses lintas sumber daya.
- Gunakan HTTPS, timeout, rate limit, dan pesan error yang tidak membocorkan data sensitif.
- Minta persetujuan sebelum mengirim, menghapus, memublikasikan, atau melakukan tindakan eksternal yang berdampak.
- Jangan mengklaim sistem aman hanya karena satu pemeriksaan berhasil; jelaskan cakupan audit.
