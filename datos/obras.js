/*
 * Catálogo de la galería de Anímula — único archivo de datos del sitio.
 *
 * Lo leen la galería (index.html) en el navegador y el generador de fichas
 * (herramientas/generar.mjs) en cada deploy de Vercel. Para dar de alta una
 * obra basta con agregarla a la lista `obras`; ver README.md.
 *
 * Todo dato que aún no existe va como texto que empieza con "TODO:". Esos
 * textos se ven así en la ficha (resaltados) hasta que se reemplacen, y el
 * generador los lista al final de cada build.
 */
(function () {
  // Fecha en que Arka Artech emite el certificado de estas obras.
  const EMISION = 'TODO: fecha de emisión del certificado (AAAA-MM-DD)';

  // Paso del historial común a toda la Serie I.
  const EXPOSICION = {
    fecha: 'TODO: fecha de la exposición',
    evento: 'Exposición',
    detalle: 'TODO: nombre y sede de la exposición (la galería dice «Serie I · Flow State · Octubre 2026»)'
  };

  globalThis.ARKA_DATOS = {
    emisor: 'Arka Artech',
    // Dirección permanente de cada ficha: es la que se graba en el chip NFC y en el QR.
    permalink: 'https://arkartech.com/p/',
    // Dónde vive hoy la galería (se usa para las imágenes de vista previa).
    sitio: 'https://animula.arkartech.com',
    artista: 'Anímula',
    serie: 'Flow State · Serie I',
    whatsapp: '5210000000000', // TODO: número de WhatsApp real (hoy es el marcador que ya usaba la galería)

    textos: {
      declaracion: 'TODO: declaración del certificado. Sentido: la artista declara la autoría de la obra y Arka Artech registra la pieza y su cadena de custodia; no es un peritaje de autenticidad.',
      cambioPropietario: 'TODO: cómo se registra un nuevo propietario (a quién escribir, qué datos se piden y qué se publica en esta ficha).'
    },

    /*
     * id         Identificador canónico de Arka (AAMM-NN): mes de certificación + consecutivo
     *            global de Arka. Es parte del permalink: NUNCA lo cambies una vez grabado el chip.
     * etiqueta   Código de la exposición (FS-01…). Solo informativo.
     * estado     disponible | vendida | en-exposicion
     * precio     Texto libre. Vacío = "Precio a consultar".
     * tomas      Fotos en uploads/; la primera es la principal.
     * historial  Lista cronológica; agrega pasos al final (p. ej. { fecha, evento: 'Colección', detalle }).
     */
    obras: [
      { id: '2611-01', etiqueta: 'FS-01', titulo: 'Certeza',
        tecnica: 'Acrílico sobre manta cruda', medidas: '170 × 90 cm', precio: '$3,000 MXN', estado: 'disponible',
        anio: 'TODO: año', pieza: 'TODO: ¿pieza única o edición?', firma: 'TODO: ubicación de la firma',
        poema: 'Describe el primer contacto a este estado de trance, acompañada siempre de la duda; la fe se convierte en la certeza de que algo es real y tangible.',
        tomas: ['certeza.webp', 'certeza-detalle-1.webp', 'certeza-detalle-2.webp', 'certeza-proceso.webp'],
        emision: EMISION,
        historial: [{ fecha: 'TODO: fecha de creación', evento: 'Creación', detalle: 'Anímula' }, EXPOSICION] },

      { id: '2611-02', etiqueta: 'FS-02', titulo: 'Paisaje Femenina',
        tecnica: 'Acrílico sobre bastidor', medidas: '50 × 50 cm', precio: '$2,222 MXN', estado: 'disponible',
        anio: 'TODO: año', pieza: 'TODO: ¿pieza única o edición?', firma: 'TODO: ubicación de la firma',
        poema: 'Fragmentos de una fiera, la que nace después de intentar domesticarla. Compuesta por luz, oscuridad y la divinidad.',
        tomas: ['paisaje-femenina.webp', 'paisaje-femenina-detalle-1.webp', 'paisaje-femenina-detalle-2.webp'],
        emision: EMISION,
        historial: [{ fecha: 'TODO: fecha de creación', evento: 'Creación', detalle: 'Anímula' }, EXPOSICION] },

      { id: '2611-03', etiqueta: 'FS-03', titulo: 'Estrías / Grietas',
        tecnica: 'Acrílico sobre bastidor', medidas: '90 × 60 cm', precio: '$3,333 MXN', estado: 'disponible',
        anio: 'TODO: año', pieza: 'TODO: ¿pieza única o edición?', firma: 'TODO: ubicación de la firma',
        poema: 'Evidencia de la vida en la piel, la materia y el espíritu. Nada que ocultar: lo que se rompe abre espacio a la luz. Inspirada en el término japonés Kintsugi, donde lo roto se restaura con oro, honrando su paso por la vida. Aquí se colorean esas grietas, las estrías y las penas.',
        tomas: ['estrias-grietas-ambientada.webp', 'estrias-grietas-detalle-1.webp', 'estrias-grietas-detalle-2.webp', 'estrias-grietas-detalle-3.webp', 'estrias-grietas-detalle-4.webp', 'estrias-grietas-angulo.webp'],
        emision: EMISION,
        historial: [{ fecha: 'TODO: fecha de creación', evento: 'Creación', detalle: 'Anímula' }, EXPOSICION] },

      { id: '2611-04', etiqueta: 'FS-04', titulo: 'Room to Breathe',
        tecnica: 'Acrílico sobre bastidor', medidas: '30 × 40 cm', precio: '$2,800 MXN', estado: 'disponible',
        anio: 'TODO: año', pieza: 'TODO: ¿pieza única o edición?', firma: 'TODO: ubicación de la firma',
        poema: 'Algo azul, algo esencial, una célula, algo que te recuerde que puedes detenerte y respirar. Algo que pueda sostener la vida.',
        tomas: ['room-to-breathe.webp', 'room-to-breathe-detalle-1.webp', 'room-to-breathe-detalle-2.webp'],
        emision: EMISION,
        historial: [{ fecha: 'TODO: fecha de creación', evento: 'Creación', detalle: 'Anímula' }, EXPOSICION] },

      { id: '2611-05', etiqueta: 'FS-05', titulo: 'Untitled I',
        tecnica: 'Acrílico sobre bastidor', medidas: '50 × 50 cm', precio: '$2,000 MXN', estado: 'disponible',
        anio: 'TODO: año', pieza: 'TODO: ¿pieza única o edición?', firma: 'TODO: ubicación de la firma',
        tomas: ['untitled-i.webp', 'untitled-i-detalle-1.webp', 'untitled-i-detalle-2.webp', 'untitled-i-detalle-3.webp'],
        emision: EMISION,
        historial: [{ fecha: 'TODO: fecha de creación', evento: 'Creación', detalle: 'Anímula' }, EXPOSICION] },

      { id: '2611-06', etiqueta: 'FS-06', titulo: 'Untitled II',
        tecnica: 'Acrílico sobre bastidor', medidas: '30 × 40 cm', precio: '$2,222 MXN', estado: 'disponible',
        anio: 'TODO: año', pieza: 'TODO: ¿pieza única o edición?', firma: 'TODO: ubicación de la firma',
        tomas: ['untitled-ii.webp', 'untitled-ii-detalle-1.webp', 'untitled-ii-detalle-2.webp', 'untitled-ii-angulo.webp'],
        emision: EMISION,
        historial: [{ fecha: 'TODO: fecha de creación', evento: 'Creación', detalle: 'Anímula' }, EXPOSICION] },

      { id: '2611-07', etiqueta: 'FS-07', titulo: 'Es Amor',
        tecnica: 'Acrílico sobre bastidor', medidas: '30 × 30 cm', precio: '$3,500 MXN', estado: 'disponible',
        anio: 'TODO: año', pieza: 'TODO: ¿pieza única o edición?', firma: 'TODO: ubicación de la firma',
        tomas: ['es-amor.webp'],
        emision: EMISION,
        historial: [{ fecha: 'TODO: fecha de creación', evento: 'Creación', detalle: 'Anímula' }, EXPOSICION] }
    ]
  };
})();
