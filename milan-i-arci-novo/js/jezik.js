/* Jezik i valuta za sve strane.
   - Srpski tekst stoji na strani. Prevodi: window.PREVODI = {"srpski":[en,hu,de,ru,sk,ro]}
     (glavne strane: js/prevodi.js, sajtovi: radovi/<sajt>/prevodi.js).
     U ključu: # menja bilo koji broj, * bilo koji tekst (i on se prevodi).
   - Cene se u tekstu i u prevodima pišu kao na srpskom („20.000 din“, „90 €“);
     zapis po jeziku i preračun u izabranu valutu radi se ovde.
   - Mesta u HTML-u: <div data-jezik></div>, <div data-valuta></div>, <p data-kurs></p>.
   - window.JZ_CENE={baza:'EUR',sel:'.cena'}: osnovna valuta sajta i mesta gde cena stoji bez oznake valute. */
(function(){
var JZ=window.JZ;if(!JZ)return;
var CYR=!!document.querySelector('[data-cirilica]');
var JEZICI=[['sr','Srpski','sr-Latn','SR'],['en','English','en','EN'],['hu','Magyar','hu','HU'],['de','Deutsch','de','DE'],['ru','Русский','ru','RU'],['sk','Slovenčina','sk','SK'],['ro','Română','ro','RO']];
if(CYR)JEZICI.splice(1,0,['cyr','Српски','sr-Cyrl','ЋИР']);
var VALUTE=[['RSD','din'],['EUR','€'],['USD','$'],['GBP','£'],['HUF','Ft'],['RON','lei'],['RUB','₽']];
var RED=['en','hu','de','ru','sk','ro'],HTML={},NAZIV={},ZNAK={};
JEZICI.forEach(function(j){HTML[j[0]]=j[2];NAZIV[j[0]]=j[1];ZNAK[j[0]]=j[3]});
var ZAJ={
"Milan i Arči":["Milan and Archie","Milán és Arcsi","Milan und Archie","Милан и Арчи","Milan a Arči","Milan și Arci"],
"Svi radovi":["All projects","Összes munkánk","Alle Projekte","Все работы","Všetky práce","Toate lucrările"],
"Nazad na Milan i Arči — svi radovi":["Back to Milan and Archie — all projects","Vissza: Milán és Arcsi — összes munkánk","Zurück zu Milan und Archie — alle Projekte","Назад: Милан и Арчи — все работы","Späť na Milan a Arči — všetky práce","Înapoi la Milan și Arci — toate lucrările"],
"Demo sajt iz portfolija Milan i Arči. Firma, imena, adrese i brojevi su izmišljeni; svaka sličnost sa stvarnim osobama i firmama je slučajna.":["Demo website from the Milan and Archie portfolio. The business, names, addresses and phone numbers are fictional; any resemblance to real people or businesses is coincidental.","Bemutató weboldal Milán és Arcsi portfóliójából. A cég, a nevek, a címek és a telefonszámok kitaláltak; bármilyen hasonlóság valós személyekkel vagy cégekkel a véletlen műve.","Demo-Website aus dem Portfolio von Milan und Archie. Firma, Namen, Adressen und Telefonnummern sind frei erfunden; jede Ähnlichkeit mit realen Personen oder Unternehmen ist zufällig.","Демосайт из портфолио «Милан и Арчи». Компания, имена, адреса и номера вымышлены; любое сходство с реальными людьми и компаниями случайно.","Ukážkový web z portfólia Milan a Arči. Firma, mená, adresy a telefónne čísla sú vymyslené; akákoľvek podobnosť so skutočnými osobami a firmami je náhodná.","Site demonstrativ din portofoliul Milan și Arci. Firma, numele, adresele și numerele de telefon sunt fictive; orice asemănare cu persoane sau firme reale este întâmplătoare."],
"Izaberite jezik":["Choose language","Nyelv kiválasztása","Sprache wählen","Выберите язык","Vyberte jazyk","Alegeți limba"],
"Izaberite valutu":["Choose currency","Pénznem kiválasztása","Währung wählen","Выберите валюту","Vyberte menu","Alegeți moneda"],
"Valuta":["Currency","Pénznem","Währung","Валюта","Mena","Moneda"],
"Srpski dinar":["Serbian dinar","Szerb dinár","Serbischer Dinar","Сербский динар","Srbský dinár","Dinar sârbesc"],
"Evro":["Euro","Euró","Euro","Евро","Euro","Euro"],
"Američki dolar":["US dollar","Amerikai dollár","US-Dollar","Доллар США","Americký dolár","Dolar american"],
"Britanska funta":["British pound","Angol font","Britisches Pfund","Британский фунт","Britská libra","Liră sterlină"],
"Mađarska forinta":["Hungarian forint","Magyar forint","Ungarischer Forint","Венгерский форинт","Maďarský forint","Forint maghiar"],
"Rumunski lej":["Romanian leu","Román lej","Rumänischer Leu","Румынский лей","Rumunský lei","Leu românesc"],
"Ruska rublja":["Russian rouble","Orosz rubel","Russischer Rubel","Российский рубль","Ruský rubeľ","Rublă rusească"],
"Valute su ažurirane po najnovijem kursu":["Currencies are updated to the latest exchange rates","A pénznemek a legfrissebb árfolyam szerint frissülnek","Währungen nach aktuellem Wechselkurs","Валюты обновлены по последнему курсу","Meny sú aktualizované podľa najnovšieho kurzu","Monedele sunt actualizate la cel mai recent curs"],
"Iznosi su zaokruženi, a plaća se u dinarima.":["Amounts are rounded; payment is in Serbian dinars.","Az összegek kerekítettek, a fizetés dinárban történik.","Beträge sind gerundet, bezahlt wird in Dinar.","Суммы округлены, оплата в динарах.","Sumy sú zaokrúhlené, platí sa v dinároch.","Sumele sunt rotunjite, plata se face în dinari."],
"Iznosi su zaokruženi, a osnovna cena je u evrima.":["Amounts are rounded; the base price is in euros.","Az összegek kerekítettek, az alapár euróban értendő.","Beträge sind gerundet, der Grundpreis gilt in Euro.","Суммы округлены, базовая цена указана в евро.","Sumy sú zaokrúhlené, základná cena je v eurách.","Sumele sunt rotunjite, prețul de bază este în euro."],
"Kurs trenutno nije dostupan, zato su cene u osnovnoj valuti.":["Exchange rates are unavailable right now, so prices are shown in the original currency.","Az árfolyam jelenleg nem érhető el, ezért az árak az eredeti pénznemben láthatók.","Der Wechselkurs ist gerade nicht verfügbar, deshalb stehen die Preise in der Originalwährung.","Курс сейчас недоступен, поэтому цены указаны в исходной валюте.","Kurz momentálne nie je dostupný, preto sú ceny v pôvodnej mene.","Cursul nu este disponibil momentan, de aceea prețurile sunt în moneda de bază."]
};
var IMEV={RSD:'Srpski dinar',EUR:'Evro',USD:'Američki dolar',GBP:'Britanska funta',HUF:'Mađarska forinta',RON:'Rumunski lej',RUB:'Ruska rublja'};
var P=window.PREVODI||{},CENE=window.JZ_CENE||{},BAZA=CENE.baza||'RSD';
var ATTR=['alt','aria-label','title','placeholder','aria-valuetext'],SEL='[alt],[aria-label],[title],[placeholder],[aria-valuetext],input[type=submit],input[type=button]';
var ima=!!(document.querySelector('[data-valuta]')||window.JZ_CENE);
var lang='sr',val=BAZA,kurs=null,src=new WeakMap(); /* čvor -> {ime: {o: srpski, r: ispisano}} */
function norm(s){return s.trim().replace(/\s+/g,' ')}
function ima_(o,k){return Object.prototype.hasOwnProperty.call(o,k)}

/* ---------- ćirilica ---------- */
var DI={'Lj':'Љ','LJ':'Љ','lj':'љ','Nj':'Њ','NJ':'Њ','nj':'њ','Dž':'Џ','DŽ':'Џ','dž':'џ'};
var MO={a:'а',b:'б',v:'в',g:'г',d:'д','đ':'ђ',e:'е','ž':'ж',z:'з',i:'и',j:'ј',k:'к',l:'л',m:'м',n:'н',o:'о',p:'п',r:'р',s:'с',t:'т','ć':'ћ',u:'у',f:'ф',h:'х',c:'ц','č':'ч','š':'ш'};
var KEEP=/(Google|Viber|WhatsApp|SMS|e-mail|vCard|PDF|eUprava|e-Katastar|English|www\.[^\s]+|[\w.+-]+@[\w.-]+|[a-z0-9.-]+\.(?:rs|gov\.rs|org|com))/g;
function cir(s){return s.split(KEEP).map(function(p,i){return i%2?p:p.replace(/Lj|LJ|lj|Nj|NJ|nj|Dž|DŽ|dž|[a-zčćžšđ]/gi,function(c){
  if(DI[c])return DI[c];var lo=c.toLowerCase(),cy=MO[lo];return !cy?c:c===lo?cy:cy.toUpperCase()})}).join('')}

/* ---------- rečnik ---------- */
var SAB=[];
Object.keys(P).forEach(function(k){if(k.indexOf('*')>=0){var z=k.match(/[#*]/g);
  SAB.push([new RegExp('^'+k.replace(/[.+?^${}()|[\]\\\/]/g,'\\$&').replace(/[#*]/g,function(c){return c==='#'?'(\\d+(?:[.,:]\\d+)*)':'(.+?)'})+'$'),P[k],z])}});
function nadji(k){return ima_(P,k)?P[k]:ima_(ZAJ,k)?ZAJ[k]:null}
/* deo teksta: prevod ili sam taj deo */
function pod(x,d){var r=rec(norm(x),d);if(r===null&&window.JZ_FALI)window.JZ_FALI('~ '+x);return r===null?x:r}
/* vraća prevod ili null ako tekst nije poznat */
function rec(k,dub){
  var i=RED.indexOf(lang),e=nadji(k),m,out;
  if(e)return e[i];
  if(!/[A-Za-zČĆŽŠĐčćžšđ]/.test(k))return k;
  if(/^[\d.,\s–+-]+(din|RSD|€|EUR)\.?$/.test(k))return k;
  if(/\d/.test(k)){var br=[],h=k.replace(/\d+(?:[.,:]\d+)*/g,function(x){br.push(x);return '#'});
    if(e=nadji(h)){var n=0;return e[i].replace(/#(\d)?/g,function(_,d){return br[d?d-1:n++]})}}
  for(var j=0;j<SAB.length;j++)if(m=k.match(SAB[j][0])){var b2=[],z2=[],c=0,q=0;
    SAB[j][2].forEach(function(v,n){(v==='#'?b2:z2).push(m[n+1])});
    return SAB[j][1][i].replace(/#|\*(\d)?/g,function(t,d){if(t==='#')return b2[q++];var x=z2[d?d-1:c++];return pod(x,1)})}
  if(dub>3)return null;
  var RAZ=[' · ',' | ',' — ',' – ',': ',', '];
  for(j=0;j<RAZ.length;j++)if(k.indexOf(RAZ[j])>0){var ok=0,ne=[],d=k.split(RAZ[j]).map(function(x){var r=rec(norm(x),(dub||0)+1);if(r!==null&&r!==x)ok++;if(r===null)ne.push(x);return r===null?x:r});if(ok){if(window.JZ_FALI)ne.forEach(function(x){window.JZ_FALI('~ '+x)});return d.join(RAZ[j])}}
  return null;
}
function tr(s){
  if(lang==='sr')return s;
  if(lang==='cyr')return cir(s);
  var k=norm(s);if(!k)return s;
  if(/^\d{1,3}(\.\d{3})+$/.test(k))return s.replace(k,broj(k));
  var out=rec(k);if(out===null){if(window.JZ_FALI)window.JZ_FALI(k);return s}
  return s.match(/^\s*/)[0]+out+s.match(/\s*$/)[0];
}

/* ---------- cene ---------- */
var CENA=/(\d{1,3}(?:\.\d{3})+|\d+(?:,\d{1,2})?)(?:(\s?[–-]\s?)(\d{1,3}(?:\.\d{3})+|\d+(?:,\d{1,2})?))?(\s*)(din\.(?=\s*\/|$)|din|дин|RSD|€|EUR)(tól|től|ból|ből|ban|ben|ig|ért|ra|re|os|ba|be|hoz|hez)?(?![A-Za-zÀ-žА-я])/g;
var HRED={'tól':'től','ból':'ből','ban':'ben','ra':'re','ba':'be','hoz':'hez','os':'es'};
function u(x){return parseFloat(x.replace(/\./g,'').replace(',','.'))}
function broj(x){var a=x.split(','),t=lang==='en'?',':/^(hu|ru|sk)$/.test(lang)?'\u00a0':'.';return a[0].replace(/\./g,'').replace(/\B(?=(\d{3})+(?!\d))/g,t)+(a[1]?(lang==='en'?'.':',')+a[1]:'')}
function lep(x){
  if(x<=0)return '0';
  if(x<9.95){var d=Math.max(.1,Math.round(x*10)/10);return d%1?d.toFixed(2).replace('.',','):String(d)}
  if(x<100)return String(Math.round(x));
  var k=5*Math.pow(10,Math.floor(Math.log(x)/Math.LN10+1e-9)-2);return String(Math.round(x/k)*k);
}
function iznos(x){return broj(lep(u(x)*kurs.r[val]/kurs.r[BAZA]))}
function preracun(){return val!==BAZA&&kurs}
function oznaka(v,o){return v==='RSD'?(lang==='sr'?(o||'din'):lang==='cyr'?'дин':lang==='hu'?'dinár':'RSD'):VALUTE.filter(function(x){return x[0]===v})[0][1]}
/* znak ispred broja: engleski zapis za €, $ i £ */
function ispred(v){return lang==='en'&&/^(EUR|USD|GBP)$/.test(v)}
function cur(s,bez){
  if(lang==='sr'&&!preracun())return s;
  return s.replace(CENA,function(c,a,cr,b,raz,j,nas){
    var pr=preracun()&&!bez,v=/€|EUR/.test(j)?'EUR':'RSD';
    if(v!==BAZA&&preracun()&&!kurs.r[v])pr=null;
    var f=function(x){return pr?broj(lep(u(x)*kurs.r[val]/kurs.r[v])):broj(x)};
    var t=b?f(a)+cr+f(b):f(a),w=pr?val:v,z=oznaka(w,/din|RSD/.test(j)?j:'din');
    if(ispred(w))return z+t;
    if(nas)nas=(w==='RON'||w==='RUB'?HRED[nas]||nas:nas);
    return t+'\u00a0'+z+(nas?(w==='RSD'&&lang==='hu'?'':'-')+nas:'');
  });
}
/* broj i oznaka valute u dva susedna elementa */
var BR=/^(\s*(?:od |do |≈ ?|\+ ?)?)(\d{1,3}(?:\.\d{3})+|\d+(?:,\d{1,2})?)(\s*)$/,OZ=/^(\s*)(din\.?|RSD|€|EUR)(?![A-Za-zčćžšđ])/;
function orig(n){var m=src.get(n);return m&&m.t&&m.t.r===n.nodeValue?m.t.o:n.nodeValue}
function sused(n,ka){
  var x=n;for(var i=0;i<2&&x&&!x[ka];i++){x=x.parentNode;if(!x||!/^(SPAN|B|STRONG|SMALL|I|EM|BIG|SUP|OUTPUT)$/.test(x.nodeName))return null}
  x=x&&x[ka];while(x&&x.nodeType===8)x=x[ka];
  while(x&&x.nodeType===1){if(!/^(SPAN|B|STRONG|SMALL|I|EM|BIG|SUP|OUTPUT)$/.test(x.nodeName))return null;x=ka==='nextSibling'?x.firstChild:x.lastChild}
  return x&&x.nodeType===3?x:null;
}
function prikaz(s,n){
  var m,x,v;
  if(n&&ima){
    if(m=s.match(BR)){
      x=sused(n,'nextSibling');var sam=!!(CENE.sel&&n.parentElement.closest(CENE.sel));
      if(x&&(v=orig(x).match(OZ))||sam){
        if(!preracun())return m[1]&&lang!=='sr'?tr(m[1].trim())+' '+broj(m[2])+m[3]:m[1]+broj(m[2])+m[3];
        var t=iznos(m[2]),z=oznaka(val);
        return (m[1].trim()?tr(m[1].trim())+' ':m[1])+(ispred(val)?z+t:v?t:t+'\u00a0'+z)+m[3];
      }
    }else if((m=s.match(OZ))&&(x=sused(n,'previousSibling'))&&BR.test(orig(x))){
      var ost=s.slice(m[0].length),w=preracun()?val:/€|EUR/.test(m[2])?'EUR':'RSD';
      return (preracun()&&ispred(val)?'':(m[1]||(preracun()?'\u00a0':''))+oznaka(w,m[2]))+(ost?(/^\s/.test(ost)?ost.match(/^\s*/)[0]:'')+tr(ost.trim()):'');
    }
  }
  return lang==='cyr'?cir(cur(s)):cur(tr(s));
}

/* ---------- ispis ---------- */
function put(node,name,c,set,f){
  var m=src.get(node);if(!m)src.set(node,m={});
  var x=m[name];if(!x||x.r!==c)x=m[name]={o:c};
  x.r=f(x.o);if(x.r!==c)set(x.r);
}
function preskoci(el){if(el.closest('script,style,.code,.jezik,[data-pocetno],[data-ne-prevodi],[data-no-tr]'))return true;var l=el.closest('[lang]');return !!l&&l!==document.documentElement&&!/^sr/.test(l.getAttribute('lang'))}
function text(n){
  var p=n.parentElement;if(!p||!n.nodeValue.trim()&&!src.has(n)||preskoci(p))return;
  if(p.nodeName==='OPTION'&&!p.hasAttribute('value'))p.setAttribute('value',p.text);
  put(n,'t',n.nodeValue,function(v){n.nodeValue=v},function(s){return prikaz(s,n)});
}
function attr(el,a){if(el.hasAttribute(a)&&!preskoci(el))put(el,a,el.getAttribute(a),function(v){el.setAttribute(a,v)},prikaz)}
/* gotova poruka u WhatsApp linku */
function wa(h){var i=h.indexOf('?text=');if(i<0)return h;var s=h.slice(i+6);try{s=decodeURIComponent(s)}catch(e){return h}return h.slice(0,i+6)+encodeURIComponent(cur(tr(s),true))}
function walk(root){
  if(root.nodeType===3)return text(root);
  if(root.nodeType!==1||root.id==='jz-stil')return;
  var w=document.createTreeWalker(root,4),n,l=[];while(n=w.nextNode())l.push(n);l.forEach(text);
  [root].concat([].slice.call(root.querySelectorAll(SEL))).forEach(function(el){ATTR.forEach(function(a){attr(el,a)});
    if(el.nodeName==='INPUT'&&/^(submit|button)$/.test(el.type))attr(el,'value')});
  if(!JZ.sajt)[].forEach.call(root.querySelectorAll('a[href^="https://wa.me/"]'),function(a){put(a,'href',a.getAttribute('href'),function(v){a.setAttribute('href',v)},wa)});
}
var OPT={subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:ATTR},radio=false;
var mo=new MutationObserver(function(l){if(!radio)return;l.forEach(function(m){
  if(m.type==='characterData')text(m.target);
  else if(m.type==='attributes')attr(m.target,m.attributeName);
  else [].forEach.call(m.addedNodes,function(n){if(n.isConnected){walk(n);
    /* posle broja može naknadno stići oznaka valute */
    if(n.nodeType===3){var x=sused(n,'previousSibling');if(x)text(x)}}})})});

/* ---------- padajući meniji ---------- */
var GLOBUS='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3.2 2.6 3.2 15.4 0 18M12 3c-3.2 2.6-3.2 15.4 0 18"/></svg>';
var STREL='<svg class="jezik__s" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2.5 4.5L6 8l3.5-3.5"/></svg>';
var KVAKA='<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3.5 8.5l3 3 6-7"/></svg>';
var osvezi=[],rb=0;
function meni(box,c){
  var id='jz'+(rb++);box.classList.add('jezik');
  box.innerHTML='<button type="button" class="jezik__b" aria-haspopup="listbox" aria-expanded="false" aria-controls="'+id+'">'+(c.ikona||'')+'<span class="jezik__n"></span><span class="jezik__k"></span>'+STREL+'</button><div class="jezik__p" hidden><ul class="jezik__m" id="'+id+'" role="listbox" tabindex="-1"></ul></div>';
  var btn=box.firstChild,panel=btn.nextSibling,list=panel.firstChild,opts=[],i0=0,t;
  c.stavke.forEach(function(s){var li=document.createElement('li');li.id=id+'-'+s[0];li.setAttribute('role','option');li.setAttribute('data-x',s[0]);if(s[3])li.lang=s[3];
    li.innerHTML='<span></span><small aria-hidden="true"></small>'+KVAKA;li.children[1].textContent=s[2];list.appendChild(li);opts.push(li)});
  function mark(i){i0=(i+opts.length)%opts.length;opts.forEach(function(o,k){o.classList.toggle('on',k===i0)});list.setAttribute('aria-activedescendant',opts[i0].id);opts[i0].scrollIntoView&&!panel.hidden&&list.scrollHeight>list.clientHeight&&opts[i0].scrollIntoView({block:'nearest'})}
  function mesto(){ /* uvek ceo na ekranu */
    panel.style.left=panel.style.right=panel.style.maxHeight='';panel.classList.remove('gore');
    var b=btn.getBoundingClientRect(),w=panel.offsetWidth,vw=document.documentElement.clientWidth,vh=innerHeight,h=panel.scrollHeight;
    var x=b.left+w<=vw-10&&b.left<vw/2?b.left:Math.max(10,Math.min(b.right-w,vw-10-w));
    var o=box.getBoundingClientRect();panel.style.right='auto';panel.style.left=(x-o.left)+'px';
    var dole=vh-b.bottom-20,gore=b.top-20,g=dole<Math.min(h,300)&&gore>dole;panel.classList.toggle('gore',g);
    panel.style.maxHeight=Math.max(160,g?gore:dole)+'px';
  }
  function open(){clearTimeout(t);panel.hidden=false;mesto();panel.offsetWidth;box.classList.add('jz-da');btn.setAttribute('aria-expanded','true');mark(Math.max(0,c.stavke.map(function(s){return s[0]}).indexOf(c.sada())));list.focus({preventScroll:true})}
  function close(back){if(!box.classList.contains('jz-da'))return;box.classList.remove('jz-da');btn.setAttribute('aria-expanded','false');t=setTimeout(function(){panel.hidden=true},160);if(back)btn.focus({preventScroll:true})}
  function choose(i){var x=c.stavke[i][0];close(true);c.izbor(x)}
  btn.addEventListener('click',function(e){e.stopPropagation();box.classList.contains('jz-da')?close(true):open()});
  btn.addEventListener('keydown',function(e){if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();open()}});
  panel.addEventListener('keydown',function(e){if(e.key==='Escape'){e.preventDefault();e.stopPropagation();close(true)}});
  list.addEventListener('keydown',function(e){var k=e.key;
    if(k==='ArrowDown')mark(i0+1);else if(k==='ArrowUp')mark(i0-1);else if(k==='Home')mark(0);else if(k==='End')mark(opts.length-1);
    else if(k==='Enter'||k===' ')choose(i0);
    else{if(k.length===1)for(var n=1;n<=opts.length;n++){var i=(i0+n)%opts.length;if(opts[i].firstChild.textContent.toLowerCase().indexOf(k.toLowerCase())===0){mark(i);break}}return}
    e.preventDefault()});
  opts.forEach(function(o,i){o.addEventListener('mousemove',function(){if(i0!==i)mark(i)});o.addEventListener('click',function(e){e.stopPropagation();choose(i)})});
  document.addEventListener('pointerdown',function(e){if(!box.contains(e.target))close()});
  box.addEventListener('focusout',function(e){if(e.relatedTarget&&!box.contains(e.relatedTarget))close()});
  addEventListener('resize',function(){if(box.classList.contains('jz-da'))mesto()});
  if(c.dodatak)panel.appendChild(c.dodatak(close));
  osvezi.push(function(){
    var s=c.stavke.filter(function(s){return s[0]===c.sada()})[0]||c.stavke[0];
    btn.children[c.ikona?1:0].textContent=c.ime(s);btn.children[c.ikona?2:1].textContent=s[2];
    btn.setAttribute('aria-label',ui(c.naslov)+': '+c.ime(s)+' '+s[2]);list.setAttribute('aria-label',ui(c.naslov));
    opts.forEach(function(o,i){o.firstChild.textContent=c.ime(c.stavke[i]);o.setAttribute('aria-selected',String(o.getAttribute('data-x')===c.sada()))});
  });
}
function ui(s){return lang==='sr'?s:lang==='cyr'?cir(s):ZAJ[s][RED.indexOf(lang)]}
/* mali izbor valute na dnu menija za jezik */
function cipovi(close){
  var d=document.createElement('div');d.className='jezik__v';d.setAttribute('role','group');
  d.innerHTML='<p></p><div></div>';
  VALUTE.forEach(function(v){var b=document.createElement('button');b.type='button';b.textContent=v[0];b.addEventListener('click',function(e){e.stopPropagation();JZ.postaviValutu(v[0]);primeni();close(true)});d.lastChild.appendChild(b)});
  osvezi.push(function(){d.firstChild.textContent=ui('Valuta');d.setAttribute('aria-label',ui('Izaberite valutu'));[].forEach.call(d.lastChild.children,function(b){b.setAttribute('aria-pressed',String(b.textContent===val));b.title=ui(IMEV[b.textContent])})});
  return d;
}
[].forEach.call(document.querySelectorAll('[data-jezik]'),function(b){meni(b,{ikona:GLOBUS,naslov:'Izaberite jezik',stavke:JEZICI.map(function(j){return [j[0],j[1],j[3],j[2]]}),
  sada:function(){return lang},ime:function(s){return s[1]},izbor:function(x){JZ.postaviJezik(x);cisti();primeni()},dodatak:ima?cipovi:null})});
[].forEach.call(document.querySelectorAll('[data-valuta]'),function(b){b.classList.add('valuta');meni(b,{naslov:'Izaberite valutu',stavke:VALUTE.map(function(v){return [v[0],IMEV[v[0]],v[0]]}),
  sada:function(){return val},ime:function(s){return ui(s[1])},izbor:function(x){JZ.postaviValutu(x);primeni()}})});
/* ako strana nema svoje mesto za belešku o kursu, stoji uz meni za valutu */
var beleske=[].slice.call(document.querySelectorAll('[data-kurs]'));
beleske.forEach(function(p){p.classList.add('kurs');p.setAttribute('data-ne-prevodi','')});
function beleska(){beleske.forEach(function(p){
  var s;if(kurs){var d='';try{d=new Intl.DateTimeFormat({sr:'sr-Latn-RS',cyr:'sr-Cyrl-RS',en:'en-GB'}[lang]||lang,{day:'numeric',month:lang==='en'?'short':'numeric',year:'numeric',timeZone:'UTC'}).format(new Date(kurs.d))}catch(e){d=kurs.d}
    s=ui('Valute su ažurirane po najnovijem kursu')+' ('+d+').';if(val!==BAZA)s+=' '+ui(BAZA==='EUR'?'Iznosi su zaokruženi, a osnovna cena je u evrima.':'Iznosi su zaokruženi, a plaća se u dinarima.')}
  else s=val!==BAZA&&kurs===false?ui('Kurs trenutno nije dostupan, zato su cene u osnovnoj valuti.'):'';
  p.textContent=s;if(s&&kurs&&kurs.i){var a=document.createElement('a');a.href='https://www.exchangerate-api.com';a.target='_blank';a.rel='noopener';a.textContent='Rates By Exchange Rate API';p.appendChild(document.createTextNode(' '));p.appendChild(a)}
})}

/* ---------- kurs: jednom dnevno se objavljuje nov, proverava se na 3 sata ---------- */
function ispravan(r){ /* 1 dinar u ostalim valutama; štiti od pogrešnih podataka */
  var g={EUR:[.005,.012],USD:[.005,.016],GBP:[.004,.012],HUF:[1,8],RON:[.02,.09],RUB:[.2,3]},o={RSD:1};
  for(var k in g){var x=+r[k];if(!(x>=g[k][0]&&x<=g[k][1]))return null;o[k]=x}return o}
function uzmi(lista){
  if(!lista.length){if(!kurs)kurs=false;return primeni()}
  var l=lista[0],ac=window.AbortController?new AbortController():null,t=setTimeout(function(){ac&&ac.abort()},7000);
  fetch(l[0],ac?{signal:ac.signal}:{}).then(function(x){if(!x.ok)throw 0;return x.json()}).then(function(j){clearTimeout(t);
    var r=ispravan(l[1](j));if(!r)throw 0;kurs={r:r,d:l[2](j),t:Date.now(),i:l[3]};JZ.pis('kurs',JSON.stringify(kurs));primeni()}).catch(function(){clearTimeout(t);uzmi(lista.slice(1))});
}
function velika(o){var r={};for(var k in o)r[k.toUpperCase()]=o[k];return r}
function ucitajKurs(){
  if(!ima||!window.fetch)return;
  if(!kurs)try{var k=JSON.parse(JZ.cit('kurs'));if(k&&ispravan(k.r))kurs=k}catch(e){}
  if(kurs&&Date.now()-kurs.t<108e5)return;
  var a=[function(j){return velika(j.rsd)},function(j){return j.date},0];
  uzmi([['https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/rsd.min.json'].concat(a),['https://latest.currency-api.pages.dev/v1/currencies/rsd.min.json'].concat(a),
    ['https://open.er-api.com/v6/latest/RSD',function(j){return j.rates},function(j){return new Date(j.time_last_update_utc).toISOString().slice(0,10)},1]]);
}

/* ---------- primena ---------- */
function cisti(){try{var u=new URL(location.href);if(u.searchParams.has('lang')||u.hash==='#cyr'){u.searchParams.delete('lang');if(u.hash==='#cyr')u.hash='';history.replaceState(null,'',u)}}catch(e){}}
function primeni(){
  lang=JZ.jezik();if(!HTML[lang])lang='sr';val=ima?JZ.valuta()||BAZA:BAZA;
  var H=document.documentElement;H.lang=HTML[lang];H.setAttribute('data-valuta-sada',val);
  radio=lang!=='sr'||val!==BAZA;
  mo.disconnect();walk(document.body);
  var t=document.querySelector('title');if(t&&t.firstChild)put(t.firstChild,'t',t.firstChild.nodeValue,function(v){t.firstChild.nodeValue=v},prikaz);
  var d=document.querySelector('meta[name=description]');if(d)put(d,'content',d.content,function(v){d.content=v},prikaz);
  /* početno slovo u pojmovniku prati prevedenu reč */
  [].forEach.call(document.querySelectorAll('[data-pocetno]'),function(el){var x=el.nextSibling;if(x)el.textContent=x.nodeValue.trim().charAt(0).toUpperCase()});
  osvezi.forEach(function(f){f()});beleska();
  mo.observe(document.body,OPT);
  H.classList.remove('jz-ceka');
  if(JZ.slicica)[].forEach.call(document.querySelectorAll('.phone>img'),function(m){JZ.slicica(m,lang)});
  try{document.dispatchEvent(new CustomEvent('jezik',{detail:{jezik:lang,valuta:val}}))}catch(e){}
}
window.prevedi=function(s){return cur(tr(s),true)};
window.brend=function(){return lang==='sr'?'Milan i Arči':ui('Milan i Arči')};
ucitajKurs();primeni();
/* povratak na stranu i drugi otvoreni tabovi */
function proveri(){var l=JZ.jezik(),v=ima?JZ.valuta()||BAZA:BAZA;if((HTML[l]?l:'sr')!==lang||v!==val)primeni()}
addEventListener('pageshow',function(e){if(e.persisted)proveri()});
addEventListener('storage',proveri);
document.addEventListener('visibilitychange',function(){if(!document.hidden){proveri();ucitajKurs()}});
})();
