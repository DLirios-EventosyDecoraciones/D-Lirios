/*
 * Catálogo y precios de referencia de D'Lirios.
 * Las rutas de imagen apuntan a las carpetas de fotos que ya existen junto a estos archivos.
 * Cambia aquí títulos, descripciones, precios, categorías, rutas y extras.
 */
const WHATSAPP_NUMBER = '51913449148';
const CURRENCY = 'S/';

const FOTOS_QUINCEANOS = [
  '20250620_184549.jpg',
  '20250621_123822.jpg',
  '20250808_163856.jpg',
  '20250808_173852.jpg',
  'WhatsApp Image 2024-10-09 at 7.44.00 PM.jpeg',
  'WhatsApp Image 2024-10-09 at 7.44.01 PM.jpeg',
  'WhatsApp Image 2024-10-09 at 7.44.03 PM.jpeg',
  'WhatsApp Image 2024-10-09 at 7.44.05 PM.jpeg',
  'WhatsApp Image 2024-10-09 at 7.44.06 PM.jpeg',
  'WhatsApp Image 2024-10-09 at 7.44.08 PM.jpeg',
  'WhatsApp Image 2024-10-09 at 7.44.11 PM.jpeg',
  'WhatsApp Image 2024-10-09 at 7.44.13 PM.jpeg',
  'WhatsApp Image 2024-10-09 at 7.44.14 PM.jpeg',
  'WhatsApp Image 2024-10-09 at 7.44.16 PM.jpeg',
  'WhatsApp Image 2024-10-09 at 7.44.18 PM.jpeg',
  'WhatsApp Image 2024-10-09 at 7.44.19 PM.jpeg',
  'WhatsApp Image 2024-10-09 at 7.44.20 PM.jpeg',
  'WhatsApp Image 2024-10-09 at 7.44.21 PM (1).jpeg',
  'WhatsApp Image 2024-10-09 at 7.44.21 PM (2).jpeg',
  'WhatsApp Image 2024-10-09 at 7.44.21 PM.jpeg',
  'WhatsApp Image 2024-10-09 at 7.44.22 PM.jpeg',
  'WhatsApp Image 2024-10-09 at 7.44.23 PM (1).jpeg',
  'WhatsApp Image 2024-10-09 at 7.44.23 PM.jpeg',
  'WhatsApp Image 2024-10-09 at 7.44.24 PM.jpeg',
  'WhatsApp Image 2024-10-09 at 7.44.25 PM (1).jpeg',
  'WhatsApp Image 2024-10-09 at 7.44.25 PM (2).jpeg',
  'WhatsApp Image 2024-10-09 at 7.44.25 PM.jpeg',
  'WhatsApp Image 2024-10-09 at 7.44.26 PM (1).jpeg',
  'WhatsApp Image 2024-10-09 at 7.44.26 PM.jpeg',
  'WhatsApp Image 2024-10-09 at 7.44.27 PM (1).jpeg',
  'WhatsApp Image 2024-10-09 at 7.44.27 PM (2).jpeg',
  'WhatsApp Image 2024-10-09 at 7.44.27 PM.jpeg',
  'WhatsApp Image 2024-10-09 at 7.44.28 PM.jpeg',
  'WhatsApp Image 2024-10-09 at 7.44.30 PM.jpeg',
  'WhatsApp Image 2024-10-09 at 7.44.31 PM.jpeg',
  'WhatsApp Image 2024-10-09 at 7.44.32 PM (1).jpeg',
  'WhatsApp Image 2024-10-09 at 7.44.32 PM (2).jpeg',
  'WhatsApp Image 2024-10-09 at 7.44.32 PM.jpeg',
  'WhatsApp Image 2024-10-09 at 7.44.33 PM (1).jpeg',
  'WhatsApp Image 2024-10-09 at 7.44.33 PM.jpeg',
  'WhatsApp Image 2024-10-09 at 7.44.35 PM.jpeg',
  'WhatsApp Image 2024-10-09 at 7.44.36 PM (1).jpeg',
  'WhatsApp Image 2024-10-09 at 7.44.36 PM (2).jpeg',
  'WhatsApp Image 2024-10-09 at 7.44.36 PM (3).jpeg',
  'WhatsApp Image 2024-10-09 at 7.44.36 PM.jpeg',
  'WhatsApp Image 2024-10-09 at 7.44.37 PM (1).jpeg',
  'WhatsApp Image 2024-10-09 at 7.44.37 PM (2).jpeg',
  'WhatsApp Image 2024-10-09 at 7.44.37 PM (3).jpeg',
  'WhatsApp Image 2024-10-09 at 7.44.37 PM.jpeg',
  'WhatsApp Image 2024-10-09 at 7.44.38 PM.jpeg',
  'WhatsApp Image 2024-10-09 at 7.44.39 PM (1).jpeg',
  'WhatsApp Image 2024-10-09 at 7.44.39 PM (2).jpeg',
  'WhatsApp Image 2024-10-09 at 7.44.39 PM.jpeg',
  'WhatsApp Image 2024-10-09 at 7.44.40 PM.jpeg',
  'WhatsApp Image 2024-10-09 at 7.44.41 PM (1).jpeg',
  'WhatsApp Image 2024-10-09 at 7.44.41 PM (2).jpeg',
  'WhatsApp Image 2024-10-09 at 7.44.41 PM (3).jpeg',
  'WhatsApp Image 2024-10-09 at 7.44.41 PM.jpeg',
  'WhatsApp Image 2024-10-09 at 7.44.42 PM (1).jpeg',
  'WhatsApp Image 2024-10-09 at 7.44.42 PM (2).jpeg',
  'WhatsApp Image 2024-10-09 at 7.44.42 PM.jpeg',
  'WhatsApp Image 2024-10-09 at 7.44.43 PM (1).jpeg',
  'WhatsApp Image 2024-10-09 at 7.44.43 PM (2).jpeg',
  'WhatsApp Image 2024-10-09 at 7.44.43 PM.jpeg',
  'WhatsApp Image 2024-10-09 at 7.44.44 PM (1).jpeg',
  'WhatsApp Image 2024-10-09 at 7.44.44 PM (2).jpeg',
  'WhatsApp Image 2024-10-09 at 7.44.44 PM (3).jpeg',
  'WhatsApp Image 2024-10-09 at 7.44.44 PM (4).jpeg',
  'WhatsApp Image 2024-10-09 at 7.44.44 PM.jpeg',
  'WhatsApp Image 2024-10-09 at 7.44.45 PM.jpeg',
  'WhatsApp Image 2024-10-09 at 7.44.46 PM (1).jpeg',
  'WhatsApp Image 2024-10-09 at 7.44.46 PM.jpeg'
];

