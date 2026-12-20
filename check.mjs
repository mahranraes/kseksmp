// Pemeriksaan cepat: berkas ada, rujukan di index.html valid, sintaks JavaScript benar, daftar cache PWA lengkap.
import { readFileSync, existsSync, readdirSync, statSync } from 'node:fs';
import { execFileSync } from 'node:child_process';

const html = readFileSync('index.html', 'utf8');
const refs = [...html.matchAll(/(?:href|src)="((?:assets\/|manifest)[^"]+)"/g)].map((m) => m[1]);
let ok = true;
for (const r of refs) {
  if (!existsSync(r)) { console.error('Berkas tidak ditemukan:', r); ok = false; }
}
if (!refs.length) { console.error('index.html tidak merujuk ke berkas assets'); ok = false; }
for (const f of ['assets/js/app.js', 'sw.js']) {
  try { execFileSync(process.execPath, ['--check', f], { stdio: 'inherit' }); } catch { ok = false; }
}
// Semua berkas di daftar cache sw.js harus ada
const sw = readFileSync('sw.js', 'utf8');
const daftar = sw.slice(sw.indexOf('BERKAS = ['), sw.indexOf('];', sw.indexOf('BERKAS = [')));
for (const m of daftar.matchAll(/'([^']+)'/g)) {
  if (m[1] !== './' && !existsSync(m[1])) { console.error('Ada di sw.js tapi tidak ditemukan:', m[1]); ok = false; }
}
// Setiap berkas di assets/ harus ada di daftar cache (agar tetap jalan offline), dan VERSI harus ada (dipakai build)
if (!/const VERSI = '[^']*';/.test(sw)) { console.error("sw.js harus punya baris: const VERSI = '...';"); ok = false; }
const dalamCache = new Set([...daftar.matchAll(/'([^']+)'/g)].map((m) => m[1]));
const semua = (d) => readdirSync(d).flatMap((n) => (statSync(`${d}/${n}`).isDirectory() ? semua(`${d}/${n}`) : [`${d}/${n}`]));
for (const f of semua('assets')) if (!dalamCache.has(f)) { console.error('Ada di assets/ tapi belum masuk daftar cache sw.js:', f); ok = false; }
try {
  const mf = JSON.parse(readFileSync('manifest.webmanifest', 'utf8'));
  for (const i of mf.icons) if (!existsSync(i.src)) { console.error('Ikon manifest hilang:', i.src); ok = false; }
} catch (e) { console.error('manifest.webmanifest tidak valid:', e.message); ok = false; }
console.log(ok ? 'OK: semua pemeriksaan lolos' : 'GAGAL');
process.exit(ok ? 0 : 1);
