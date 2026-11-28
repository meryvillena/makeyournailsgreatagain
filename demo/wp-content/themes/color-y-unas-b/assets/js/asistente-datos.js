/* Textos del asistente «¿Qué necesitas hoy?». Es el ÚNICO archivo que hay que tocar para cambiar preguntas,
   resultados, precios o enlaces de categoría. Los enlaces de Reservar y WhatsApp salen de functions.php.
   Los resultados marcados con (*) son propuesta editorial que el salón debe validar. */
window.CYU_ASISTENTE = {
	intro: 'Te recomendamos',
	introPrimera: 'Si es tu primera vez, te recomendamos',
	textos: { paso: 'Paso', atras: '← Volver', reinicio: 'Empezar de nuevo', reservar: 'Reservar →', whatsapp: 'Escribir por WhatsApp →', verServicios: 'Ver servicios →', primeraVez: 'Primera vez. Después, ' },
	preguntas: {
		primera: { texto: '¿Es tu primera vez con nosotras?', opciones: [ { id: 'si', texto: 'Sí' }, { id: 'no', texto: 'No' } ] },
		buscas: { texto: '¿Qué buscas hoy?', opciones: [ { id: 'unas', texto: 'Uñas' }, { id: 'cara', texto: 'Cara y mirada' }, { id: 'relajar', texto: 'Relajarme' }, { id: 'depilar', texto: 'Depilarme' }, { id: 'nolose', texto: 'No lo sé' } ] },
		tiempo: { texto: '¿Cuánto tiempo tienes?', opciones: [ { id: '30', texto: 'Hasta 30 min' }, { id: '60', texto: 'Hasta 1 hora' }, { id: 'mas', texto: 'Más de 1 hora' } ] },
		cuidar: { texto: '¿Qué quieres cuidar?', opciones: [ { id: 'piel', texto: 'Piel' }, { id: 'cejas', texto: 'Cejas' }, { id: 'pestanas', texto: 'Pestañas' } ] },
		depil: { texto: '¿Qué buscas?', opciones: [ { id: 'duradero', texto: 'Un resultado duradero' }, { id: 'puntual', texto: 'Algo puntual' } ] }
	},
	/* Qué tercera pregunta toca según lo que se busca (null = va directo al resultado) */
	rutas: { unas: 'tiempo', cara: 'cuidar', relajar: 'tiempo', depilar: 'depil', nolose: null },
	categorias: { unas: [ 'Uñas', '/demo/unas/' ], rostro: [ 'Rostro y mirada', '/demo/rostro-y-mirada/' ], cuerpo: [ 'Cuerpo y bienestar', '/demo/cuerpo-y-bienestar/' ], depilacion: [ 'Depilación con cera', '/demo/depilacion/' ], laser: [ 'Depilación láser', '/demo/laser/' ] },
	/* Clave del resultado: «<qué busca>.<respuesta 3>». precioPrimera = precio si es su primera vez. */
	resultados: {
		'unas.30': { nombre: 'Manicura express semipermanente', precio: '18 €', precioPrimera: '12 €', duracion: '30 min', linea: 'Rápida, para llegar a todo.', cat: 'unas' },
		'unas.60': { nombre: 'Manicura semipermanente', precio: '15–25 €', duracion: '45 min', linea: 'Color que aguanta semanas sin perder el brillo.', cat: 'unas' },
		'unas.mas': { nombre: 'Uñas acrílicas o de gel', precio: '40–50 €', duracion: '1 h 30 – 1 h 45', linea: 'La forma y el largo que siempre quisiste.', cat: 'unas' },
		'cara.piel': { nombre: 'Higiene facial profunda', precio: '65 €', duracion: '1 h', linea: 'Piel limpia, calmada y con luz.', cat: 'rostro' }, /* (*) */
		'cara.cejas': { nombre: 'Laminado de cejas + tinte', precio: '38 €', duracion: '1 h', linea: 'Define y estructura tus cejas.', cat: 'rostro' }, /* (*) */
		'cara.pestanas': { nombre: 'Lifting de pestañas + tinte', precio: '45 €', duracion: '1 h', linea: 'Pestañas curvadas y con color, sin extensiones.', cat: 'rostro' }, /* (*) */
		'relajar.30': { nombre: 'Masaje relajante, 30 minutos', precio: '35 €', duracion: '30 min', linea: 'Desconecta del estrés y libera tensiones.', cat: 'cuerpo' },
		'relajar.60': { nombre: 'Masaje relajante, 45 minutos', precio: '50 €', duracion: '45 min', linea: 'Desconecta del estrés y libera tensiones.', cat: 'cuerpo' },
		'relajar.mas': { nombre: 'Masaje relajante, 60 minutos', precio: '60 €', duracion: '1 h', linea: 'Desconecta del estrés y libera tensiones.', cat: 'cuerpo' },
		'depilar.duradero': { nombre: 'Láser cuerpo completo mujer', precio: '95 €', precioPrimera: '50 €', duracion: '1 h', linea: 'Todo el cuerpo en una sola sesión. En hombre, primera vez: 80 €.', nota: 'Si ahora te depilas con cera, cuéntanoslo antes de empezar con el láser.', cat: 'laser', whatsappDestacado: true },
		'depilar.puntual': { nombre: 'Depilación con cera', precio: 'Desde 7 €', linea: 'Por zonas, con cera o con hilo.', cat: 'depilacion', sinReserva: true },
		'nolose': { nombre: 'Cuéntanos qué buscas', linea: 'Escríbenos por WhatsApp y lo vemos juntas.', whatsappDestacado: true, sinReserva: true, verServicios: true }
	}
};
