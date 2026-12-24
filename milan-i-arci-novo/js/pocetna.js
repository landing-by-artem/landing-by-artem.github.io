(function(){
/* ---- izbor usluge: sajt = kuća, mape = plan i igla, stalak = sto uveče ---- */
var h=document.getElementById('top'),pl=document.getElementById('platno'),m=document.getElementById('maketa'),mir=matchMedia('(prefers-reduced-motion:reduce)').matches;
var USL={sajt:{deo:'sajtovi',cena:'paketi'},mape:{deo:'mape',cena:'cene-mape'},stalak:{deo:'stalci',cena:'naruci'}},DEO=[].slice.call(document.querySelectorAll('[data-deo]')),p='sajt';
/* kadrovi: r = kuća se podiže, sat = svetlo, v = igla, t = telefon uz stalak */
var STANJA={sajt:{r:1,sat:15,v:0,t:0,az:28,el:24,d:49,tx:-.2,ty:2.2,tz:-.2,f:26,o:1},mape:{r:0,sat:15,v:1,t:0,az:28,el:36,d:49,tx:-.2,ty:2.4,tz:-.2,f:26,o:1},stalak:{r:1,sat:21,v:0,t:1,az:34,el:13,d:5.6,tx:1.8,ty:1.42,tz:3.55,f:26,o:0}};
var A=null,T=null,pom=0,zpom=0,vidi=true,raf=0,dodir=false,zv=0,KLJUC=['el','d','tx','ty','tz','az','f','o'];
function postavi(v){p=v;h.dataset.p=v;pom=zpom=0;document.body.classList.toggle('tamno',v==='stalak');
  document.getElementById('hOtvori').href='#'+USL[v].deo;document.getElementById('trCena').href='#'+USL[v].cena;
  DEO.forEach(function(d){d.hidden=d.dataset.deo!==v});
  [].forEach.call(document.querySelectorAll('.traka [data-za]'),function(a){if(a.dataset.za===v)a.setAttribute('aria-current','true');else a.removeAttribute('aria-current')});
  var i=h.querySelector('[name=usl][value="'+v+'"]');if(i)i.checked=true;if(A&&mir)odmah()}
[].forEach.call(h.querySelectorAll('[name=usl]'),function(i){i.addEventListener('change',function(){dodir=true;kreni();postavi(i.value)})});
/* svaka veza ka nekom delu strane prvo otvori uslugu u kojoj je taj deo */
function nadji(id){var e=id&&document.getElementById(id),d=e&&e.closest('[data-deo]');return d&&d.dataset.deo}
document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a[href^="#"]');if(!a)return;var u=nadji(a.getAttribute('href').slice(1));if(u&&u!==p){dodir=true;postavi(u)}});
function izAdrese(){var id=location.hash.slice(1);if(id==='sta')id='sajtovi';var u=nadji(id);if(!u)return;if(u!==p)postavi(u);document.getElementById(id).scrollIntoView({behavior:'instant'})}
addEventListener('hashchange',function(){var u=nadji(location.hash.slice(1));if(u&&u!==p)izAdrese()});
/* platno je preko celog zaglavlja, a maketa mora da legne tačno na sliku ispod nje */
function kam(){var H=pl.clientHeight||1,b=m.offsetHeight||H,u=innerWidth>=900,k=u?1+(H/b-1)*T.o:1,py=u?((m.offsetTop+b/2)-H/2)/H*T.o:0;
  A.kamera({az:T.az+pom,el:T.el,d:T.d*(u?1:.86),tx:T.tx,ty:T.ty,tz:T.tz,fov:2*Math.atan(Math.tan(T.f*Math.PI/360)*k)*180/Math.PI,pomY:py,fiksno:u?1:0})}
function crtaj(ms){kam();A.rast(T.r);A.sat(T.sat);A.usluge(T.v,T.t,zv,ms/1000);A.crtaj(ms/1000)}
function odmah(){var c=STANJA[p];T={};for(var k in c)T[k]=c[k];zv=5;crtaj(0)}
function ka(k,c,b){T[k]+=(c-T[k])*b;if(Math.abs(c-T[k])<.0008)T[k]=c}
function petlja(ms){raf=0;if(!A||!vidi)return;var c=STANJA[p],dt=Math.min(.05,(ms-(petlja.z||ms))/1000);petlja.z=ms;
  T.r+=Math.max(-dt*.95,Math.min(dt*.62,c.r-T.r));ka('sat',c.sat,Math.min(1,dt*2.6));
  var b=Math.min(1,dt*2.5),ld=Math.log(T.d);ld+=(Math.log(c.d)-ld)*b;KLJUC.forEach(function(k){if(k!=='d')ka(k,c[k],b)});T.d=Math.abs(ld-Math.log(c.d))<.0008?c.d:Math.exp(ld);
  T.v=c.v?(T.r<.35?Math.min(1,T.v+dt*1.05):T.v):Math.max(0,T.v-dt*2.4);
  T.t=c.t?(T.d<9?Math.min(1,T.t+(1.004-T.t)*Math.min(1,dt*2.6)):T.t):Math.max(0,T.t-dt*2);
  zv=T.t>.97?Math.min(5,zv+dt*4.5):c.t?0:zv;
  pom+=(zpom+(p==='stalak'?Math.sin(ms/4200)*3:0)-pom)*Math.min(1,dt*4);
  var k=[T.r,T.sat,T.az+pom,T.el,T.d,T.o,T.v,T.t,zv|0].map(function(x){return x.toFixed(3)}).join()+pl.clientWidth+'x'+pl.clientHeight;if(k!==petlja.k||p==='mape'){petlja.k=k;crtaj(ms)}raf=requestAnimationFrame(petlja)}
var x0=null;m.addEventListener('pointerdown',function(e){x0=e.clientX;try{m.setPointerCapture(e.pointerId)}catch(_){}});
m.addEventListener('pointermove',function(e){if(x0===null)return;var g=p==='stalak'?18:70;zpom=Math.max(-g,Math.min(g,zpom-(e.clientX-x0)*.28));x0=e.clientX});
['pointerup','pointercancel'].forEach(function(n){m.addEventListener(n,function(){x0=null})});
function ucitaj(){var s=document.createElement('script');s.src='radovi/hlad/zajedno/maketa.js';s.onload=function(){
  (document.fonts?document.fonts.load('900 60px Unbounded','HLAD'):Promise.resolve()).catch(function(){}).then(function(){return Maketa.napravi(pl,{baza:'radovi/hlad/zajedno/3d/',sat:15,rast:1,usluge:1})}).then(function(a){A=a;window.MAKETA=a;if(mir){odmah();h.classList.add('zivo');return}
    var c=STANJA[p];T={};for(var k in c)T[k]=c[k];if(p==='stalak'){T.t=0;zv=0}if(!dodir&&p==='sajt')T.r=0;crtaj(0);h.classList.add('zivo');
    new IntersectionObserver(function(l){vidi=l[0].isIntersecting;petlja.z=0;if(vidi&&!raf)raf=requestAnimationFrame(petlja)}).observe(h)}).catch(function(){})};document.body.appendChild(s)}
/* 3D se učitava tek kad je strana mirna; na slabijem telefonu i sporoj mreži tek na dodir (do tada su slike) */
var nv=navigator,mr=nv.connection||{},slab=mr.saveData||/(^|-)[23]g/.test(mr.effectiveType||'')||(innerWidth<900&&((nv.deviceMemory||8)<=3||(nv.hardwareConcurrency||8)<=4)),krenuo=0;
function kreni(){if(krenuo)return;krenuo=1;ucitaj()}
h.addEventListener('pointerdown',kreni,{once:true});
if(!slab){var ceka=function(){window.requestIdleCallback?requestIdleCallback(kreni,{timeout:2500}):setTimeout(kreni,900)};if(document.readyState==='complete')ceka();else addEventListener('load',ceka)}
postavi('sajt');
/* ---- telefon ---- */
var tel=document.getElementById('tel'),o=document.getElementById('telO'),B=[].slice.call(document.querySelectorAll('.tab [data-u]'));
function idi(u,k){tel.dataset.src=u;if(tel.src||idi.vidi)tel.src=u;o.href=u;B.forEach(function(b){b.setAttribute('aria-pressed',b.dataset.u===u&&b.dataset.k===k)});var i=document.querySelector('[name=tp][value='+k+']');if(i)i.checked=true}
B.forEach(function(b){b.addEventListener('click',function(){idi(b.dataset.u,b.dataset.k);if(innerWidth<900)document.querySelector('.tel').scrollIntoView({behavior:mir?'auto':'smooth',block:'center'})})});
[].forEach.call(document.querySelectorAll('[name=tp]'),function(i){i.addEventListener('change',function(){idi('radovi/hlad/'+i.value+'/index.html',i.value)})});
new IntersectionObserver(function(l,io){if(l[0].isIntersecting){idi.vidi=1;tel.src=tel.dataset.src;io.disconnect()}},{rootMargin:'300px'}).observe(tel);
izAdrese();
})();
