# SAMOEDRA ANIMATION LAB

Studio animasi mobile-first untuk Android dan web.

## Fitur versi 0.2
- Editor ide dan naskah.
- Pemecah naskah menjadi storyboard.
- Editor judul, deskripsi, prompt visual, dan durasi setiap adegan.
- Narasi text-to-speech dari browser.
- Simpan proyek pada perangkat dan unduh data JSON.
- Render storyboard menjadi video vertikal 9:16 (WebM) dari browser.
- PWA dengan ikon api hitam dan dukungan cache offline.

## Website
Aktifkan GitHub Pages melalui Settings → Pages → Deploy from a branch → `main` → `/(root)`.
Alamat: https://nicksoas-maker.github.io/samoedra-animation-lab-/

## APK Android
Workflow GitHub Actions membangun APK debug. Buka tab Actions, pilih workflow **Build SAMOEDRA Android APK**, tunggu status selesai, lalu unduh artifact `samoedra-animation-lab-debug-apk`. Ekstrak ZIP dan pasang `app-debug.apk` pada HP Android.

## Batasan yang perlu diketahui
Versi ini belum memiliki AI generatif untuk membuat gambar/karakter atau video dari prompt. Render video saat ini menyusun kartu adegan dari teks dan menghasilkan WebM, bukan MP4. Fitur lokal tidak memakai API berbayar. Integrasi AI eksternal memerlukan layanan/model yang tersedia dan dapat memiliki batas gratis atau biaya.
