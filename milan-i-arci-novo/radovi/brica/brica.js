(function(){
var $=function(i){return document.getElementById(i)},mir=matchMedia('(prefers-reduced-motion:reduce)').matches,P=function(x){return window.prevedi?window.prevedi(x):x};
/* ---------- slovo od kose ---------- */
var gl=$('glava'),ms=$('masinica'),MM=innerWidth<700?1.75:3.1,DUG=innerWidth<700?17:34;
var K=new Kosa($('slovo'),{raste:9000,pada:1,korak:innerWidth<700?2.6:3.4,debljina:innerWidth<700?1.4:1.75,oblik:function(c,w,h){
  c.textAlign='center';c.textBaseline='alphabetic';var s=h*1.12;c.font="800 "+s+"px 'Bricolage Grotesque'";var m=c.measureText('Brica');s*=Math.min(1,(w*.86)/m.width);c.font="800 "+s+"px 'Bricolage Grotesque'";
  m=c.measureText('Brica');var vis=m.actualBoundingBoxAscent;c.fillText('Brica',w/2,h/2+vis/2-h*.02);K.dno=h/2+vis/2-h*.02;K.vrh=K.dno-vis}});
/* fejd: dole do kože, gore duga kosa */
function fejd(x,y){var q=(K.dno-y)/(K.dno-K.vrh);return q<.1?0:Math.min(1,Math.pow((q-.1)/.62,1.35))*DUG}
var nas=0;[].forEach.call(document.querySelectorAll('[name=nas]'),function(r){r.addEventListener('change',function(){nas=+r.value})});
function R(){return innerWidth<700?24:46}
function pomeri(x,y,u){ms.style.transform='translate('+x+'px,'+y+'px) rotate('+(u||0)+'deg)'+(innerWidth<700?' scale(.62)':'')}
var pr=null,ug=0;function seci(e){var r=gl.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top;if(pr){var dx=x-pr.x;ug+=(Math.max(-26,Math.min(26,dx*1.6))-ug)*.25}
  pomeri(x,y,ug);if(pr){var n=Math.min(8,Math.ceil(Math.hypot(x-pr.x,y-pr.y)/18));for(var i=1;i<=n;i++)K.sisaj(pr.x+(x-pr.x)*i/n,pr.y+(y-pr.y)*i/n,R(),nas*MM)}else K.sisaj(x,y,R(),nas*MM);pr={x:x,y:y}}
var pustio=false;gl.addEventListener('pointermove',function(e){pustio=true;if(e.pointerType==='mouse'||e.buttons)seci(e)});
gl.addEventListener('pointerdown',function(e){pustio=true;pr=null;seci(e)});
gl.addEventListener('pointerleave',function(){pr=null;odmor()});gl.addEventListener('pointerup',function(e){if(e.pointerType!=='mouse'){pr=null;setTimeout(odmor,700)}});
function odmor(){ms.style.transition='transform .6s cubic-bezier(.3,.8,.3,1)';pomeri(gl.clientWidth*(innerWidth<700?.9:.93),gl.clientHeight*.5,14);setTimeout(function(){ms.style.transition=''},620)}
function uvod(){K.gradi();K.cilj(fejd,true);if(mir){odmor();return}
  var t0=0,w=gl.clientWidth,W=w*.88,L=(w-W)/2;K.sve(DUG);pomeri(L-60,K.dno,0);
  requestAnimationFrame(function ide(ms_){if(pustio){K.prodji(1e5);return}t0=t0||ms_;var q=Math.max(0,Math.min(1,(ms_-t0-500)/1900)),x=L-60+(W+130)*q;if(q>0){pomeri(x,K.dno-(K.dno-K.vrh)*.2+Math.sin(q*9)*10,8);K.prodji(x)}if(q<1)requestAnimationFrame(ide);else odmor()})}
var fnt=document.fonts&&document.fonts.load?document.fonts.load("800 100px 'Bricolage Grotesque'",'Brica'):Promise.resolve();fnt.then(uvod,uvod);

/* ---------- usluge ---------- */
var U='https://images.unsplash.com/photo-',Q='?auto=format&fit=crop&w=900&h=1125&q=70';
var SIS=[['fade','Fade','Postepen prelaz od kože do dužine',1200,45,'1578390432942-d323db577792'],['crop','Crop','Kratka teksturisana sa šiškama',1100,40,'1592061631928-0837e75fab3b'],['undercut','Andercat','Duga kosa gore, obrijane strane',1300,50,'1456327102063-fb5054efe647'],['classic','Klasika','Razdeljak sa strane, makaze',1000,40,'1588153909116-0769ecca086d'],['buzz','Na mašinicu','Ista dužina po celoj glavi',700,20,'1644199161554-f9e84cd64b7b']];
var DOD=[['beard','Brada i kontura','Mašinica, brijač i ulje',700,25],['towel','Brijanje uz topli peškir','Brijač i dva topla peškira',900,30]];
var st={s:'fade',d:[],dan:0,b:-1,t:-1},din=function(n){return String(n).replace(/\B(?=(\d{3})+$)/g,'.')+' din'};
$('slike').innerHTML=SIS.map(function(s,i){return '<img alt="" data-s="'+s[0]+'"'+(i?' loading="lazy"':'')+' src="'+U+s[5]+Q+'">'}).join('');
function stavka(s,tip){return '<label><input type="'+tip+'" name="'+(tip==='radio'?'sis':'dod')+'" value="'+s[0]+'"'+(s[0]===st.s?' checked':'')+'><i></i><b>'+s[1]+'</b><small>'+s[2]+'</small><span class="c">'+din(s[3])+'</span></label>'}
$('lista').innerHTML=SIS.map(function(s){return stavka(s,'radio')}).join('')+'<p class="d">Uz šišanje možete dodati</p>'+DOD.map(function(s){return stavka(s,'checkbox')}).join('');
$('lista').addEventListener('change',function(e){if(e.target.type==='radio')st.s=e.target.value;else st.d=[].map.call(document.querySelectorAll('[name=dod]:checked'),function(x){return x.value});st.t=-1;st.b=-1;crtaj()});
function izabrano(){return SIS.filter(function(s){return s[0]===st.s}).concat(DOD.filter(function(s){return st.d.indexOf(s[0])>-1}))}
function traje(){return izabrano().reduce(function(a,s){return a+s[4]},0)}

/* ---------- tabla: tri berberina, pola sata po polju ---------- */
var BER=[['Marko','kod Marka','Fade i crop','1553521041-d168abd31de3'],['Nikola','kod Nikole','Klasika i brada','1627100232173-acf3733f02bc'],['Stefan','kod Stefana','Duga kosa','1587776535733-b4c80a99ef82']],DN=['Ned','Pon','Uto','Sre','Čet','Pet','Sub'],uzeto={};
function sada(){return new Date(new Date().toLocaleString('en-US',{timeZone:'Europe/Belgrade'}))}
var DANI=(function(){var o=[],d=sada();d.setHours(0,0,0,0);while(o.length<7){if(d.getDay()!==0)o.push(new Date(d));d.setDate(d.getDate()+1)}return o})();
function sati(d){return d.getDay()===6?[9,17]:[10,20]}
function razlika(d){var s=sada();s.setHours(0,0,0,0);return Math.round((d-s)/864e5)}
function polja(di,b){var d=DANI[di],h=sati(d),n=(h[1]-h[0])*2,o=[],s=sada(),dan=razlika(d)===0,i=0,g=d.getDate()*7+b*5+3;while(i<n){g=(g*37+11)%101;var z=g%5<3-(di>2),k=1+g%3;for(var j=0;j<k&&i<n;j++,i++)o.push(z?1:0)}
  for(i=0;i<n;i++){if(dan&&h[0]+i/2<=s.getHours()+s.getMinutes()/60)o[i]=2;if(uzeto[di+'|'+b+'|'+i])o[i]=1}return o}
function vreme(di,i){var x=sati(DANI[di])[0]+i/2;return Math.floor(x)+'.'+(x%1?'30':'00')}
function staje(p,i,k){if(i+k>p.length)return false;for(var j=0;j<k;j++)if(p[i+j])return false;return true}
function prvi(){var k=Math.ceil(traje()/30);for(var di=0;di<DANI.length;di++){var naj=null;for(var b=0;b<3;b++){var p=polja(di,b);for(var i=0;i<p.length;i++)if(staje(p,i,k)){if(!naj||i<naj.i)naj={di:di,b:b,i:i};break}}if(naj)return naj}}
function danIme(di){var r=razlika(DANI[di]);return r===0?'danas':r===1?'sutra':DN[DANI[di].getDay()].toLowerCase()+' '+DANI[di].getDate()}
function crtaj(){
  [].forEach.call($('slike').children,function(i){i.classList.toggle('on',i.dataset.s===st.s)});
  var k=Math.ceil(traje()/30);
  if(st.b<0){var f=prvi();if(f){st.dan=f.di;st.b=f.b;st.t=f.i}}
  $('dani').innerHTML=DANI.map(function(d,i){var r=razlika(d);return '<button type="button" data-i="'+i+'" aria-pressed="'+(i===st.dan)+'">'+(r===0?'Danas':r===1?'Sutra':DN[d.getDay()]+' '+d.getDate())+'</button>'}).join('');
  var sk=[].map.call(document.querySelectorAll('.traka'),function(t){return t.scrollLeft});
  $('tabla').innerHTML=BER.map(function(m,b){var p=polja(st.dan,b);return '<div class="red"><div class="red__k"><img src="'+U+m[3]+'?auto=format&fit=crop&crop=faces&w=160&h=160&q=70" alt="" loading="lazy" width="64" height="64"><b>'+m[0]+'</b><span>'+m[2]+'</span></div><div class="traka" data-b="'+b+'">'+p.map(function(z,i){var iz=b===st.b&&i>=st.t&&i<st.t+k&&st.t>=0,sm=staje(p,i,k)||iz;
      return '<button type="button" data-i="'+i+'"'+(z?' disabled':'')+' class="'+(z===2?'kr ':'')+(iz?'iz ':'')+(iz&&i===st.t?'poc':'')+'" aria-pressed="'+(iz&&i===st.t)+'" aria-label="'+m[0]+', '+vreme(st.dan,i)+'"><span>'+vreme(st.dan,i)+'</span></button>'}).join('')+'</div></div>'}).join('');
  [].forEach.call(document.querySelectorAll('.traka'),function(t,b){t.scrollLeft=sk[b]||0;if(!sk.length||crtaj.novo){var c=t.querySelector('.poc')||t.querySelector('button:not(:disabled)');if(c)t.scrollLeft=c.offsetLeft-t.offsetLeft-20}});crtaj.novo=0;
  var I=izabrano(),ima=st.t>=0;$('pU').textContent=I.map(function(s){return s[1]}).join(' + ');$('pB').textContent=ima?BER[st.b][0]:'Izaberite polje na tabli';$('pK').textContent=ima?danIme(st.dan)+' u '+vreme(st.dan,st.t):'—';$('pT').textContent=traje()+' min';$('pC').textContent=din(I.reduce(function(a,s){return a+s[3]},0));
  var f=prvi();if(f){$('prviD').textContent='Zakažite: '+danIme(f.di)+' u '+vreme(f.di,f.i);$('prviT').textContent='Prvo slobodno mesto je '+BER[f.b][1]}
}
$('dani').addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;st.dan=+b.dataset.i;st.t=-1;st.b=0;crtaj.novo=1;$('fO').hidden=true;
  var k=Math.ceil(traje()/30),naj=null;for(var m=0;m<3;m++){var p=polja(st.dan,m);for(var i=0;i<p.length;i++)if(staje(p,i,k)){if(!naj||i<naj[1])naj=[m,i];break}}if(naj){st.b=naj[0];st.t=naj[1]}crtaj();$('dani').querySelector('[aria-pressed=true]').focus({preventScroll:true})});