const FOTOS_ADULTO_HOMBRE = [
  '20250524_120851.jpg',
  '20250525_113322.jpg',
  '20251022_175910.jpg',
  '20251201_122119.jpg',
  '20251201_124458.jpg',
  '20260215_115958.jpg',
  '20260411_193649.jpg',
  '20260425_140059.jpg'
];

const VIDEOS_ADULTO_HOMBRE = [
  {
    id: 'adulto-hombre-video-01',
    titulo: 'Celebración en video 01',
    imagen: 'assets/adulto-hombre/20260425_140059.jpg',
    video: 'assets/adulto-hombre/2026-04-27-220743147.mp4',
    alt: 'Vista previa de una decoración para celebración de adulto'
  },
  {
    id: 'adulto-hombre-video-02',
    titulo: 'Celebración en video 02',
    imagen: 'assets/adulto-hombre/20260411_193649.jpg',
    video: 'assets/adulto-hombre/2026-05-02-180557794.mp4',
    alt: 'Vista previa de un montaje de cumpleaños para adulto'
  }
];

const FOTOS_BAUTIZOS = [
  {
    id: 'bautizo-celeste',
    titulo: 'Bautizo en celeste',
    archivo: '20250522_100711.jpg',
    alt: 'Decoración de bautizo con globos rosados y celestes'
  },
  {
    id: 'bautizo-con-pastel',
    titulo: 'Bautizo con pastel',
    archivo: '20251228_080709.jpg',
    alt: 'Decoración de bautizo celeste con pastel y globos'
  }
];

const FOTOS_CUMPLEANOS_MUJER = [
  '20250526_144846.jpg',
  '20250527_153139.jpg',
  '20250531_103116.jpg',
  '20250602_164713(0).jpg',
  '20250712_165319.jpg',
  '20250718_133859.jpg',
  '20250816_192009.jpg',
  '20250913_155305.jpg',
  '20251121_104319.jpg',
  '20251123_092652.jpg',
  '20251203_112600.jpg',
  '20260131_102501.jpg',
  '20260228_173009.jpg',
  '20260303_180948.jpg'
];

const FOTOS_INFANTILES = [
  '20250712_105105.jpg',
  '20250802_151706.jpg',
  '20250810_131719.jpg',
  '20250830_123032.jpg',
  '20250907_094858.jpg',
  '20250914_115352.jpg',
  '20251008_164252.jpg',
  '20251103_121300.jpg',
  '20260207_113338.jpg',
  '20260228_134759.jpg',
  '20260315_123810.jpg',
  '20260317_180531.jpg',
  '20260323_141148.jpg',
  '20260405_123214.jpg',
  'FB_IMG_1766355942977.jpg'
];

