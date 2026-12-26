/* Dijalankan oleh Vercel (lihat vercel.json): menyalin game ke folder situs/.
   Paket gratis Vercel hanya untuk situs nonkomersial, jadi papan iklan di sana memajang poster game.
   Setelah pindah ke paket Pro, isi variabel lingkungan IKLAN dengan 1, lalu terbitkan ulang. */
import fs from 'fs';
const iklan = process.env.IKLAN === '1', domain = process.env.VERCEL_PROJECT_PRODUCTION_URL;
fs.rmSync('situs', { recursive: true, force: true }); fs.mkdirSync('situs');
for (const f of ['game.js', 'style.css', 'sw.js', 'manifest.webmanifest', 'gambar', 'vendor', ...(iklan ? ['iklan'] : [])]) fs.cpSync(f, 'situs/' + f, { recursive: true });
let h = fs.readFileSync('index.html', 'utf8'); const alamat = h.match(/property="og:url" content="([^"]+)"/)[1];
if (!iklan) h = h.replace(/<meta name="repo"[^>]*>\n/, '').replace(' https://api.github.com', '');
if (domain) h = h.replaceAll(alamat, `https://${domain}/`);
fs.writeFileSync('situs/index.html', h); console.log(`situs/ siap, alamat ${domain || alamat}, iklan ${iklan ? 'menyala' : 'mati'}`);
