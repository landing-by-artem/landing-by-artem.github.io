/* Prelaz između početne i sajta iz portfolija: slika rada se raširi u ceo sajt, a pri povratku se skupi.
   Učitava se u <head>. Pregledač koji ovo ne podržava otvara stranu normalno. */
(function(){
var s=document.createElement('style');
s.textContent='@view-transition{navigation:auto}::view-transition-group(rad),::view-transition-group(scena),::view-transition-group(ime){animation-duration:.6s;animation-timing-function:cubic-bezier(.6,0,.1,1)}::view-transition-old(rad),::view-transition-new(rad),::view-transition-old(scena),::view-transition-new(scena){width:100%;height:100%;object-fit:cover;object-position:top;animation-duration:.35s}@media(prefers-reduced-motion:reduce){::view-transition-group(*),::view-transition-old(*),::view-transition-new(*){animation:none!important}}';
document.head.appendChild(s);
var put=function(u){var m=u&&u.match(/\/radovi\/([^\/]+)\//);return m&&m[1]};
var ja=put(location.pathname);
function cilj(u){
  if(ja)return put(u)?null:document.documentElement;               /* sajt <-> naše strane */
  var n=put(u);return n&&document.querySelector('[data-rad="'+n+'"]')||null;
}
function vezi(e,u){
  if(!e.viewTransition||!u)return;var c=cilj(new URL(u).pathname);if(!c)return;
  c.style.viewTransitionName='rad';var kraj=function(){c.style.viewTransitionName=''};e.viewTransition.finished.then(kraj,kraj);
}
addEventListener('pageswap',function(e){if(e.viewTransition)e.viewTransition.finished.catch(function(){});vezi(e,e.activation&&e.activation.entry&&e.activation.entry.url)});
addEventListener('pagereveal',function(e){window.PRELAZ=!!e.viewTransition;if(e.viewTransition)['ready','finished'].forEach(function(k){e.viewTransition[k].catch(function(){})});vezi(e,window.navigation&&navigation.activation&&navigation.activation.from&&navigation.activation.from.url)});
})();
