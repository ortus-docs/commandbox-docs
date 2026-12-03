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