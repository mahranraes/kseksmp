@echo off
chcp 65001 >nul
cd /d "%~dp0"
echo ==== Unggah Kepsek Digital SMP ke GitHub ====
echo.
where git >nul 2>nul
if errorlevel 1 (
  echo Git belum terpasang. Unduh dan pasang dulu: https://git-scm.com/download/win
  echo Setelah selesai, klik dua kali berkas ini lagi.
  pause
  exit /b 1
)
set "NM="
for /f "delims=" %%a in ('git config --global user.name 2^>nul') do set "NM=%%a"
if not defined NM (
  set /p NM=Nama Anda: 
  set /p EM=Email akun GitHub Anda: 
  git config --global user.name "%NM%"
  git config --global user.email "%EM%"
)
echo.
echo Buat repo kosong dulu di https://github.com/new  (jangan centang README).
set /p URL=Tempel alamat repo (https://github.com/NAMA/REPO.git): 
if not exist .git git init -b main
git add -A
git commit -m "Unggah proyek" >nul 2>nul
git remote remove origin >nul 2>nul
git remote add origin %URL%
git branch -M main
echo.
echo Jendela login GitHub mungkin muncul. Masuk lalu tunggu.
git push -u origin main
echo.
if errorlevel 1 (echo GAGAL. Pastikan repo benar-benar kosong dan alamatnya benar.) else (echo BERHASIL. Lanjut ke langkah 3: Settings - Pages - Source: GitHub Actions.)
pause
