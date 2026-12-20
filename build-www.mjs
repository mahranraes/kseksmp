// Menyalin berkas aplikasi ke folder keluaran.
//   node scripts/build-www.mjs            -> www/   (dipakai Capacitor untuk APK)
//   node scripts/build-www.mjs _site      -> _site/ (dipakai GitHub Pages)
// Jika variabel STAMP diisi (mis. STAMP=$GITHUB_SHA), VERSI di sw.js otomatis diganti
// sehingga cache offline pengguna selalu diperbarui tanpa perlu menaikkan versi manual.
import { rmSync, mkdirSync, cpSync, readFileSync, writeFileSync } from 'node:fs';

const out = process.argv[2] || 'www';
rmSync(out, { recursive: true, force: true });
mkdirSync(out);
for (const f of ['index.html', 'manifest.webmanifest', 'sw.js', 'assets']) cpSync(f, `${out}/${f}`, { recursive: true });

if (process.env.STAMP) {
  const cap = process.env.STAMP.slice(0, 8);
  const sw = readFileSync(`${out}/sw.js`, 'utf8');
  const baru = sw.replace(/const VERSI = '[^']*';/, `const VERSI = 'kepsek-${cap}';`);
  if (baru === sw) throw new Error("Baris \"const VERSI = '...';\" tidak ditemukan di sw.js");
  writeFileSync(`${out}/sw.js`, baru);
  console.log(`VERSI sw.js -> kepsek-${cap}`);
}
console.log(`${out}/ siap`);
