/* stalci: oblik, cena i narudžbina */
(function(){
var f=document.getElementById('ordForm');
if(f){f.addEventListener('submit',function(e){e.preventDefault();var n=document.getElementById('oLokal').value.trim(),q=parseInt(document.getElementById('oKom').value,10),err=document.getElementById('ordErr');
if(!n){err.textContent='Upišite naziv lokala.';document.getElementById('oLokal').focus();return}
if(!(q>=1&&q<=50)){err.textContent='Broj stalaka mora biti od 1 do 50.';document.getElementById('oKom').focus();return}
err.textContent='';var v=f.querySelector('input[name=verzija]:checked').value,o=f.querySelector('input[name=oblik]:checked').value;
var P=window.prevedi||function(x){return x};
var txt=P('Zdravo! Želim stalak za recenzije.')+'\n'+P('Lokal:')+' '+n+'\n'+P('Verzija:')+' '+P(v)+'\n'+P('Oblik:')+' '+P(o)+'\n'+P('Broj stalaka:')+' '+q+'\n'+P('Ukupno:')+' '+P(din(q*unit()));
location.href='https://wa.me/381621892689?text='+encodeURIComponent(txt)});
['oLokal','oKom'].forEach(function(id){document.getElementById(id).addEventListener('input',function(){document.getElementById('ordErr').textContent=''})})}
function din(x){return String(x).replace(/\B(?=(\d{3})+(?!\d))/g,'.')+' din'}
var sum=document.getElementById('ordSum'),kom=document.getElementById('oKom');
function unit(){var t=document.getElementById('oT');return t&&t.checked?3000:2500}
function upSum(){var q=parseInt(kom.value,10);sum.innerHTML=q>=1&&q<=50?'Ukupno: <b>'+din(q*unit())+'</b>':'Ukupno: <b>—</b>'}
if(kom&&sum){kom.addEventListener('input',upSum);upSum()}
var shape='l',frames=document.querySelectorAll('.stand iframe'),hint=document.getElementById('stHint');
function setShape(sh,from){shape=sh==='t'?'t':'l';
 [].forEach.call(frames,function(fr){try{fr.contentWindow.postMessage({shape:shape},location.origin)}catch(e){}});
 if(hint)hint.textContent=shape==='t'?'Prevucite stalak da ga okrenete. T stalak se vidi sa obe strane, a NFC čip je između dve ploče.':'Prevucite stalak prstom ili mišem da ga okrenete. Pozadi je NFC nalepnica.';
 [].forEach.call(frames,function(fr){fr.title='3D model '+shape.toUpperCase()+' stalka, '+fr.getAttribute('data-v')});
 if(from!=='v'){var r=document.querySelector('input[name=vOblik][value='+shape+']');if(r)r.checked=true}
 if(from!=='o'){var o=document.getElementById(shape==='t'?'oT':'oL');if(o)o.checked=true}
 var sp=document.getElementById('stPrice'),st=document.getElementById('stPriceTxt');if(sp)sp.textContent=shape==='t'?'3.000 din':'2.500 din';if(st)st.textContent=(shape==='t'?'T':'L')+' stalak, sa dizajnom, NFC čipom i QR kodom';
 if(sum&&kom)upSum()}
[].forEach.call(frames,function(fr){fr.addEventListener('load',function(){try{fr.contentWindow.postMessage({shape:shape},location.origin)}catch(e){}})});
[].forEach.call(document.querySelectorAll('input[name=vOblik]'),function(r){r.addEventListener('change',function(){if(r.checked)setShape(r.value,'v')})});
['oL','oT'].forEach(function(id){var o=document.getElementById(id);if(o)o.addEventListener('change',function(){if(o.checked)setShape(id==='oT'?'t':'l','o')})});
})();
