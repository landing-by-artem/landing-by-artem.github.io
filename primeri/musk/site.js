(()=>{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const still=matchMedia('(prefers-reduced-motion:reduce)').matches;
/* sex: m ж u; mood tags drive both the filter and the prescription */
const A=[
{id:'sever',n:'Sever',b:'Авторский аромат Musk Therapy',s:'u',f:['свежие'],nt:'холод, свежесть, лёгкая сладость',t:'Свежий, холодный, чуть сладкий. Состав придумали в самом магазине.',c:'#7fb4cf',pos:'50% 60%',big:1},
{id:'afgano',n:'Блэк Авгано',b:'Nasomatto Black Afgano',s:'u',f:['дымные','тёплые'],nt:'густой кофе, дымное дерево, восточные ноты',t:'Тёплый и тёмный. Не кричит, а шепчет прямо на коже. Самый частый гость в посылках.',c:'#3b2416',pos:'30% 42%'},
{id:'wcocaine',n:'White C.',b:'Авторский аромат Musk Therapy',s:'u',f:['свежие','сладкие'],nt:'ледяной бергамот, сливочная сладость, мускус, белые цветы',t:'Сначала освежает льдом, потом раскрывается сливочной сладостью. Тот самый, про который спрашивают: «А что это?»',c:'#e9ead8',pos:'46% 74%'},
{id:'aventus',n:'Creed Aventus',b:'Creed',s:'m',f:['свежие','дымные'],nt:'ананас, бергамот, берёза, жасмин, мускус, дубовый мох',t:'Ананас с искрой бергамота на старте, берёза в сердце и шлейф, который запоминают.',c:'#e3dcae',pos:'50% 70%'},
{id:'narcosis',n:'Narcos’is',b:'Vertus',s:'u',f:['сладкие'],nt:'манго, ревень, кофе, амбра',t:'Взрыв спелого манго, терпкого ревеня и горького кофе. Мощный шлейф с порога.',c:'#d9c13a',pos:'50% 55%'},
{id:'imperatrice',n:'L’Imperatrice 3',b:'Dolce & Gabbana',s:'w',f:['свежие','сладкие'],nt:'фруктовый, лёгкий, женственный',t:'Нежность и тайна для тех, кто любит, когда оборачиваются.',c:'#e39ac0',pos:'50% 62%'},
{id:'fahrenheit',n:'Fahrenheit',b:'Dior',s:'m',f:['тёплые','дымные'],nt:'кожа, фиалковый лист, дерево',t:'Классика на все времена. Здесь он в гранёном флаконе на 50 мл.',c:'#d79a2b',pos:'46% 44%',big:1},
{id:'amber',n:'Blonde Amber',b:'Clive Christian',s:'u',f:['тёплые','сладкие'],nt:'густая амбра, благородная сладость, пряности',t:'Плотный и обволакивающий. Для холода, вечера и важных встреч.',c:'#b86a1c',pos:'45% 28%'},
{id:'jadore',n:'J’adore',b:'Dior',s:'w',f:['свежие'],nt:'орхидея, дамасская слива, амарант',t:'Сияющий, яркий и многогранный. Сама женственность.',c:'#efe3a9',pos:'50% 60%'},
{id:'imagination',n:'Imagination',b:'Louis Vuitton',s:'m',f:['свежие'],nt:'цитрус, чай, амбра',t:'Чистый свежий люкс на каждый день. В Челябинск он уехал во флаконе с зелёной крышкой.',c:'#ead9a6',pos:'42% 50%'},
{id:'ganymede',n:'Ganymede',b:'Marc-Antoine Barrois',s:'u',f:['свежие','тёплые'],nt:'мандарин, шафран, замша, минералы',t:'Космический: минеральный, замшевый, ни на что не похожий.',c:'#caa86a',pos:'45% 40%'},
{id:'cherry',n:'Lost Cherry',b:'Tom Ford',s:'u',f:['сладкие','тёплые'],nt:'вишня, миндаль, ликёр, бобы тонка',t:'Спелая вишня в ликёре. Сладкая, терпкая, заметная.',c:'#d9572c',pos:'46% 46%'},
{id:'tygar',n:'Tygar',b:'Bvlgari',s:'m',f:['свежие'],nt:'цитрус, холодный имбирь, дерево',t:'Свежесть цитруса, холодный имбирь и благородное дерево. Чистый и уверенный.',c:'#eadf8a',k:1.125,pos:'45% 66%'},
{id:'althair',n:'Althaïr',b:'Parfums de Marly',s:'m',f:['тёплые','сладкие'],nt:'пряности, ваниль, дерево',t:'Как вечерний костюм точно по фигуре. Для вечера, встреч и свиданий.',c:'#d8921f',pos:'38% 48%'}];
const by=Object.fromEntries(A.map(a=>[a.id,a]));
const ML={5:900,10:1600,15:2150,20:2800,30:3900,50:5900};
const cost=(a,ml)=>Math.round(ML[ml]*(a.k||1)/50)*50;
const rub=n=>n.toLocaleString('ru-RU').replace(/,/g,' ')+' ₽';
const who={m:'для него',w:'для неё',u:'для всех'};
const SY=[
['Хочу комплиментов',['wcocaine','aventus','tygar'],'Носить днём, на людях'],
['Иду на свидание',['althair','cherry','afgano'],'За 20 минут до выхода'],
['Устал от сладкого',['sever','tygar','imagination'],'Каждое утро'],
['Замёрз, темно, декабрь',['amber','afgano','fahrenheit'],'Под шарф, по вечерам'],
['Нужен подарок ей',['jadore','imperatrice','cherry'],'Вручить в коробке'],
['Хочу, чего ни у кого нет',['sever','wcocaine','ganymede'],'По настроению']];
const img=(a,x='')=>`<img src="img/${a.id}.webp" alt="${a.n}, флакон Musk Therapy" loading="lazy" style="object-position:${a.pos}" ${x}>`;

/* pour sequence */
const cv=$('#pour'),cx=cv.getContext('2d'),N=48,F=[];let cur=0,want=0,drawn=-1;
const load=i=>{if(F[i])return;const m=new Image();m.onload=()=>{m.ok=1;if(i===0)draw(0,1)};m.src=`seq/${String(i).padStart(2,'0')}.webp`;F[i]=m};
const draw=(i,force)=>{if(i===drawn&&!force)return;let k=i;while(k>0&&!(F[k]&&F[k].ok))k--;if(F[k]&&F[k].ok){if(cv.width!==F[k].naturalWidth){cv.width=F[k].naturalWidth;cv.height=F[k].naturalHeight}cx.drawImage(F[k],0,0);drawn=k===i?i:-1}};
load(0);
if(still){F[40]=new Image();F[40].onload=()=>{F[40].ok=1;draw(40)};F[40].src='seq/40.webp'}
else{for(let i=8;i<N;i+=8)load(i);addEventListener('load',()=>{for(let i=0;i<N;i++)load(i)})}
const hero=$('#hero'),needle=$('#needle'),mlv=$('#mlv'),st=$$('#steps li'),hint=$('.hint'),top=$('#top');
const onS=()=>{const r=hero.getBoundingClientRect(),p=Math.min(1,Math.max(0,-r.top/(r.height-innerHeight||1)));want=still?40:p*1.06*(N-1);top.classList.toggle('solid',r.bottom<60);hint.style.opacity=p>.04?0:1;const s=p<.16?0:p<.8?1:2;st.forEach((e,i)=>e.classList.toggle('on',i===(still?2:s)))};
const tick=()=>{const w=Math.min(N-1,want);if(Math.abs(w-cur)>.02){cur+=(w-cur)*.16;draw(Math.round(cur));const q=cur/(N-1);needle.style.bottom=q*100+'%';mlv.textContent=Math.round(q*50)}requestAnimationFrame(tick)};
addEventListener('scroll',onS,{passive:true});addEventListener('resize',onS);onS();if(!still)tick();

/* prescription */
const sym=$('#sym'),blank=$('#blank');
const pres=i=>{const[q,ids,how]=SY[i];$$('button',sym).forEach((b,k)=>b.setAttribute('aria-pressed',k===i));
blank.innerHTML=`<div class="bl-h"><b>Рецепт</b><span>${new Date().toLocaleDateString('ru-RU')}</span></div><p>Жалоба: ${q.toLowerCase()}</p>`+ids.map((id,k)=>{const a=by[id];return`<button class="bl-i" type="button" data-a="${id}" style="animation-delay:${k*.14}s">${img(a)}<span><strong>${a.n}</strong>${a.nt}</span></button>`}).join('')+`<p class="bl-f">Как применять: ${how.toLowerCase()}.</p>`};
sym.innerHTML=SY.map(s=>`<button type="button" aria-pressed="false">${s[0]}</button>`).join('');
$$('button',sym).forEach((b,i)=>b.onclick=()=>{pres(i);if(innerWidth<=800)blank.scrollIntoView({behavior:still?'auto':'smooth',block:'start'})});pres(0);

/* catalogue */
const FL=['все','для него','для неё','свежие','сладкие','тёплые','дымные'];let fl='все';
const grid=$('#grid'),q=$('#q');
$('#fl').innerHTML=FL.map(f=>`<button type="button" aria-pressed="${f==='все'}">${f[0].toUpperCase()+f.slice(1)}</button>`).join('');
$$('#fl button').forEach((b,i)=>b.onclick=()=>{fl=FL[i];$$('#fl button').forEach(x=>x.setAttribute('aria-pressed',x===b));list()});
const norm=s=>s.toLowerCase().replace(/ё/g,'е').replace(/[’']/g,'');
const list=()=>{const t=norm(q.value.trim());const L=A.filter(a=>(fl==='все'||(fl==='для него'&&a.s!=='w')||(fl==='для неё'&&a.s!=='m')||a.f.includes(fl))&&(!t||norm([a.n,a.b,a.nt,a.f,a.t].join(' ')).includes(t)));
const all=L.length===A.length;grid.innerHTML=L.map(a=>`<button class="it${a.big&&all?' big':''}" type="button" data-a="${a.id}"><span class="ph" style="display:block">${img(a)}</span><span class="tag"><span class="ex">Наружное</span><strong>${a.n}</strong><small>${a.b}</small><span class="pr">от ${rub(cost(a,5))}</span></span></button>`).join('');$('#none').hidden=!!L.length};
q.oninput=list;list();

/* flask */
const card=$('#card');let lvl=0,goal=0,raf=0,ml=15,A0=null;
const wave=()=>{const p=$('#liq');if(!p||!card.open){raf=0;return}lvl+=(goal-lvl)*.09;const T=performance.now()/520,y=172-lvl*118,am=1.2+Math.min(7,Math.abs(goal-lvl)*26);let d=`M14 180V${y}`;for(let x=14;x<=106;x+=6)d+=`L${x} ${(y+Math.sin(x/15+T)*am).toFixed(1)}`;p.setAttribute('d',d+'V180Z');if(still)lvl=goal;raf=still&&Math.abs(goal-lvl)<.01?0:requestAnimationFrame(wave)};
const setMl=v=>{ml=v;goal=.1+.9*v/50;$$('.ds button',card).forEach(b=>b.setAttribute('aria-pressed',+b.dataset.ml===v));$('output',card).textContent=rub(cost(A0,v));if(!raf)raf=requestAnimationFrame(wave)};
const X='<button class="x" type="button" aria-label="Закрыть" data-x><svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2.4"><path d="M3 3l14 14M17 3L3 17"/></svg></button>';
const open=id=>{const a=A0=by[id];lvl=0;card.innerHTML=X+img(a).replace('loading="lazy"','')+`<div class="cb"><span class="ex">Наружное</span><h3 id="cn" tabindex="-1" autofocus>${a.n}</h3><p class="by">${a.b}, ${who[a.s]}</p><p class="tx">${a.t}</p><p class="nt">Состав: ${a.nt}</p>
<div class="dose"><svg id="fl3" viewBox="0 0 120 190" aria-hidden="true"><defs><clipPath id="fc"><rect x="18" y="50" width="84" height="124" rx="7"/></clipPath></defs><rect x="46" y="4" width="28" height="26" fill="#0f1c1a"/><path d="M50 30h20v12H50z" fill="#dfe9e7" stroke="#0f1c1a" stroke-width="2"/><rect x="12" y="43" width="96" height="140" rx="11" fill="#f3f8f7" stroke="#0f1c1a" stroke-width="2.5"/><g clip-path="url(#fc)"><path id="liq" fill="${a.c}"/></g><g stroke="#0f1c1a" stroke-width="1.4">${[10,20,30,40,50].map(v=>`<path d="M88 ${172-(.1+.9*v/50)*118}h14"/>`).join('')}</g></svg>
<div><p id="dl">Дозировка, мл</p><div class="ds" role="group" aria-labelledby="dl">${Object.keys(ML).map(v=>`<button type="button" data-ml="${v}">${v}</button>`).join('')}</div></div></div>
<div class="buy"><output aria-live="polite"></output><button class="btn" type="button" data-add>Добавить в рецепт</button></div></div>`;
if(!card.open)card.showModal();card.scrollTop=0;$$('.ds button',card).forEach(b=>b.onclick=()=>setMl(+b.dataset.ml));$('[data-add]',card).onclick=()=>{cart.push({id:a.id,ml});save();card.close();toast(cart.length%2?`${a.n} в рецепте. Второй аромат в подарок`:`${a.n} в рецепте. Подарок учтён`)};setMl(15)};

/* cart */
let cart=[];try{cart=(JSON.parse(localStorage.getItem('mt-rx'))||[]).filter(c=>by[c.id]&&ML[c.ml])}catch(e){}
const save=()=>{try{localStorage.setItem('mt-rx',JSON.stringify(cart))}catch(e){}$('#rxn').textContent=cart.length};save();
const rx=$('#rx');let city='';
const calc=()=>{const L=cart.map((c,i)=>({...c,i,p:cost(by[c.id],c.ml)})).sort((a,b)=>b.p-a.p);L.forEach((c,k)=>c.g=k%2===1);return{L,sum:L.reduce((s,c)=>s+(c.g?0:c.p),0)}};
const msg=()=>{const{L,sum}=calc();return`Здравствуйте! Хочу заказать:\n${L.map(c=>`${by[c.id].n}, ${c.ml} мл${c.g?' (в подарок)':''}`).join('\n')}\nИтого: ${rub(sum)}${city?`\nГород: ${city}`:''}`};
const links=()=>{const t=encodeURIComponent(msg()),a=$('#tg'),b=$('#wa');if(a){a.href='https://t.me/musk_therapy_parfumshop?text='+t;b.href='https://wa.me/79226969803?text='+t}};
const drawRx=()=>{const{L,sum}=calc();rx.innerHTML=X+`<div class="rx-b"><h3 id="rxh" tabindex="-1" autofocus>Рецепт</h3>`+(L.length?L.map(c=>`<div class="rl">${img(by[c.id])}<div><strong>${by[c.id].n}</strong><small>${c.ml} мл</small></div><div class="p ${c.g?'gift':''}">${c.g?'в подарок':rub(c.p)}<br><button type="button" data-rm="${c.i}" aria-label="Убрать ${by[c.id].n}">убрать</button></div></div>`).join('')+(L.length%2?'<p class="rx-n">Добавьте ещё один аромат, он будет в подарок.</p>':'')+`<label for="city">Ваш город</label><input id="city" autocomplete="address-level2" placeholder="Например, Самара" value="${city.replace(/"/g,'&quot;')}">`:'<p>Пока пусто. Расскажите, на что жалуетесь, и мы назначим аромат.</p><p style="margin-top:20px"><a class="btn" href="#naznachenie" data-x>Подобрать аромат</a></p>')+'</div>'+(L.length?`<div class="rx-f"><div class="sum"><span>Итого, доставка 0 ₽</span><b>${rub(sum)}</b></div><a class="btn" id="tg" target="_blank" rel="noopener">Отправить Ринату в Telegram</a><a class="lnk" id="wa" target="_blank" rel="noopener">Лучше в WhatsApp</a></div>`:'');
$$('[data-rm]',rx).forEach(b=>b.onclick=()=>{cart.splice(+b.dataset.rm,1);save();drawRx()});const c=$('#city',rx);if(c)c.oninput=()=>{city=c.value.trim();links()};links()};
$('[data-open-rx]').onclick=()=>{drawRx();rx.showModal()};
document.addEventListener('click',e=>{const a=e.target.closest('[data-a]');if(a)return open(a.dataset.a);if(e.target.closest('[data-x]')||e.target===card||e.target===rx)e.target.closest('dialog')?.close()});
let tt;const toast=t=>{const e=$('#toast');e.textContent=t;e.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>e.classList.remove('on'),3200)};

/* map */
const M=window.MAP,sv=$('#mapv'),[u,...P]=M.pts;sv.setAttribute('viewBox',`0 0 ${M.w} ${M.h}`);
sv.innerHTML=`<path class="dots" d="${M.dots}"/>`+P.map((p,i)=>{const mx=(u.x+p.x)/2,my=(u.y+p.y)/2-Math.hypot(p.x-u.x,p.y-u.y)*.26;return`<path class="arc" pathLength="1" style="--i:${i}" d="M${u.x} ${u.y}Q${mx} ${my} ${p.x} ${p.y}"/>`}).join('')+P.map((p,i)=>`<g class="pt" data-p="${i}" tabindex="0" role="button" aria-label="${p.c}: ${p.a}"><circle cx="${p.x}" cy="${p.y}" r="15"/><circle cx="${p.x}" cy="${p.y}" r="5"/></g>`).join('')+`<circle cx="${u.x}" cy="${u.y}" r="10" fill="#ff6a13" stroke="#0f1c1a" stroke-width="3"/><text x="${u.x+16}" y="${u.y+26}">Уфа</text>`;
const G=$$('.pt',sv),tk=$('#ticket');let pi=0,auto=!still,seen=false;
const pick=i=>{pi=i;G.forEach((g,k)=>g.classList.toggle('on',k===i));const p=P[i];tk.innerHTML=`<span class="ex">Отправлено</span><strong>${p.c}</strong><p>${p.a[0].toUpperCase()+p.a.slice(1)}<br>${p.d}</p>`};
G.forEach((g,i)=>{const f=()=>{auto=false;pick(i)};g.onclick=f;g.onpointerenter=e=>{if(e.pointerType==='mouse')f()};g.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();f()}}});pick(0);
new IntersectionObserver(es=>{seen=es[0].isIntersecting;if(seen)$('.map').classList.add('in')},{threshold:.25}).observe($('.map-b'));
setInterval(()=>{if(auto&&seen)pick((pi+1)%P.length)},2600);
$('#mapS').scrollLeft=0;
})();
