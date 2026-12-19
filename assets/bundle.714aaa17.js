( function () {
	"use strict";
	var arrows = /[↗→]/;
	var externalHint = " (external link)";
	document.querySelectorAll( "img.brand-logo[alt='']" ).forEach( function ( logo ) {
		var brandName = logo.parentNode.querySelector( ".brand-name" );
		logo.alt = brandName ? brandName.textContent.trim() + " logo" : "CommandBox logo";
	} );
	document.querySelectorAll( "img.bxsites-powered-by__logo[alt='']" ).forEach( function ( logo ) {
		logo.alt = "bxSites logo";
	} );

	document.querySelectorAll( "a[href]" ).forEach( function ( link ) {
		var walker = document.createTreeWalker( link, NodeFilter.SHOW_TEXT );
		var arrowNodes = [];
		while ( walker.nextNode() ) {
			if ( arrows.test( walker.currentNode.nodeValue ) ) { arrowNodes.push( walker.currentNode ); }
		}
		arrowNodes.forEach( function ( textNode ) {
			var fragment = document.createDocumentFragment();
			textNode.nodeValue.split( /([↗→])/g ).forEach( function ( part ) {
				if ( arrows.test( part ) ) {
					var arrow = document.createElement( "span" );
					arrow.setAttribute( "aria-hidden", "true" );
					arrow.textContent = part;
					fragment.appendChild( arrow );
				} else if ( part ) {
					fragment.appendChild( document.createTextNode( part ) );
				}
			} );
			textNode.parentNode.replaceChild( fragment, textNode );
		} );

		try {
			var url = new URL( link.href, window.location.href );
			if ( /^https?:$/.test( url.protocol ) && url.origin !== window.location.origin ) {
				if ( link.hasAttribute( "aria-label" ) ) {
					var label = link.getAttribute( "aria-label" );
					if ( label.indexOf( externalHint ) === -1 ) { link.setAttribute( "aria-label", label + externalHint ); }
				} else if ( !link.querySelector( ".visually-hidden" ) ) {
					var hint = document.createElement( "span" );
					hint.className = "visually-hidden";
					hint.textContent = externalHint;
					link.appendChild( hint );
				}
			}
		} catch ( error ) {}
	} );
} )();
;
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

;