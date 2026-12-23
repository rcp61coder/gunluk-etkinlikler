// program.json'u yayından önce denetler: node denetle.mjs [eski-program.json]
import { readFileSync, existsSync } from 'node:fs';
const p = JSON.parse(readFileSync(new URL('program.json', import.meta.url), 'utf8')), h = [], hata = s => h.push(s);
const TUR = ['tiyatro', 'sinema', 'futbol', 'basketbol', 'motor', 'konser', 'standup', 'cocuk', 'opera', 'gezi', 'evde', 'film'];
const GUN = /^\d{4}-\d\d-\d\d$/, SAAT = /^([01]\d|2[0-3]):[0-5]\d$/, by = {};
if (p.surum !== 1) hata('surum 1 olmalı');
if (isNaN(Date.parse(p.guncelleme)) || Date.parse(p.guncelleme) > Date.now() + 3e5) hata('guncelleme geçersiz ya da gelecekte');
if (!p.gunler?.length || p.gunler.some(g => !GUN.test(g)) || p.gunler.join() !== [...new Set(p.gunler)].sort().join()) hata('gunler sıralı ve tekrarsız olmalı');
for (const e of p.etkinlik) {
  const w = e.id || JSON.stringify(e).slice(0, 60);
  if (!/^[a-z0-9]+$/.test(e.id || '')) hata(`${w}: id yalnız a-z ve 0-9`);
  if (by[e.id]) hata(`${w}: id iki kez`); by[e.id] = e;
  if (!GUN.test(e.gun)) hata(`${w}: gun`); if (!e.ileri && !p.gunler.includes(e.gun)) hata(`${w}: gun listede yok`);
  if (!TUR.includes(e.c)) hata(`${w}: c`); if (!['anadolu', 'avrupa', 'ev'].includes(e.y)) hata(`${w}: y`);
  for (const k of ['n', 'v', 'p', 'a']) if (!e[k] || typeof e[k] !== 'string') hata(`${w}: ${k} eksik`);
  if (/[<>]/.test(JSON.stringify(e))) hata(`${w}: < ya da > olamaz`);
  if (!Array.isArray(e.t) || e.t.some(t => !SAAT.test(t)) || (!e.ileri && !e.t.length) || [...e.t].sort().join() !== e.t.join()) hata(`${w}: t`);
  if (!Array.isArray(e.k) || e.k.some(k => !['git', 'izle'].includes(k)) || (!e.ileri && !e.k.length) || (e.k.length && !e.t.length)) hata(`${w}: k`);
  if (e.l && !/^https:\/\//.test(e.l)) hata(`${w}: l https olmalı`);
  const f = e.f || e.id; if (!p.foto[f] && !e.g) hata(`${w}: fotoğraf (${f}) ya da çizim yok`);
}
for (const [f, [ad, l]] of Object.entries(p.foto)) { if (!/^[a-z0-9]+$/.test(f) || !ad || !/^https:\/\//.test(l)) hata(`foto ${f}`); if (!existsSync(new URL(`foto/${f}.jpg`, import.meta.url))) hata(`foto/${f}.jpg yok`); }
for (const g of p.gunler) { if (!p.one[g]?.length) hata(`one ${g} boş`); if (!p.etkinlik.some(e => e.gun === g)) hata(`${g} boş`); }
for (const [g, l] of Object.entries(p.one)) for (const [i, s] of l) if (by[i]?.gun !== g || !s) hata(`one ${g} ${i}`);
for (const z of p.hazir) { if (new Set(z.e.map(x => by[x[0]]?.gun)).size !== 1) hata(`hazir ${z.n}: gün`); for (const [i, t, m] of z.e) if (!by[i]?.t.includes(t) || !by[i].k.includes(m)) hata(`hazir ${z.n} ${i}`); }
const m = p.menu; if (m) { if (m.gun && !GUN.test(m.gun)) hata('menu gun'); if (!Array.isArray(m.y) || m.y.some(x => typeof x !== 'string' || /[<>]/.test(x)) || (m.gun && m.y.length < 3)) hata('menu y'); for (const u of [m.l, m.x]) if (!/^https:\/\//.test(u)) hata('menu l, x'); }
if (process.argv[2] && process.argv[2] !== '-') { // Gelecekteki etkinlik sessizce kaybolmasın; iptalse bilerek --sil=id ver
  const izin = process.argv.slice(3).filter(a => a.startsWith('--sil=')).flatMap(a => a.slice(6).split(','));
  for (const e of JSON.parse(readFileSync(process.argv[2], 'utf8')).etkinlik) if (e.gun >= new Date(Date.now() + 108e5).toISOString().slice(0, 10) && !by[e.id] && !izin.includes(e.id)) hata(`${e.id} (${e.gun}) silinmiş`);
}
if (h.length) { console.error(h.join('\n')); process.exit(1); }
console.log(`Tamam: ${p.gunler.length} gün, ${p.etkinlik.length} etkinlik`);
