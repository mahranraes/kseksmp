#!/usr/bin/env bash
# Unggah proyek ke GitHub: ./unggah-ke-github.sh  (Mac/Linux; bisa juga dobel-klik dengan "Run in Terminal")
set -e
cd "$(dirname "$0")"
echo "==== Unggah Kepsek Digital SMP ke GitHub ===="
command -v git >/dev/null || { echo "Git belum terpasang: https://git-scm.com/downloads"; exit 1; }
if [ -z "$(git config --global user.name || true)" ]; then
  read -rp "Nama Anda: " NM; read -rp "Email akun GitHub Anda: " EM
  git config --global user.name "$NM"; git config --global user.email "$EM"
fi
echo; echo "Buat repo kosong dulu di https://github.com/new (jangan centang README)."
read -rp "Tempel alamat repo (https://github.com/NAMA/REPO.git): " URL
[ -d .git ] || git init -b main >/dev/null
git add -A
git commit -m "Unggah proyek" >/dev/null 2>&1 || true
git remote remove origin 2>/dev/null || true
git remote add origin "$URL"
git branch -M main
if git push -u origin main; then
  echo; echo "BERHASIL. Lanjut ke langkah 3: Settings > Pages > Source: GitHub Actions."
else
  echo; echo "GAGAL. Pastikan repo benar-benar kosong dan alamatnya benar."; exit 1
fi
