import { KAFIC, MENI } from './podaci.mjs';
import * as D from './delovi.mjs';
import { strane, omot, danPrica, DANI } from './pro.mjs';
const SVE = MENI.flatMap(d => d.st);
const st = id => SVE.find(s => s[0] === id);
/* dan u 3D: sat, naslov, tekst, šta se poručuje */
const SCENE = j => { const t = (a, b) => j ? b : a; return [
  [7.5, t('Jutro počinje na suncu', 'Morning starts in the sun'), t('Prvi gosti biraju stolove uz kuću. Domaća kafa je gotova pre nego što sednu.', 'The first guests take the tables by the house. Their coffee is ready before they sit down.'), ['domaca', 'kroasan']],
  [10.5, t('Doručak traje do podneva', 'Breakfast runs until noon'), t('Hleb stiže iz pekare preko puta, pomorandže se cede pred vama.', 'Bread comes from across the street and the oranges are squeezed in front of you.'), ['jaja', 'pomorandza']],
  [14, t('U dva svi hoće pod drvo', 'At two everyone wants the tree'), t('Pod krošnjom je šest stepeni manje. Ta dva stola se rezervišu dan ranije.', 'It is six degrees cooler under the crown. Those two tables are booked a day ahead.'), ['limunada', 'ledena']],
  [18, t('Hlad pređe celu baštu', 'Shade crosses the terrace'), t('Od šest popodne nema lošeg stola. Kafu polako menja špric.', 'From six on there is no bad table. Coffee slowly turns into spritz.'), ['spric', 'daska']],
  [21.8, t('Onda se upale lampice', 'Then the lights come on'), t('Kuhinja radi do deset, šank do ponoći. Mačka ostaje cele noći.', 'The kitchen is open until ten, the bar until midnight. The cat stays all night.'), ['negroni', 'dunja']],
] };
const DODAJ = (s, j) => `<button class="plus" data-dodaj="${s[0]}" aria-label="${j ? 'Add to order' : 'Dodajte u korpu'}: ${D.x(D.T(s[1], j))}">${j ? 'Add' : 'Dodaj'}</button>`;
const css = `
.nav .korpa{position:relative}.nav .korpa b{min-width:24px;height:24px;border-radius:12px;background:var(--sunce);color:var(--tinta);display:inline-grid;place-items:center;font-size:14px;padding:0 6px}
@media(max-width:820px){.nav .dugme.korpa{display:inline-flex;padding:0 13px}}
.plus{font:600 15px Instrument,sans-serif;min-height:40px;padding:0 15px;border:0;border-radius:4px;background:var(--senka);color:#fff;cursor:pointer;transition:background-color .15s,transform .15s}
.plus:hover{background:#111c63}.plus:active{transform:scale(.95)}.plus.ima{background:var(--list)}
.stavke li:has(.plus){grid-template-columns:1fr auto auto;align-items:center}.stavke li:has(.plus) small{grid-row:2}.stavke li:has(.plus) .plus{grid-column:3;grid-row:1/span 2}.stavke li:has(.plus) .cena{grid-row:1/span 2;grid-column:2}
dialog.fioka{position:fixed;inset:0 0 0 auto;margin:0;height:100dvh;max-height:none;width:min(460px,100vw);max-width:none;border:0;padding:0;background:#fff;color:var(--tinta)}
dialog.fioka::backdrop{background:#0e164a99}
dialog.fioka[open]{display:grid;grid-template-rows:auto 1fr auto;animation:ulaz .38s cubic-bezier(.2,.8,.2,1)}
@keyframes ulaz{from{transform:translateX(100%)}}
.fioka header{display:flex;justify-content:space-between;align-items:center;padding:20px 24px;background:var(--sunce)}
.fioka header h2{font-size:32px}.fioka .x{width:44px;height:44px;border:0;background:none;color:inherit;cursor:pointer}
.fioka .lista{overflow:auto;padding:8px 24px;margin:0;list-style:none}
.fioka .lista li{display:grid;grid-template-columns:1fr auto;gap:4px 14px;align-items:center;padding:15px 0;border-bottom:1.5px solid #1e2f8f30}
.fioka .lista b{font-weight:600}.fioka .kol{display:flex;align-items:center;gap:4px}.fioka .kol button{width:40px;height:40px;border:0;border-radius:4px;background:var(--nebo);color:var(--tinta);font:600 20px/1 Instrument;cursor:pointer}.fioka .kol span{min-width:28px;text-align:center;font-weight:600}
.fioka .prazno{padding:34px 0;font-size:19px;display:block!important;border:0!important}
.fioka footer{padding:18px 24px 24px;background:var(--nebo)}
.fioka footer p{display:flex;justify-content:space-between;font-size:22px;font-weight:700;margin-bottom:14px}
.fioka .kad{display:flex;gap:8px;margin-bottom:14px}.fioka .kad label{flex:1;text-align:center;background:#fff;border-radius:4px;padding:11px 4px;font-weight:600;font-size:15px;cursor:pointer}.fioka .kad label:has(:checked){background:var(--senka);color:#fff}.fioka .kad label:focus-within{outline:3px solid var(--cigla)}.fioka .kad input{position:absolute;opacity:0}
.fioka footer .dugme{width:100%}.fioka footer small{display:block;margin-top:10px;font-size:14px}`;
const kraj = (j, dub) => { const t = (a, b) => j ? b : a; return `<dialog class="fioka" id="fioka" aria-labelledby="f-n"><header><h2 id="f-n">${t('Korpa', 'Your order')}</h2><button class="x" aria-label="${t('Zatvori', 'Close')}"><svg viewBox="0 0 24 24" width="28" fill="none" stroke="currentColor" stroke-width="2.400"><path d="M5 5l14 14M19 5 5 19"/></svg></button></header><ul class="lista"></ul><footer><p><span>${t('Ukupno', 'Total')}</span><span id="f-u"></span></p><div class="kad" role="radiogroup" aria-label="${t('Kad dolazite po porudžbinu', 'When you pick it up')}">${[15, 30, 45].map((m, i) => `<label><input type="radio" name="kad" value="${m}"${i ? '' : ' checked'}>${t('za', 'in')} ${m} min</label>`).join('')}</div><a class="dugme" id="f-p" href="#">${D.IK.poruka}${t('Poručite na Viber', 'Order on Viber')}</a><small>${t('Plaćate kad preuzmete. Ovo je demo, porudžbina ne stiže nikome.', 'You pay on pick-up. This is a demo, the order reaches nobody.')}</small></footer></dialog>
<script>(function(){var EN=${j},C=${JSON.stringify(Object.fromEntries(SVE.map(s => [s[0], [D.T(s[1], j), s[3]]])))},K={},f=document.getElementById('fioka'),L=f.querySelector('.lista'),val=EN?' RSD':' din';
try{K=JSON.parse(localStorage.getItem('hlad-korpa'))||{}}catch(e){}
Object.keys(K).forEach(function(k){if(!C[k]||!(K[k]>0))delete K[k]});
function d(n){return String(n).replace(/\\B(?=(\\d{3})+$)/g,'.')+val}
function crtaj(){var u=0,n=0,k=Object.keys(K);L.innerHTML=k.length?'':'<li class="prazno">'+(EN?'Nothing here yet. Add something from the menu.':'Još ništa. Dodajte nešto iz menija.')+' <a href="meni.html">'+(EN?'Open the menu':'Otvorite meni')+'</a></li>';
k.forEach(function(i){var c=C[i];u+=c[1]*K[i];n+=K[i];L.insertAdjacentHTML('beforeend','<li><b>'+c[0]+'</b><span>'+d(c[1]*K[i])+'</span><div class="kol"><button data-k="'+i+'" data-v="-1" aria-label="'+(EN?'Less':'Manje')+'">−</button><span>'+K[i]+'</span><button data-k="'+i+'" data-v="1" aria-label="'+(EN?'More':'Više')+'">+</button></div></li>')});
document.getElementById('f-u').textContent=d(u);document.querySelectorAll('[data-broj]').forEach(function(b){b.textContent=n});var p=document.getElementById('f-p');p.style.opacity=n?1:.45;p.setAttribute('aria-disabled',!n);
document.querySelectorAll('[data-dodaj]').forEach(function(b){var x=K[b.dataset.dodaj]||0;b.classList.toggle('ima',!!x);b.textContent=x?(EN?'In order: ':'U korpi: ')+x:(EN?'Add':'Dodaj')});
var m=f.querySelector('[name=kad]:checked').value;p.href='viber://forward?text='+encodeURIComponent((EN?'Hello! For pick-up in ':'Zdravo! Preuzimam za ')+m+' min:\\n'+k.map(function(i){return K[i]+' × '+C[i][0]}).join('\\n')+'\\n'+(EN?'Total ':'Ukupno ')+d(u));
try{localStorage.setItem('hlad-korpa',JSON.stringify(K))}catch(e){}}
document.addEventListener('click',function(e){var b=e.target.closest('[data-dodaj]');if(b){K[b.dataset.dodaj]=(K[b.dataset.dodaj]||0)+1;crtaj();var o=document.querySelector('.korpa');if(o.animate)o.animate([{transform:'scale(1)'},{transform:'scale(1.12)'},{transform:'scale(1)'}],{duration:260});return}
b=e.target.closest('.kol button');if(b){K[b.dataset.k]+=+b.dataset.v;if(K[b.dataset.k]<1)delete K[b.dataset.k];crtaj();return}
if(e.target.closest('.korpa')){f.showModal();return}if(e.target===f||e.target.closest('.fioka .x'))f.close();if(e.target.closest('#f-p[aria-disabled=true]'))e.preventDefault()});
f.addEventListener('change',crtaj);crtaj()})()</script>`; };
const pocetna = (P, j) => {
  const t = (a, b) => j ? b : a, dub = j ? '../../' : '../', S = SCENE(j);
  return omot(P, 'index.html', j, {
    naslov: t('Hlad, kafić i bašta u Somboru', 'Hlad, a café and terrace in Sombor'), opis: t('Prošetajte kroz jedan dan u kafiću Hlad, u 3D. Poručite, rezervišite sto u hladu.', 'Walk through a day at café Hlad in 3D. Order, or book a table in the shade.'),
    glavaDod: `<link rel="preload" href="${dub}zajedno/dan.webp" as="image">`,
    css: `
.film{position:relative;height:calc(100svh - 100px);min-height:520px;background:#B4C4F8;overflow:hidden;color:#fff}
.film video{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
.film::after{content:"";position:absolute;inset:40% 0 0;background:linear-gradient(#16226b00,#16226bd9)}
.film .tekst{position:absolute;z-index:1;left:var(--ivica);right:var(--ivica);bottom:clamp(24px,4vw,56px);display:grid;gap:22px}
.film h1{font-size:clamp(38px,6.2vw,96px);max-width:13ch}
.film .dugmad{display:flex;flex-wrap:wrap;gap:10px}.film .dugme{background:var(--sunce);color:var(--tinta)}.film .dugme:hover{background:#fff}.film .dugme.obris{background:#16226b66;color:#fff;box-shadow:inset 0 0 0 2px #fff}.film .dugme.obris:hover{background:#fff;color:var(--tinta)}
.film .pauza{position:absolute;z-index:2;right:var(--ivica);top:20px;width:46px;height:46px;border:0;border-radius:4px;background:#16226b99;color:#fff;cursor:pointer;display:grid;place-items:center}
@media(min-width:900px){.film .tekst{grid-template-columns:1fr auto;align-items:end}}
.d3{position:relative;height:620vh;background:#CBD8FC;color:var(--tinta);--boja:var(--tinta)}
.d3 .ekran{position:sticky;top:64px;height:calc(100svh - 64px);overflow:hidden}
.d3 canvas{position:absolute;inset:0;width:100%;height:100%;opacity:0;transition:opacity .6s}
.d3.spremno canvas{opacity:1}
.d3 .cek{position:absolute;left:0;right:0;top:46%;text-align:center;font-weight:600}.d3.spremno .cek{display:none}
.d3 .sat{position:absolute;left:var(--ivica);top:clamp(12px,3vw,34px);font-size:clamp(68px,12.5vw,200px);font-weight:900;font-stretch:112%;line-height:.8;font-variant-numeric:tabular-nums;color:var(--boja);transition:color .5s;margin:0}
.d3 .kart{position:absolute;left:var(--ivica);bottom:clamp(18px,5vh,60px);width:min(430px,calc(100vw - var(--ivica)*2));color:var(--boja);opacity:0;visibility:hidden;transform:translateY(26px);transition:opacity .4s,transform .4s,visibility 0s .4s,color .5s}
.d3 .kart.sad{opacity:1;visibility:visible;transform:none;transition:opacity .45s .1s,transform .45s .1s,color .5s}
.d3 h2{font-size:clamp(27px,3.3vw,50px)}.d3 .kart p{margin-top:12px;font-size:18px}
.d3 .kart ul{list-style:none;margin:16px 0 0;padding:0}.d3 .kart li{display:grid;grid-template-columns:1fr auto auto;gap:14px;align-items:center;padding:9px 0;border-top:1.5px solid color-mix(in srgb,currentColor 30%,transparent);font-weight:600}
.d3.noc{--boja:#fff}.d3.noc .plus{background:var(--sunce);color:var(--tinta)}
.d3 .traka{position:absolute;right:calc(var(--ivica)*.6);top:50%;transform:translateY(-50%);display:grid;gap:2px;background:var(--ploca,#CBD8FC);border-radius:4px;padding:6px 2px;transition:opacity .3s}
.d3 .traka button{width:44px;height:38px;border:0;background:none;color:var(--boja);cursor:pointer;font:600 14px Instrument;opacity:.7}.d3 .traka button[aria-current]{opacity:1;font-size:17px}
@media(max-width:899px){.d3 canvas{top:78px;height:calc(100% - 78px - min(340px,46%))}.d3 .traka{display:none}.d3 .kart p{font-size:16.5px;margin-top:8px}.d3 .kart ul{margin-top:10px}.d3 .kart li{padding:7px 0;font-size:16px}}
@media(min-width:900px){.d3 canvas{left:37vw;width:63vw}.d3 .kart{width:min(430px,31vw)}.d3 .sat{font-size:min(10.6vw,24vh)}}
html:not(.js) .d3{height:auto}
.bezv .d3{height:auto;padding:0 0 40px}.bezv .d3 .ekran{position:static;height:auto}.bezv .d3 canvas,.bezv .d3 .sat,.bezv .d3 .cek,.bezv .d3 .traka{display:none}.bezv .d3 .kart{position:static;opacity:1;visibility:visible;transform:none;padding:26px 0;margin:0 var(--ivica)}
.izbor{background:var(--sunce);display:grid;gap:30px;align-items:center}
.izbor p{font-size:21px;max-width:38ch;margin:18px 0 26px}.izbor img{width:100%;height:auto}
@media(min-width:900px){.izbor{grid-template-columns:5fr 6fr;gap:5vw}}`,
    telo: `
<section class="film"><video id="film" muted loop playsinline autoplay poster="${dub}zajedno/dan.webp" aria-label="${t('Jedan dan u bašti kafića Hlad, ubrzano', 'A day on the terrace of Hlad, sped up')}"><source src="${dub}zajedno/dan-tel.mp4" type="video/mp4" media="(max-width:700px)"><source src="${dub}zajedno/dan.mp4" type="video/mp4"></video>
<button class="pauza" id="pauza" aria-label="${t('Pauziraj video', 'Pause video')}"><svg viewBox="0 0 24 24" width="22" fill="currentColor"><path d="M6 4h4v16H6zM14 4h4v16h-4z"/></svg></button>
<div class="tekst"><h1>${t('Ceo dan u hladu', 'All day in the shade')}</h1><div class="dugmad"><a class="dugme" href="kontakt.html#sto">${t('Izaberite sto u 3D', 'Pick your table in 3D')}</a><a class="dugme obris" href="meni.html">${t('Poručite', 'Order')}</a></div></div></section>
<section class="d3" id="d3" aria-label="${t('Dan u kafiću', 'A day at the café')}"><div class="ekran"><canvas id="platno" aria-hidden="true"></canvas><p class="cek">${t('Postavljamo stolove…', 'Setting the tables…')}</p><p class="veliko sat" id="sat" aria-hidden="true">7.30</p>
${S.map((s, i) => `<article class="kart${i ? '' : ' sad'}"><h2>${s[1]}</h2><p>${s[2]}</p><ul>${s[3].map(id => `<li><span>${D.T(st(id)[1], j)}</span><span>${D.din(st(id)[3])} ${j ? 'RSD' : 'din'}</span>${DODAJ(st(id), j)}</li>`).join('')}</ul></article>`).join('')}
<div class="traka">${S.map((s, i) => `<button data-s="${i}">${Math.floor(s[0])} h</button>`).join('')}</div></div></section>
<section class="sekc izbor"><img src="${dub}zajedno/plan.webp" width="1140" height="1050" loading="lazy" alt="${t('Kafić Hlad odozgo', 'Hlad from above')}"><div><h2>${t('Izaberite sto, pa vidite gde je hlad', 'Pick a table and see where the shade is')}</h2><p>${t('Na maketi izaberete dan i sat, a senka drveta se pomeri tačno tamo gde će biti. Kliknete na sto i on je vaš.', 'Choose a day and an hour on the model and the tree’s shadow moves to where it will be. Tap a table and it is yours.')}</p><a class="dugme" href="kontakt.html#sto">${t('Otvorite maketu', 'Open the model')}</a></div></section>`,
    skripta: `(function(){var v=document.getElementById('film'),p=document.getElementById('pauza');if(matchMedia('(prefers-reduced-motion:reduce)').matches){v.removeAttribute('autoplay');v.pause()}
p.onclick=function(){v.paused?v.play():v.pause()};function i(){p.innerHTML=v.paused?'<svg viewBox="0 0 24 24" width="22" fill="currentColor"><path d="M7 4l13 8-13 8z"/></svg>':'<svg viewBox="0 0 24 24" width="22" fill="currentColor"><path d="M6 4h4v16H6zM14 4h4v16h-4z"/></svg>';p.setAttribute('aria-label',v.paused?'${t('Pusti video', 'Play video')}':'${t('Pauziraj video', 'Pause video')}')}v.onplay=v.onpause=i;i();
new IntersectionObserver(function(l){if(!l[0].isIntersecting)v.pause()}).observe(v)})();
(function(){var sek=document.getElementById('d3'),pl=document.getElementById('platno'),H=${JSON.stringify(S.map(s => s[0]))},K=[].slice.call(sek.querySelectorAll('.kart')),T=[].slice.call(sek.querySelectorAll('.traka button')),satE=document.getElementById('sat'),A=null,cilj=0,sad=-1,vidi=false,raf=0;
/* kamere za pet scena */
var SIR=[{az:30,el:21,d:43,tx:-.2,ty:2.7,tz:-.2,fov:26},{az:16,el:21,d:14,tx:1.6,ty:1.3,tz:2,fov:32},{az:-26,el:10,d:19,tx:-2.2,ty:2.6,tz:.6,fov:36},{az:14,el:19,d:22,tx:.6,ty:1.6,tz:1.6,fov:34},{az:26,el:17,d:41,tx:-.2,ty:2.9,tz:-.2,fov:26}];
function mek(x){return x*x*(3-2*x)}
function p(){var r=sek.getBoundingClientRect(),h=r.height-innerHeight+64;return Math.max(0,Math.min(1,-(r.top-64)/h))}
function stanje(q){var x=q*4,i=Math.min(3,Math.floor(x)),f=x-i,m=mek(Math.max(0,Math.min(1,(f-.22)/.56))),a=SIR[i],b=SIR[i+1],k={},u=innerWidth>=900;for(var n in a)k[n]=a[n]+(b[n]-a[n])*m;k.pomY=0;k.fiksno=0;var h=H[i]+(H[i+1]-H[i])*m;return{k:k,h:h,i:m>.5?i+1:i}}
function tekst(s){if(s.i!==sad){sad=s.i;if(bezGl)pl.style.background='url(${dub}zajedno/dan/'+(sad+1)+'.webp) center/cover no-repeat';K.forEach(function(e,n){e.classList.toggle('sad',n===sad)});T.forEach(function(e,n){n===sad?e.setAttribute('aria-current','true'):e.removeAttribute('aria-current')})}var hh=Math.floor(s.h),mm=Math.floor((s.h-hh)*6)*10;satE.textContent=hh+'.'+(mm<10?'0':'')+mm;sek.classList.toggle('noc',s.h>19.7);if(window.Maketa){var b=Maketa.pozadina(s.h);sek.style.backgroundColor=b;sek.style.setProperty('--ploca',b)}}
var tek=0;function petlja(ms){raf=0;var c=p();tek+=(c-tek)*(Math.abs(c-tek)>.3?1:.14);if(Math.abs(c-tek)<.0004)tek=c;var s=stanje(tek);tekst(s);if(A){A.kamera(s.k);A.sat(s.h);A.crtaj(ms/1000)}if(vidi)raf=requestAnimationFrame(petlja)}
T.forEach(function(b){b.onclick=function(){var r=sek.getBoundingClientRect(),h=r.height-innerHeight+64;scrollTo({top:scrollY+r.top-64+h*(+b.dataset.s)/4,behavior:'smooth'})}});
/* bez WebGL-a: iste scene kao slike */
var bezGl=false;function slike(){bezGl=true;sek.classList.add('spremno');sad=-1;H.forEach(function(_,i){new Image().src='${dub}zajedno/dan/'+(i+1)+'.webp'});if(!raf)raf=requestAnimationFrame(petlja)}
function ucitaj(){if(ucitaj.x)return;ucitaj.x=1;var s=document.createElement('script');s.src='${dub}zajedno/maketa.js';s.onload=function(){Maketa.napravi(pl,{baza:'${dub}zajedno/3d/',sat:7.5}).then(function(a){A=a;window.MAKETA=a;sek.classList.add('spremno')}).catch(slike)};s.onerror=slike;document.body.appendChild(s)}
new IntersectionObserver(function(l){if(l[0].isIntersecting)ucitaj()},{rootMargin:'120% 0px'}).observe(sek);
new IntersectionObserver(function(l){vidi=l[0].isIntersecting;if(vidi&&!raf)raf=requestAnimationFrame(petlja)}).observe(sek)})();`,
  });
};
/* stolovi: x, y u modelu (Blender), broj mesta */
export const STOLOVI = [[-4.6, -5, 2, 'uz stablo', 'by the trunk'], [-1.9, -4.4, 2, 'ispred stabla', 'in front of the tree'], [1.7, -3.6, 3, 'u sredini bašte', 'mid-terrace'], [4.6, -4.6, 2, 'uz fenjer', 'by the lamp post'], [-1.6, -1, 3, 'pored žardinjere', 'by the planter'], [1.6, -.2, 2, 'ispred vrata', 'by the door'], [4.2, -1.3, 3, 'pod tendom', 'by the awning']];
const plan = j => { const t = (a, b) => j ? b : a; return `<div class="m3" id="m3"><canvas id="platno" aria-hidden="true"></canvas><div id="stolovi" role="group" aria-label="${t('Stolovi', 'Tables')}"></div><p class="m-sat"><b class="veliko" id="m-sat"></b><span id="m-info" aria-live="polite"></span></p></div>`; };
const cssKontakt = `
.m3{position:relative;grid-column:1/-1;height:min(74svh,680px);background:#B4C4F8;margin:0 calc(var(--ivica)*-1);overflow:hidden;touch-action:pan-y;cursor:grab;transition:background-color .5s}
.sto{background:#fff}.sto .cipovi label,.sto .polje-u{background:var(--nebo)}.sto .cipovi input:checked+label{background:var(--senka)}
.m3 canvas{width:100%;height:100%;display:block}
.m3 #stolovi button{position:absolute;left:0;top:0;width:44px;height:44px;margin:-22px 0 0 -22px;border-radius:50%;border:3px solid #fff;background:var(--sunce);color:var(--tinta);font:700 17px/1 Instrument;cursor:pointer;display:grid;place-items:center;transition:background-color .3s,color .3s,box-shadow .2s;will-change:transform}
.m3 #stolovi button.h{background:var(--senka);color:#fff}
.m3 #stolovi button[aria-pressed=true]{box-shadow:0 0 0 5px var(--cigla)}
.m-sat{position:absolute;left:var(--ivica);top:22px;margin:0;pointer-events:none;color:var(--boja,var(--tinta));transition:color .4s;max-width:min(420px,70vw)}
.m-sat b{display:block;font-size:clamp(52px,8vw,120px);font-weight:900;font-stretch:112%;line-height:.86}.m-sat span{font-weight:600;font-size:18px;display:block;margin-top:10px}
.bezv .m3{display:none}`;
const skriptaKontakt = j => { const dub = j ? '../../' : '../'; return `
(function(){var ST=${JSON.stringify(STOLOVI)},EN=${j},F=document.getElementById('rez'),m=document.getElementById('m3'),box=document.getElementById('stolovi'),A=null,iz=2,h=18,cilj=18,B,vidi=false,az=14,zaz=14,raf=0;
box.innerHTML=ST.map(function(s,i){return '<button type="button" aria-pressed="'+(i===iz)+'">'+(i+1)+'</button>'}).join('');B=[].slice.call(box.children);
function vreme(){var v=F.elements.vreme.value.split('.');return +v[0]+(+v[1])/60}
function hl(i,x){return x>=20.2||A&&A.uHladu(ST[i][0],.9,-ST[i][1],x)}
function opis(i){return (EN?'table ':'sto ')+(i+1)+' '+ST[i][EN?4:3]}
window.STO=function(){return opis(iz)};
function info(){var x=vreme(),i=document.getElementById('m-info'),od=null,s;document.getElementById('m-sat').textContent=F.elements.vreme.value;if(!A)return;B.forEach(function(b,k){b.classList.toggle('h',hl(k,x));b.setAttribute('aria-label',opis(k)+', '+ST[k][2]+(EN?' seats, ':' mesta, ')+(hl(k,x)?(EN?'in the shade':'u hladu'):(EN?'in the sun':'na suncu')))});
if(x>=20.2)s=EN?'the sun has set, the lights are on':'sunce je zašlo, gore lampice';else if(hl(iz,x)){for(var q=x;q<20.2&&hl(iz,q);q+=.25);s=EN?'in the shade '+(q>=20?'until sunset':'until '+fm(q)):'u hladu '+(q>=20?'do zalaska':'do '+fm(q))}else{for(var q2=x;q2<20.2&&!hl(iz,q2);q2+=.25);s=EN?'in the sun, '+(q2>=20?'until sunset':'shade from '+fm(q2)):'na suncu, '+(q2>=20?'do zalaska':'hlad stiže u '+fm(q2))}
i.textContent=opis(iz).replace(/^./,function(c){return c.toUpperCase()})+': '+s}
function fm(q){return Math.floor(q)+'.'+(q%1?String(Math.round(q%1*60)):'00')}
function bira(i){iz=i;B.forEach(function(b,k){b.setAttribute('aria-pressed',k===i)});info();window.osveziPoruku()}
B.forEach(function(b,i){b.onclick=function(){bira(i)}});
F.addEventListener('input',function(){cilj=vreme();info()});
var x0=null;m.addEventListener('pointerdown',function(e){if(e.target.closest('button'))return;x0=e.clientX;m.setPointerCapture(e.pointerId)});m.addEventListener('pointermove',function(e){if(x0===null)return;zaz=Math.max(-50,Math.min(62,zaz-(e.clientX-x0)*.25));x0=e.clientX});m.addEventListener('pointerup',function(){x0=null});m.addEventListener('pointercancel',function(){x0=null});
function petlja(ms){raf=0;h+=(cilj-h)*.09;if(Math.abs(cilj-h)<.01)h=cilj;az+=(zaz-az)*.12;var u=innerWidth>=900;A.kamera({az:az,el:u?33:52,d:u?37:33,tx:0,ty:1.6,tz:1.4,fov:26,pomX:u?.08:0,pomY:u?.03:.08});A.sat(h);m.style.backgroundColor=Maketa.pozadina(h);m.style.setProperty('--boja',h>19.7?'#fff':'#16226B');A.crtaj(ms/1000);ST.forEach(function(s,i){var p=A.mesto(s[0],1.15,-s[1]);B[i].style.transform='translate('+p[0].toFixed(1)+'px,'+p[1].toFixed(1)+'px)'});if(vidi)raf=requestAnimationFrame(petlja)}
function bez(){document.documentElement.classList.add('bezv');delete window.STO;var f=F.querySelector('fieldset[hidden]');if(f)f.hidden=false;window.osveziPoruku()}
var s=document.createElement('script');s.src='${dub}zajedno/maketa.js';s.onload=function(){Maketa.napravi(document.getElementById('platno'),{baza:'${dub}zajedno/3d/',sat:18}).then(function(a){A=a;cilj=vreme();info();new IntersectionObserver(function(l){vidi=l[0].isIntersecting;if(vidi&&!raf)raf=requestAnimationFrame(petlja)}).observe(m)}).catch(bez)};s.onerror=bez;document.body.appendChild(s);info();window.osveziPoruku()})();`; };
export default () => strane({
  paket: 'Maks', cena: '45.000', css, pocetna, kraj, dodaj: DODAJ, planStolova: plan, cssKontakt, skriptaKontakt,
  korpa: j => `<button class="dugme korpa">${D.IK.korpa}<span class="kt">${j ? 'Order' : 'Korpa'}</span><b data-broj>0</b></button>`,
});
