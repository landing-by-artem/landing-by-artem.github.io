import { KAFIC, MENI } from './podaci.mjs';
import * as D from './delovi.mjs';
const css = `
.uvod{position:relative;background:var(--sunce);overflow:hidden;isolation:isolate}
.vrh{display:flex;justify-content:space-between;align-items:center;gap:16px;padding:18px var(--ivica)}
.vrh nav{display:flex;gap:22px;font-weight:600}
.uvod .natpis{font-size:44vw;margin:4vw 0 0 calc(var(--ivica) - 1.4vw);--duzina:-.5}
.uvod .solja{position:relative;z-index:-2;margin:-1vw 0 -7vw -8vw;width:118vw;max-width:none;height:auto;-webkit-mask:linear-gradient(#0000,#000 16%,#000 88%,#0000);mask:linear-gradient(#0000,#000 16%,#000 88%,#0000)}
.uvod .rec{padding:0 var(--ivica) 34px}
.uvod .rec p{font-size:clamp(21px,2vw,28px);line-height:1.3;font-weight:500;max-width:24ch}
.dugmad{display:flex;flex-wrap:wrap;gap:10px;margin-top:22px}
.meni{background:var(--nebo);padding-bottom:70px}
.meni>h2{padding:44px var(--ivica) 0}
.delovi{display:grid;gap:44px;padding:30px var(--ivica) 0}
.deo header{display:flex;align-items:baseline;justify-content:space-between;gap:12px;margin-bottom:12px}
.deo header span{font-size:15px}
.deo.sada{background:#fff;margin:0 calc(var(--ivica)*-.5);padding:22px calc(var(--ivica)*.5) 8px}
.deo .sad{display:none}.deo.sada .sad{display:block;font-weight:600;color:var(--cigla);margin-bottom:6px}
.slike{display:grid;grid-template-columns:repeat(3,1fr);background:var(--tinta)}
.slike img{width:100%;height:100%;object-fit:cover}
.gde{display:grid;gap:34px;padding:64px var(--ivica) 76px}
table{border-collapse:collapse;width:100%;font-size:18px;margin-top:20px}
th,td{text-align:left;font-weight:500;padding:12px 0;border-top:1.5px solid #1e2f8f40}td{text-align:right;font-variant-numeric:tabular-nums}
tr[aria-current]{color:var(--cigla)}tr[aria-current] *{font-weight:700}
.plan{position:relative;background:var(--sunce)}.plan img{width:100%;height:auto}
.gde address{font-style:normal;font-size:21px;font-weight:500;margin:16px 0 0}
@media(min-width:900px){
 .uvod{height:min(calc(100svh - 32px),1000px);min-height:640px}
 .uvod .natpis{position:absolute;left:calc(var(--ivica) - .6vw);top:104px;margin:0;font-size:min(22.1vw,40svh)}
 .uvod .solja{position:absolute;right:-3vw;left:auto;bottom:-7vw;width:min(64vw,112svh);margin:0;-webkit-mask:radial-gradient(closest-side,#000 62%,#0000);mask:radial-gradient(closest-side,#000 70%,#0000 98%)}
 .uvod .rec{position:absolute;left:0;bottom:4vh;padding-bottom:0}
 .delovi{grid-template-columns:repeat(3,1fr);gap:clamp(30px,4vw,72px)}
 .deo.sada{margin:-22px 0 0;padding:22px 24px 8px}
 .deo{margin:0}
 .gde{grid-template-columns:5fr 7fr;gap:7vw;align-items:center;padding:104px var(--ivica)}
}`;
export default () => D.glava({ naslov: 'Hlad, kafić u Somboru', opis: 'Kafić u hladu starog bođoša u centru Sombora. Meni, cene, radno vreme i put do nas.', dub: '../', css }) + `<body>
${D.demo('Osnovni', '20.000', '../')}
<header class="uvod">
 <div class="vrh">${D.STANJE}<nav aria-label="Glavni meni"><a href="#meni">Meni</a><a href="#gde">Gde smo</a></nav></div>
 <h1 class="natpis" data-t="HLAD">HLAD</h1>
 ${D.slika('zuta', 1200, 800, { prva: 1, cls: 'solja', sizes: '(min-width:900px) 74vw, 112vw' })}
 <div class="rec"><p>Kafić pod starim bođošem u centru Sombora. Kafa od sedam ujutru, vino do ponoći.</p>
 <div class="dugmad"><a class="dugme" href="tel:${KAFIC.telLink}">${D.IK.tel}Pozovite</a><a class="dugme obris" href="${D.VIBER}">${D.IK.poruka}Viber</a><a class="dugme obris" href="${D.MAPA}">${D.IK.mapa}Mapa</a></div></div>
</header>
<main>
<section class="meni" id="meni"><div class="tenda"></div><h2>Meni</h2>
 <div class="delovi">${MENI.map(d => `<section class="deo" data-deo-dana="${d.id}"><p class="sad">Sada se služi</p><header><h3>${d.ime[0]}</h3><span>${d.sati[0]}</span></header>${D.stavke(d)}</section>`).join('')}</div>
</section>
<div class="slike">${['prozor', 'jaja', 'limun'].map(k => D.slika(k, 640, 800, { sizes: '33vw' })).join('')}</div>
<section class="gde" id="gde"><div><h2>Gde smo i kad radimo</h2><address>${KAFIC.adresa}</address><table>${D.radno()}</table>
 <div class="dugmad"><a class="dugme" href="${D.MAPA}">${D.IK.mapa}Pokaži put</a><a class="dugme obris" href="tel:${KAFIC.telLink}">${KAFIC.tel}</a></div></div>
 <figure class="plan" style="margin:0"><img src="../zajedno/plan.webp" width="1140" height="1050" alt="Kafić Hlad odozgo: kuća, bođoš i bašta sa sedam stolova" loading="lazy"></figure></section>
</main>
<footer class="podnozje"><span class="veliko" style="font-size:34px">Hlad</span><small>Kafić, adresa i telefon su izmišljeni, svaka sličnost sa stvarnim lokalom je slučajna. Fotografije: Unsplash.</small></footer>
<script>${D.SAT}</script>
</body></html>
`;
