/* Kosa(canvas, {oblik(ctx,w,h), koza, korak, debljina, raste, pada}): hiljade dlaka u zadatom obliku; seku se mašinicom.
   .cilj(fn, odmah) zadaje dužinu po mestu; .sisaj(x, y, poluprečnik, najduža); .rasti() pušta kosu da poraste.
   Crta se samo deo slike gde se dlake menjaju, zato radi i na slabijem uređaju. */
(function(){
var mir=matchMedia('(prefers-reduced-motion:reduce)').matches,BOJE=['#140b07','#23140d','#2e1b11','#3c2417','#50321f'];
window.Kosa=function(cv,o){
  var T=this,x=cv.getContext('2d'),osn=document.createElement('canvas'),W=0,H=0,S=1,dl=[],pada=[],pc=null,px=null,raf=0,pre=0,ceka=0,talas=null,vidi=true,fn=null,NAJ=0;
  T.brzina=60;
  function sum(a,b){var s=Math.sin(a*12.9898+b*78.233)*43758.5453;return s-Math.floor(s)}
  function tok(a,b){return Math.sin(a*.011+b*.006)*.55+Math.sin(b*.017-a*.004)*.4}
  if(o.pada){pc=document.createElement('canvas');pc.setAttribute('aria-hidden','true');pc.style.pointerEvents='none';cv.parentNode.insertBefore(pc,cv.nextSibling);px=pc.getContext('2d')}
  T.gradi=function(){
    var r=cv.getBoundingClientRect();if(!r.width||!r.height)return;S=Math.min(window.devicePixelRatio||1,2);W=r.width;H=r.height;
    [cv,osn,pc].forEach(function(c){if(c){c.width=Math.round(W*S);c.height=Math.round(H*S)}});
    var q=osn.getContext('2d',{willReadFrequently:true});q.setTransform(S,0,0,S,0,0);q.fillStyle='#000';o.oblik(q,W,H);
    var d=q.getImageData(0,0,osn.width,osn.height).data,kor=o.korak||3.1;dl=[];
    for(var i=0;i<H/kor;i++)for(var j=0;j<W/kor;j++){var a=(j+sum(i,j))*kor,b=(i+sum(j+7,i+3))*kor,p=(Math.floor(b*S)*osn.width+Math.floor(a*S))*4+3;
      if(d[p]>140){var u=sum(a,b),ug=1.15+tok(a,b)+(u-.5)*.9;dl.push({x:a,y:b,c:Math.cos(ug),s:Math.sin(ug),k:(sum(b,a)-.5)*1.1,b:Math.floor(sum(a+1,b+5)*5),v:.72+u*.45,l:0,t:0,f:0})}}
    dl.sort(function(a,b){return a.b-b.b||a.y-b.y});
    q.globalCompositeOperation='source-in';q.fillStyle=o.koza||'#F2B49A';q.fillRect(0,0,W,H);q.globalCompositeOperation='source-over';
    q.fillStyle='#2e1b11';dl.forEach(function(e){q.fillRect(e.x-.6,e.y-.6,o.debljina||1.5,o.debljina||1.5)}); /* čekinje ostaju i posle nule */
    if(fn)T.cilj(fn,true);
  };
  /* crta pravougaonik [a,b,c,d]; bez njega celu sliku */
  T.crtaj=function(p){
    x.setTransform(1,0,0,1,0,0);x.save();var m=NAJ+3;
    if(p){p=[Math.max(0,Math.floor(p[0]*S)),Math.max(0,Math.floor(p[1]*S)),Math.min(cv.width,Math.ceil(p[2]*S)),Math.min(cv.height,Math.ceil(p[3]*S))];if(p[2]<=p[0]||p[3]<=p[1]){x.restore();return}
      x.beginPath();x.rect(p[0],p[1],p[2]-p[0],p[3]-p[1]);x.clip();x.clearRect(p[0],p[1],p[2]-p[0],p[3]-p[1]);x.drawImage(osn,p[0],p[1],p[2]-p[0],p[3]-p[1],p[0],p[1],p[2]-p[0],p[3]-p[1])}
    else{x.clearRect(0,0,cv.width,cv.height);x.drawImage(osn,0,0)}
    var x0=p?p[0]/S-m:-1e9,y0=p?p[1]/S-m:-1e9,x1=p?p[2]/S+m:1e9,y1=p?p[3]/S+m:1e9;
    x.setTransform(S,0,0,S,0,0);x.lineCap='round';var i=0,n=dl.length,z;
    for(var b=0;b<5;b++){x.strokeStyle=BOJE[b];x.lineWidth=(o.debljina||1.5)-b*.12;x.beginPath();z=0;
      for(;i<n&&dl[i].b===b;i++){var e=dl[i],l=e.l;if(l<1.6||e.x<x0||e.x>x1||e.y<y0||e.y>y1)continue;
        var kx=e.x+(e.c-e.s*e.k*.5)*l,ky=e.y+(e.s+e.c*e.k*.5)*l;x.moveTo(e.x,e.y);if(l<9)x.lineTo(kx,ky);else x.quadraticCurveTo(e.x+e.c*l*.55,e.y+e.s*l*.55,kx,ky);
        if(++z===260){x.stroke();x.beginPath();z=0}}
      x.stroke()}
    x.restore()};
  function padaj(dt){if(!px||!pada.length)return false;pada=pada.filter(function(e){e.vy+=dt*900;e.x+=e.vx*dt;e.y+=e.vy*dt;e.u+=e.w*dt;return e.y<H+20});
    px.setTransform(1,0,0,1,0,0);px.clearRect(0,0,pc.width,pc.height);px.setTransform(S,0,0,S,0,0);px.strokeStyle='#2e1b11';px.lineWidth=1.5;px.lineCap='round';px.beginPath();
    pada.forEach(function(e){var c=Math.cos(e.u)*e.l*.5,s=Math.sin(e.u)*e.l*.5;px.moveTo(e.x-c,e.y-s);px.lineTo(e.x+c,e.y+s)});px.stroke();return pada.length>0}
  function petlja(ms){raf=0;if(!vidi)return;var dt=Math.min(.05,(ms-(pre||ms))/1000),radi=false,p=null;pre=ms;
    if(talas){talas.x+=dt*W/5;for(var j=0;j<dl.length;j++)if(dl[j].x<talas.x)dl[j].t=dl[j].f;if(talas.x>W)talas=null;radi=true}
    for(var i=0;i<dl.length;i++){var e=dl[i],d=e.t-e.l;if(!d)continue;var m=Math.max(e.l,e.t)+3;
      if(Math.abs(d)<.3)e.l=e.t;else{e.l+=d>0?Math.min(d,dt*T.brzina*e.v):d*Math.min(1,dt*26);radi=true}
      if(!p)p=[e.x-m,e.y-m,e.x+m,e.y+m];else{if(e.x-m<p[0])p[0]=e.x-m;if(e.y-m<p[1])p[1]=e.y-m;if(e.x+m>p[2])p[2]=e.x+m;if(e.y+m>p[3])p[3]=e.y+m}}
    if(p)T.crtaj(p);if(padaj(dt))radi=true;
    if(radi)raf=requestAnimationFrame(petlja);else pre=0}
  function odmah(){dl.forEach(function(e){e.l=e.t});T.crtaj()}
  function budi(){if(mir){odmah();return}if(!raf&&vidi){pre=0;raf=requestAnimationFrame(petlja)}}
  T.cilj=function(f,sad){fn=f;NAJ=0;dl.forEach(function(e){e.f=e.t=f(e.x,e.y,W,H)*e.v;if(e.f>NAJ)NAJ=e.f});dl.forEach(function(e){if(e.l>NAJ)NAJ=e.l});sad?odmah():budi()};
  T.sve=function(l){dl.forEach(function(e){e.t=l*e.v});NAJ=l*1.2;odmah()};
  T.prodji=function(a){dl.forEach(function(e){if(e.x<a&&e.t!==e.f){otpad(e);e.t=e.f}});budi()};
  function otpad(e){if(px&&!mir&&e.l>5&&pada.length<220&&Math.random()<.16)pada.push({x:e.x+e.c*e.l*.6,y:e.y+e.s*e.l*.6,vx:(Math.random()-.5)*140,vy:-60-Math.random()*90,u:Math.random()*6,w:(Math.random()-.5)*14,l:Math.min(14,e.l)})}
  T.sisaj=function(a,b,r,naj){var n=0,r2=r*r;talas=null;for(var i=0;i<dl.length;i++){var e=dl[i],p=e.x-a,q=e.y-b;if(p*p+q*q<r2&&Math.max(e.t,e.l)>naj*e.v+.1){if(e.t>naj*e.v)otpad(e);e.t=Math.min(e.t,naj*e.v);n++}}
    if(n)budi();clearTimeout(ceka);if(o.raste)ceka=setTimeout(T.rasti,o.raste);return n};
  T.rasti=function(){if(mir){dl.forEach(function(e){e.t=e.f});odmah();return}talas={x:0};budi()}; /* kosa raste s leva na desno */
  new IntersectionObserver(function(l){vidi=l[0].isIntersecting;if(vidi)budi()}).observe(cv);
  var rt;addEventListener('resize',function(){clearTimeout(rt);rt=setTimeout(function(){if(Math.abs(cv.getBoundingClientRect().width-W)>1)T.gradi()},160)});
};
})();
