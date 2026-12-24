/* zaglavlje i meni na svim stranama */
(function(){
/* stare veze sa jednostrane početne (#mape, #stalci...) vode na prave strane */
if(document.body.classList.contains('s-index')){var ST={sajtovi:'sajtovi.html',sta:'sajtovi.html',tri:'sajtovi.html#tri',paketi:'sajtovi.html#paketi',mape:'mape.html','cene-mape':'mape.html#cene-mape',stalci:'stalci.html',naruci:'stalci.html#naruci',qr:'qr-meni.html','qr-meni':'qr-meni.html'},c=ST[location.hash.slice(1)];if(c){location.replace(c);return}}
var z=document.getElementById('zag'),b=z.querySelector('.zag__m'),m=document.getElementById('meni'),r=document.documentElement;
function dole(){z.classList.toggle('dole',scrollY>(document.body.classList.contains('s-index')?innerHeight*.72:24))}
addEventListener('scroll',dole,{passive:true});dole();
function meni(o){z.classList.toggle('otv',o);b.setAttribute('aria-expanded',String(o));r.style.overflow=o?'hidden':''}
b.addEventListener('click',function(){meni(!z.classList.contains('otv'))});
m.addEventListener('click',function(e){if(e.target.closest('a'))meni(false)});
addEventListener('keydown',function(e){if(e.key==='Escape'&&z.classList.contains('otv')){meni(false);b.focus()}});
matchMedia('(min-width:900px)').addEventListener('change',function(){meni(false)});
addEventListener('pageshow',function(){meni(false)});
})();
