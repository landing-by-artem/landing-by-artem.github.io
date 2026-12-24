/* sajtovi: telefon koji pokazuje ono što dodirnete u tabeli */
(function(){var mir=matchMedia('(prefers-reduced-motion:reduce)').matches;
/* ---- telefon ---- */
var tel=document.getElementById('tel'),o=document.getElementById('telO'),B=[].slice.call(document.querySelectorAll('.tab [data-u]'));
function idi(u,k){tel.dataset.src=u;if(tel.src||idi.vidi)tel.src=u;o.href=u;B.forEach(function(b){b.setAttribute('aria-pressed',b.dataset.u===u&&b.dataset.k===k)});var i=document.querySelector('[name=tp][value='+k+']');if(i)i.checked=true}
B.forEach(function(b){b.addEventListener('click',function(){idi(b.dataset.u,b.dataset.k);if(innerWidth<900)document.querySelector('.tel').scrollIntoView({behavior:mir?'auto':'smooth',block:'center'})})});
[].forEach.call(document.querySelectorAll('[name=tp]'),function(i){i.addEventListener('change',function(){idi('radovi/hlad/'+i.value+'/index.html',i.value)})});
new IntersectionObserver(function(l,io){if(l[0].isIntersecting){idi.vidi=1;tel.src=tel.dataset.src;io.disconnect()}},{rootMargin:'300px'}).observe(tel);
})();
