/* QR meni: čita tabelu i pravi cenovnik.
   Za pravi lokal TABELA je adresa Google tabele objavljene kao CSV
   (Datoteka > Deli > Objavi na vebu > CSV), pa vlasnik sam menja cene.
   Kolone: Grupa, Naziv, Opis, Cena, Grupa EN, Naziv EN, Opis EN */
(function(){
var TABELA=document.documentElement.dataset.tabela||'cenovnik.csv',KLJUC='meni:'+TABELA,R=[],l=0,novo=null,$=function(i){return document.getElementById(i)};
var T={p:['Odštampajte cenovnik','Print the menu'],f:['Cene su u dinarima, sa PDV-om. Cenovnik na papiru tražite od konobara.','Prices are in dinars, VAT included. Ask the waiter for a printed menu.'],d:['primer menija za izmišljeni kafić.','sample menu for a fictional café.'],g:['Cenovnik se trenutno ne učitava. Tražite papirni od konobara.','The menu is not loading right now. Please ask the waiter for a printed one.']};
if(window!==top)document.body.classList.add('u');
function csv(t){var o=[],r=[],c='',q=0;t=t.replace(/^\ufeff/,'').replace(/\r/g,'');for(var i=0;i<t.length;i++){var x=t[i];if(q){if(x==='"'){if(t[i+1]==='"'){c+=x;i++}else q=0}else c+=x}else if(x==='"')q=1;else if(x===','){r.push(c);c=''}else if(x==='\n'){r.push(c);o.push(r);r=[];c=''}else c+=x}if(c||r.length){r.push(c);o.push(r)}return o.slice(1).filter(function(r){return(r[1]||'').trim()})}
function din(x){var n=parseInt(String(x).replace(/[^\d]/g,''),10);return isNaN(n)?String(x):String(n).replace(/\B(?=(\d{3})+(?!\d))/g,'.')+' din'}
function el(t,k,x){var e=document.createElement(t);if(k)e.className=k;if(x!=null)e.textContent=x;return e}
function crtaj(){var m=$('m'),n=$('n'),G=[],y=scrollY;R.forEach(function(r){var g=G.filter(function(g){return g.k===r[0]})[0];if(!g)G.push(g={k:r[0],i:(l&&r[4])||r[0],s:[]});g.s.push(r)});
 m.textContent='';n.textContent='';G.forEach(function(g,i){var a=el('a','',g.i);a.href='#g'+i;n.appendChild(a);var s=el('section');s.id='g'+i;s.appendChild(el('h2','',g.i));var d=el('dl');g.s.forEach(function(r){var w=el('div',novo===r[1]?'novo':'');w.appendChild(el('dt','',(l&&r[5])||r[1]));var o=l?r[6]:r[2];if(o)w.appendChild(el('dd','o',o));w.appendChild(el('dd','c',din(r[3])));d.appendChild(w)});s.appendChild(d);m.appendChild(s)});
 ['p','f','d'].forEach(function(k){$(k).textContent=T[k][l]});document.documentElement.lang=l?'en':'sr-Latn';[].forEach.call(document.querySelectorAll('.j button'),function(b){b.setAttribute('aria-pressed',String(+b.dataset.l===l))});scrollTo({top:y,behavior:'instant'});gde();
 if(novo){var z=m.querySelector('.novo');novo=null;if(z){if(document.body.classList.contains('u')){var q=z.getBoundingClientRect();if(q.top<80||q.bottom>innerHeight-20)scrollTo({top:y+q.top-innerHeight/2,behavior:'smooth'})}setTimeout(function(){z.classList.remove('novo')},900)}}}
function gde(){var s=document.querySelectorAll('main section'),a=$('n').children,t=0;[].forEach.call(s,function(x,i){if(x.getBoundingClientRect().top<120)t=i});if(scrollY+innerHeight>=document.documentElement.scrollHeight-4&&scrollY>0)t=s.length-1;[].forEach.call(a,function(x,i){if(i===t)x.setAttribute('aria-current','true');else x.removeAttribute('aria-current')})}
addEventListener('scroll',gde,{passive:true});
[].forEach.call(document.querySelectorAll('.j button'),function(b){b.addEventListener('click',function(){l=+b.dataset.l;crtaj()})});
$('p').addEventListener('click',function(){print()});
/* strana „QR meni“ šalje novu cenu iz probne tabele */
addEventListener('message',function(e){if(e.origin!==location.origin||!e.data||!e.data.stavka)return;R.forEach(function(r){if(r[1]===e.data.stavka){r[3]=String(e.data.cena);novo=r[1]}});crtaj()});
function gotovo(t){R=csv(t);if(!R.length)throw 0;crtaj()}
fetch(TABELA,{cache:'no-cache'}).then(function(r){if(!r.ok)throw 0;return r.text()}).then(function(t){gotovo(t);try{localStorage.setItem(KLJUC,t)}catch(e){}}).catch(function(){var t=null;try{t=localStorage.getItem(KLJUC)}catch(e){}try{gotovo(t||'')}catch(e){$('m').appendChild(el('p','g',T.g[l]))}});
})();
