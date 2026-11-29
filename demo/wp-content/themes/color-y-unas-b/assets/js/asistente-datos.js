/* Textos del test «¿Qué necesitas hoy?». Aquí se cambian preguntas, resultados y precios normales.
   Las promociones se leen del bloque «Promociones» del panel; los enlaces de Reservar y WhatsApp salen de functions.php;
   la lista de «Ya sé lo que quiero» sale de inc/catalogo.php.
   Los resultados de «Verme buena cara» son propuesta editorial que el salón debe validar. */
(() => {
	const cats = {
		unas: [ 'uñas', '/demo/unas/' ], rostro: [ 'rostro y mirada', '/demo/rostro-y-mirada/' ], cuerpo: [ 'cuerpo y bienestar', '/demo/cuerpo-y-bienestar/' ],
		cera: [ 'depilación con cera', '/demo/depilacion/' ], laser: [ 'depilación láser', '/demo/laser/' ]
	};
	/* [ nombre, precio ] para las alternativas */
	const op = ( id, texto, foto ) => ( { id, texto, foto } );
	const NOTA_LASER = 'Si ahora te depilas con cera, cuéntanoslo antes de empezar con el láser';
	const zonaLaser = ( nombre, precio, cera, extra ) => Object.assign( { nombre, precio, cat: 'laser', foto: 'piernas-banador-cielo', nota: NOTA_LASER, alt: cera ? [ cera ] : [] }, extra );
	const zonaCera = ( nombre, precio, laser, extra ) => Object.assign( { nombre, precio, cat: 'cera', foto: 'pierna-espejo-flor', alt: laser ? [ laser ] : [] }, extra );

	window.CYU_ASISTENTE = {
		textos: {
			titulo: '¿Qué necesitas hoy?', paso: 'Paso', de: 'de', atras: '← Volver', reinicio: 'Empezar de nuevo', atajo: 'Ya sé lo que quiero →',
			recomendamos: 'Te recomendamos', tambien: 'También te puede encajar', primera: 'Primera visita', despues: 'Después', reservar: 'Reservar en Booksy →',
			ver: 'Ver más de', whatsapp: 'WhatsApp', mirar: 'Solo estoy mirando'
		},
		/* pregunta: [ antes, palabra destacada ]; las opciones con foto salen como arcos, sin foto como píldoras */
		preguntas: {
			inicio: { texto: [ '¿Qué te', 'apetece?' ], opciones: [
				op( 'unas', 'Estrenar uñas', 'manicura-rosa-perlada' ), op( 'cara', 'Verme buena cara', 'limpieza-facial-espuma' ), op( 'calma', 'Desconectar', 'eucalipto-lino' ),
				op( 'figura', 'Cuidar la figura', 'peine-madera-aceite' ), op( 'vello', 'Olvidarme del vello', 'piernas-banador-cielo' ) ] },
			unas: { texto: [ '¿Qué les', 'hacemos?' ], opciones: [
				op( 'manos', 'Manos', 'manicura-roja-rostro' ), op( 'pies', 'Pies', 'pedicura-esmalte-verde' ), op( 'largo', 'Más largo', 'manicura-efecto-carey' ), op( 'mantener', 'Mantener las que llevo', 'manicura-lila-ondas-blancas' ) ] },
			cara: { texto: [ '¿Qué quieres', 'cuidar?' ], opciones: [
				op( 'piel', 'Piel limpia', 'limpieza-facial-espuma' ), op( 'rituales', 'Rituales y firmeza', 'mejilla-mano-luz' ), op( 'pestanas', 'Pestañas', 'pestanas-lifting-ojo' ),
				op( 'cejas', 'Cejas', 'cejas-peinado-cepillo' ), op( 'maquillaje', 'Maquillaje semipermanente', 'micropigmentacion-labios' ) ] },
			calma: { texto: [ '¿Cómo', 'desconectas?' ], opciones: [ op( 'masaje', 'Un masaje', 'eucalipto-lino' ), op( 'mirada', 'Descansar la mirada', 'ojo-reflejo-suave' ) ] },
			vello: { texto: [ '¿Láser o', 'cera?' ], opciones: [ op( 'laser', 'Láser', 'piernas-banador-cielo' ), op( 'cera', 'Cera', 'pierna-espejo-flor' ) ] },
			laser: { texto: [ '¿Qué', 'zona?' ], opciones: [
				op( 'mini', 'Zona mini' ), op( 'axilas', 'Axilas' ), op( 'ingles', 'Ingles' ), op( 'medias', 'Medias piernas' ), op( 'piernas', 'Pierna completa' ), op( 'espalda', 'Espalda' ), op( 'cuerpo', 'Cuerpo completo' ) ] },
			cera: { texto: [ '¿Qué', 'zona?' ], opciones: [
				op( 'cara', 'Cara completa' ), op( 'labio', 'Labio, barbilla y más' ), op( 'axilas', 'Axilas' ), op( 'ingle', 'Ingle' ), op( 'inglecompleta', 'Ingle completa' ),
				op( 'media', 'Media pierna' ), op( 'pierna', 'Pierna completa' ), op( 'espalda', 'Espalda (hombre)' ), op( 'pecho', 'Pecho, abdomen o glúteos (hombre)' ) ] }
		},
		/* qué pregunta sigue a cada respuesta; si no está aquí, sale el resultado */
		sigue: { unas: 'unas', cara: 'cara', calma: 'calma', vello: 'vello', 'vello.laser': 'laser', 'vello.cera': 'cera' },
		categorias: cats,
		/* promo: clave de la promoción del panel que, si existe, encabeza o acompaña el resultado */
		resultados: {
			'unas.manos': { promo: 'express', nombre: 'Manicura semipermanente', precio: '15–25 €', cat: 'unas', foto: 'manicura-roja-rostro', extra: [ 'Hombre, sin esmalte: 13 €' ],
				alt: [ { promo: 'manipedi' }, [ 'Manicura semipermanente', '15–25 €' ] ] },
			'unas.pies': { promo: 'manipedi', nombre: 'Pedicura spa semipermanente', precio: '33–38 €', cat: 'unas', foto: 'pedicura-esmalte-verde', extra: [ 'Hombre, sin esmalte: 30 €' ],
				alt: [ [ 'Pedicura spa semipermanente', '33–38 €' ] ] },
			'unas.largo': { nombre: 'Uñas acrílicas o de gel', precio: '40–50 €', cat: 'unas', foto: 'manicura-efecto-carey', alt: [ [ 'Polygel y softgel', '35–50 €' ] ] },
			'unas.mantener': { nombre: 'Rellenos y kapping', precio: '30 €', cat: 'unas', foto: 'manicura-lila-ondas-blancas', alt: [] },
			'cara.piel': { nombre: 'Higiene facial profunda', precio: '65 €', cat: 'rostro', foto: 'limpieza-facial-espuma', alt: [ [ 'Limpieza facial + radiofrecuencia', '99 €' ] ] },
			'cara.rituales': { nombre: 'Ritual lifting facial', precio: '85 €', cat: 'rostro', foto: 'mejilla-mano-luz', alt: [ [ 'Ritual regenerativo', '99 €' ], [ 'Dermapen', '65 €' ] ] },
			'cara.pestanas': { nombre: 'Lifting de pestañas + tinte', precio: '45 €', cat: 'rostro', foto: 'pestanas-lifting-ojo', alt: [ [ 'Extensiones de pestañas', '35 €' ] ] },
			'cara.cejas': { nombre: 'Laminado de cejas + tinte', precio: '38 €', cat: 'rostro', foto: 'cejas-peinado-cepillo', alt: [ [ 'Diseño de cejas', '18 €' ], [ 'Cejas con hilo o cera', '13 €' ] ] },
			'cara.maquillaje': { nombre: 'Microblading, eyeliner y labios', precio: '200 €', cat: 'rostro', foto: 'micropigmentacion-labios', alt: [] },
			'calma.masaje': { nombre: 'Masaje relajante, 45 minutos', precio: '50 €', cat: 'cuerpo', foto: 'eucalipto-lino', alt: [ [ 'Masaje de 30 minutos', '35 €' ], [ 'Masaje de 60 minutos', '60 €' ] ] },
			'calma.mirada': { nombre: 'Presoterapia ocular', precio: '35 €', cat: 'rostro', foto: 'ojo-reflejo-suave', alt: [] },
			figura: { nombre: 'Maderoterapia', precio: '45 €', cat: 'cuerpo', foto: 'peine-madera-aceite', bono: 'Bono de 10 sesiones: 450 €', alt: [] },

			'vello.laser.mini': zonaLaser( 'Zona mini láser', '12 €', [ 'Labio y barbilla con cera', '7–10 €' ] ),
			'vello.laser.axilas': zonaLaser( 'Axilas con láser', '18 €', [ 'Axilas con cera', '10 €' ], { bono: 'Pack de 5 sesiones: 75 €' } ),
			'vello.laser.ingles': zonaLaser( 'Ingles con láser', '18–25 €', [ 'Ingle con cera', '15 €' ] ),
			'vello.laser.medias': zonaLaser( 'Medias piernas con láser', '27 €', [ 'Media pierna con cera', '15 €' ] ),
			'vello.laser.piernas': zonaLaser( 'Pierna completa con láser', '45 €', [ 'Pierna completa con cera', '25 €' ] ),
			'vello.laser.espalda': zonaLaser( 'Espalda completa con láser', '45 €', [ 'Espalda con cera, hombre', '25 €' ] ),
			'vello.laser.cuerpo': zonaLaser( 'Láser cuerpo completo mujer', '95 €', null, { promo: 'laser', bono: '5 sesiones: 419 €', extra: [ 'Hombre: 125 € (primera visita 80 €)' ] } ),

			'vello.cera.cara': zonaCera( 'Cara completa', '30 €', null ),
			'vello.cera.labio': zonaCera( 'Labio, barbilla y más', '7–10 €', [ 'Zona mini láser', '12 €' ] ),
			'vello.cera.axilas': zonaCera( 'Axilas con cera', '10 €', [ 'Axilas con láser', '18 €' ] ),
			'vello.cera.ingle': zonaCera( 'Ingle con cera', '15 €', [ 'Ingles con láser', '18–25 €' ] ),
			'vello.cera.inglecompleta': zonaCera( 'Ingle completa', '25 €', [ 'Ingles con láser', '18–25 €' ] ),
			'vello.cera.media': zonaCera( 'Media pierna con cera', '15 €', [ 'Medias piernas con láser', '27 €' ], { extra: [ 'Hombre: 20 €' ] } ),
			'vello.cera.pierna': zonaCera( 'Pierna completa con cera', '25 €', [ 'Pierna completa con láser', '45 €' ], { extra: [ 'Hombre: 30 €' ] } ),
			'vello.cera.espalda': zonaCera( 'Espalda con cera, hombre', '25 €', [ 'Espalda completa con láser', '45 €' ] ),
			'vello.cera.pecho': zonaCera( 'Pecho, abdomen o glúteos, hombre', '15 €', null )
		}
	};
})();
