// ============================================================
//  El Mundo de Sofi — catálogo de ropa, accesorios y primas
//  Las rutas van SIN extensión: el juego busca primero .png
//  (tus assets de Higgsfield) y si no existe usa el .svg temporal.
//
//  Cada vestido trae "anclas": dónde quedan su cabeza, chongo,
//  cuello, espalda, mano y pies (en unidades: Sofi mide 400 x 600).
//    head/bun: [x, y, giro°, escala]   neck/back/hand: [x, y]
//    feet: [[x, y, giro°], [x, y, giro°]]  (null = no se ven los pies)
//  Los accesorios se pegan a un ancla:
//    place: { a: 'head', w: ancho, dx, dy }
//  Si algo queda chueco, ajusta estos números.
// ============================================================

// Teléfono para llamar a las primas. En false se oculta (el código sigue ahí).
export const TELEFONO = false;

export const OUTFITS = [
  { id: 'leotardo', name: 'Leotardo', src: 'assets/sofi/sofi-leotardo',
    anchors: { head: [182, 62, 10, 1.0], bun: [236, 50, 10, 1.0], neck: [168, 205], back: [170, 270], hand: [300, 332],
      feet: [[132, 572, 8], [216, 568, -4]] } },
  { id: 'tutu-rosa', name: 'Tutú rosa', src: 'assets/sofi/sofi-tutu-rosa',
    anchors: { head: [212, 66, 10, 1.05], bun: [250, 50, 10, 1.05], neck: [182, 236], back: [182, 290], hand: [320, 345],
      feet: [[112, 572, 30], [218, 574, 0]] } },
  { id: 'tutu-arcoiris', name: 'Tutú arcoíris', src: 'assets/sofi/sofi-tutu-arcoiris',
    anchors: { head: [212, 62, 10, 0.95], bun: [258, 48, 10, 0.95], neck: [186, 212], back: [184, 270], hand: [325, 320],
      feet: [[92, 562, 40], [212, 572, 10]] } },
  { id: 'vestido-unicornio', name: 'Vestido unicornio', src: 'assets/sofi/sofi-vestido-unicornio',
    anchors: { head: [222, 62, 8, 0.97], bun: [262, 50, 8, 0.97], neck: [190, 228], back: [195, 280], hand: [330, 332],
      feet: [[148, 568, 0], [202, 574, 0]] } },
  { id: 'tutu-lila', name: 'Tutú lila', src: 'assets/sofi/sofi-tutu-lila',
    anchors: { head: [214, 64, 8, 0.97], bun: [254, 50, 8, 0.97], neck: [182, 222], back: [182, 280], hand: [312, 318],
      feet: [[146, 570, 0], [220, 572, 0]] } },
  { id: 'princesa', name: 'Princesa', src: 'assets/sofi/sofi-princesa',
    anchors: { head: [228, 66, 8, 0.9], bun: [270, 62, 8, 0.9], neck: [196, 230], back: [197, 285], hand: [310, 332],
      feet: null } },
];

// Orden de las capas (de atrás hacia adelante)
export const SOFI_LAYERS = ['back', 'BODY', 'feet', 'neck', 'head', 'hand'];
export const CLEO_LAYERS = ['BODY', 'cleoNeck', 'cleoHead'];

export const TABS = [
  { id: 'outfit', icon: '👗', label: 'Vestidos' },
  { id: 'head', icon: '👑', label: 'Cabeza' },
  { id: 'feet', icon: '🩰', label: 'Zapatos' },
  { id: 'neck', icon: '📿', label: 'Collares' },
  { id: 'back', icon: '🦋', label: 'Alas' },
  { id: 'hand', icon: '🪄', label: 'Mano' },
  { id: 'cleo', icon: '🐶', label: 'Cleo' },
];

