/* Ortus Platform menu: opens on hover (mouse), click or tap, closes on Escape or an outside click. */
(function(){
  var mm=document.querySelector('.bxp');if(!mm)return;
  var b=mm.querySelector('.bxp-btn'),t=null,hov=false;
  function place(){var r=b.getBoundingClientRect();mm.style.setProperty('--bxp-top',Math.round(r.bottom+10)+'px')}
  function set(o){if(!o)hov=false;mm.classList.toggle('open',o);b.setAttribute('aria-expanded',o?'true':'false');if(o)place()}
  b.addEventListener('click',function(e){e.preventDefault();if(hov){hov=false;set(true);return}set(!mm.classList.contains('open'))});
  var fine=window.matchMedia&&window.matchMedia('(hover:hover) and (pointer:fine)');
  mm.addEventListener('mouseenter',function(){if(fine&&fine.matches){clearTimeout(t);if(!mm.classList.contains('open')){hov=true;set(true)}}});
  mm.addEventListener('mouseleave',function(){if(fine&&fine.matches&&hov){t=setTimeout(function(){hov=false;set(false)},180)}});
  document.addEventListener('click',function(e){if(!mm.contains(e.target))set(false)});
  document.addEventListener('keydown',function(e){if(e.key==='Escape'){set(false);b.focus()}});
  window.addEventListener('resize',function(){if(mm.classList.contains('open'))place()});
  window.addEventListener('scroll',function(){if(mm.classList.contains('open'))place()},{passive:true});
})();
