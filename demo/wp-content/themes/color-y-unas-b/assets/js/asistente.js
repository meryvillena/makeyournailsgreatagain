/* Asistente «¿Qué necesitas hoy?». Sin servidor: no guarda ni envía nada. Textos en asistente-datos.js. */
(() => {
	const D = window.CYU_ASISTENTE, L = window.CYU_LINKS || {}, raiz = document.querySelector('[data-asistente]');
	if (!D || !raiz) return;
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
} )();