const CATALOGO = [
  {
    id: 'boda-luz-y-flores',
    titulo: 'Luz y flores',
    categoria: 'Matrimonios',
    descripcion: 'Fondo romántico con flores, cortina y luces cálidas.',
    precio: 680,
    imagen: 'assets/bodas/matrimonio-luz-flores.jpg',
    alt: 'Decoración de matrimonio con flores blancas y luces cálidas',
    extras: [
      { id: 'arco-globos', nombre: 'Arco de globos', precio: 180 },
      { id: 'luces-led', nombre: 'Luces LED adicionales', precio: 65 },
      { id: 'fondo-personalizado', nombre: 'Fondo personalizado', precio: 120 }
    ]
  },
  {
    id: 'boda-jardin',
    titulo: 'Jardín de celebración',
    categoria: 'Matrimonios',
    descripcion: 'Un rincón floral delicado para brindar y compartir.',
    precio: 590,
    imagen: 'assets/bodas/matrimonio-jardin.jpg',
    alt: 'Rincón de matrimonio decorado con flores y follaje',
    extras: [
      { id: 'mesa-dulces', nombre: 'Mesa de dulces', precio: 190 },
      { id: 'luces-led', nombre: 'Luces LED adicionales', precio: 65 },
      { id: 'montaje', nombre: 'Traslado y montaje', precio: 0 }
    ]
  },
  {
    id: 'boda-jardines-elegantes',
    titulo: 'Jardines elegantes',
    categoria: 'Matrimonios',
    descripcion: 'Mesa principal y fondo floral para una recepción elegante.',
    precio: 680,
    imagen: 'assets/bodas/20260219_222238.jpg',
    alt: 'Mesa de matrimonio elegante con flores y decoración floral',
    extras: [
      { id: 'arco-globos', nombre: 'Arco floral adicional', precio: 180 },
      { id: 'luces-led', nombre: 'Luces LED adicionales', precio: 65 },
      { id: 'mesa-dulces', nombre: 'Mesa de dulces', precio: 190 }
    ]
  },
  {
    id: 'boda-luz-natural',
    titulo: 'Luz natural',
    categoria: 'Matrimonios',
    descripcion: 'Telas suaves, flores rosadas y ambiente luminoso para la ceremonia.',
    precio: 680,
    imagen: 'assets/bodas/20260314_170246.jpg',
    alt: 'Decoración de matrimonio con telas, flores rosadas y luces cálidas',
    extras: [
      { id: 'arco-globos', nombre: 'Arco floral adicional', precio: 180 },
      { id: 'luces-led', nombre: 'Luces LED adicionales', precio: 65 },
      { id: 'fondo-personalizado', nombre: 'Fondo personalizado', precio: 120 }
    ]
  },
  {
    id: 'boda-video',
    titulo: 'Celebración de matrimonio en video',
    categoria: 'Matrimonios',
    descripcion: 'Video de inspiración de una ambientación matrimonial.',
    precio: 680,
    imagen: 'assets/bodas/20260314_170246.jpg',
    video: 'assets/bodas/matrimonio-video-web.mp4',
    alt: 'Vista previa de un montaje matrimonial con telas y flores',
    extras: [
      { id: 'arco-globos', nombre: 'Arco floral adicional', precio: 180 },
      { id: 'luces-led', nombre: 'Luces LED adicionales', precio: 65 },
      { id: 'fondo-personalizado', nombre: 'Fondo personalizado', precio: 120 }
    ]
  },
  {
    id: 'cumple-bash',
    titulo: 'Birthday bash',
    categoria: 'Cumpleaños mujer',
    descripcion: 'Paleta cálida, globos y pedestales para la foto perfecta.',
    precio: 420,
    imagen: 'assets/cumpleanos/20250520_093826.jpg',
    alt: 'Decoración de cumpleaños con globos en tonos terracota y dorado',
    extras: [
      { id: 'arco-globos', nombre: 'Arco de globos ampliado', precio: 140 },
      { id: 'luces-led', nombre: 'Luces LED', precio: 55 },
      { id: 'fondo-personalizado', nombre: 'Nombre en el fondo', precio: 75 }
    ]
  },
  {
    id: 'cumple-floral',
    titulo: 'Noche floral',
    categoria: 'Cumpleaños mujer',
    descripcion: 'Flores, iluminación y detalles en tonos suaves.',
    precio: 490,
    imagen: 'assets/cumpleanos/20250628_180625.jpg',
    alt: 'Escenario floral para cumpleaños con luces y silla principal',
    extras: [
      { id: 'mesa-dulces', nombre: 'Mesa de dulces', precio: 170 },
      { id: 'luces-led', nombre: 'Luces LED', precio: 55 },
      { id: 'fondo-personalizado', nombre: 'Fondo personalizado', precio: 85 }
    ]
  },
  ...FOTOS_CUMPLEANOS_MUJER.map((imagen, index) => {
    const numero = String(index + 3).padStart(2, '0');
    const esCumpleanos28 = index === FOTOS_CUMPLEANOS_MUJER.length - 1;
    return {
      id: `cumple-mujer-${numero}`,
      titulo: esCumpleanos28 ? 'Cumpleaños de 28 años' : `Diseño de cumpleaños ${numero}`,
      categoria: 'Cumpleaños mujer',
      descripcion: esCumpleanos28
        ? 'Decoración de 28 años con globos, iluminación y fondo personalizado.'
        : 'Montaje de cumpleaños con globos y detalles personalizados.',
      precio: 420,
      imagen: `assets/cumpleanos/${imagen}`,
      video: esCumpleanos28 ? 'assets/cumpleanos/video-cumpleanos-mujer-web.mp4' : undefined,
      alt: esCumpleanos28
        ? 'Decoración de cumpleaños de 28 años con globos e iluminación'
        : `Decoración de cumpleaños para mujer, diseño ${numero}`,
      extras: [
        { id: 'arco-globos', nombre: 'Arco de globos ampliado', precio: 140 },
        { id: 'luces-led', nombre: 'Luces LED', precio: 55 },
        { id: 'fondo-personalizado', nombre: 'Fondo personalizado', precio: 75 }
      ]
    };
  }),
  {
    id: 'quince-fantasia',
    titulo: 'Quinceañero de ensueño',
    categoria: '15 años',
    descripcion: 'Un escenario especial para celebrar una nueva etapa.',
    precio: 790,
    imagen: 'assets/quinceanos/quinceanero-ensueno.jpeg',
    alt: 'Decoración de quinceañero con flores, luces y silla de honor',
    extras: [
      { id: 'arco-globos', nombre: 'Arco de globos', precio: 180 },
      { id: 'luces-led', nombre: 'Iluminación LED', precio: 85 },
      { id: 'mesa-dulces', nombre: 'Mesa de dulces', precio: 210 }
    ]
  },
  {
    id: 'quince-elegante',
    titulo: 'Elegancia en rosa',
    categoria: '15 años',
    descripcion: 'Detalles luminosos y tonos delicados para tu gran noche.',
    precio: 720,
    imagen: 'assets/quinceanos/elegancia-rosa.jpeg',
    alt: 'Ambientación de quinceañero en tonos rosa y blanco',
    extras: [
      { id: 'fondo-personalizado', nombre: 'Fondo con nombre', precio: 95 },
      { id: 'luces-led', nombre: 'Luces LED', precio: 85 },
      { id: 'montaje', nombre: 'Traslado y montaje', precio: 0 }
    ]
  },
  ...FOTOS_QUINCEANOS.map((imagen, index) => {
    const numero = String(index + 3).padStart(2, '0');
    return {
      id: `quince-foto-${numero}`,
      titulo: `Diseño 15 años ${numero}`,
      categoria: '15 años',
      descripcion: 'Propuesta decorativa para quinceañero; consulta disponibilidad y personaliza los detalles.',
      precio: 790,
      imagen: `assets/quinceanos/${imagen}`,
      alt: `Decoración de quince años, diseño ${numero}`,
      extras: [
        { id: 'arco-globos', nombre: 'Arco de globos', precio: 180 },
        { id: 'luces-led', nombre: 'Iluminación LED', precio: 85 },
        { id: 'mesa-dulces', nombre: 'Mesa de dulces', precio: 210 }
      ]
    };
  }),
  {
    id: 'baby-dulce-espera',
    titulo: 'Dulce espera',
    categoria: 'Baby shower',
    descripcion: 'Montaje floral en tonos lila para recibir al bebé.',
    precio: 390,
    imagen: 'assets/baby-shower/20251102_143301.jpg',
    alt: 'Decoración de baby shower en tonos lila con globos y flores',
    extras: [
      { id: 'arco-globos', nombre: 'Arco de globos ampliado', precio: 125 },
      { id: 'mesa-dulces', nombre: 'Mesa de dulces', precio: 160 },
      { id: 'fondo-personalizado', nombre: 'Nombre del bebé', precio: 65 }
    ]
  },
  ...FOTOS_BAUTIZOS.map((foto) => ({
    id: foto.id,
    titulo: foto.titulo,
    categoria: 'Bautizos',
    descripcion: 'Montaje para bautizo con detalles personalizados y tonos suaves.',
    precio: 360,
    imagen: `assets/bautizos/${foto.archivo}`,
    alt: foto.alt,
    extras: [
      { id: 'mesa-dulces', nombre: 'Mesa de dulces', precio: 150 },
      { id: 'fondo-personalizado', nombre: 'Fondo con nombre', precio: 65 },
      { id: 'montaje', nombre: 'Traslado y montaje', precio: 0 }
    ]
  })),
  {
    id: 'genero-sorpresa',
    titulo: '¿Niña o niño?',
    categoria: 'Revelación de género',
    descripcion: 'Decoración con globos rosa y azul, mesa dulce y fondo personalizado.',
    precio: 410,
    imagen: 'assets/revelacion-genero/20250607_145650.jpg',
    alt: 'Decoración de revelación de género con globos rosa y azul',
    extras: [
      { id: 'arco-globos', nombre: 'Arco de globos', precio: 135 },
      { id: 'mesa-dulces', nombre: 'Mesa de dulces', precio: 160 },
      { id: 'luces-led', nombre: 'Luces LED', precio: 55 }
    ]
  },
  {
    id: 'corporativo-marca',
    titulo: 'Celebración de marca',
    categoria: 'Corporativos',
    descripcion: 'Un espacio memorable para presentar y celebrar tu marca.',
    precio: 540,
    imagen: 'assets/corporativos/celebracion-de-marca.jpg',
    alt: 'Ambientación corporativa con panel decorativo y pedestales',
    extras: [
      { id: 'fondo-personalizado', nombre: 'Fondo con identidad de marca', precio: 150 },
      { id: 'luces-led', nombre: 'Iluminación LED', precio: 80 },
      { id: 'montaje', nombre: 'Traslado y montaje', precio: 0 }
    ]
  },
  {
    id: 'corporativo-aniversario-azul',
    titulo: 'Aniversario azul y plata',
    categoria: 'Corporativos',
    descripcion: 'Montaje de aniversario con globos azules, plata y fondo personalizado.',
    precio: 540,
    imagen: 'assets/corporativos/aniversario-azul-plata.jpg',
    alt: 'Decoración corporativa azul y plata para aniversario',
    extras: [
      { id: 'fondo-personalizado', nombre: 'Fondo con identidad de marca', precio: 150 },
      { id: 'luces-led', nombre: 'Iluminación LED', precio: 80 },
      { id: 'montaje', nombre: 'Traslado y montaje', precio: 0 }
    ]
  },
  {
    id: 'corporativo-video',
    titulo: 'Celebración corporativa en video',
    categoria: 'Corporativos',
    descripcion: 'Video de inspiración para conocer los detalles de un montaje corporativo.',
    precio: 540,
    imagen: 'assets/corporativos/celebracion-de-marca.jpg',
    video: 'assets/corporativos/evento-corporativo.mp4',
    alt: 'Vista previa de una decoración corporativa con flores y panel',
    extras: [
      { id: 'fondo-personalizado', nombre: 'Fondo con identidad de marca', precio: 150 },
      { id: 'luces-led', nombre: 'Iluminación LED', precio: 80 },
      { id: 'montaje', nombre: 'Traslado y montaje', precio: 0 }
    ]
  },
  {
    id: 'hombre-celebracion',
    titulo: 'Celebración con estilo',
    categoria: 'Adulto hombre',
    descripcion: 'Una propuesta elegante para celebrar a tu manera.',
    precio: 390,
    imagen: 'assets/adulto-hombre/celebracion-con-estilo.jpg',
    alt: 'Decoración para cumpleaños de adulto',
    extras: [
      { id: 'arco-globos', nombre: 'Arco de globos', precio: 130 },
      { id: 'mesa-dulces', nombre: 'Mesa de dulces', precio: 160 },
      { id: 'fondo-personalizado', nombre: 'Fondo personalizado', precio: 75 }
    ]
  },
  ...FOTOS_ADULTO_HOMBRE.map((imagen, index) => {
    const numero = String(index + 2).padStart(2, '0');
    return {
      id: `adulto-hombre-foto-${numero}`,
      titulo: `Celebración adulto ${numero}`,
      categoria: 'Adulto hombre',
      descripcion: 'Propuesta de decoración para celebrar con estilo; consulta opciones y disponibilidad.',
      precio: 390,
      imagen: `assets/adulto-hombre/${imagen}`,
      alt: `Decoración para celebración de adulto, propuesta ${numero}`,
      extras: [
        { id: 'arco-globos', nombre: 'Arco de globos', precio: 130 },
        { id: 'mesa-dulces', nombre: 'Mesa de dulces', precio: 160 },
        { id: 'fondo-personalizado', nombre: 'Fondo personalizado', precio: 75 }
      ]
    };
  }),
  ...VIDEOS_ADULTO_HOMBRE.map((video) => ({
    id: video.id,
    titulo: video.titulo,
    categoria: 'Adulto hombre',
    descripcion: 'Video de inspiración para conocer los detalles de la decoración.',
    precio: 390,
    imagen: video.imagen,
    video: video.video,
    alt: video.alt,
    extras: [
      { id: 'arco-globos', nombre: 'Arco de globos', precio: 130 },
      { id: 'mesa-dulces', nombre: 'Mesa de dulces', precio: 160 },
      { id: 'fondo-personalizado', nombre: 'Fondo personalizado', precio: 75 }
    ]
  })),
  {
    id: '50-anos-dorado',
    titulo: 'Un brindis por los 50',
    categoria: '50 años',
    descripcion: 'Un montaje especial para celebrar una vida de historias.',
    precio: 520,
    imagen: 'assets/aniversarios/brindis-50.jpg',
    video: 'assets/aniversarios/50-anios-celebracion.mp4',
    alt: 'Decoración de aniversario de 50 años',
    extras: [
      { id: 'luces-led', nombre: 'Luces LED', precio: 65 },
      { id: 'mesa-dulces', nombre: 'Mesa de dulces', precio: 185 },
      { id: 'fondo-personalizado', nombre: 'Fondo con número', precio: 95 }
    ]
  },
  {
    id: 'infantil-color',
    titulo: 'Un mundo de color',
    categoria: 'Infantil',
    descripcion: 'Colores, globos y rincones para celebrar en grande.',
    precio: 380,
    imagen: 'assets/infantil/mundo-de-color.jpg',
    alt: 'Decoración infantil colorida con globos y panel',
    extras: [
      { id: 'arco-globos', nombre: 'Arco de globos ampliado', precio: 125 },
      { id: 'mesa-dulces', nombre: 'Mesa de dulces', precio: 170 },
      { id: 'fondo-personalizado', nombre: 'Fondo temático', precio: 85 }
    ]
  },
  ...FOTOS_INFANTILES.map((imagen, index) => {
    const numero = String(index + 2).padStart(2, '0');
    return {
      id: `infantil-${numero}`,
      titulo: `Celebración infantil ${numero}`,
      categoria: 'Infantil',
      descripcion: 'Montaje infantil con globos, fondo temático y detalles personalizados.',
      precio: 380,
      imagen: `assets/infantil/${imagen}`,
      alt: `Decoración infantil colorida, propuesta ${numero}`,
      extras: [
        { id: 'arco-globos', nombre: 'Arco de globos ampliado', precio: 125 },
        { id: 'mesa-dulces', nombre: 'Mesa de dulces', precio: 170 },
        { id: 'fondo-personalizado', nombre: 'Fondo temático', precio: 85 }
      ]
    };
  }),
  {
    id: 'toldo-feria',
    titulo: 'Toldo para feria escolar',
    categoria: 'Toldos',
    descripcion: 'Toldo amplio con fondo institucional y mesas laterales.',
    precio: 450,
    imagen: 'assets/toldos/20250828_022113.jpg',
    alt: 'Toldo blanco y rojo con fondo institucional para feria escolar',
    extras: [
      { id: 'luces-led', nombre: 'Luces ambientales', precio: 100 },
      { id: 'montaje', nombre: 'Traslado y montaje', precio: 0 },
      { id: 'mesa-dulces', nombre: 'Mesa de dulces', precio: 170 }
    ]
  },
  {
    id: 'toldo-azul-intenso',
    titulo: 'Toldo azul intensivo',
    categoria: 'Toldos',
    descripcion: 'Montaje exterior con toldo azul, cortinas blancas y sillas.',
    precio: 450,
    imagen: 'assets/toldos/20250907_111326.jpg',
    alt: 'Toldo azul intenso con cortinas blancas y mesas laterales',
    extras: [
      { id: 'luces-led', nombre: 'Luces ambientales', precio: 100 },
      { id: 'montaje', nombre: 'Traslado y montaje', precio: 0 },
      { id: 'mesa-dulces', nombre: 'Mesa de dulces', precio: 170 }
    ]
  },
  {
    id: 'toldo-patio-azul',
    titulo: 'Toldo para patio escolar',
    categoria: 'Toldos',
    descripcion: 'Cobertura amplia con toldo azul y cortinas para eventos al aire libre.',
    precio: 450,
    imagen: 'assets/toldos/20250912_124919.jpg',
    alt: 'Toldo azul instalado en patio escolar',
    extras: [
      { id: 'luces-led', nombre: 'Luces ambientales', precio: 100 },
      { id: 'montaje', nombre: 'Traslado y montaje', precio: 0 },
      { id: 'mesa-dulces', nombre: 'Mesa de dulces', precio: 170 }
    ]
  },
  {
    id: 'toldo-celeste-exterior',
    titulo: 'Toldo celeste exterior',
    categoria: 'Toldos',
    descripcion: 'Montaje amplio con toldo celeste, cortinas y fondo institucional.',
    precio: 450,
    imagen: 'assets/toldos/20251024_020906.jpg',
    alt: 'Toldo celeste exterior con cortinas y fondo institucional',
    extras: [
      { id: 'luces-led', nombre: 'Luces ambientales', precio: 100 },
      { id: 'montaje', nombre: 'Traslado y montaje', precio: 0 },
      { id: 'mesa-dulces', nombre: 'Mesa de dulces', precio: 170 }
    ]
  },
  {
    id: 'promo-azul-hikari',
    titulo: 'Promoción azul Hikari',
    categoria: 'Promociones',
    descripcion: 'Montaje escolar con fondo azul, graduados y detalles personalizados.',
    precio: 320,
    imagen: 'assets/promociones/20251210_115249.jpg',
    alt: 'Decoración de promoción azul con graduados y fondo personalizado',
    extras: [
      { id: 'arco-globos', nombre: 'Arco de globos', precio: 120 },
      { id: 'fondo-personalizado', nombre: 'Fondo con nombre', precio: 65 },
      { id: 'luces-led', nombre: 'Luces LED', precio: 50 }
    ]
  },
  {
    id: 'promo-graduacion-2025',
    titulo: 'Graduación 2025',
    categoria: 'Promociones',
    descripcion: 'Escenario elegante con números, sillas y fondo de promoción.',
    precio: 420,
    imagen: 'assets/promociones/FB_IMG_1762361137463.jpg',
    alt: 'Decoración de graduación con números 2025 y sillas reales',
    extras: [
      { id: 'arco-globos', nombre: 'Arco de globos', precio: 120 },
      { id: 'fondo-personalizado', nombre: 'Fondo con nombre', precio: 65 },
      { id: 'luces-led', nombre: 'Luces LED', precio: 50 }
    ]
  },
  {
    id: 'promo-graduados-dorados',
    titulo: 'Promoción con graduados',
    categoria: 'Promociones',
    descripcion: 'Decoración dorada y burgundy con personajes de graduación.',
    precio: 390,
    imagen: 'assets/promociones/20251216_172510.jpg',
    alt: 'Montaje de promoción con personajes de graduación y tonos dorados',
    extras: [
      { id: 'arco-globos', nombre: 'Arco de globos', precio: 120 },
      { id: 'fondo-personalizado', nombre: 'Fondo con nombre', precio: 65 },
      { id: 'luces-led', nombre: 'Luces LED', precio: 50 }
    ]
  },
  {
    id: 'promo-dlirios',
    titulo: 'Promoción D\'Lirios',
    categoria: 'Promociones',
    descripcion: 'Montaje temático con nombre del colegio y decoración completa.',
    precio: 380,
    imagen: 'assets/promociones/FB_IMG_1763608901285.jpg',
    alt: 'Decoración de promoción D Lirios con personajes y fondo temático',
    extras: [
      { id: 'arco-globos', nombre: 'Arco de globos', precio: 120 },
      { id: 'fondo-personalizado', nombre: 'Fondo con nombre', precio: 65 },
      { id: 'luces-led', nombre: 'Luces LED', precio: 50 }
    ]
  }
];

