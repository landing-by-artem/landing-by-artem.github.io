/* QR meni: kod za probu, tabela koja menja cene u telefonu, račun po broju stolova */
(function(){
var $=function(i){return document.getElementById(i)},P=function(x){return window.prevedi?prevedi(x):x};
$('qrKod').innerHTML=QRKOD.svg(new URL('qr/',location.href).href);$('qrKod').firstChild.setAttribute('aria-label','QR kod koji otvara probni meni');
var tel=$('qrTel'),tb=$('qrTab').tBodies[0];
[['Domaća kafa',140],['Kapućino',220],['Domaća limunada',260],['Točeno pivo',280]].forEach(function(s){var r=tb.insertRow(),h=document.createElement('th'),i=document.createElement('input');h.scope='row';h.textContent=s[0];h.setAttribute('translate','no');i.type='number';i.min=0;i.max=99999;i.step=10;i.value=s[1];i.inputMode='numeric';i.setAttribute('aria-label',s[0]);r.appendChild(h);r.insertCell().appendChild(i);var t;
 i.addEventListener('input',function(){clearTimeout(t);t=setTimeout(function(){if(i.value!==''&&+i.value>=0)tel.contentWindow.postMessage({stavka:s[0],cena:Math.min(99999,Math.round(+i.value))},location.origin)},260)})});
/* račun */
var CENE=[[50,600],[20,700],[10,850],[1,1000]],MENI=9000,kom=$('qKom'),kl=$('qKlizac'),sajt=$('qSajt');
function po(n){for(var i=0;i<CENE.length;i++)if(n>=CENE[i][0])return CENE[i][1]}
function din(x){return String(x).replace(/\B(?=(\d{3})+(?!\d))/g,'.')+' din'}
function broj(){var n=parseInt(kom.value,10);return n>=1&&n<=300?n:0}
function racun(){var n=broj(),c=n?po(n):0,s=n*c,m=sajt.checked?0:MENI,sv=$('qSavet'),b=0;
 $('qS').textContent=n?n+' × '+din(c)+' = '+din(s):'—';$('qM').textContent=din(m);$('qMr').hidden=!m;$('qU').textContent=n?din(s+m):'—';
 [].forEach.call(document.querySelectorAll('.qc__t [data-od]'),function(r){r.classList.toggle('sad',!!n&&+r.dataset.od===[50,20,10,1].filter(function(x){return n>=x})[0])});
 CENE.forEach(function(x){if(n&&x[0]>n&&x[0]*x[1]<=s)b=x[0]});sv.hidden=!b;if(b){sv.dataset.n=b;sv.textContent='Uzmite '+b+' stalaka, izađe jeftinije'}}
kl.addEventListener('input',function(){kom.value=kl.value;racun()});
kom.addEventListener('input',function(){if(broj())kl.value=Math.min(60,broj());$('qErr').textContent='';racun()});
$('qSavet').addEventListener('click',function(){kom.value=this.dataset.n;kl.value=this.dataset.n;racun();kom.focus({preventScroll:true})});
sajt.addEventListener('change',racun);$('qLokal').addEventListener('input',function(){$('qErr').textContent=''});racun();
$('qrForma').addEventListener('submit',function(e){e.preventDefault();var n=broj(),l=$('qLokal').value.trim();
 if(!n){$('qErr').textContent='Broj stolova mora biti od 1 do 300.';kom.focus();return}
 if(!l){$('qErr').textContent='Upišite naziv lokala.';$('qLokal').focus();return}
 var s=n*po(n),m=sajt.checked?0:MENI;
 location.href='https://wa.me/381621892689?text='+encodeURIComponent([P('Zdravo! Želim QR meni.'),P('Lokal:')+' '+l,P('Broj stalaka:')+' '+n,sajt.checked?P('Već imam vaš sajt'):'',P('Ukupno:')+' '+P(din(s+m))].filter(Boolean).join('\n'))});
})();
