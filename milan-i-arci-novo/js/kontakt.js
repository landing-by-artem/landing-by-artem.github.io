/* kontakt: sastavi poruku za WhatsApp; kontakt.html?za=mape unapred označi uslugu */
(function(){
var f=document.getElementById('konForma'),n=document.getElementById('kLokal'),e=document.getElementById('kErr'),za=(location.search.match(/[?&]za=(\w+)/)||[])[1],P=function(x){return window.prevedi?prevedi(x):x};
if(za){var c=f.querySelector('[value="'+za+'"]');if(c)c.checked=true}
n.addEventListener('input',function(){e.textContent=''});
f.addEventListener('submit',function(ev){ev.preventDefault();
  if(!n.value.trim()){e.textContent='Upišite naziv lokala.';n.focus();return}
  var u=[].map.call(f.querySelectorAll('.kon__i :checked'),function(x){return P(x.parentNode.textContent.trim()).toLowerCase()}),p=document.getElementById('kPoruka').value.trim();
  location.href='https://wa.me/381621892689?text='+encodeURIComponent([P('Zdravo!'),P('Lokal:')+' '+n.value.trim(),u.length?P('Treba nam:')+' '+u.join(', '):'',p].filter(Boolean).join('\n'))});
})();