const state = { category: 'Todos', search: '', quote: [] };
const productGrid = document.querySelector('#product-grid');
const filterContainer = document.querySelector('#category-filters');
const quotePanel = document.querySelector('#cotizador');
const quoteItems = document.querySelector('#quote-items');
const quoteEmpty = document.querySelector('#quote-empty');
const quoteForm = document.querySelector('#quote-form');
const imageDialog = document.querySelector('#image-dialog');
const toast = document.querySelector('#toast');
let toastTimer;

function formatPrice(amount) {
  return `${CURRENCY} ${new Intl.NumberFormat('es-PE', { maximumFractionDigits: 0 }).format(amount)}`;
}

function renderFilters() {
  const categories = ['Todos', ...new Set(CATALOGO.map((item) => item.categoria))];
  filterContainer.innerHTML = categories.map((category) => `
    <button class="filter-chip" type="button" data-category="${category}" aria-pressed="${state.category === category}">${category}</button>
  `).join('');
}

function renderCatalog() {
  const normalizedSearch = state.search.trim().toLocaleLowerCase('es');
  const visibleItems = CATALOGO.filter((item) => {
    const matchesCategory = state.category === 'Todos' || item.categoria === state.category;
    const searchable = `${item.titulo} ${item.categoria} ${item.descripcion}`.toLocaleLowerCase('es');
    return matchesCategory && searchable.includes(normalizedSearch);
  });

  document.querySelector('#catalog-status').textContent = `${visibleItems.length} ${visibleItems.length === 1 ? 'diseño' : 'diseños'} para inspirarte`;
  productGrid.innerHTML = visibleItems.length ? visibleItems.map((item, index) => `
    <article class="product-card" style="animation-delay:${Math.min(index * 35, 210)}ms">
      <button class="product-photo" type="button" data-view="${item.id}" aria-label="${item.video ? 'Reproducir video y ver' : 'Ver foto ampliada'}: ${item.titulo}">
        <img src="${item.imagen}" alt="${item.alt}" loading="lazy" decoding="async">
        ${item.video ? '<span class="video-badge" aria-hidden="true">▶ Video disponible</span>' : ''}
        <span class="photo-expand" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M9 4H4v5M15 4h5v5M4 15v5h5m11-5v5h-5M4 9l6-6m10 6-6-6M4 15l6 6m10-6-6 6"/></svg></span>
      </button>
      <div class="product-info">
        <span class="product-category">${item.categoria}</span>
        <h3 class="product-title" title="${item.titulo}">${item.titulo}</h3>
        <p class="product-description">${item.descripcion}</p>
        <div class="product-bottom">
          <span class="product-price"><small>Desde</small>${formatPrice(item.precio)}</span>
          <button class="add-product" type="button" data-add="${item.id}"><span aria-hidden="true">＋</span> Agregar</button>
        </div>
      </div>
    </article>
  `).join('') : '<p class="no-results">No encontramos decoraciones con esa búsqueda. Prueba otra palabra o categoría.</p>';
}