$('tabla').addEventListener('click',function(e){var b=e.target.closest('button');if(!b||b.disabled)return;var m=+b.parentNode.dataset.b,i=+b.dataset.i,k=Math.ceil(traje()/30),p=polja(st.dan,m);
  if(!staje(p,i,k)){/* pomeri unazad dok cela usluga ne stane */for(var j=i-1;j>i-k&&j>=0;j--)if(staje(p,j,k)){i=j;break}}
  $('fO').hidden=true;if(!staje(p,i,k)){$('fE').textContent='Ovde nema dovoljno vremena za ovu uslugu. Izaberite duže slobodno mesto.';return}
  $('fE').textContent='';st.b=m;st.t=i;crtaj();var n=document.querySelector('.traka[data-b="'+m+'"] [data-i="'+i+'"]');if(n)n.focus({preventScroll:true})});
$('forma').addEventListener('submit',function(e){e.preventDefault();var er=$('fE');$('fO').hidden=true;if(st.t<0){er.textContent='Izaberite polje na tabli.';return}if(!$('fI').value.trim()){er.textContent='Unesite ime.';$('fI').focus();return}if($('fT').value.replace(/\D/g,'').length<8){er.textContent='Unesite broj telefona.';$('fT').focus();return}
  er.textContent='';for(var i=0;i<Math.ceil(traje()/30);i++)uzeto[st.dan+'|'+st.b+'|'+(st.t+i)]=1;$('fO').hidden=false;st.t=-1;var kad=[$('pB').textContent,$('pK').textContent];crtaj();$('pB').textContent=kad[0];$('pK').textContent=kad[1]});
