import { KAFIC, RADNO, MENI, SLIKE } from './podaci.mjs';
export const T = (p, j) => p[j ? 1 : 0] || '';
export const din = n => String(n).replace(/\B(?=(\d{3})+$)/g, '.');
export const x = s => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
/* Slika sa Unsplash-a u tačno isečenoj meri. LOKALNO=1 node gradi.mjs koristi fajlove iz radovi/hlad/foto */
export const adresa = (k, w, h, dod = '') => `https://images.unsplash.com/photo-${SLIKE[k].u}?fm=jpg&q=78&fit=crop&w=${w}&h=${h}${SLIKE[k].p ? '&' + SLIKE[k].p : ''}${dod}`.replace(/&/g, '&amp;');
export function slika(k, w, h, { j = 0, sizes = '100vw', prva = 0, cls = '', dod = '', st = '' } = {}) {
  const r = h / w, sir = [.5, 1, 1.6].map(f => Math.round(w * f));
  return `<img${cls ? ` class="${cls}"` : ''} src="${adresa(k, w, h, dod)}" srcset="${sir.map(s => `${adresa(k, s, Math.round(s * r), dod)} ${s}w`).join(', ')}" sizes="${sizes}" width="${w}" height="${h}" alt="${x(T(SLIKE[k].alt, j))}"${st ? ` style="${st}"` : ''}${prva ? ' fetchpriority="high"' : ' loading="lazy"'} decoding="async">`;
}
export const IK = {
  tel: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true"><path d="M5 3h4l2 5-2.5 1.8a12 12 0 0 0 5.700 5.700L16 13l5 2v4a2 2 0 0 1-2.200 2A17 17 0 0 1 3 5.200 2 2 0 0 1 5 3z"/></svg>',
  poruka: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true"><path d="M4 4h16v12H11l-5 4.500V16H4z"/></svg>',
  mapa: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true"><path d="M12 21s7-6.200 7-11.500a7 7 0 0 0-14 0C5 14.800 12 21 12 21z"/><circle cx="12" cy="9.500" r="2.500"/></svg>',
  korpa: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true"><path d="M4 8h16l-1.500 12h-13zM8.500 8a3.500 3.500 0 0 1 7 0"/></svg>',
};
export const MAPA = 'https://www.google.com/maps/search/?api=1&amp;query=Sombor';
export const VIBER = 'viber://chat?number=%2B381600000000';
export function stavke(d, j = 0, dod = () => '') {
  return `<ul class="stavke">${d.st.map(s => `<li data-id="${s[0]}"><b>${T(s[1], j)}</b><span class="cena">${din(s[3])} ${j ? 'RSD' : 'din'}</span>${T(s[2], j) ? `<small>${T(s[2], j)}</small>` : ''}${dod(s)}</li>`).join('')}</ul>`;
}
export const radno = (j = 0) => RADNO.map(r => `<tr data-dani="${r.dani}"><th scope="row">${T(r.d, j)}</th><td>${r.od}–${r.do} ${j ? '' : 'h'}</td></tr>`).join('');
export const demo = (paket, cena, dub, j = 0) => j
  ? `<p class="demo"><a href="${dub}../../index.html#paketi">Milan i Arči</a>: demo for an invented café, package <b>${paket}</b>, ${cena} RSD</p>`
  : `<p class="demo"><a href="${dub}../../index.html#paketi">Milan i Arči</a>: demo za izmišljeni kafić, paket <b>${paket}</b>, ${cena} din</p>`;
/* stanje „otvoreno“, današnji red i deo dana */
export const SAT = `(function(){var R=${JSON.stringify(RADNO.map(r => [r.dani, r.od, r.do]))},D=new Date(new Date().toLocaleString('en-US',{timeZone:'Europe/Belgrade'})),d=D.getDay(),h=D.getHours()+D.getMinutes()/60,en=document.documentElement.lang==='en',r=R.filter(function(a){return a[0].indexOf(d)>-1})[0],o=h>=r[1]&&h<r[2],s=R.filter(function(a){return a[0].indexOf((d+1)%7)>-1})[0];
document.querySelectorAll('[data-stanje]').forEach(function(e){e.className='stanje'+(o?'':' ne');e.lastChild.textContent=o?(en?'Open until '+r[2]:'Otvoreno do '+r[2]+' h'):(h<r[1]?(en?'Opens at '+r[1]:'Otvaramo u '+r[1]+' h'):(en?'Opens tomorrow at '+s[1]:'Otvaramo sutra u '+s[1]+' h'))});
document.querySelectorAll('[data-dani]').forEach(function(e){if(e.dataset.dani.split(',').indexOf(''+d)>-1)e.setAttribute('aria-current','date')});
var p=h>=5&&h<12?'jutro':h>=12&&h<18?'podne':'vece';document.documentElement.dataset.deo=p;document.querySelectorAll('[data-deo-dana="'+p+'"]').forEach(function(e){e.classList.add('sada')})})();`;
export const STANJE = '<span class="stanje" data-stanje><i></i>Otvoreno svaki dan</span>';
export const glava = ({ naslov, opis, dub, j = 0, css = '', dod = '' }) => `<!doctype html>
<html lang="${j ? 'en' : 'sr-Latn'}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${naslov}</title>
<meta name="description" content="${x(opis)}">
<meta name="robots" content="noindex">
<meta name="theme-color" content="#FFD02B">
<meta property="og:title" content="${naslov}"><meta property="og:description" content="${x(opis)}">
<link rel="icon" href="${dub}zajedno/znak.svg" type="image/svg+xml">
<link rel="preconnect" href="https://images.unsplash.com">
<link rel="preload" href="${dub}zajedno/anybody-latin-standard-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="${dub}zajedno/hlad.css">
${css ? `<style>\n${css}</style>\n` : ''}${dod}</head>
`;