function findQuoteItem(id) {
  return state.quote.find((entry) => entry.id === id);
}

function getItemExtrasTotal(item, selectedExtraIds) {
  return item.extras
    .filter((extra) => selectedExtraIds.includes(extra.id))
    .reduce((sum, extra) => sum + extra.precio, 0);
}

function getQuoteTotal() {
  return state.quote.reduce((total, entry) => {
    const item = CATALOGO.find((product) => product.id === entry.id);
    if (!item) return total;
    return total + (item.precio + getItemExtrasTotal(item, entry.extras)) * entry.cantidad;
  }, 0);
}

function renderQuote() {
  quoteItems.innerHTML = state.quote.map((entry) => {
    const item = CATALOGO.find((product) => product.id === entry.id);
    if (!item) return '';
    const extrasTotal = getItemExtrasTotal(item, entry.extras);
    const lineTotal = (item.precio + extrasTotal) * entry.cantidad;
    const extras = item.extras.map((extra) => `
      <label class="item-extra">
        <input type="checkbox" data-extra="${extra.id}" data-product="${item.id}" ${entry.extras.includes(extra.id) ? 'checked' : ''}>
        <span>${extra.nombre}</span>
        <b>${extra.precio > 0 ? `+ ${formatPrice(extra.precio)}` : 'Por coordinar'}</b>
      </label>
    `).join('');
    return `
      <article class="quote-item">
        <div class="quote-item-top">
          <div><h3 class="quote-item-title">${item.titulo}</h3><span class="quote-item-price">Base ${formatPrice(item.precio)}</span></div>
          <button class="remove-item" type="button" data-remove="${item.id}" aria-label="Quitar ${item.titulo}">×</button>
        </div>
        <div class="quote-item-controls">
          <div class="quantity-control" aria-label="Cantidad de ${item.titulo}">
            <button type="button" data-quantity="-1" data-product="${item.id}" aria-label="Reducir cantidad">−</button>
            <span>${entry.cantidad}</span>
            <button type="button" data-quantity="1" data-product="${item.id}" aria-label="Aumentar cantidad">＋</button>
          </div>
          <span class="item-subtotal">${formatPrice(lineTotal)}</span>
        </div>
        <div class="item-extras">${extras}</div>
      </article>
    `;
  }).join('');

  quoteEmpty.hidden = state.quote.length > 0;
  document.querySelector('#quote-count').textContent = state.quote.length;
  document.querySelector('#mobile-quote-count').textContent = state.quote.length;
  document.querySelector('#quote-total').textContent = formatPrice(getQuoteTotal());
  document.querySelector('#mobile-quote-total').textContent = formatPrice(getQuoteTotal());
  productGrid.querySelectorAll('[data-add]').forEach((button) => {
    const isAdded = Boolean(findQuoteItem(button.dataset.add));
    button.classList.toggle('is-added', isAdded);
    button.innerHTML = isAdded ? '<span aria-hidden="true">✓</span> Agregado' : '<span aria-hidden="true">＋</span> Agregar';
  });
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add('is-visible');
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => toast.classList.remove('is-visible'), 2600);
}

