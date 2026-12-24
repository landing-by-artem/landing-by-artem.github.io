/* Pravi glavne strane iz delova: node alati/strane/gradi.mjs
   Sadržaj je u alati/strane/*.html, a ime firme samo u alati/ime.txt (menja se sa: python3 alati/ime.py NovoIme). */
import fs from 'fs';
const D = new URL('.', import.meta.url).pathname, K = D + '../../', deo = n => fs.readFileSync(D + n + '.html', 'utf8');
const IME = fs.readFileSync(K + 'alati/ime.txt', 'utf8').trim(), ADR = 'https://milan-i-arci.github.io/';
const NAV = [['sajtovi', 'Sajtovi'], ['radovi', 'Radovi'], ['mape', 'Mape'], ['qr-meni', 'QR meni'], ['stalci', 'Stalci'], ['kontakt', 'Pišite nam']];
const str = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
const veze = `<div class="veze"><a href="viber://chat?number=%2B381621892689"><b>Viber</b><span>+381 62 189 2689</span></a><a href="https://wa.me/381621892689"><b>WhatsApp</b><span>+381 62 189 2689</span></a><a href="mailto:web.automatizacija@gmail.com"><b>Email</b><span>web.automatizacija@gmail.com</span></a></div>`;
const kontakt = `  <section class="kraj" id="kontakt"><div class="kraj__u"><div><h2>Pišite nam</h2><p>Odgovaramo istog dana. Pošaljite ime lokala i napišite šta vam treba: sajt, mape, QR meni ili stalak.</p></div>${veze}</div></section>\n`;
const slika = (n, alt) => `<img src="img/novo/maketa-${n}.webp" srcset="img/novo/maketa-${n}-t.webp 760w, img/novo/maketa-${n}.webp 1200w" sizes="(max-width:899px) 100vw, 760px" width="1200" height="840" alt="${alt}" fetchpriority="high">`;
const glava = (b, h, p, dugmad = '', sl = '') => `  <section class="glava glava--${b}${sl ? '' : ' glava--bez'}"><div class="glava__u"><div class="glava__t"><h1>${h}</h1><p>${p}</p>${dugmad ? `<div class="glava__d">${dugmad}</div>` : ''}</div>${sl ? `<div class="glava__s">${sl}</div>` : ''}</div></section>\n`;
const USL = { sajtovi: ['Sajt', 'Gost na telefonu nađe meni, cene i rezerviše sto.', 'sajt'], mape: ['Mape', 'Ko u blizini traži kafić, vidi vaše slike, meni i radno vreme.', 'mape'], 'qr-meni': ['QR meni', 'Gost skenira kod na stolu i vidi cene.', 'qr'], stalci: ['Stalak', 'Gost prisloni telefon i odmah može da ostavi ocenu.', 'stalak'] };
const dalje = ja => `  <section class="dalje"><h2>Uz to ide i</h2><div class="dalje__u">${Object.entries(USL).filter(([k]) => k !== ja).map(([k, [n, o, m]]) => `<a class="dalje__a glava--${m}" href="${k}.html"><div><h3>${n}</h3><p>${o}</p></div><img src="img/novo/maketa-${m}-t.webp" width="760" height="532" alt="" loading="lazy"></a>`).join('')}</div></section>\n`;
const rad = n => deo('rad').split('\n').filter(l => n.some(x => l.includes('rad--' + x))).join('\n') + '\n';
const pisi = '<a class="btn btn--ink" href="kontakt.html">Pišite nam</a>', cene = (id) => `<a class="tiho" href="#${id}">Cene</a>`;

