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
  const EMISION = '6 de noviembre de 2026';

  // Paso del historial común a toda la Serie I.
  const EXPOSICION = {
    fecha: 'Noviembre 2026',
    evento: 'Exposición',
    detalle: 'Serie I · Flow State · Lunario'
  };

  globalThis.ARKA_DATOS = {
    emisor: 'Arka Artech',
    // Dirección permanente de cada ficha: es la que se graba en el chip NFC y en el QR.
    permalink: 'https://arkartech.com/p/',
    // Dónde vive hoy la galería (se usa para las imágenes de vista previa).
    sitio: 'https://animula.arkartech.com',
    artista: 'Anímula',
    serie: 'Flow State · Serie I',
    whatsapp: '524774051190', // +52 477 405 1190

    textos: {
      declaracion: 'La artista declara la autoría de la obra y Arka Artech registra la pieza y su cadena de custodia; no es un peritaje de autenticidad.',
      cambioPropietario: 'Si adquiriste esta obra, escríbenos por WhatsApp al +52 477 405 1190 con el identificador de esta ficha. Te pediremos tu nombre y un medio de contacto, el comprobante de compra o una carta de cesión firmada por el propietario anterior, y una foto del reverso de la obra donde se vean la firma y la etiqueta NFC. Con eso añadimos un nuevo paso al historial. Solo publicamos la fecha y «Colección privada», salvo que autorices otro dato. La dirección de esta ficha y el chip de la pieza no cambian. Tus datos se tratan conforme al aviso de privacidad de Arka Artech.',
      // Texto de la artista sobre la serie; se muestra en cada ficha, plegado. Un elemento por párrafo.
      serie: [
        'Es un estado primitivo, es similar a cuando un niño tiene un color y una hoja, no esta pensando ni en conceptos ni en la estética, simplemente está creando lo que lleva dentro, lo que ha visto y lo que experimenta de la vida.',
        'Cuando yo descubrí que había un nombre para ese estado tan natural que he experimentado muchas veces antes, surgió una curiosidad especial y comencé a estar ahí mucho tiempo, y el resultado siempre sorprende pues es como si elevaras tu existencia, la elevas porque no hay juicio ni perfección que quepa.',
        'Para mi es un estado vertical, es una linea recta hacía el cielo, hacía arriba y baja en dirección a nosotros.',
        'Después es circular, es como que rodea todo y puedes ver y sentir todo, y después estalla y se expande, y alcanza a todos y a todo sin que se den cuenta e incluso muchas veces sí se dan cuenta, porque es justo cuando se comparte ese estado, en una risa o en un alivio.',
        'Los colores son el resultado de esa conexión entre lo espiritual, lo humano y el entorno que me rodea, mi mayor inspiración: la naturaleza, los paisajes sonoros, la libertad y la vida humana; sus peculiaridades, la experiencia que implica ser humano.'
      ]
    },

    /*
     * id         Identificador canónico de Arka (AAMM-NN): mes de certificación + consecutivo
     *            global de Arka. Es parte del permalink: NUNCA lo cambies una vez grabado el chip.
     * etiqueta   Código de la exposición (FS-01…). Solo informativo; se omite si la obra no tuvo código.
     * estado     disponible | vendida | donada (a Arka) | no-disponible | en-exposicion
     * precio     Texto libre. Vacío = "Precio a consultar".
     * poema      Texto de la obra (se muestra en cursiva). Opcional.
     * relato     La obra en palabras de la artista; un elemento por párrafo. Opcional.
     * serie      Opcional. Si falta, la obra es de la serie del sitio; '' si no pertenece a ninguna.
     * tomas      Fotos en uploads/; la primera es la principal.
     * historial  Lista cronológica; agrega pasos al final (p. ej. { fecha, evento: 'Colección', detalle }).
     */
    obras: [
      { id: '2611-01', etiqueta: 'FS-01', titulo: 'Certeza',
        tecnica: 'Acrílico sobre manta cruda', medidas: '170 × 90 cm', precio: '$3,000 MXN', estado: 'no-disponible',
        anio: '2026', pieza: 'Única', firma: 'Al reverso',
        poema: 'Describe el primer contacto a este estado de trance, acompañada siempre de la duda; la fe se convierte en la certeza de que algo es real y tangible.',
        relato: [
          'Inicio de la etapa de exposición, primera vez tocando una manta y experimentando con el agua encontré luz.',
          '3 semanas entre capas de pintura y noches de desvelo sólo por el placer de escuchar el silencio y conocerme así, entre capas.'
        ],
        tomas: ['certeza.webp', 'certeza-detalle-1.webp', 'certeza-detalle-2.webp', 'certeza-proceso.webp'],
        emision: EMISION,
        historial: [{ fecha: '2 de abril de 2026', evento: 'Creación', detalle: 'Anímula · Flow State' }, EXPOSICION] },

      { id: '2611-02', etiqueta: 'FS-02', titulo: 'Paisaje Femenina',
        tecnica: 'Acrílico sobre bastidor', medidas: '50 × 50 cm', precio: '$4,444 MXN', estado: 'disponible',
        anio: '2025', pieza: 'Única', firma: 'Al reverso',
        poema: 'Fragmentos de una fiera, la que nace después de intentar domesticarla. Compuesta por luz, oscuridad y la divinidad.',
        relato: [
          'Entre olas y calor, el sol, música y mis amigas.',
          'Inicié este cuadro en Nexpa, segunda vez tocando un lienzo, y primera vez sintiendo mi feminidad cruda y real tomando su lugar con dulzura.',
          'Aquí está el resultado de esa trinidad femenina que descubrí en mi interior, salvaje como el mar y tan suave como las nubes, en un punto medio sólo soy humana.'
        ],
        tomas: ['paisaje-femenina.webp', 'paisaje-femenina-detalle-1.webp', 'paisaje-femenina-detalle-2.webp'],
        emision: EMISION,
        historial: [{ fecha: '16 de abril de 2025', evento: 'Creación', detalle: 'Anímula · Flow State' }, EXPOSICION] },

      { id: '2611-03', etiqueta: 'FS-03', titulo: 'Estrías / Grietas',
        tecnica: 'Acrílico sobre bastidor', medidas: '90 × 60 cm', precio: '$3,333 MXN', estado: 'vendida',
        anio: '2025', pieza: 'Única', firma: 'Al reverso',
        poema: 'Evidencia de la vida en la piel, la materia y el espíritu. Nada que ocultar: lo que se rompe abre espacio a la luz. Inspirada en el término japonés Kintsugi, donde lo roto se restaura con oro, honrando su paso por la vida. Aquí se colorean esas grietas, las estrías y las penas.',
        relato: [
          'Hay algo en la oscuridad del ser que me llama, que nos llama, hay algo ahí que sólo con coraje de mirar, encontraremos.'
        ],
        tomas: ['estrias-grietas-ambientada.webp', 'estrias-grietas-detalle-1.webp', 'estrias-grietas-detalle-2.webp', 'estrias-grietas-detalle-3.webp', 'estrias-grietas-detalle-4.webp', 'estrias-grietas-angulo.webp'],
        emision: EMISION,
        historial: [
          { fecha: '20 de agosto de 2025', evento: 'Creación', detalle: 'Anímula · Flow State' },
          EXPOSICION,
          { fecha: '4 de noviembre de 2026', evento: 'Colección', detalle: 'Colección Mario Adán' }
        ] },

      { id: '2611-04', etiqueta: 'FS-04', titulo: 'Room to Breathe',
        tecnica: 'Acrílico sobre bastidor', medidas: '30 × 40 cm', precio: '$2,800 MXN', estado: 'donada',
        anio: '2025', pieza: 'Única', firma: 'Al reverso',
        poema: 'Algo azul, algo esencial, una célula, algo que te recuerde que puedes detenerte y respirar. Algo que pueda sostener la vida.',
        relato: [
          'Ésta pieza nace de mi necesidad genuina de tener algo azul a donde mirar, algo azul que me regalé calma, contemplación y un contraste cuando se necesite.'
        ],
        tomas: ['room-to-breathe.webp', 'room-to-breathe-detalle-1.webp', 'room-to-breathe-detalle-2.webp'],
        emision: EMISION,
        historial: [
          { fecha: '11 de septiembre de 2025', evento: 'Creación', detalle: 'Anímula · Flow State' },
          EXPOSICION,
          { fecha: '', evento: 'Donación', detalle: 'Colección Arka Artech' }
        ] },

      { id: '2611-05', etiqueta: 'FS-05', titulo: 'Untitled I',
        tecnica: 'Acrílico sobre bastidor', medidas: '50 × 50 cm', precio: '$4,444 MXN', estado: 'disponible',
        anio: '2026', pieza: 'Única', firma: 'Al reverso',
        relato: [
          'Todo un proceso llegar aquí, primero un jardín después una sola flor, después lo que sea que puedas encontrar.',
          'Colores que transmiten eso, un jardín con hadas.'
        ],
        tomas: ['untitled-i.webp', 'untitled-i-detalle-1.webp', 'untitled-i-detalle-2.webp', 'untitled-i-detalle-3.webp'],
        emision: EMISION,
        historial: [{ fecha: '17 de mayo de 2026', evento: 'Creación', detalle: 'Anímula · Flow State' }, EXPOSICION] },

      { id: '2611-06', etiqueta: 'FS-06', titulo: 'Untitled II',
        tecnica: 'Acrílico sobre bastidor', medidas: '30 × 40 cm', precio: '$2,222 MXN', estado: 'vendida',
        anio: '2025', pieza: 'Única', firma: 'Al reverso',
        relato: [
          'Experimentación, experimentación, experimentación! Sólo eso! De eso se trata, de hacerlo con todo sin importar el resultado.'
        ],
        tomas: ['untitled-ii.webp', 'untitled-ii-detalle-1.webp', 'untitled-ii-detalle-2.webp', 'untitled-ii-angulo.webp'],
        emision: EMISION,
        historial: [
          { fecha: '4 de marzo de 2025', evento: 'Creación', detalle: 'Anímula · Flow State' },
          EXPOSICION,
          { fecha: '', evento: 'Colección', detalle: 'Colección Regina López' }
        ] },

      { id: '2611-07', etiqueta: 'FS-07', titulo: 'Es Amor',
        tecnica: 'Acrílico sobre bastidor', medidas: '30 × 30 cm', precio: '$3,500 MXN', estado: 'vendida',
        anio: '2025', pieza: 'Única', firma: 'Al reverso',
        relato: [
          'Todo un camino recorrido, al llegar y recordarlo todo, cuestionarlo y cuestionar mi presencia en ese viaje, solamente llegué a una conclusión:',
          '“es amor” sólo eso, amor.'
        ],
        tomas: ['es-amor.webp'],
        emision: EMISION,
        historial: [
          { fecha: '6 de marzo de 2025', evento: 'Creación', detalle: 'Anímula · Flow State' },
          EXPOSICION,
          { fecha: '', evento: 'Colección', detalle: 'Colección Daniela Melissa López' }
        ] },

      { id: '2611-08', etiqueta: 'FS-08', titulo: 'Espiral',
        tecnica: 'Acrílico sobre bastidor', medidas: '30 × 40 cm', precio: '$2,222 MXN', estado: 'vendida',
        anio: '2025', pieza: 'Única', firma: 'Al reverso',
        relato: [
          'El tiempo tiene tintes verdes, azules, amarillos y tonos entre ellos.',
          'El tiempo es un espiral, todo momento y todo minuto se puede visitar una y otra vez, asegúrate de estar consciente cuando regrese este momento.'
        ],
        tomas: ['espiral.jpg', 'espiral-detalle-1.jpg', 'espiral-detalle-2.jpg'],
        emision: EMISION,
        historial: [
          { fecha: '2 de abril de 2025', evento: 'Creación', detalle: 'Anímula · Flow State' },
          EXPOSICION,
          { fecha: '', evento: 'Colección', detalle: 'Colección Oscar Didier Ascencio' }
        ] },

      { id: '2612-01', titulo: 'Ensō',
        tecnica: 'Acrílico sobre manta cruda', medidas: '3 piezas de 64 × 12 cm', precio: '', estado: 'vendida',
        anio: '2026', pieza: 'Única · Tríptico', firma: 'Al reverso',
        serie: '', // No fue parte de Flow State
        tomas: ['enso.webp'],
        emision: '15 de diciembre de 2026',
        historial: [
          { fecha: '2026', evento: 'Creación', detalle: 'Anímula' },
          { fecha: '18 de noviembre de 2026', evento: 'Colección', detalle: 'Colección privada' }
        ] }
    ]
  };
})();