function addToQuote(id) {
  const current = findQuoteItem(id);
  if (current) {
    showToast('Esta decoración ya está en tu cotización. Puedes ajustar su cantidad.');
    return;
  }
  state.quote.push({ id, cantidad: 1, extras: [] });
  renderQuote();
  showToast('Decoración agregada a tu cotización.');
}

function openQuote() {
  quotePanel.classList.add('is-open');
  document.querySelector('#drawer-backdrop').classList.add('is-visible');
  document.querySelector('#mobile-quote-button').setAttribute('aria-expanded', 'true');
  document.body.classList.add('drawer-open');
}

function closeQuote() {
  quotePanel.classList.remove('is-open');
  document.querySelector('#drawer-backdrop').classList.remove('is-visible');
  document.querySelector('#mobile-quote-button').setAttribute('aria-expanded', 'false');
  document.body.classList.remove('drawer-open');
}

function openImage(id) {
  const item = CATALOGO.find((product) => product.id === id);
  if (!item) return;
  const dialogImage = document.querySelector('#dialog-image');
  const dialogVideo = document.querySelector('#dialog-video');
  imageDialog.classList.toggle('has-video', Boolean(item.video));
  dialogImage.hidden = false;
  dialogVideo.hidden = !item.video;
  dialogImage.src = item.imagen;
  dialogImage.alt = item.alt;
  dialogVideo.pause();
  if (item.video) {
    dialogVideo.src = item.video;
    dialogVideo.poster = item.imagen;
  } else {
    dialogVideo.removeAttribute('src');
    dialogVideo.removeAttribute('poster');
    dialogVideo.load();
  }
  document.querySelector('#dialog-title').textContent = item.titulo;
  document.querySelector('#dialog-category').textContent = item.categoria;
  imageDialog.showModal();
}

