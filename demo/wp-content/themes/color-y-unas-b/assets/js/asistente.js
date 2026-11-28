/* Asistente «¿Qué necesitas hoy?». Sin servidor: no guarda ni envía nada. Textos en asistente-datos.js. */
function cyuAsistente( raiz ) {
	const D = window.CYU_ASISTENTE, L = window.CYU_LINKS || {};
	const T = D.textos, r = {};
	let paso = 0;

	const pasos = () => { const p = [ 'primera', 'buscas' ]; if (r.buscas && D.rutas[ r.buscas ]) p.push( D.rutas[ r.buscas ] ); return p; };
	const pie = ( atras ) => '<div class="asist-pie">' + ( atras ? '<button type="button" class="asist-link" data-acc="atras">' + T.atras + '</button>' : '' ) + '<button type="button" class="asist-link" data-acc="reinicio">' + T.reinicio + '</button></div>';
	const boton = ( texto, href, estilo ) => '<div class="wp-block-buttons"><div class="wp-block-button is-style-' + estilo + '"><a class="wp-block-button__link wp-element-button" href="' + href + '">' + texto + '</a></div></div>';
	const enfocar = () => { const h = raiz.querySelector( '[tabindex="-1"]' ); if ( h ) h.focus(); };

	function pregunta( id ) {
		const q = D.preguntas[ id ];
		raiz.innerHTML = '<p class="asist-prog label">' + T.paso + ' ' + ( paso + 1 ) + '</p><h3 class="asist-q" tabindex="-1">' + q.texto + '</h3>'
			+ '<div class="asist-ops" role="group" aria-label="' + q.texto + '">' + q.opciones.map( o => '<button type="button" class="asist-op" data-id="' + o.id + '">' + o.texto + '</button>' ).join( '' ) + '</div>'
			+ pie( paso > 0 );
	}

	function resultado() {
		const clave = r.buscas === 'nolose' ? 'nolose' : r.buscas + '.' + r.extra, x = D.resultados[ clave ], primera = r.primera === 'si';
		if ( ! x ) return reiniciar();
		const reservar = L.reservar || '#reservar-booksy', wa = L.whatsapp || '#whatsapp', c = x.cat ? D.categorias[ x.cat ] : null;
		let precio = '';
		if ( x.precio ) {
			precio = primera && x.precioPrimera
				? '<p class="asist-precio"><b>' + x.precioPrimera + '</b> <span>' + T.primeraVez + x.precio + '</span></p>'
				: '<p class="asist-precio"><b>' + x.precio + '</b>' + ( x.duracion ? ' <span>' + x.duracion + '</span>' : '' ) + '</p>';
			if ( primera && x.precioPrimera && x.duracion ) precio += '<p class="asist-dur">' + x.duracion + '</p>';
		}
		let acciones = '';
		if ( ! x.sinReserva ) acciones += boton( T.reservar, reservar, 'rosa' );
		if ( x.whatsappDestacado && x.sinReserva ) acciones += boton( T.whatsapp, wa, 'rosa' );
		let enlaces = '';
		if ( c ) enlaces += '<a class="link-line label" href="' + c[ 1 ] + '">Ver más de ' + c[ 0 ] + ' →</a>';
		if ( x.verServicios ) enlaces += '<a class="link-line label" href="#servicios">' + T.verServicios + '</a>';
		if ( ! ( x.whatsappDestacado && x.sinReserva ) ) enlaces += '<a class="link-line label" href="' + wa + '">' + T.whatsapp + '</a>';
		raiz.innerHTML = '<p class="asist-prog label">' + ( primera ? D.introPrimera : D.intro ) + '…</p><h3 class="asist-q" tabindex="-1">' + x.nombre + '</h3>'
			+ '<div class="asist-res">' + precio + '<p class="asist-linea">' + x.linea + '</p>' + ( x.nota ? '<p class="asist-nota">' + x.nota + '</p>' : '' )
			+ acciones + '<p class="asist-enlaces">' + enlaces + '</p></div>' + pie( true );
	}

	function pintar() { const ps = pasos(); if ( paso >= ps.length ) resultado(); else pregunta( ps[ paso ] ); }
	function reiniciar() { for ( const k in r ) delete r[ k ]; paso = 0; pintar(); enfocar(); }

	raiz.addEventListener( 'click', e => {
		const op = e.target.closest( '.asist-op' ), acc = e.target.closest( '[data-acc]' );
		if ( op ) {
			const id = pasos()[ paso ];
			if ( id === 'primera' ) r.primera = op.dataset.id;
			else if ( id === 'buscas' ) { r.buscas = op.dataset.id; delete r.extra; }
			else r.extra = op.dataset.id;
			paso++; pintar(); enfocar();
		} else if ( acc ) {
			if ( acc.dataset.acc === 'reinicio' ) reiniciar();
			else { paso = Math.max( 0, paso - 1 ); pintar(); enfocar(); }
		}
	} );
	pintar();
	raiz.classList.add( 'listo' );
}

