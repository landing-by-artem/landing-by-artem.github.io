
(function(){
'use strict';
window.NEBO_TYPES={
  matte:{name:'Mat',price:15},satin:{name:'Satenski',price:17},gloss:{name:'Sjajni',price:19},
  color:{name:'Sjajni u boji',price:22},stars:{name:'Zvezdano nebo',price:85},twolevel:{name:'Dvonivojski',price:55},
  lines:{name:'Svetlosne linije',price:42},soaring:{name:'Lebdeći',price:27},clouds:{name:'Foto štampa „Oblaci“',price:45}
};
var hdr=document.querySelector('.hdr');
var dark=document.querySelector('[data-dark-under-header]');
function onScroll(){
  if(!hdr||!dark)return;
  var r=dark.getBoundingClientRect();
  hdr.classList.toggle('over',r.bottom>72&&!hdr.classList.contains('open'));
}
if(dark){addEventListener('scroll',onScroll,{passive:true});addEventListener('resize',onScroll);addEventListener('load',onScroll);onScroll()}
var bg=document.querySelector('.burger');
if(bg)bg.addEventListener('click',function(){var o=hdr.classList.toggle('open');bg.setAttribute('aria-expanded',o);onScroll()});

var rv=[].slice.call(document.querySelectorAll('.rv'));
if('IntersectionObserver' in window){
  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{rootMargin:'0px 0px -8% 0px'});
  rv.forEach(function(el){io.observe(el)});
}else rv.forEach(function(el){el.classList.add('in')});

[].forEach.call(document.querySelectorAll('form[data-demo]'),function(f){
  f.addEventListener('submit',function(e){e.preventDefault();
    var err=f.querySelector('.err'),ok=f.querySelector('.ok'),name=f.querySelector('[name=name]'),ph=f.querySelector('[name=phone]');
    var m=name&&!name.value.trim()?'Unesite ime.':ph&&ph.value.replace(/\D/g,'').length<10?'Unesite broj telefona.':'';
    err.hidden=!m;err.textContent=m;ok.hidden=!!m;
    if(!m)ok.textContent=name.value.trim()+', hvala! Merač vas zove u roku od 15 minuta. (Demo: zahtev nije nigde poslat.)';
  })});
})();
