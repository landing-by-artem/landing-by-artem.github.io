(function(){
/* ---- maketa u zaglavlju: 20 = ravan plan, 30 = kuća, 45 = veče i svetla ---- */
var h=document.getElementById('top'),pl=document.getElementById('platno'),m=document.getElementById('maketa'),mir=matchMedia('(prefers-reduced-motion:reduce)').matches;
var STANJA={20:{r:0,sat:15},30:{r:1,sat:15},45:{r:1,sat:22}},PUT={20:'osnovni',30:'pro',45:'maks'},A=null,p='30',r=1,sat=15,az=28,zaz=28,vidi=true,raf=0,dodir=false,t0=0;
function postavi(v){p=v;h.dataset.p=v;document.body.classList.toggle('tamno',v==='45');document.getElementById('hOtvori').href='radovi/hlad/'+PUT[v]+'/index.html';var i=h.querySelector('[name=hp][value="'+v+'"]');if(i)i.checked=true}
[].forEach.call(h.querySelectorAll('[name=hp]'),function(i){i.addEventListener('change',function(){dodir=true;postavi(i.value);if(A&&mir)odmah()})});
function kam(){var u=innerWidth>=900;A.kamera({az:az,el:24,d:u?49:43,tx:-.2,ty:2.2,tz:-.2,fov:26,fiksno:0})}
function odmah(){var c=STANJA[p];r=c.r;sat=c.sat;kam();A.rast(r);A.sat(sat);A.crtaj(0)}
function petlja(ms){raf=0;if(!A||!vidi)return;var c=STANJA[p],dt=Math.min(.05,(ms-(petlja.z||ms))/1000);petlja.z=ms;
  r+=Math.max(-dt*.85,Math.min(dt*.62,c.r-r));sat+=(c.sat-sat)*Math.min(1,dt*2.6);if(Math.abs(c.sat-sat)<.01)sat=c.sat;
  az+=((zaz+(p==='45'?Math.sin(ms/5200)*9:0))-az)*Math.min(1,dt*4);
  var k=[r.toFixed(4),sat.toFixed(3),az.toFixed(2),m.clientWidth,m.clientHeight].join();if(k!==petlja.k||p==='45'){petlja.k=k;kam();A.rast(r);A.sat(sat);A.crtaj(ms/1000)}raf=requestAnimationFrame(petlja)}
var x0=null;m.addEventListener('pointerdown',function(e){x0=e.clientX;try{m.setPointerCapture(e.pointerId)}catch(_){}});
m.addEventListener('pointermove',function(e){if(x0===null)return;zaz=Math.max(-60,Math.min(80,zaz-(e.clientX-x0)*.28));x0=e.clientX});
['pointerup','pointercancel'].forEach(function(n){m.addEventListener(n,function(){x0=null})});
function ucitaj(){var s=document.createElement('script');s.src='radovi/hlad/zajedno/maketa.js';s.onload=function(){
  Maketa.napravi(pl,{baza:'radovi/hlad/zajedno/3d/',sat:15,rast:dodir?1:0}).then(function(a){A=a;window.MAKETA=a;if(mir){odmah();h.classList.add('zivo');return}
    if(!dodir&&p==='30')r=0;kam();A.rast(r);A.crtaj(0);h.classList.add('zivo');
    new IntersectionObserver(function(l){vidi=l[0].isIntersecting;petlja.z=0;if(vidi&&!raf)raf=requestAnimationFrame(petlja)}).observe(h)}).catch(function(){})};document.body.appendChild(s)}
/* 3D se učitava tek kad je strana mirna; na slabijem telefonu i sporoj mreži tek na dodir (do tada su slike) */
var nv=navigator,mr=nv.connection||{},slab=mr.saveData||/(^|-)[23]g/.test(mr.effectiveType||'')||(innerWidth<900&&((nv.deviceMemory||8)<=3||(nv.hardwareConcurrency||8)<=4)),krenuo=0;
function kreni(){if(krenuo)return;krenuo=1;ucitaj()}
h.addEventListener('pointerdown',kreni,{once:true});
if(!slab){var ceka=function(){window.requestIdleCallback?requestIdleCallback(kreni,{timeout:2500}):setTimeout(kreni,900)};if(document.readyState==='complete')ceka();else addEventListener('load',ceka)}
postavi('30');
/* ---- telefon ---- */
var tel=document.getElementById('tel'),o=document.getElementById('telO'),B=[].slice.call(document.querySelectorAll('.tab [data-u]'));
function idi(u,k){tel.dataset.src=u;if(tel.src||idi.vidi)tel.src=u;o.href=u;B.forEach(function(b){b.setAttribute('aria-pressed',b.dataset.u===u&&b.dataset.k===k)});var i=document.querySelector('[name=tp][value='+k+']');if(i)i.checked=true}
B.forEach(function(b){b.addEventListener('click',function(){idi(b.dataset.u,b.dataset.k);if(innerWidth<900)document.querySelector('.tel').scrollIntoView({behavior:mir?'auto':'smooth',block:'center'})})});
[].forEach.call(document.querySelectorAll('[name=tp]'),function(i){i.addEventListener('change',function(){idi('radovi/hlad/'+i.value+'/index.html',i.value)})});
new IntersectionObserver(function(l,io){if(l[0].isIntersecting){idi.vidi=1;tel.src=tel.dataset.src;io.disconnect()}},{rootMargin:'300px'}).observe(tel);
/* stare veze */
var st={sajtovi:'paketi',sta:'paketi'};if(st[location.hash.slice(1)])location.replace('#'+st[location.hash.slice(1)]);
})();
