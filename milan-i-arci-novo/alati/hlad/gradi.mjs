/* node alati/hlad/gradi.mjs         -> radovi/hlad/{osnovni,pro,maks}, slike sa Unsplash-a
   FOTO=1 node alati/hlad/gradi.mjs  -> isto, ali sve slike skine u radovi/hlad/foto i veže ih lokalno (treba internet) */
import { createHash } from 'node:crypto';
import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url';
const K = path.join(path.dirname(fileURLToPath(import.meta.url)), '../../radovi/hlad');
const skini = async (s, f) => {
  const rel = path.relative(path.dirname(f), 'foto').replaceAll('\\', '/'), svi = [...new Set(s.match(/https:\/\/images\.unsplash\.com\/photo-[^"\s]+/g) || [])];
  for (const u of svi) {
    const pun = u.replaceAll('&amp;', '&'), ime = createHash('sha1').update(pun).digest('hex').slice(0, 12) + '.jpg', cilj = path.join(K, 'foto', ime);
    if (!fs.existsSync(cilj)) { const r = await fetch(pun); if (!r.ok) throw new Error(r.status + ' ' + pun); fs.mkdirSync(path.dirname(cilj), { recursive: true }); fs.writeFileSync(cilj, Buffer.from(await r.arrayBuffer())) }
    s = s.split(u + '"').join(rel + '/' + ime + '"').split(u + ' ').join(rel + '/' + ime + ' ');
  } return s;
};
const pisi = async (f, s) => { if (process.env.FOTO) s = await skini(s, f); const p = path.join(K, f); fs.mkdirSync(path.dirname(p), { recursive: true }); fs.writeFileSync(p, s); console.log(f, (s.length / 1024).toFixed(1) + ' KB') };
await pisi('osnovni/index.html', (await import('./osnovni.mjs')).default());
for (const paket of ['pro', 'maks']) if (fs.existsSync(new URL(`./${paket}.mjs`, import.meta.url))) for (const [f, s] of Object.entries((await import(`./${paket}.mjs`)).default())) await pisi(`${paket}/${f}`, s);
