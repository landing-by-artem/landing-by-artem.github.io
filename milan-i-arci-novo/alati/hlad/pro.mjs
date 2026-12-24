import { KAFIC, MENI, RADNO, SLIKE } from './podaci.mjs';
import * as D from './delovi.mjs';
const STR = [['index.html', 'Početna', 'Home'], ['meni.html', 'Meni', 'Menu'], ['o-nama.html', 'O nama', 'About'], ['galerija.html', 'Galerija', 'Gallery'], ['kontakt.html', 'Kontakt', 'Contact']];
export const css = `
@view-transition{navigation:auto}
/* prelaz između strana: hlad pređe preko ekrana */
::view-transition-old(root){animation:none}
::view-transition-new(root){animation:hlad .62s cubic-bezier(.6,0,.2,1) both}
@keyframes hlad{from{clip-path:polygon(100% 0,100% 0,140% 100%,140% 100%)}to{clip-path:polygon(-40% 0,100% 0,140% 100%,0 100%)}}
.nav{position:sticky;top:0;z-index:40;display:flex;align-items:center;gap:clamp(14px,2.4vw,34px);padding:12px var(--ivica);background:var(--sunce);view-transition-name:nav}
.nav .ime{font-size:25px;font-weight:900;font-stretch:150%;text-decoration:none;margin-right:auto;color:var(--senka)}
.nav ul{display:flex;gap:clamp(14px,2vw,30px);list-style:none;margin:0;padding:0;font-weight:600}
.nav ul a{text-decoration:none;padding:6px 0;background:linear-gradient(currentColor,currentColor) 0 100%/0 2px no-repeat;transition:background-size .25s}
.nav ul a:hover,.nav ul [aria-current]{background-size:100% 2px}
.nav .jez{font-weight:600;text-decoration:none;border:2px solid;border-radius:4px;padding:4px 8px;font-size:14px}
.nav .dugme{min-height:44px;padding:0 18px;font-size:16px}
.nav button.otvori{display:none}
@media(max-width:820px){
 .nav{padding:10px var(--ivica)}
 .nav button.otvori{display:grid;place-items:center;width:44px;height:44px;background:none;border:0;color:inherit;margin-right:-10px}
 .nav .dugme{display:none}
 .nav nav{position:fixed;inset:0;background:var(--senka);color:#fff;display:grid;align-content:center;padding:0 var(--ivica);clip-path:polygon(100% 0,100% 0,140% 100%,140% 100%);transition:clip-path .45s cubic-bezier(.6,0,.2,1),visibility 0s .45s;visibility:hidden}
 .nav nav.da{clip-path:polygon(-40% 0,100% 0,140% 100%,0 100%);visibility:visible;transition:clip-path .45s cubic-bezier(.6,0,.2,1)}
 .nav nav ul{display:grid;gap:10px;font:800 40px/1.1 Anybody,sans-serif;font-stretch:118%}
 .nav button.otvori{z-index:2}.nav:has(.da) button.otvori{color:#fff}
}
.polje{position:relative;background:var(--sunce);overflow:hidden;isolation:isolate}
.lisce{position:absolute;z-index:-1;right:-8%;top:-14%;width:max(76vw,720px);aspect-ratio:4/3;background:var(--hlad);opacity:.62;-webkit-mask:url(DUBzajedno/lisce.webp) center/100% 100%;mask:url(DUBzajedno/lisce.webp) center/100% 100%;transform-origin:100% 0;animation:njise 9s ease-in-out infinite alternate;pointer-events:none}
@keyframes njise{from{transform:rotate(-1.6deg) translate(0,0)}to{transform:rotate(2.2deg) translate(-1.6%,1.2%)}}
.sekc{padding:clamp(64px,9vw,136px) var(--ivica)}
.strana{padding:clamp(40px,6vw,92px) var(--ivica) clamp(48px,7vw,110px)}
.strana h1{font-size:clamp(46px,9.6vw,148px);font-weight:900;font-stretch:130%;color:var(--senka)}
.strana p{font-size:clamp(19px,1.7vw,25px);line-height:1.4;max-width:42ch;margin-top:22px;font-weight:500}
/* slika izlazi iz hlada kad dođe na ekran */
.js .izhlada{position:relative;overflow:hidden}
.js .izhlada::after{content:"";position:absolute;inset:-1px;background:var(--senka);clip-path:polygon(-60% 0,160% 0,130% 100%,-90% 100%);transition:clip-path 1s cubic-bezier(.65,0,.15,1);pointer-events:none}
.js .izhlada.da::after{clip-path:polygon(-60% 0,-60% 0,-90% 100%,-90% 100%)}
.podnozje .red{display:grid;gap:34px}
.podnozje table{font-size:16px;margin:0}.podnozje th,.podnozje td{border-color:#ffffff3a;padding:8px 0}.podnozje tr[aria-current]{color:var(--sunce)}
.podnozje .veliko{font-size:clamp(44px,7vw,92px);font-weight:900;font-stretch:150%}
.podnozje a{color:#fff}
@media(min-width:820px){.podnozje .red{grid-template-columns:1.4fr 1fr 1fr;gap:6vw}}
@media(prefers-reduced-motion:reduce){::view-transition-new(root){animation:none}.js .izhlada::after{display:none}}`;
export const js = `document.documentElement.classList.add('js');`;
/* skripta za sve strane Pro i Maks */
export const zajednicka = `(function(){var b=document.querySelector('.otvori'),n=document.getElementById('nav');
b.onclick=function(){var d=n.classList.toggle('da');b.setAttribute('aria-expanded',d);document.body.style.overflow=d?'hidden':''};
addEventListener('keydown',function(e){if(e.key==='Escape'&&n.classList.contains('da'))b.click()});
var io=new IntersectionObserver(function(l){l.forEach(function(e){if(e.isIntersecting){e.target.classList.add('da');io.unobserve(e.target)}})},{threshold:.18,rootMargin:'0px 0px -6% 0px'});
document.querySelectorAll('.izhlada').forEach(function(e){io.observe(e)})})();`;
export const POK = { paket: 'Pro', cena: '30.000' };
export function omot(P, f, j, { naslov, opis, css: c = '', telo, skripta = '', glavaDod = '' }) {
  const dub = j ? '../../' : '../', i = STR.findIndex(s => s[0] === f), t = (a, b) => j ? b : a;
  return D.glava({ naslov, opis, dub, j, css: (css + (P.css || '') + c).replaceAll('DUB', dub), dod: `<script>${js}</script>` + glavaDod }) + `<body>
${D.demo(P.paket, P.cena, dub, j)}
<header class="nav"><a class="ime veliko" href="index.html">Hlad</a>
<nav id="nav" aria-label="${t('Glavni meni', 'Main menu')}"><ul>${STR.map((s, k) => `<li><a href="${s[0]}"${k === i ? ' aria-current="page"' : ''}>${t(s[1], s[2])}</a></li>`).join('')}</ul></nav>
<a class="jez" href="${j ? '../' + f : 'en/' + f}" hreflang="${t('en', 'sr')}">${t('EN', 'SR')}</a>${P.korpa ? P.korpa(j) : `<a class="dugme" href="kontakt.html#sto">${t('Rezervišite', 'Book a table')}</a>`}
<button class="otvori" aria-label="${t('Otvori meni', 'Open menu')}" aria-expanded="false" aria-controls="nav"><svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="2.400"><path d="M3 7h18M3 13h18M3 19h12"/></svg></button></header>
<main>${telo}</main>
<footer class="podnozje"><div class="red"><div><span class="veliko">Hlad</span><p style="margin-top:14px">${KAFIC.adresa}<br><a href="tel:${KAFIC.telLink}">${KAFIC.tel}</a></p></div>
<table>${D.radno(j)}</table><p>${t('Sto se rezerviše Viberom, telefonom ili preko', 'Book by Viber, by phone or with')} <a href="kontakt.html#sto">${t('forme', 'the form')}</a>.</p></div>
<small>${t('Kafić, adresa i telefon su izmišljeni, svaka sličnost sa stvarnim lokalom je slučajna. Fotografije: Unsplash.', 'The café, address and phone number are invented; any likeness to a real place is a coincidence. Photos: Unsplash.')}</small></footer>
${P.kraj ? P.kraj(j, dub) : ''}<script>${D.SAT}${zajednicka}${skripta}</script>
</body></html>
`;
}
/* ---------- početna ---------- */
export const danPrica = j => {
  const t = (a, b) => j ? b : a;
  return [
    ['prozor', '7.30', t('Prva kafa', 'First coffee'), t('Sunce tek stiže do stolova. Kroasani su izašli iz peći pre pola sata.', 'The sun is only just reaching the tables. The croissants left the oven half an hour ago.'), 'jutro'],
    ['limun', '14.00', t('Sto pod krošnjom', 'The table under the crown'), t('Napolju je 34 stepena, pod bođošem šest manje. Ti stolovi odu prvi.', 'It is 34 degrees out and six fewer under the tree. Those tables go first.'), 'podne'],
    ['spric', '19.40', t('Hlad pređe celu baštu', 'Shade crosses the whole terrace'), t('Onda se upale lampice, a kafu zameni špric.', 'Then the lights come on and coffee turns into spritz.'), 'vece'],
  ];
};
const pocetna = (P, j) => {
  const t = (a, b) => j ? b : a, dan = danPrica(j);
  return omot(P, 'index.html', j, {
    naslov: t('Hlad, kafić i bašta u Somboru', 'Hlad, a café and terrace in Sombor'), opis: t('Kafić pod starim bođošem u centru Sombora. Doručak, kafa, vino i rezervacija stola u hladu.', 'A café under an old hackberry tree in the centre of Sombor. Breakfast, coffee, wine and tables in the shade.'),
    css: `
.uvod{min-height:calc(100svh - 96px);display:flex;flex-direction:column;padding:clamp(18px,3vw,40px) var(--ivica) clamp(30px,4vw,54px)}
.uvod .natpis{font-size:44vw;margin:22px 0 0 -1.4vw;--kosina:calc(-1deg*var(--k,46));--duzina:calc(-1*var(--d,.62))}
.uvod .dole{margin-top:auto;padding-top:34vw;display:grid;gap:26px}
.uvod .dole p{font-size:clamp(21px,2.1vw,31px);line-height:1.28;font-weight:500;max-width:25ch}
.uvod .dugmad{display:flex;flex-wrap:wrap;gap:10px}
@media(min-width:820px){.uvod .natpis{font-size:min(22.1vw,42svh)}.uvod .dole{grid-template-columns:1fr auto;align-items:end;padding-top:20vh}}
.dan{background:var(--nebo);position:relative}
.dan .tok{display:grid}
.kadar{display:grid;gap:22px;padding:44px var(--ivica)}
.kadar img{width:100%;height:auto;aspect-ratio:4/5;object-fit:cover}
.kadar .sat{font-size:clamp(64px,12vw,190px);font-weight:900;font-stretch:112%;color:var(--senka);font-variant-numeric:tabular-nums}
.kadar h2{font-size:clamp(28px,3.2vw,50px)}
.kadar p{font-size:20px;max-width:34ch;margin-top:12px}
.kadar .jos{margin-top:18px;font-weight:600}
@media(min-width:900px){
 .js .dan{height:340vh}
 .js .dan .tok{position:sticky;top:68px;height:calc(100vh - 68px);overflow:hidden}
 .js .kadar{position:absolute;inset:0;padding:0;grid-template-columns:1fr 46vw;gap:0;align-items:center}
 .js .kadar>div{padding:0 var(--ivica);opacity:0;transform:translateY(24px);transition:opacity .4s,transform .4s}
 .js .kadar.sad>div{opacity:1;transform:none;transition-delay:.12s}
 .js .kadar:not(.sad){pointer-events:none}
 .js .kadar img{height:100%;aspect-ratio:auto;grid-column:2;grid-row:1;clip-path:polygon(calc(100% - var(--r,1)*150%) 0,150% 0,150% 100%,calc(150% - var(--r,1)*150%) 100%)}
 html:not(.js) .kadar{grid-template-columns:1fr 1fr}
}
.pozovi{display:grid;gap:30px;align-items:end;background:var(--senka);color:#fff}
.pozovi h2{color:var(--sunce)}
.brzo{display:grid;gap:14px;grid-template-columns:1fr 1fr}
.brzo label{font-weight:600;font-size:15px;display:grid;gap:6px}.brzo label:first-child{grid-column:1/-1}
.brzo select{font:600 18px Instrument,sans-serif;min-height:54px;padding:0 14px;border:0;border-radius:4px;background:#fff;color:var(--tinta);width:100%}
.brzo .dugme{grid-column:1/-1;background:var(--sunce);color:var(--tinta)}.brzo .dugme:hover{background:#fff}
@media(min-width:900px){.pozovi{grid-template-columns:1fr 1fr;gap:8vw}}
.drvo{display:grid;gap:34px;align-items:center}
.drvo img{width:100%;height:auto}.drvo p{font-size:20px;max-width:44ch;margin-top:20px}
@media(min-width:900px){.drvo{grid-template-columns:5fr 6fr;gap:7vw}}`,
    telo: `
<section class="polje uvod"><div class="lisce"></div>${D.STANJE}
<h1 class="natpis" data-t="HLAD" id="natpis">HLAD</h1>
<div class="dole"><p>${t('Kafić pod starim bođošem u centru Sombora. Kafa od sedam ujutru, vino do ponoći.', 'A café under an old hackberry tree in the centre of Sombor. Coffee from seven, wine till midnight.')}</p>
<div class="dugmad"><a class="dugme" href="kontakt.html#sto">${t('Rezervišite sto u hladu', 'Book a table in the shade')}</a><a class="dugme obris" href="meni.html">${t('Pogledajte meni', 'See the menu')}</a></div></div></section>
<section class="dan" id="dan"><div class="tok">${dan.map((d, i) => `<article class="kadar${i ? '' : ' sad'}">${D.slika(d[0], 900, 1100, { j, sizes: '(min-width:900px) 46vw, 92vw' })}<div><p class="veliko sat" style="margin:0">${d[1]}</p><h2>${d[2]}</h2><p>${d[3]}</p><p class="jos"><a href="meni.html#${d[4]}">${t('Šta se tada služi', 'What we serve then')}</a></p></div></article>`).join('')}</div></section>
<section class="sekc pozovi"><h2>${t('Kad dolazite?', 'When are you coming?')}</h2>
<form class="brzo" action="kontakt.html#sto" id="brzo"><label>${t('Dan', 'Day')}<select name="dan" id="b-dan"></select></label><label>${t('Vreme', 'Time')}<select name="vreme" id="b-vreme"></select></label><label>${t('Koliko vas je', 'How many')}<select name="osoba" id="b-osoba">${[2, 1, 3, 4, 5, 6, 8].map(n => `<option>${n}</option>`).join('')}</select></label><button class="dugme">${t('Izaberite sto', 'Choose a table')}</button></form></section>
<section class="sekc drvo"><div class="izhlada">${D.slika('drvo', 900, 1050, { j, sizes: '(min-width:900px) 42vw, 92vw' })}</div><div><h2>${t('Drvo je bilo ovde pre nas', 'The tree was here before us')}</h2><p>${t('Bođoš ispred kuće stariji je od kafića, od asfalta i od svih nas za šankom. Kad smo otvarali, stolove smo rasporedili prema njegovoj senci, a ne prema zidu.', 'The hackberry in front of the house is older than the café, the asphalt and everyone behind the bar. When we opened, we placed the tables by its shade, not by the wall.')}</p><p style="font-weight:600"><a href="o-nama.html">${t('Cela priča', 'The whole story')}</a></p></div></section>`,
    skripta: P.skriptaPocetna ? P.skriptaPocetna(j) : pocetnaJs(j),
  });
};
export const DANI = j => `var RV=${JSON.stringify(RADNO.map(r => [r.dani, r.od, r.do]))},EN=${j},DN=EN?['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday']:['nedelja','ponedeljak','utorak','sreda','četvrtak','petak','subota'];
function dani(){var o=[],s=new Date(new Date().toLocaleString('en-US',{timeZone:'Europe/Belgrade'}));for(var i=0;i<8&&o.length<7;i++){var d=new Date(s.getFullYear(),s.getMonth(),s.getDate()+i);if(vremena(d).length)o.push(d)}return o}
function imeDana(d,k){var s=new Date(new Date().toLocaleString('en-US',{timeZone:'Europe/Belgrade'}));s.setHours(0,0,0,0);var r=Math.round((d-s)/864e5);var n=r===0?(EN?'Today':'Danas'):r===1?(EN?'Tomorrow':'Sutra'):DN[d.getDay()];n=n.charAt(0).toUpperCase()+n.slice(1);return k?n:n+', '+d.getDate()+'.'+(d.getMonth()+1)+'.'}
function vremena(d){var r=RV.filter(function(a){return a[0].indexOf(d.getDay())>-1})[0],o=[],s=new Date(new Date().toLocaleString('en-US',{timeZone:'Europe/Belgrade'})),g=d.toDateString()===s.toDateString()?s.getHours()+s.getMinutes()/60+.5:0;for(var h=r[1]+1;h<=r[2]-1.5;h+=.5)if(h>=g)o.push(Math.floor(h)+'.'+(h%1?'30':'00'));return o}`;
const brzoJs = j => `${DANI(j)}
(function(){var a=document.getElementById('b-dan'),b=document.getElementById('b-vreme'),L=dani();a.innerHTML=L.map(function(d,i){return '<option value="'+i+'">'+imeDana(d)+'</option>'}).join('');function v(){var l=vremena(L[a.value]);b.innerHTML=l.map(function(x){return '<option>'+x+'</option>'}).join('');if(l.indexOf('18.00')>-1)b.value='18.00'}a.onchange=v;v()})();`;
const pocetnaJs = j => brzoJs(j) + `
(function(){var mir=matchMedia('(prefers-reduced-motion:reduce)').matches,n=document.getElementById('natpis'),dan=document.getElementById('dan'),K=[].slice.call(dan.querySelectorAll('.kadar')),uvod=mir?1:0,t0=0;
function senka(p){var k=62-124*p;n.style.setProperty('--k',k.toFixed(2));n.style.setProperty('--d',(.42+.62*Math.pow(Math.abs(p-.5)*2,1.5)).toFixed(3))}
function crtaj(){var y=scrollY,H=innerHeight,p=Math.min(1,y/(H*.8));senka(uvod*.16+(1-uvod)*-.02+p*.8);
 if(innerWidth>=900){var r=dan.getBoundingClientRect(),q=Math.max(0,Math.min(1,-(r.top-68)/(r.height-H+68)))*2,s=0;K.forEach(function(e,i){var v=i?Math.max(0,Math.min(1,(q-i+.62)/.62)):1;e.querySelector('img').style.setProperty('--r',v*1.34);if(v>.55)s=i});K.forEach(function(e,i){e.classList.toggle('sad',i===s)})}}
function uv(t){t0=t0||t;var x=Math.min(1,(t-t0)/1500);uvod=1-Math.pow(1-x,3);crtaj();if(x<1)requestAnimationFrame(uv)}
var z=0;addEventListener('scroll',function(){if(!z){z=1;requestAnimationFrame(function(){z=0;crtaj()})}},{passive:true});addEventListener('resize',crtaj);crtaj();if(!mir)requestAnimationFrame(uv)})();`;
/* ---------- meni ---------- */
const meni = (P, j) => {
  const t = (a, b) => j ? b : a;
  return omot(P, 'meni.html', j, {
    naslov: t('Meni | Hlad', 'Menu | Hlad'), opis: t('Doručak, kafa, limunada, vino i kokteli. Cene u dinarima.', 'Breakfast, coffee, lemonade, wine and cocktails.'),
    css: `
.trake{position:sticky;top:64px;z-index:20;display:flex;background:var(--senka);color:#fff;view-transition-name:trake}
.trake a{flex:1;text-align:center;text-decoration:none;font:800 clamp(17px,2vw,24px)/1 Anybody,sans-serif;font-stretch:118%;padding:19px 6px;position:relative}
.trake a.na{background:#fff;color:var(--tinta)}
.odeljak{display:grid;gap:26px;padding:clamp(44px,6vw,96px) var(--ivica);scroll-margin-top:120px}
.odeljak:nth-of-type(odd){background:var(--nebo)}
.odeljak header p{font-size:19px;margin-top:14px;max-width:32ch}.odeljak header span{display:block;font-weight:600;margin-top:10px}
.odeljak .foto{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:24px}.odeljak .foto img{width:100%;height:auto}
.stavke b{font-size:21px}.stavke .cena{font-size:19px}
@media(min-width:900px){.odeljak{grid-template-columns:5fr 6fr;gap:7vw}.odeljak header{position:sticky;top:150px;align-self:start}}${P.cssMeni || ''}`,
    telo: `<section class="polje strana"><div class="lisce"></div><h1>${t('Meni', 'Menu')}</h1><p>${t('Kuhinja prati sunce: jutro, podne, veče. Kafa se služi ceo dan.', 'The kitchen follows the sun: morning, midday, evening. Coffee is served all day.')}</p></section>
<div class="tenda"></div><nav class="trake" aria-label="${t('Delovi dana', 'Parts of the day')}">${MENI.map(d => `<a href="#${d.id}">${D.T(d.ime, j)}</a>`).join('')}</nav>
${MENI.map((d, i) => `<section class="odeljak" id="${d.id}" data-deo-dana="${d.id}"><header><h2>${D.T(d.ime, j)}</h2><span>${D.T(d.sati, j)}</span><p>${D.T(d.opis, j)}</p><div class="foto">${[['jaja', 'kroasan'], ['ledena', 'limun'], ['crveni', 'spric']][i].map(k => `<div class="izhlada">${D.slika(k, 520, 650, { j, sizes: '(min-width:900px) 20vw, 45vw' })}</div>`).join('')}</div></header><div>${D.stavke(d, j, P.dodaj ? s => P.dodaj(s, j) : undefined)}</div></section>`).join('')}`,
    skripta: `(function(){var A=[].slice.call(document.querySelectorAll('.trake a')),S=A.map(function(a){return document.querySelector(a.hash)});function c(){var i=0;S.forEach(function(s,k){if(s.getBoundingClientRect().top<innerHeight*.4)i=k});A.forEach(function(a,k){a.classList.toggle('na',k===i)})}addEventListener('scroll',c,{passive:true});c()})();`,
  });
};
/* ---------- o nama ---------- */
const onama = (P, j) => {
  const t = (a, b) => j ? b : a;
  return omot(P, 'o-nama.html', j, {
    naslov: t('O nama | Hlad', 'About | Hlad'), opis: t('Kako je kafić dobio ime po senci jednog drveta.', 'How a café got its name from the shade of one tree.'),
    css: `
.par{display:grid;gap:30px;align-items:center}.par img{width:100%;height:auto}.par p{font-size:20px;max-width:46ch;margin-top:20px}
@media(min-width:900px){.par{grid-template-columns:1fr 1fr;gap:7vw}.par.obr>:first-child{order:2}}
.plavo{background:var(--senka);color:#fff}.plavo h2{color:var(--sunce)}
.planp{display:grid;gap:34px;align-items:center;background:var(--sunce)}.planp img{width:100%;height:auto}
.planp ol{margin:22px 0 0;padding:0;list-style:none;font-size:19px}.planp li{padding:13px 0;border-top:2px solid #1e2f8f33;display:flex;justify-content:space-between;gap:18px}.planp li b{font-weight:600}
@media(min-width:900px){.planp{grid-template-columns:7fr 5fr;gap:5vw}}`,
    telo: `<section class="polje strana"><div class="lisce"></div><h1>${t('O nama', 'About')}</h1><p>${t('Prvo je bilo drvo. Kafić je došao da sedne pod njega.', 'The tree came first. The café came to sit under it.')}</p></section>
<section class="sekc par"><div class="izhlada">${D.slika('ruka', 900, 1100, { j, sizes: '(min-width:900px) 43vw, 92vw' })}</div><div><h2>${t('Ime smo dobili od senke', 'Named after a shadow')}</h2><p>${t('Prvog leta nismo imali tablu. Ljudi su se dogovarali: „Vidimo se u hladu.“ Kad je tabla stigla, na njoj nije moglo da piše ništa drugo.', 'We had no sign that first summer. People simply said: “See you in the shade.” When the sign arrived, it could only say one thing.')}</p><p>${t('I danas je najtraženiji sto pored žardinjere: hlad stigne u pola dvanaest i ne mrda do šest. Ne držimo ga za poznate, dobija ga ko prvi javi.', 'The table by the planter is still the one everybody wants: the shade gets there at half past eleven and stays until six. We do not keep it for friends: whoever asks first gets it.')}</p></div></section>
<section class="sekc par obr plavo"><div class="izhlada">${D.slika('stolice', 900, 1000, { j, sizes: '(min-width:900px) 43vw, 92vw' })}</div><div><h2>${t('Kuća, krečena svake druge godine', 'A house painted every other year')}</h2><p>${t('Zidovi su debeli, plafoni visoki, a leti unutra ne treba klima. Kapke smo ostavili, samo smo ih ofarbali u plavo.', 'The walls are thick, the ceilings high, and in summer you need no air conditioning. We kept the shutters and painted them blue.')}</p></div></section>
<section class="sekc planp"><img src="DUBzajedno/plan.webp" width="1140" height="1050" loading="lazy" alt="${t('Kafić Hlad odozgo', 'Hlad from above')}"><div><h2>${t('Gde je hlad i kada', 'Where the shade is, and when')}</h2><ol><li><b>${t('Pored žardinjere, sto 5', 'By the planter, table 5')}</b><span>${t('od 11.30 do 18', '11.30 to 18')}</span></li><li><b>${t('Ispred vrata, sto 6', 'By the door, table 6')}</b><span>${t('od 14 do 18.30', '14 to 18.30')}</span></li><li><b>${t('Sredina bašte, sto 3', 'Mid-terrace, table 3')}</b><span>${t('od 16.30', 'from 16.30')}</span></li><li><b>${t('Uz stablo, stolovi 1 i 2', 'By the trunk, tables 1 and 2')}</b><span>${t('sunce ceo dan', 'sun all day')}</span></li></ol></div></section>`.replaceAll('DUB', j ? '../../' : '../'),
  });
};
/* ---------- galerija ---------- */
const GAL = [['zuta', '7.10', 1200, 800], ['kroasan', '8.05', 900, 612], ['prozor', '9.20', 800, 1200], ['jaja', '10.00', 900, 900], ['casa', '11.15', 900, 1125], ['basta', '12.40', 900, 1350], ['limun', '14.00', 800, 1200], ['ledena', '15.30', 900, 1250], ['stolice', '16.45', 900, 1200], ['case', '17.50', 1200, 730], ['spric', '19.40', 1200, 800], ['crveni', '21.30', 900, 1350]];
const galerija = (P, j) => {
  const t = (a, b) => j ? b : a;
  return omot(P, 'galerija.html', j, {
    naslov: t('Galerija | Hlad', 'Gallery | Hlad'), opis: t('Jedan dan u Hladu, sat po sat.', 'One day at Hlad, hour by hour.'),
    css: `
.gal{columns:2;column-gap:10px;padding:10px;background:#fff}
.gal button{display:block;width:100%;padding:0;border:0;background:none;margin:0 0 10px;break-inside:avoid;cursor:zoom-in;position:relative;font:inherit;color:#fff;text-align:left}
.gal img{width:100%;height:auto;transition:transform .6s cubic-bezier(.2,.7,.2,1)}
.gal button:hover img{transform:scale(1.03)}.gal button{overflow:hidden}
.gal span{position:absolute;left:0;bottom:0;background:var(--sunce);color:var(--tinta);font:800 18px/1 Anybody,sans-serif;font-stretch:112%;padding:9px 11px}
@media(min-width:900px){.gal{columns:3;column-gap:16px;padding:16px}.gal button{margin-bottom:16px}.gal span{font-size:24px;padding:12px 14px}}
dialog.vel{border:0;padding:0;background:var(--tinta);color:#fff;width:100vw;height:100dvh;max-width:none;max-height:none}
dialog.vel::backdrop{background:var(--tinta)}
dialog.vel[open]{display:grid;grid-template-rows:1fr auto}
dialog.vel img{width:100%;height:100%;min-height:0;object-fit:contain;padding:18px 18px 0}
dialog.vel .traka{display:flex;align-items:center;gap:10px;padding:14px 18px}
dialog.vel .traka p{margin-right:auto;font-size:17px}dialog.vel .traka b{font:800 26px/1 Anybody,sans-serif;font-stretch:112%;margin-right:12px;color:var(--sunce)}
dialog.vel button{width:50px;height:50px;border:2px solid #ffffff70;background:none;color:#fff;border-radius:4px;cursor:pointer;display:grid;place-items:center}
dialog.vel button:hover{background:#fff;color:var(--tinta)}`,
    telo: `<section class="polje strana"><div class="lisce"></div><h1>${t('Galerija', 'Gallery')}</h1><p>${t('Jedan dan u Hladu, od prve kafe do poslednjeg koktela.', 'One day at Hlad, from the first coffee to the last cocktail.')}</p></section>
<section class="gal" id="gal">${GAL.map((g, i) => `<button class="izhlada" data-i="${i}" data-v="${D.adresa(g[0], Math.round(g[2] * 1.6), Math.round(g[3] * 1.6))}" aria-label="${t('Uvećaj', 'Enlarge')}: ${D.x(D.T(SLIKE[g[0]].alt, j))}">${D.slika(g[0], g[2], g[3], { j, sizes: '(min-width:900px) 32vw, 48vw' })}<span>${g[1]}</span></button>`).join('')}</section>
<dialog class="vel" id="vel" aria-label="${t('Fotografija', 'Photo')}"><img alt=""><div class="traka"><p></p><button data-k="-1" aria-label="${t('Prethodna', 'Previous')}"><svg viewBox="0 0 24 24" width="24" fill="none" stroke="currentColor" stroke-width="2.200"><path d="M15 4 7 12l8 8"/></svg></button><button data-k="1" aria-label="${t('Sledeća', 'Next')}"><svg viewBox="0 0 24 24" width="24" fill="none" stroke="currentColor" stroke-width="2.200"><path d="m9 4 8 8-8 8"/></svg></button><button data-k="0" aria-label="${t('Zatvori', 'Close')}"><svg viewBox="0 0 24 24" width="24" fill="none" stroke="currentColor" stroke-width="2.200"><path d="M5 5l14 14M19 5 5 19"/></svg></button></div></dialog>`,
    skripta: `(function(){var d=document.getElementById('vel'),B=[].slice.call(document.querySelectorAll('#gal button')),im=d.querySelector('img'),p=d.querySelector('p'),i=0;
function s(){var b=B[i],m=b.querySelector('img');im.src=m.currentSrc||m.src;var v=new Image();v.onload=function(){if(B[i]===b)im.src=v.src};v.src=b.dataset.v;im.alt=m.alt;p.innerHTML='<b></b><span></span>';p.firstChild.textContent=b.querySelector('span').textContent;p.lastChild.textContent=m.alt}
function prelaz(f,b){var m=b&&b.querySelector('img');if(!document.startViewTransition||!m||matchMedia('(prefers-reduced-motion:reduce)').matches)return f();var otv=!d.open;(otv?m:im).style.viewTransitionName='foto';document.startViewTransition(function(){(otv?m:im).style.viewTransitionName='';f();(otv?im:m).style.viewTransitionName='foto'}).finished.then(function(){im.style.viewTransitionName=m.style.viewTransitionName=''})}
B.forEach(function(b){b.onclick=function(){i=+b.dataset.i;prelaz(function(){s();d.showModal()},b)}});
function z(){prelaz(function(){d.close()},B[i])}
d.addEventListener('cancel',function(e){e.preventDefault();z()});
function pom(k){i=(i+k+B.length)%B.length;s()}
d.onclick=function(e){var b=e.target.closest('button');if(!b)return;var k=+b.dataset.k;k?pom(k):z()};
d.addEventListener('keydown',function(e){if(e.key==='ArrowRight')pom(1);if(e.key==='ArrowLeft')pom(-1)});
var x0;d.addEventListener('pointerdown',function(e){x0=e.clientX});d.addEventListener('pointerup',function(e){var r=e.clientX-x0;if(Math.abs(r)>50)pom(r<0?1:-1)})})();`,
    glavaDod: '<style>::view-transition-group(foto){animation-duration:.45s;animation-timing-function:cubic-bezier(.5,0,.1,1)}html:active-view-transition-type(none){}</style>',
  });
};
/* ---------- kontakt i rezervacija ---------- */
const kontakt = (P, j) => {
  const t = (a, b) => j ? b : a;
  return omot(P, 'kontakt.html', j, {
    naslov: t('Kontakt i rezervacija | Hlad', 'Contact and booking | Hlad'), opis: t('Rezervišite sto, pozovite ili nađite put do nas.', 'Book a table, call us or find the way.'),
    css: `
.sto{display:grid;gap:44px;background:var(--nebo)}
form.rez{display:grid;gap:26px}
fieldset{border:0;padding:0;margin:0}legend,.rez label{font-weight:600;font-size:17px;padding:0;margin-bottom:9px;display:block}
.cipovi{display:flex;flex-wrap:wrap;gap:8px}
.cipovi input{position:absolute;opacity:0;pointer-events:none}
.cipovi label{margin:0;min-height:46px;display:grid;place-items:center;padding:0 15px;border-radius:4px;background:#fff;font-weight:500;cursor:pointer;transition:background-color .15s,color .15s}
.cipovi input:checked+label{background:var(--senka);color:#fff}.cipovi input:focus-visible+label{outline:3px solid var(--cigla);outline-offset:2px}
.polje-u{width:100%;min-height:54px;border:0;border-radius:4px;background:#fff;color:var(--tinta);font:500 18px Instrument,sans-serif;padding:0 16px}
.dva{display:grid;gap:18px}@media(min-width:620px){.dva{grid-template-columns:1fr 1fr}}
.greska{color:#a5270f;font-weight:600;font-size:16px;margin-top:8px;min-height:1.5em}
.poruka{background:var(--tinta);color:#fff;padding:26px 24px 24px;align-self:start}
.poruka h3{color:var(--sunce);margin-bottom:16px}
.oblak{background:#fff;color:var(--tinta);border-radius:16px 16px 4px 16px;padding:15px 17px;font-size:17px;line-height:1.45;white-space:pre-line}
.poruka .dugmad{display:grid;gap:10px;margin-top:18px}.poruka .dugme{background:var(--sunce);color:var(--tinta)}.poruka .dugme:hover{background:#fff}.poruka .dugme.obris{background:none;color:#fff;box-shadow:inset 0 0 0 2px #fff}.poruka .dugme.obris:hover{background:#fff;color:var(--tinta)}
.poruka small{display:block;margin-top:14px;font-size:15px;opacity:.85}
@media(min-width:960px){.sto{grid-template-columns:7fr 5fr;gap:6vw}.sto h2{grid-column:1/-1}.poruka{position:sticky;top:96px}}
.put{display:grid;gap:34px;align-items:center}.put img{width:100%;height:auto;background:var(--sunce)}.put p{font-size:20px;margin-top:16px}.put .dugmad{display:flex;flex-wrap:wrap;gap:10px;margin-top:22px}
@media(min-width:900px){.put{grid-template-columns:5fr 6fr;gap:7vw}}${P.cssKontakt || ''}`,
    telo: `<section class="polje strana"><div class="lisce"></div><h1>${t('Kontakt', 'Contact')}</h1><p>${t('Najbrže je Viberom. Ako volite da čujete glas, telefon stoji pored aparata za kafu.', 'Viber is the fastest way. If you prefer a voice, the phone sits next to the coffee machine.')}</p></section>
<section class="sekc sto" id="sto"><h2>${t('Rezervišite sto', 'Book a table')}</h2>${P.planStolova ? P.planStolova(j) : ''}
<form class="rez" id="rez" novalidate>
<fieldset><legend>${t('Dan', 'Day')}</legend><div class="cipovi" id="r-dani"></div></fieldset>
<fieldset><legend>${t('Vreme', 'Time')}</legend><div class="cipovi" id="r-vreme"></div></fieldset>
<fieldset><legend>${t('Koliko vas je', 'How many of you')}</legend><div class="cipovi">${[1, 2, 3, 4, 5, 6, 7, 8].map(n => `<input type="radio" name="osoba" id="o${n}" value="${n}"${n === 2 ? ' checked' : ''}><label for="o${n}">${n}</label>`).join('')}</div></fieldset>
<fieldset${P.planStolova ? ' hidden' : ''}><legend>${t('Gde biste sedeli', 'Where would you sit')}</legend><div class="cipovi">${[['u hladu', 'in the shade'], ['pod tendom', 'under the awning'], ['unutra', 'inside'], ['svejedno', 'anywhere']].map((m, i) => `<input type="radio" name="gde" id="g${i}" value="${t(...m)}"${i ? '' : ' checked'}><label for="g${i}">${t(...m).replace(/^./, c => c.toUpperCase())}</label>`).join('')}</div></fieldset>
<div class="dva"><div><label for="r-ime">${t('Vaše ime', 'Your name')}</label><input class="polje-u" id="r-ime" autocomplete="name"><p class="greska" id="g-ime" role="alert"></p></div><div><label for="r-nap">${t('Napomena, ako treba', 'Note, if needed')}</label><input class="polje-u" id="r-nap" placeholder="${t('kolica za bebu, rođendan…', 'pram, birthday…')}"></div></div>
</form>
<aside class="poruka"><h3>${t('Ovo nam stiže', 'This is what we get')}</h3><div class="oblak" id="oblak" aria-live="polite"></div><div class="dugmad"><a class="dugme" id="p-viber" href="#">${D.IK.poruka}${t('Pošaljite na Viber', 'Send on Viber')}</a><a class="dugme obris" id="p-mejl" href="#">${t('Pošaljite mejlom', 'Send by email')}</a></div><small>${t('Sto je vaš kad odgovorimo, obično za nekoliko minuta. Ovo je demo: broj je izmišljen i poruka ne stiže nikome.', 'The table is yours once we reply, usually within minutes. This is a demo: the number is invented and nobody receives the message.')}</small></aside></section>
<section class="sekc put"><div><h2>${t('Put do nas', 'Getting here')}</h2><p>${KAFIC.adresa}</p><div class="dugmad"><a class="dugme" href="${D.MAPA}">${D.IK.mapa}${t('Otvorite mapu', 'Open the map')}</a><a class="dugme obris" href="tel:${KAFIC.telLink}">${D.IK.tel}${KAFIC.tel}</a></div></div><img src="${j ? '../../' : '../'}zajedno/plan.webp" width="1140" height="1050" loading="lazy" alt="${t('Kafić Hlad odozgo', 'Hlad from above')}"></section>`,
    skripta: DANI(j) + `
(function(){var $=function(i){return document.getElementById(i)},F=$('rez'),L=dani(),q=new URLSearchParams(location.search),dan=Math.min(+q.get('dan')||0,L.length-1);
$('r-dani').innerHTML=L.map(function(d,i){return '<input type="radio" name="dan" id="d'+i+'" value="'+i+'"'+(i===dan?' checked':'')+'><label for="d'+i+'">'+imeDana(d)+'</label>'}).join('');
if(q.get('osoba')&&$('o'+(+q.get('osoba'))))$('o'+(+q.get('osoba'))).checked=true;
function v(zeli){var l=vremena(L[+F.elements.dan.value]),c=l.indexOf(zeli)>-1?zeli:l.indexOf('18.00')>-1?'18.00':l[0];$('r-vreme').innerHTML=l.map(function(x,i){return '<input type="radio" name="vreme" id="v'+i+'" value="'+x+'"'+(x===c?' checked':'')+'><label for="v'+i+'">'+x+'</label>'}).join('')}
v(q.get('vreme'));
function poruka(){var o=+F.elements.osoba.value,g=(window.STO&&window.STO())||F.elements.gde.value,n=$('r-ime').value.trim(),z=$('r-nap').value.trim();
return EN?'Hello! A table for '+o+', '+imeDana(L[+F.elements.dan.value]).replace('Today','today').replace('Tomorrow','tomorrow')+' at '+F.elements.vreme.value+', '+g+'.'+(z?'\\nNote: '+z+'.':'')+(n?'\\n'+n:''):'Zdravo! Sto za '+o+(o===1?' osobu':o<5?' osobe':' osoba')+', '+imeDana(L[+F.elements.dan.value]).toLowerCase()+' u '+F.elements.vreme.value+', '+g+'.'+(z?'\\nNapomena: '+z+'.':'')+(n?'\\n'+n:'')}
window.osveziPoruku=function(){var p=poruka();$('oblak').textContent=p;$('p-viber').href='viber://forward?text='+encodeURIComponent(p);$('p-mejl').href='mailto:${KAFIC.mejl}?subject='+encodeURIComponent(EN?'Booking':'Rezervacija')+'&body='+encodeURIComponent(p)};
F.addEventListener('input',function(e){if(e.target.name==='dan')v(F.elements.vreme.value);if(e.target.id==='r-ime')$('g-ime').textContent='';window.osveziPoruku()});F.onsubmit=function(e){e.preventDefault()};
['p-viber','p-mejl'].forEach(function(i){$(i).addEventListener('click',function(e){if(!$('r-ime').value.trim()){e.preventDefault();$('g-ime').textContent=EN?'Tell us your name so we know whose table it is.':'Upišite ime, da znamo čiji je sto.';$('r-ime').focus()}})});window.osveziPoruku()})();` + (P.skriptaKontakt ? P.skriptaKontakt(j) : ''),
  });
};
export const strane = P => { const o = {}; for (const j of [0, 1]) for (const [f, g] of [['index.html', P.pocetna || pocetna], ['meni.html', meni], ['o-nama.html', onama], ['galerija.html', galerija], ['kontakt.html', kontakt]]) o[(j ? 'en/' : '') + f] = g(P, j); return o };
export default () => strane(POK);