const S = {
  index: { t: `${IME} — sajtovi, mape i QR meni za lokale`, d: 'Pravimo sajtove za kafiće, restorane, salone, radnje i advokate, pravimo QR menije i NFC stalke za recenzije i sređujemo kartice na Google i Apple mapama.', js: ['logo', 'pocetna'],
    m: deo('hero') + `  <section class="radovi" id="radovi">\n    <div class="sec__head"><h2>Ovako izgledaju naši sajtovi</h2><p>Firme su izmišljene, sajtovi rade. Otvorite bilo koji.</p></div>\n${rad(['kvadrat', 'gromko', 'brica'])}    <p class="svi"><a class="btn" href="radovi.html">Pogledajte sve radove</a></p>\n  </section>\n` + kontakt },
  sajtovi: { t: `Sajtovi za kafiće, salone i majstore — ${IME}`, d: 'Isti kafić, tri sajta. Uporedite na živom primeru šta gost može da uradi na svakom.', js: ['sajtovi'],
    m: glava('sajt', 'Sajt na kom gost nađe meni, cene i rezerviše sto', 'Pravimo sajtove za kafiće, salone i majstore. Isti kafić napravili smo na tri načina, da vidite razliku.', '<a class="btn btn--ink" href="#tri">Uporedite tri sajta</a>' + cene('paketi'), slika('sajt', 'Maketa kafića Hlad: žuta kuća, veliko drvo i stolovi'))
      + `  <section class="sec sec--tri" id="tri">\n${deo('upo')}    <p class="svi svi--l"><a class="btn" href="radovi.html">Pogledajte i druge radove</a></p>\n${deo('kako')}  </section>\n` + deo('paketi') + dalje('sajtovi') + kontakt },
  radovi: { t: `Radovi — ${IME}`, d: 'Sajtovi za građevinsku firmu, prodavnicu odeće, berbernicu, cvećaru, optiku i druge. Svaki možete da otvorite i isprobate.', js: [],
    m: glava('papir', 'Pet radova, pet različitih zanata', 'Firme su izmišljene, sajtovi rade. Otvorite bilo koji.') + `  <section class="radovi radovi--s" id="radovi">\n${deo('rad')}${deo('jos')}  </section>\n` + kontakt },
  mape: { t: `Google i Apple mape za lokale — ${IME}`, d: 'Sređujemo karticu vašeg lokala na Google i Apple mapama: fotografije, meni, radno vreme i odgovori na recenzije.', js: [],
    m: glava('mape', 'Gost vas nađe na mapi pre nego što prođe pored', 'Sređujemo karticu vašeg lokala na Google mapama i Apple mapama: prave fotografije, meni, radno vreme i odgovori na recenzije. Kad neko u blizini traži „kafić“ ili „doručak“, vaš lokal izgleda kao mesto u koje vredi ući.', pisi + cene('cene-mape'), slika('mape', ''))
      + `  <section class="sec" id="mape">\n${deo('mape')}  </section>\n` + dalje('mape') + kontakt },
  'qr-meni': { t: `QR meni za kafiće i restorane — ${IME}`, d: 'Stalak sa QR kodom na svakom stolu i meni čije cene menjate sami. Što više stolova, to jeftiniji stalak.', js: ['qrkod', 'qr'],
    m: glava('qr', 'Gost skenira kod i vidi vaš meni', 'Stalak sa kodom stoji na svakom stolu. Kad promenite cenu, promeni se u svim telefonima, a stalci ostaju isti.', '<a class="btn btn--ink" href="#proba">Isprobajte meni</a>' + cene('cene-qr'), slika('qr', ''))
      + `  <section class="sec sec--tri" id="proba">\n${deo('qr')}  </section>\n` + dalje('qr-meni') + kontakt },
  stalci: { t: `NFC stalci za ocene na Google mapama — ${IME}`, d: 'Akrilni stalak za šank ili sto, sa NFC čipom i QR kodom. Gost prisloni telefon i otvori mu se stranica za ocenu.', js: ['stalci'],
    m: glava('stalak', 'Gost prisloni telefon i ostavi ocenu', 'Akrilni stalak za šank ili sto, sa NFC čipom i QR kodom. Gost prisloni telefon uz stalak i otvara mu se stranica za ocenu vašeg lokala na Google mapama. Pravimo ga sa vašim logotipom, u dnevnoj ili noćnoj verziji.', '<a class="btn btn--ink" href="#naruci">Naručite stalak</a>', slika('stalak', ''))
      + `  <section class="sec" id="stalci">\n${deo('stalci')}  </section>\n` + dalje('stalci') + kontakt },
  kontakt: { t: `Pišite nam — ${IME}`, d: 'Viber, WhatsApp ili email. Odgovaramo istog dana.', js: ['kontakt'],
    m: `  <section class="glava glava--zuta glava--bez glava--kon"><div class="glava__u"><div class="glava__t"><h1>Pišite nam</h1><p>Odgovaramo istog dana. Pošaljite ime lokala i napišite šta vam treba: sajt, mape, QR meni ili stalak.</p>${veze}</div>${deo('forma')}</div></section>\n` },
};
for (const [n, s] of Object.entries(S)) {
  const f = n === 'index' ? '' : n + '.html', dom = n === 'index' ? '#top' : 'index.html';
  fs.writeFileSync(K + n + '.html', `<!doctype html>
<html lang="sr-Latn">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${s.t}</title>
<meta name="description" content="${s.d}">
<meta property="og:title" content="${s.t}">
<meta property="og:description" content="${s.d}">
<meta property="og:image" content="${ADR}img/og.jpg">
<meta property="og:url" content="${ADR}${f}">
<link rel="canonical" href="${ADR}${f}">
<meta name="theme-color" content="#ECEBE7">
<meta name="twitter:card" content="summary_large_image">
<meta property="og:type" content="website">
<link rel="icon" href="img/favicon.svg" type="image/svg+xml">
<link rel="preload" href="fonts/unbounded-latin-500-normal.woff2" as="font" type="font/woff2" crossorigin>
${n === 'index' ? '<link rel="preload" href="fonts/unbounded-latin-900-normal.woff2" as="font" type="font/woff2" crossorigin>\n' : ''}<link rel="stylesheet" href="js/osnova.css">
<link rel="stylesheet" href="js/meni.css">
<link rel="stylesheet" href="js/pocetna.css">
<link rel="stylesheet" href="js/jezik.css">
<link rel="stylesheet" href="js/strane.css">
<script src="js/prelaz.js"></script>
<script src="js/jezik-rano.js"></script>
</head>
<body class="s-${n}">
<a class="skip" href="#sadrzaj">Preskoči na sadržaj</a>
<header class="zag" id="zag">
  <div class="zag__u">
    <a class="zag__ime" href="${dom}">${IME}</a>
    <nav class="zag__n" id="meni" aria-label="Glavni meni">${NAV.map(([k, v]) => `<a href="${k}.html"${k === n ? ' aria-current="page"' : ''}>${v}</a>`).join('')}</nav>
    <div data-jezik></div>
    <button class="zag__m" type="button" aria-expanded="false" aria-controls="meni"><span>Meni</span><i aria-hidden="true"></i></button>
  </div>
</header>
<main class="wrap" id="sadrzaj">
${s.m}</main>
<footer class="wrap"><span>${IME}, Sombor</span><span>Fotografije u primerima: Unsplash</span></footer>
<script src="js/strana.js"></script>
${s.js.map(x => `<script src="js/${x}.js"></script>\n`).join('')}<script src="js/prevodi.js"></script>
<script src="js/jezik.js"></script>
</body>
</html>
`);
}
