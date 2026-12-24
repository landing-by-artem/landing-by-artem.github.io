/* Snimak sajta u .film: na telefonu uspravan, na laptopu položen. Učitava se tek kad se vidi, a stoji ako je u telefonu isključeno kretanje. */
(function(){
var vs=document.querySelectorAll('video[data-film]');if(!vs.length)return;
var uzak=matchMedia('(max-width:699px)'),mirno=matchMedia('(prefers-reduced-motion: reduce)').matches;
function ime(v){return v.getAttribute('data-film')+(uzak.matches?'-telefon':'-laptop')}
function postavi(v){v.poster=ime(v)+'.webp';if(v.src){v.src=ime(v)+'.mp4';v.play().catch(function(){})}}
[].forEach.call(vs,postavi);uzak.addEventListener('change',function(){[].forEach.call(vs,postavi)});
if(mirno||!('IntersectionObserver' in window)){[].forEach.call(vs,function(v){v.controls=true;v.src=ime(v)+'.mp4'});return}
var io=new IntersectionObserver(function(es){es.forEach(function(e){var v=e.target;
  if(e.isIntersecting){if(!v.src){v.muted=true;v.src=ime(v)+'.mp4'}v.play().catch(function(){})}else if(v.src)v.pause()})},{threshold:.25});
[].forEach.call(vs,function(v){io.observe(v)});
})();