function sendWhatsAppQuote(event) {
  event.preventDefault();
  const date = document.querySelector('#event-date').value;
  const place = document.querySelector('#event-place').value.trim();
  const error = document.querySelector('#form-error');
  error.textContent = '';

  if (state.quote.length === 0) {
    error.textContent = 'Agrega al menos una decoración a tu cotización.';
    return;
  }
  if (!date) {
    error.textContent = 'Indica la fecha de tu evento para continuar.';
    document.querySelector('#event-date').focus();
    return;
  }
  if (!place) {
    error.textContent = 'Indica el lugar o distrito de tu evento.';
    document.querySelector('#event-place').focus();
    return;
  }

  const name = document.querySelector('#client-name').value.trim() || 'Aún no indicado';
  const eventType = document.querySelector('#event-type').value || 'Por definir';
  const guests = document.querySelector('#guest-count').value || 'Por confirmar';
  const formattedDate = new Intl.DateTimeFormat('es-PE', { dateStyle: 'long', timeZone: 'UTC' }).format(new Date(`${date}T12:00:00Z`));
  const lines = state.quote.map((entry) => {
    const item = CATALOGO.find((product) => product.id === entry.id);
    const selectedExtras = item.extras.filter((extra) => entry.extras.includes(extra.id));
    const details = selectedExtras.length ? `\n   Extras: ${selectedExtras.map((extra) => extra.precio ? `${extra.nombre} (${formatPrice(extra.precio)})` : `${extra.nombre} (por coordinar)`).join(', ')}` : '';
    return `• ${item.titulo} x${entry.cantidad} — ${formatPrice((item.precio + getItemExtrasTotal(item, entry.extras)) * entry.cantidad)}${details}`;
  });
  const message = [
    '¡Hola, D\'Lirios! Quisiera consultar disponibilidad y confirmar esta cotización:',
    '',
    `Nombre: ${name}`,
    `Tipo de evento: ${eventType}`,
    `Fecha: ${formattedDate}`,
    `Lugar / distrito: ${place}`,
    `Invitados aproximados: ${guests}`,
    '',
    'Decoraciones y extras:',
    ...lines,
    '',
    `Monto estimado: ${formatPrice(getQuoteTotal())}`,
    '',
    'Entiendo que es un monto referencial y que traslado, montaje y flores naturales especiales se confirman según lugar y disponibilidad.'
  ].join('\n');

  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer');
}

