/* Učitava se u <head>, pre sadržaja. Čuva izabrani jezik i valutu:
   - izbor na glavnoj strani (početna, /advokati/) važi za sve sajtove;
   - izbor unutar jednog sajta (data-sajt="...") važi samo za taj sajt,
     dok se na glavnoj strani ponovo ne izabere nešto drugo. */
(function(){
var S=document.currentScript,sajt=S&&S.getAttribute('data-sajt')||'';
var JEZICI=['sr','en','hu','de','ru','sk','ro','cyr'],VALUTE=['RSD','EUR','USD','GBP','HUF','RON','RUB'];
var priv={};
function cit(k){try{return localStorage.getItem(k)}catch(e){return priv[k]||null}}
function pis(k,v){priv[k]=v;try{localStorage.setItem(k,v)}catch(e){}}
function vazi(ime,lista,x){return lista.indexOf(x)>=0&&(x!=='cyr'||!!sajt)}
function procitaj(ime,lista){
  var g=cit(ime),v=cit(ime+'_v')||'';
  if(sajt){var o=null;try{o=JSON.parse(cit(ime+':'+sajt))}catch(e){}
    if(o&&o.v===v&&vazi(ime,lista,o.x))return o.x}
  return vazi(ime,lista,g)&&g!=='cyr'?g:'';
}
function upisi(ime,x){
  if(sajt)pis(ime+':'+sajt,JSON.stringify({x:x,v:cit(ime+'_v')||''}));
  else{pis(ime,x);pis(ime+'_v',String(Date.now()))}
}
var q=(location.search.match(/[?&]lang=(\w+)/)||[])[1];
if(sajt&&location.hash==='#cyr')q='cyr';
if(q&&vazi('jezik',JEZICI,q))upisi('jezik',q);
window.JZ={sajt:sajt,jezici:JEZICI,valute:VALUTE,
  jezik:function(){return procitaj('jezik',JEZICI)||'sr'},
  valuta:function(){return procitaj('valuta',VALUTE)},
  postaviJezik:function(x){upisi('jezik',x)},postaviValutu:function(x){upisi('valuta',x)},cit:cit,pis:pis};
/* sličice sajtova na glavnim stranama: img/<jezik>/<sajt>.webp; učitava se samo izabrani jezik, a ako slike nema ostaje srpska */
JZ.slicica=function(m,l){
  var s=m.getAttribute('data-src-sr');if(!s){if(l==='sr'||l==='cyr')return;s=m.getAttribute('src');m.setAttribute('data-src-sr',s)}
  var x=l==='sr'||l==='cyr'?s:s.replace(/([^\/]+)$/,l+'/$1');if(m.getAttribute('src')===x)return;
  m.onerror=function(){m.onerror=null;m.src=s};m.src=x};
/* zamena još dok se strana učitava, da se srpske slike ne preuzimaju uzalud */
if(!sajt&&JZ.jezik()!=='sr'&&window.MutationObserver){
  var sl=new MutationObserver(function(z){z.forEach(function(r){[].forEach.call(r.addedNodes,function(n){if(n.nodeName==='IMG'&&n.parentNode&&n.parentNode.className==='phone')JZ.slicica(n,JZ.jezik())})})});
  sl.observe(document.documentElement,{childList:true,subtree:true});document.addEventListener('DOMContentLoaded',function(){sl.disconnect()});
}
/* da se srpski tekst ne vidi pre prevoda */
if(JZ.jezik()!=='sr'){
  var H=document.documentElement,st=document.createElement('style');
  st.textContent='html.jz-ceka body{visibility:hidden!important}';document.head.appendChild(st);
  H.classList.add('jz-ceka');setTimeout(function(){H.classList.remove('jz-ceka')},2500);
}
})();