crtaj.novo=1;crtaj();

/* ---------- kartica: šest pramenova ---------- */
var kc=$('kartica'),dol=2,tel=innerWidth<700;function mesto(i,w,h){var u=tel?3:6,r=Math.min(w/u,h/(tel?2:1))*.44;return[(i%u+.5)*w/u,(Math.floor(i/u)+.5)*h/(tel?2:1),r]}
var KK=new Kosa(kc,{koza:'#E79B7E',korak:tel?2.5:3,debljina:1.5,oblik:function(c,w,h){for(var i=0;i<6;i++){var m=mesto(i,w,h);c.beginPath();c.arc(m[0],m[1],m[2]*.8,0,7);c.fill()}}});
function kart(){var r=kc.getBoundingClientRect();KK.cilj(function(x,y){for(var i=0;i<6;i++){var m=mesto(i,r.width,r.height);if(Math.hypot(x-m[0],y-m[1])<=m[2])return i<dol?0:tel?13:22}return 0},!kart.x);kart.x=1;$('kT').textContent=dol===6?'Šesto je besplatno':'Dolazaka: '+dol+' od 6';$('kD').textContent=dol===6?'Kreni ispočetka':'Označite dolazak'}
new IntersectionObserver(function(l,o){if(l[0].isIntersecting){o.disconnect();KK.gradi();kart()}},{rootMargin:'200px'}).observe(kc);
$('kD').onclick=function(){if(dol===6){dol=0;kart();return}var r=kc.getBoundingClientRect(),m=mesto(dol,r.width,r.height);if(!mir)KK.sisaj(m[0],m[1],m[2]*1.1,0);dol++;kart()};
})();