filterContainer.addEventListener('click', (event) => {
  const button = event.target.closest('[data-category]');
  if (!button) return;
  state.category = button.dataset.category;
  renderFilters();
  renderCatalog();
});

productGrid.addEventListener('click', (event) => {
  const addButton = event.target.closest('[data-add]');
  const viewButton = event.target.closest('[data-view]');
  if (addButton) addToQuote(addButton.dataset.add);
  if (viewButton) openImage(viewButton.dataset.view);
});

quoteItems.addEventListener('click', (event) => {
  const removeButton = event.target.closest('[data-remove]');
  const quantityButton = event.target.closest('[data-quantity]');
  if (removeButton) state.quote = state.quote.filter((entry) => entry.id !== removeButton.dataset.remove);
  if (quantityButton) {
    const entry = findQuoteItem(quantityButton.dataset.product);
    if (entry) entry.cantidad = Math.max(1, entry.cantidad + Number(quantityButton.dataset.quantity));
  }
  if (removeButton || quantityButton) renderQuote();
});

quoteItems.addEventListener('change', (event) => {
  const checkbox = event.target.closest('[data-extra]');
  if (!checkbox) return;
  const entry = findQuoteItem(checkbox.dataset.product);
  if (!entry) return;
  entry.extras = checkbox.checked
    ? [...entry.extras, checkbox.dataset.extra]
    : entry.extras.filter((id) => id !== checkbox.dataset.extra);
  renderQuote();
});

document.querySelector('#search-input').addEventListener('input', (event) => {
  state.search = event.target.value;
  renderCatalog();
  renderQuote();
});
document.querySelector('#mobile-quote-button').addEventListener('click', openQuote);
document.querySelector('#quote-close').addEventListener('click', closeQuote);
document.querySelector('#drawer-backdrop').addEventListener('click', closeQuote);
document.querySelector('#dialog-close').addEventListener('click', () => imageDialog.close());
imageDialog.addEventListener('close', () => {
  const dialogVideo = document.querySelector('#dialog-video');
  dialogVideo.pause();
  dialogVideo.removeAttribute('src');
  dialogVideo.load();
});
imageDialog.addEventListener('click', (event) => {
  if (event.target === imageDialog) imageDialog.close();
});
const preventMediaDownloadGestures = (event) => {
  if (event.target instanceof Element && event.target.closest('img, video')) event.preventDefault();
};
document.addEventListener('contextmenu', preventMediaDownloadGestures);
document.addEventListener('dragstart', preventMediaDownloadGestures);
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') {
    closeQuote();
    if (imageDialog.open) imageDialog.close();
  }
});
quoteForm.addEventListener('submit', sendWhatsAppQuote);

const today = new Date();
document.querySelector('#event-date').min = [today.getFullYear(), String(today.getMonth() + 1).padStart(2, '0'), String(today.getDate()).padStart(2, '0')].join('-');
document.querySelector('#current-year').textContent = new Date().getFullYear();
renderFilters();
renderCatalog();
renderQuote();
