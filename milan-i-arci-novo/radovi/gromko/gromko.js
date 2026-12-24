
(function(){
'use strict';
var P=[
 {id:'hoodie',glas:11,bg:'#FF2E88',name:'Duks „GLASNIJE“',cat:'top',type:'hoodie',price:5490,old:6490,print:'GLASNIJE',stock:7,tag:'Hit',colors:[['Limeta','#C6FF00'],['Roze','#FF2E88'],['Crna','#1A1A1A'],['Lavanda','#B9A6FF']],pop:10,desc:'Debeli pamuk 380 g/m², slobodan kroj, dupla kapuljača i izvezen natpis na grudima.'},
 {id:'tee',glas:5,bg:'#2B3BFF',name:'Majica „BUKA“',cat:'top',type:'tee',price:2490,print:'BUKA',stock:23,tag:'Novo',colors:[['Bela','#FFFFFF'],['Kobalt','#2B3BFF'],['Roze','#FF2E88']],pop:9,desc:'Pamuk 220 g/m², širi kroj sa spuštenim ramenom. Sito štampa, ne puca posle pranja.'},
 {id:'cargo',glas:3,bg:'#FF6A13',name:'Kargo „POKRET“',cat:'bottom',type:'pants',price:4990,print:'',stock:4,tag:'Još malo',colors:[['Maslinasta','#8A9A3B'],['Crna','#1A1A1A'],['Kobalt','#2B3BFF']],pop:8,desc:'Šest džepova, podesive manžetne i kaiš u kompletu. Čvrst ripstop.'},
 {id:'sweat',glas:6,bg:'#C6FF00',name:'Duks „EHO“',cat:'top',type:'long',price:3990,print:'EHO',stock:12,colors:[['Lavanda','#B9A6FF'],['Limeta','#C6FF00'],['Bela','#FFFFFF']],pop:7,desc:'Mekana unutrašnjost, rukavi sa lastišem, veliki reljefni print na grudima.'},
 {id:'bomber',glas:10,bg:'#B9A6FF',name:'Bomber „TALAS“',cat:'top',type:'bomber',price:7990,print:'',stock:3,tag:'Još malo',colors:[['Roze','#FF2E88'],['Narandžasta','#FF6A13'],['Crna','#1A1A1A']],pop:6,desc:'Najlon sa postavom za toplotu, kontrastna podstava, metalni rajsferšlus i džep na rukavu.'},
 {id:'cap',glas:4,bg:'#C6FF00',name:'Kačket „G“',cat:'acc',type:'cap',price:1790,print:'G',stock:30,colors:[['Crna','#1A1A1A'],['Limeta','#C6FF00'],['Roze','#FF2E88']],pop:5,desc:'Šest panela, zakrivljen šilt i izvezeno slovo. Veličina se podešava kaišem.'},
 {id:'bag',glas:2,bg:'#FF2E88',name:'Torba „GLASNO“',cat:'acc',type:'bag',price:1290,print:'GLASNO',stock:50,tag:'Novo',colors:[['Bela','#FFFFFF'],['Limeta','#C6FF00']],pop:4,desc:'Čvrsto platno, duge ručke za rame, unutrašnji džep sa rajsferšlusom.'},
 {id:'socks',glas:8,bg:'#2B3BFF',name:'Čarape „TIK-TAK“',cat:'acc',type:'socks',price:690,print:'',stock:40,colors:[['Roze','#FF2E88'],['Kobalt','#2B3BFF'],['Limeta','#C6FF00']],pop:3,desc:'Pamuk sa elastinom, visoke, sa pletenim prugama.'}
];
var CATS={top:'Gornji deo',bottom:'Donji deo',acc:'Dodaci'};
var BG=['#C6FF00','#FF2E88','#2B3BFF','#B9A6FF','#FF6A13','#FFFFFF'];
window.G={P:P,CATS:CATS};

function light(hex){var n=parseInt(hex.slice(1),16);return ((n>>16)*299+(n>>8&255)*587+(n&255)*114)/1000>150}
/* slike odeće pravi alati/odeca/sve.py: odeca/<id>-<broj boje>.webp */
G.slika=function(p,ci,brzo){return '<img src="odeca/'+p.id+'-'+(ci||0)+'.webp" width="900" height="900" alt="'+p.name+'"'+(brzo?'':' loading="lazy"')+'>'};
G.merac=function(p){var h='';for(var i=1;i<=11;i++)h+='<i'+(i>p.glas?' class="ne"':'')+' style="height:'+(25+i*6.8)+'%"></i>';return '<span class="mer" role="img" aria-label="Jačina '+p.glas+' od 11">'+h+'</span>'};
G.velicina=function(h,w,fit){var i=w<55?0:w<65?1:w<76?2:w<88?3:w<100?4:5;if(h>188)i++;if(h<160)i--;return Math.max(0,Math.min(5,i+(fit||0)))};
G.bg=function(p,ci){var c=p.colors[ci||0][1];if(!ci&&p.bg)return p.bg;var opts=BG.filter(function(b){return b.toLowerCase()!==c.toLowerCase()});return opts[(p.id.length+(ci||0))%opts.length]};
G.find=function(id){for(var i=0;i<P.length;i++)if(P[i].id===id)return P[i];return null};
G.rub=function(n){return n.toLocaleString('sr-RS')+' din'};

/* cart store */
var mem=[];
G.load=function(){try{var v=JSON.parse(localStorage.getItem('gromko_cart')||'[]');return Array.isArray(v)?v:[]}catch(e){return mem}};
G.save=function(c){mem=c;try{localStorage.setItem('gromko_cart',JSON.stringify(c))}catch(e){}G.badge()};
G.add=function(id,ci,size){var c=G.load();var f=c.filter(function(x){return x.id===id&&x.ci===ci&&x.size===size})[0];if(f)f.qty++;else c.push({id:id,ci:ci,size:size,qty:1});G.save(c)};
G.badge=function(){var n=G.load().reduce(function(s,x){return s+x.qty},0);[].forEach.call(document.querySelectorAll('[data-cart-count]'),function(b){b.textContent=n})};

G.card=function(p){
  var a=document.createElement('a');a.className='card';a.href='tovar.html?id='+p.id;
  var b=G.bg(p,0);a.style.setProperty('--b',b);a.style.setProperty('--c',b==='#2B3BFF'?'#fff':'#0C0C0E');
  a.innerHTML=(p.tag?'<span class="tag">'+p.tag+'</span>':'')+'<div class="pic">'+G.slika(p,0)+'</div><div class="card-meta">'+G.merac(p)+'<div class="row"><h3></h3><span class="price">'+G.rub(p.price)+'</span></div></div>';
  a.querySelector('h3').textContent=p.name;return a};

document.addEventListener('DOMContentLoaded',G.badge);
window.addEventListener('storage',G.badge);
})();
