/* Sajt Aerokluba Sombor ima svoj izbor jezika (aks-lang). Ovo mu prenosi jezik izabran na početnoj:
   novi izbor na početnoj važi i ovde, a izbor na sajtu kluba ostaje dok se na početnoj ne izabere nešto drugo.
   Slovačkog na sajtu kluba nema, pa se otvara češki. */
(function(){try{
  var L=localStorage,x=L.getItem('jezik'),v=L.getItem('jezik_v')||'';
  x={sr:'sr',en:'en',hu:'hu',de:'de',ru:'ru',ro:'ro',sk:'cs'}[x];
  if(x&&L.getItem('aks-jezik-v')!==v){L.setItem('aks-lang',x);L.setItem('aks-jezik-v',v)}
}catch(e){}})();
/* Veza „Zaštita podataka“ u meniju samo otvara postojeći prozor: bez ovoga bi sajt uz to i skrolovao, kao za ostale veze u meniju. */
document.addEventListener('click',function(e){if(e.target.closest&&e.target.closest('.menu-priv')){e.preventDefault();e.stopImmediatePropagation()}});
