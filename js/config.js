// ============================================================
//  Mundo de Sofi — catálogo de ropa, accesorios y primas
//  Las rutas van SIN extensión: el juego busca primero .png
//  (tus assets de Higgsfield) y si no existe usa el .svg temporal.
//
//  place: dónde va el accesorio sobre el personaje.
//    Sofi mide 400 x 600 unidades, Cleo 400 x 400.
//    x, y = centro del accesorio; w = ancho de la imagen.
//    Si un PNG nuevo queda chueco, solo ajusta estos números.
// ============================================================

export const OUTFITS = [
  { id: 'leotardo', name: 'Leotardo', src: 'assets/sofi/sofi-leotardo' },
  { id: 'tutu-rosa', name: 'Tutú rosa', src: 'assets/sofi/sofi-tutu-rosa' },
  { id: 'tutu-arcoiris', name: 'Tutú arcoíris', src: 'assets/sofi/sofi-tutu-arcoiris' },
  { id: 'vestido-unicornio', name: 'Vestido unicornio', src: 'assets/sofi/sofi-vestido-unicornio' },
  { id: 'tutu-lila', name: 'Tutú lila', src: 'assets/sofi/sofi-tutu-lila' },
  { id: 'princesa', name: 'Princesa', src: 'assets/sofi/sofi-princesa' },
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
  { id: 'corona-rosa', slot: 'head', src: 'assets/accesorios/corona-rosa', place: { x: 200, y: 74, w: 150 } },
  { id: 'diadema-unicornio', slot: 'head', src: 'assets/accesorios/diadema-unicornio', place: { x: 200, y: 64, w: 170 } },
  { id: 'corona-flores', slot: 'head', src: 'assets/accesorios/corona-flores', place: { x: 200, y: 92, w: 170 } },
  { id: 'mono-rosa', slot: 'head', src: 'assets/accesorios/mono-rosa', place: { x: 200, y: 44, w: 120 } },
  // Zapatos
  { id: 'zapatillas-ballet', slot: 'feet', src: 'assets/accesorios/zapatillas-ballet', place: { x: 200, y: 548, w: 145 } },
  { id: 'crocs-rosas', slot: 'feet', src: 'assets/accesorios/crocs-rosas', place: { x: 200, y: 542, w: 150 } },
  { id: 'botas-brillo', slot: 'feet', src: 'assets/accesorios/botas-brillo', place: { x: 200, y: 518, w: 150 } },
  // Collares
  { id: 'collar-perlas', slot: 'neck', src: 'assets/accesorios/collar-perlas', place: { x: 200, y: 232, w: 100 } },
  { id: 'collar-arcoiris', slot: 'neck', src: 'assets/accesorios/collar-arcoiris', place: { x: 200, y: 228, w: 100 } },
  // Alas
  { id: 'alas-unicornio', slot: 'back', src: 'assets/accesorios/alas-unicornio', place: { x: 200, y: 270, w: 360 } },
  { id: 'alas-mariposa', slot: 'back', src: 'assets/accesorios/alas-mariposa', place: { x: 200, y: 270, w: 360 } },
  // Mano
  { id: 'varita-estrella', slot: 'hand', src: 'assets/accesorios/varita-estrella', place: { x: 282, y: 288, w: 150 } },
  { id: 'globo-unicornio', slot: 'hand', src: 'assets/accesorios/globo-unicornio', place: { x: 290, y: 255, w: 190 } },
  // Cleo
  { id: 'cleo-mono', slot: 'cleoHead', src: 'assets/cleo/cleo-mono', place: { x: 200, y: 62, w: 130 } },
  { id: 'cleo-corona', slot: 'cleoHead', src: 'assets/cleo/cleo-corona', place: { x: 200, y: 52, w: 140 } },
  { id: 'cleo-cuerno', slot: 'cleoHead', src: 'assets/cleo/cleo-cuerno', place: { x: 200, y: 40, w: 150 } },
  { id: 'cleo-panoleta', slot: 'cleoNeck', src: 'assets/cleo/cleo-panoleta', place: { x: 200, y: 232, w: 170 } },
];


export const CLEO = {
  base: 'assets/cleo/cleo',
  feliz: 'assets/cleo/cleo-feliz',
};

export const ROOM = 'assets/escenario/cuarto';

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