/* Pop-up de cristal: el mismo asistente en pequeño. Se abre solo al empezar a bajar, una vez por visita; al cerrarla queda un botón para volver.
   Solo guarda, en la pestaña, que se ha cerrado. */
(() => {
	const seccion = document.querySelector( '[data-asistente]' );
	if ( ! window.CYU_ASISTENTE || ! seccion ) return;
	cyuAsistente( seccion );

	const caja = document.createElement( 'div' );
	caja.className = 'flot';
	caja.innerHTML = '<div class="flot-card" id="flot-card" role="dialog" aria-labelledby="flot-t" hidden>'
		+ '<button type="button" class="flot-x" aria-label="Cerrar">×</button>'
		+ '<p class="flot-t" id="flot-t">¿Qué necesitas <em>hoy</em>?</p><div class="asist"></div>'
		+ '<button type="button" class="asist-link flot-mirar">Solo estoy mirando</button></div>'
		+ '<button type="button" class="flot-boton" aria-expanded="false" aria-controls="flot-card" hidden>¿Te ayudo a elegir?</button>';
	document.body.appendChild( caja );
	const card = caja.querySelector( '.flot-card' ), boton = caja.querySelector( '.flot-boton' );
	cyuAsistente( card.querySelector( '.asist' ) );

	const leer = () => { try { return sessionStorage.getItem( 'cyu-card' ); } catch ( e ) { return null; } };
	const anotar = () => { try { sessionStorage.setItem( 'cyu-card', 'cerrada' ); } catch ( e ) {} };
	let decidida = false;
	function abrir( foco ) {
		decidida = true; card.hidden = false; boton.hidden = true; boton.setAttribute( 'aria-expanded', 'true' );
		if ( foco ) card.querySelector( '.flot-x' ).focus();
	}
	function cerrar( foco ) {
		decidida = true; card.hidden = true; boton.hidden = false; boton.setAttribute( 'aria-expanded', 'false' ); anotar();
		if ( foco ) boton.focus();
	}
	boton.addEventListener( 'click', () => abrir( true ) );
	card.querySelector( '.flot-x' ).addEventListener( 'click', () => cerrar( true ) );
	const mirar = card.querySelector( '.flot-mirar' );
	/* se ve en rosa y subrayado un instante antes de cerrar */
	mirar.addEventListener( 'click', () => { mirar.classList.add( 'si' ); setTimeout( () => { cerrar( true ); mirar.classList.remove( 'si' ); }, 450 ); } );
	card.addEventListener( 'click', e => { if ( e.target.closest( 'a[href^="#"]' ) ) cerrar( false ); } );
	document.addEventListener( 'keydown', e => { if ( e.key === 'Escape' && ! card.hidden ) cerrar( true ); } );

	/* se inclina al pasar el ratón, como las tarjetas de la web */
	if ( matchMedia( '(hover:hover) and (pointer:fine)' ).matches && ! matchMedia( '(prefers-reduced-motion:reduce)' ).matches ) {
		card.addEventListener( 'mousemove', e => { const r = card.getBoundingClientRect(), px = ( e.clientX - r.left ) / r.width - .5, py = ( e.clientY - r.top ) / r.height - .5; card.style.setProperty( '--ry', ( px * 12 ) + 'deg' ); card.style.setProperty( '--rx', ( -py * 12 ) + 'deg' ); } );
		card.addEventListener( 'mouseleave', () => { card.style.setProperty( '--rx', '0deg' ); card.style.setProperty( '--ry', '0deg' ); } );
	}
	/* quien va directo al test grande no necesita el pop-up */
	document.querySelectorAll( 'a[href="#asistente"]' ).forEach( a => a.addEventListener( 'click', () => cerrar( false ) ) );

	/* con el asistente grande en pantalla, la card sobra */
	new IntersectionObserver( es => caja.classList.toggle( 'oculta', es[0].isIntersecting ), { threshold: .15 } ).observe( seccion.closest( 'section' ) );

	if ( leer() ) return cerrar( false );
	const alBajar = () => { if ( scrollY <= 40 ) return; removeEventListener( 'scroll', alBajar ); if ( ! decidida ) abrir( false ); };
	addEventListener( 'scroll', alBajar, { passive: true } );
} )();
