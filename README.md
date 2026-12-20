# Kepsek Digital SMP

Aplikasi web offline (PWA) untuk kepala sekolah SMP. Tanpa build: dapat dipasang ke layar utama dan berjalan tanpa internet.
Semua data tersimpan di `localStorage` perangkat pengguna (cadangkan lewat menu **Cadangan**).

## Fitur
- Beranda bergaya aplikasi guru: banner, kutipan harian, agenda hari ini, statistik, menu cepat
- Agenda, pembinaan guru, notulen, undangan, surat keluar/masuk, buku agenda, data guru
- Dokumen kerja (9 jenis): buat draft, simpan, edit ulang, salin dari dokumen terdahulu
- Riwayat dokumen, dikelompokkan per jenis
- Laporan bulanan (manajerial dan aktivitas), unduh PDF/Word/Excel
- Tombol Kembali (juga mengikuti tombol back browser), tombol X untuk menutup aplikasi
- Dokumen yang terakhir dikerjakan tersimpan otomatis dan muncul di Beranda
- Bisa dipasang (PWA) dan berjalan offline; font Nunito sudah dibundel
- Cadangan dan impor cadangan (berkas JSON)
- Tema terang/gelap, ukuran huruf, logo kop, tanda tangan dan stempel digital

## Struktur
```
index.html            kerangka halaman
manifest.webmanifest  data pemasangan PWA
sw.js                 service worker (cache offline)
scripts/serve.mjs     server pengembangan (npm start)
scripts/build-www.mjs penyalin berkas ke www/ (APK) atau _site/ (Pages)
.devcontainer/        pengaturan GitHub Codespaces
android-res/          ikon, kunci, dan plugin Java untuk APK
assets/fonts/         font Nunito (woff2)
assets/icons/         ikon aplikasi
assets/css/style.css  seluruh tampilan
assets/js/app.js      seluruh logika (tanpa dependensi)
scripts/check.mjs     pemeriksaan sintaks dan rujukan berkas
.github/workflows/    CI + penerbitan GitHub Pages
```

## Menjalankan
```bash
npm start          # lalu buka http://localhost:8080 (server Node bawaan, tanpa dependensi)
npm run check      # pemeriksaan cepat (Node 18+)
npm run build:site # hasil siap terbit ke folder _site/ (opsional, CI melakukannya otomatis)
```
Service worker hanya aktif di `https` atau `localhost`, jadi gunakan `npm start`, bukan membuka `index.html` langsung.

## Mulai di GitHub (3 langkah)
1. **Buat repo kosong:** buka https://github.com/new, beri nama, pilih *Public*, **jangan** centang README, klik *Create repository*. Salin alamat `https://github.com/NAMA/REPO.git`.
2. **Unggah:** klik dua kali `UNGGAH-KE-GITHUB.bat` (Windows) atau jalankan `./unggah-ke-github.sh` (Mac/Linux). Tempel alamat repo, login GitHub bila diminta. Perlu [Git](https://git-scm.com/downloads) terpasang.
3. **Aktifkan situs:** di repo, **Settings → Pages → Source: GitHub Actions**, lalu buka tab **Actions** dan tunggu hijau (sekitar 1 menit). Alamat situs muncul di sana. Jika pada langkah ini workflow sudah terlanjur merah, klik **Re-run all jobs**.

Data pengguna disimpan di perangkat masing-masing, bukan di repo.

### Mengedit langsung di browser (Codespaces)
Di halaman repo: **Code → Codespaces → Create codespace on main**. Editor VS Code terbuka di browser, aplikasi otomatis berjalan dan terbuka lewat tab **Ports** (port 8080). Ubah berkas, muat ulang, lalu **Commit** dari panel Source Control. Cara ini juga bisa dipakai dari HP/tablet. Untuk perubahan kecil, tombol pensil (✏️) atau tombol `.` di halaman repo membuka editor web tanpa server.

### Alur kerja yang disarankan
1. Buat cabang baru, ubah, lalu buka Pull Request. Pemeriksaan (`npm run check`) berjalan otomatis.
2. Gabungkan (merge) ke `main`; situs terbit otomatis.
3. Versi cache offline (`VERSI` di `sw.js`) **otomatis** diganti dengan kode commit saat terbit, tidak perlu dinaikkan manual. Yang perlu diingat hanya: berkas baru di `assets/` harus didaftarkan di `BERKAS` pada `sw.js` (pemeriksaan akan gagal jika lupa).
4. Untuk rilis APK, lihat bagian di bawah.

## Catatan pengembangan
- `app.js` memakai fungsi global karena atribut `onclick` di templat HTML. Jika ingin dimodularisasi, pindahkan penanganan klik ke `addEventListener`.
- Data memakai kunci `ksd` di `localStorage`. Dokumen kerja ada di `S.dx`; sisa data versi lama dimigrasikan otomatis oleh `migr()`.
- Penyimpanan ke `localStorage` ditunda 400 ms (debounce) dan dipaksa tulis saat tab disembunyikan/ditutup.
- Service worker butuh `https` atau `localhost`. `VERSI` di `sw.js` diganti otomatis saat terbit ke Pages; saat bekerja lokal, perubahan langsung terlihat karena `npm start` tidak menyimpan cache server (jika tampilan lama masih muncul, pilih *Unregister* service worker di DevTools → Application).

## Membuat APK (GitHub Actions)
1. Push semua berkas ke GitHub (termasuk `package-lock.json`, `capacitor.config.json`, folder `android-res/` dan `.github/`).
2. Buka tab **Actions → Bangun APK → Run workflow**. Atau buat tag, misalnya `git tag v1.1.0 && git push --tags`, maka APK juga dilampirkan ke **Releases**.
3. Setelah hijau, unduh `kepsek-digital-smp-apk` di bagian **Artifacts** (zip berisi `kepsek-digital-smp.apk`), lalu pasang di HP.

Catatan:
- Proyek Android dibuat otomatis oleh Capacitor 6 di server (folder `android/` tidak perlu di-commit).
- APK ditandatangani dengan kunci tetap di `android-res/debug.keystore`, jadi APK baru bisa menimpa yang lama tanpa menghapus data. Ini kunci debug (publik); cukup untuk dipasang langsung, bukan untuk Play Store.
- Di APK, tombol unduh (Word/Excel/Cadangan) membuka menu **Bagikan/Simpan**, dan PDF memakai dialog cetak Android (pilih "Simpan sebagai PDF").
- Setiap build menaikkan `versionCode` mengikuti nomor run.