export const ITEMS = [
  // Cabeza
  { id: 'corona-rosa', slot: 'head', src: 'assets/accesorios/corona-rosa', place: { a: 'head', w: 128, dx: 10, dy: 16 } },
  { id: 'diadema-unicornio', slot: 'head', src: 'assets/accesorios/diadema-unicornio', place: { a: 'head', w: 175, dx: 6, dy: 2 } },
  { id: 'corona-flores', slot: 'head', src: 'assets/accesorios/corona-flores', place: { a: 'head', w: 175, dx: 8, dy: 8 } },
  { id: 'mono-rosa', slot: 'head', src: 'assets/accesorios/mono-rosa', place: { a: 'bun', w: 95, dx: 4, dy: 26 } },
  // Zapatos (una imagen de un zapato; se pone en cada pie)
  { id: 'zapatillas-ballet', slot: 'feet', src: 'assets/accesorios/zapatillas-ballet', place: { a: 'feet', w: 62, dx: 0, dy: -6 } },
  { id: 'crocs-rosas', slot: 'feet', src: 'assets/accesorios/crocs-rosas', place: { a: 'feet', w: 70, dx: 0, dy: -10 } },
  { id: 'botas-brillo', slot: 'feet', src: 'assets/accesorios/botas-brillo', place: { a: 'feet', w: 96, dx: 0, dy: -30 } },
  // Collares
  { id: 'collar-perlas', slot: 'neck', src: 'assets/accesorios/collar-perlas', place: { a: 'neck', w: 96, dx: 0, dy: 22 } },
  { id: 'collar-arcoiris', slot: 'neck', src: 'assets/accesorios/collar-arcoiris', place: { a: 'neck', w: 96, dx: 0, dy: 20 } },
  // Alas
  { id: 'alas-unicornio', slot: 'back', src: 'assets/accesorios/alas-unicornio', place: { a: 'back', w: 360, dx: 0, dy: 0 } },
  { id: 'alas-mariposa', slot: 'back', src: 'assets/accesorios/alas-mariposa', place: { a: 'back', w: 360, dx: 0, dy: 0 } },
  // Mano
  { id: 'varita-estrella', slot: 'hand', src: 'assets/accesorios/varita-estrella', place: { a: 'hand', w: 150, dx: 0, dy: -50 } },
  { id: 'globo-unicornio', slot: 'hand', src: 'assets/accesorios/globo-unicornio', place: { a: 'hand', w: 250, dx: 8, dy: -110 } },
  // Cleo
  { id: 'cleo-mono', slot: 'cleoHead', src: 'assets/cleo/cleo-mono', place: { a: 'head', w: 100, dx: 48, dy: 26 } },
  { id: 'cleo-corona', slot: 'cleoHead', src: 'assets/cleo/cleo-corona', place: { a: 'head', w: 118, dx: 0, dy: -24 } },
  { id: 'cleo-cuerno', slot: 'cleoHead', src: 'assets/cleo/cleo-cuerno', place: { a: 'head', w: 210, dx: 0, dy: 4 } },
  { id: 'cleo-panoleta', slot: 'cleoNeck', src: 'assets/cleo/cleo-panoleta', place: { a: 'neck', w: 150, dx: 0, dy: 52 } },
];

export const CLEO = {
  base: 'assets/cleo/cleo',
  feliz: 'assets/cleo/cleo-feliz',
  // Cleo mide 400 x 400
  anchors: { head: [196, 56, -6, 1], neck: [208, 252] },
};

export const ROOM = 'assets/escenario/cuarto';

// Canción de fondo (se repite). Para cambiarla, reemplaza el archivo.
export const MUSICA = 'assets/musica/fondo.m4a';

// ---------- Primas (teléfono) ----------
export const PRIMAS = [
  {
    id: 'ines',
    name: 'Inés',
    color: '#C8F2DF',
    img: 'assets/primas/ines',
    video: 'assets/primas/ines-llamada.mp4',
    voice: 'assets/primas/ines-hola.m4a',
    pitch: 1.35,
    saludo: '¡Hola Sofi! ¡Soy Inés!',
  },
  {
    id: 'hana',
    name: 'Hana',
    color: '#FFE0CC',
    img: 'assets/primas/hana',
    video: 'assets/primas/hana-llamada.mp4',
    voice: 'assets/primas/hana-hola.m4a',
    pitch: 1.55,
    saludo: '¡Hola Sofi! ¡Soy Hana!',
  },
];

// Frases que dicen las primas según cómo está vestida Sofi
export const FRASES = {
  general: [
    '¡Qué bonita te ves hoy!',
    '¿Me enseñas una pirueta?',
    '¡Te quiero mucho, prima!',
    '¿Bailamos juntas?',
    '¡Hola Cleo! ¡Guau guau!',
    '¡Me encantan los unicornios!',
    '¿Vamos al parque a jugar?',
  ],
  outfit: {
    'tutu-rosa': '¡Me encanta tu tutú rosa!',
    'tutu-arcoiris': '¡Wow, tu tutú tiene todos los colores del arcoíris!',
    'vestido-unicornio': '¡Qué lindo tu vestido de unicornio!',
    'tutu-lila': '¡Tu tutú tiene estrellitas!',
    princesa: '¡Pareces una princesa de verdad!',
  },
  head: {
    'corona-rosa': '¡Qué bonita tu corona!',
    'diadema-unicornio': '¡Eres un unicornio!',
    'corona-flores': '¡Hueles a flores!',
    'mono-rosa': '¡Qué lindo moño!',
  },
  back: '¡Tienes alas! ¿Puedes volar?',
  hand: { 'varita-estrella': '¡Hazme un hechizo con tu varita!' },
  cleo: '¡Cleo se ve guapísima!',
};
