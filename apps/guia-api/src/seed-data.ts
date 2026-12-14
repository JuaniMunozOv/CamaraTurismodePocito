export const SECTION_SLUGS = [
  'actividades',
  'historicos',
  'comer',
  'faq',
  'alojarte',
  'vino',
  'olivo',
] as const;

export type SectionSlug = (typeof SECTION_SLUGS)[number];

export const HOURS_REQUIRED = new Set<SectionSlug>(['comer', 'alojarte']);

export const SECTIONS: {
  slug: SectionSlug;
  title: string;
  description: string;
  icon: string;
  sort_order: number;
}[] = [
  {
    slug: 'actividades',
    title: 'Actividades al aire libre',
    description:
      'Vuelo, paracaidismo y el paisaje de precordillera. Los horarios de cada prestador pueden cambiar: confirmalos antes de ir.',
    icon: 'trees',
    sort_order: 0,
  },
  {
    slug: 'historicos',
    title: 'Puntos históricos y culturales',
    description:
      'La villa cabecera y el paisaje de La Rinconada, al pie de la Sierra Chica de Zonda.',
    icon: 'landmark',
    sort_order: 1,
  },
  {
    slug: 'comer',
    title: 'Dónde comer',
    description:
      'Restaurantes, casas de té, cafeterías y heladerías. Cada ficha muestra el horario cargado por la Cámara.',
    icon: 'utensils',
    sort_order: 2,
  },
  {
    slug: 'faq',
    title: 'Preguntas frecuentes',
    description: 'Respuestas cortas para planificar la visita a Pocito.',
    icon: 'help',
    sort_order: 3,
  },
  {
    slug: 'alojarte',
    title: 'Dónde alojarte',
    description:
      'Cabañas, fincas y apart hotel entre viñas y olivos. El horario de cada ficha es el de atención o check-in informado por el lugar.',
    icon: 'bed',
    sort_order: 4,
  },
  {
    slug: 'vino',
    title: 'Ruta del vino',
    description:
      'Bodegas y champañeras del departamento. Conviene reservar la visita. Más información en [turismopocito.com](https://turismopocito.com).',
    icon: 'wine',
    sort_order: 5,
  },
  {
    slug: 'olivo',
    title: 'Ruta del olivo',
    description:
      'Aceiteras, olivares y degustaciones. Más información en [turismopocito.com](https://turismopocito.com).',
    icon: 'leaf',
    sort_order: 6,
  },
];

export const DEFAULT_CONFIG: Record<string, string> = {
  brand_name: 'Cámara de Turismo de Pocito',
  welcome_kicker: 'San Juan',
  welcome_title: 'Descubrí Pocito',
  welcome_text:
    'Una guía breve para recorrer viñas, olivos, sabores y lugares del departamento. Compartila por WhatsApp o con un código QR.',
  hub_kicker: 'Guía de Pocito',
  hub_title: 'Todo lo que debés saber',
  hub_text: 'Tocá un ícono para ver recomendaciones, horarios y cómo llegar.',
  origin_name: 'Plaza Libertad, Villa Aberastain',
  origin_address: 'Plaza Libertad, Villa Aberastain, Pocito, San Juan',
  origin_lat: '-31.6584155',
  origin_lng: '-68.5789342',
  origin_maps_query: 'Plaza Libertad, Villa Aberastain, Pocito, San Juan, Argentina',
  site_url: 'https://turismopocito.com',
  instagram_url: 'https://www.instagram.com/camaradeturismopocito/',
  access_token: '',
};

export interface SeedItem {
  id: string;
  section_slug: SectionSlug;
  titulo: string;
  descripcion: string;
  imagen_url?: string;
  link_url?: string;
  lat?: number;
  lng?: number;
  direccion?: string;
  telefono?: string;
  notas?: string;
  horario?: string;
  recomendado?: boolean;
  sort_order: number;
}

const A_CONFIRMAR = 'A confirmar con el local';

export const ITEMS: SeedItem[] = [
  {
    id: 'aeroclub',
    section_slug: 'actividades',
    titulo: 'Aeroclub San Juan',
    descripcion:
      'Actividades aeronáuticas, aeromodelismo, vuelo a vela, paracaidismo y vuelo a motor. Hay escuela por cada disciplina.',
    imagen_url: 'https://pocito.gob.ar/images/turismo/aviacion_civil_1280.jpg',
    link_url: 'https://www.instagram.com/aeroclubsanjuan/',
    lat: -31.61,
    lng: -68.54701,
    telefono: '2644240219',
    sort_order: 0,
    recomendado: true,
  },
  {
    id: 'plaza-libertad',
    section_slug: 'historicos',
    titulo: 'Plaza Libertad',
    descripcion:
      'Corazón de Villa Aberastain, villa cabecera de Pocito. Punto de referencia de esta guía para calcular distancias y armar el recorrido.',
    lat: -31.6584155,
    lng: -68.5789342,
    direccion: 'Plaza Libertad, Villa Aberastain, Pocito',
    sort_order: 0,
    recomendado: true,
  },
  {
    id: 'la-rinconada',
    section_slug: 'historicos',
    titulo: 'La Rinconada',
    descripcion:
      'Paraje de Pocito en la ladera de la Sierra Chica de Zonda. Paisaje de precordillera, viñas antiguas y bodegas de partida limitada. La ubicación del mapa es aproximada: ajustala desde el panel si hace falta.',
    link_url: 'https://turismopocito.com',
    lat: -31.648,
    lng: -68.575,
    notas: 'Ubicación aproximada del paraje.',
    sort_order: 1,
  },
  {
    id: 'la-14',
    section_slug: 'comer',
    titulo: 'La 14 Gourmet',
    descripcion:
      'La primera casa del té de la Ruta del Olivo. Té en hebras, pastelería artesanal a base de aceite de oliva, desayunos, meriendas y brunch.',
    imagen_url:
      'https://lh3.googleusercontent.com/p/AF1QipNpirHfxq4k4kjApxk5Jej36IVuxufmD1qsXq0=s1360-w1360-h1020',
    link_url: 'https://www.instagram.com/la14gourmet/',
    lat: -31.6905886,
    lng: -68.5859846,
    telefono: '2644624777',
    horario: A_CONFIRMAR,
    recomendado: true,
    sort_order: 0,
  },
  {
    id: 'la-trama',
    section_slug: 'comer',
    titulo: 'La Trama',
    descripcion:
      'Café, heladería y confitería frente a Plaza Libertad. Consumo en el lugar y para llevar.',
    imagen_url:
      'https://lh3.googleusercontent.com/p/AF1QipMXKkqzfbKskWWWS3s-VX0LUuwBHcOG5YFBZEnJ=s1360-w1360-h1020',
    link_url: 'https://www.instagram.com/latramaespacio/',
    lat: -31.6584155,
    lng: -68.5789342,
    direccion: 'Frente a Plaza Libertad, Villa Aberastain',
    telefono: '2646716329',
    horario: 'Lunes a domingo, horario a confirmar',
    sort_order: 1,
  },
  {
    id: 'tierras-negras',
    section_slug: 'comer',
    titulo: 'Tierras Negras',
    descripcion: 'Eventos y resto en Calle 11, a metros de Ruta 40.',
    imagen_url:
      'https://cf.bstatic.com/xdata/images/hotel/max1024x768/842222081.jpg?k=835aea1dfb057780dc363d3c4667f7425f9750d05796cadd591f49a7fb7cdde2&o=',
    link_url: 'https://www.instagram.com/tneventosyresto/',
    lat: -31.6648729,
    lng: -68.5404433,
    direccion: 'Calle 11, a metros de Ruta 40, Pocito',
    telefono: '+54 9 264 5656584',
    horario: 'Vie 21:00–02:30 · Sáb 13:00–17:00 y 21:30–03:00 · Dom 13:00–17:00',
    sort_order: 2,
  },
  {
    id: 'don-elias',
    section_slug: 'alojarte',
    titulo: 'Finca Don Elías — Casas de Campo',
    descripcion: 'Alojamiento en casas de campo sobre la Ruta 40.',
    imagen_url:
      'https://lh3.googleusercontent.com/p/AF1QipOonY0eKE_bi4ZnOdIvUT5o_ovOZPhWZiUWKMxj=s1360-w1360-h1020',
    link_url: 'http://fincadonelias.com',
    lat: -31.7231445,
    lng: -68.5604074,
    direccion: 'Ruta 40, Pocito',
    telefono: '2644418500',
    horario: A_CONFIRMAR,
    recomendado: true,
    sort_order: 0,
  },
  {
    id: 'cabanas-olga',
    section_slug: 'alojarte',
    titulo: 'Cabañas de Olga',
    descripcion: 'Alojamiento en cabañas.',
    imagen_url:
      'https://lh3.googleusercontent.com/p/AF1QipOlq5na6iahYT5LApb8h4qFkB5DA8HljX2EZwEu=s1360-w1360-h1020',
    link_url: 'https://www.instagram.com/cabanasdeolga/',
    lat: -31.6367047,
    lng: -68.5355302,
    telefono: '2645271477',
    horario: A_CONFIRMAR,
    sort_order: 1,
  },
  {
    id: 'olivos-del-sol',
    section_slug: 'alojarte',
    titulo: 'Olivos del Sol — Cabañas y Apart Hotel',
    descripcion: 'Alojamiento en cabañas y apart hotel.',
    imagen_url:
      'https://lh3.googleusercontent.com/p/AF1QipPQCXuyjBajvVYJ_8C77RX7vvPJgmst0962PVkS=s1360-w1360-h1020',
    link_url: 'https://www.instagram.com/hotel_olivosdelsol/',
    lat: -31.6354047,
    lng: -68.5350302,
    telefono: '264444000',
    horario: A_CONFIRMAR,
    sort_order: 2,
  },
  {
    id: 'el-rosario',
    section_slug: 'alojarte',
    titulo: 'El Rosario',
    descripcion:
      'Departamento familiar para turistas. Equipado para 3 personas, Wi-Fi, TV, cochera, ropa de cama y cocina.',
    imagen_url: 'https://cf.bstatic.com/xdata/images/hotel/max1024x768/449148580.jpg?k=862669a6d2',
    link_url: 'https://www.instagram.com/elrosario.hospedaje/',
    lat: -31.6898651,
    lng: -68.5906105,
    telefono: '2644773612',
    horario: A_CONFIRMAR,
    sort_order: 3,
  },
  {
    id: 'segisa-alojamiento',
    section_slug: 'alojarte',
    titulo: 'Viñas de Segisa — Cabañas',
    descripcion: 'Cabañas en la bodega. También ofrecen visitas guiadas y degustaciones.',
    imagen_url:
      'https://lh3.googleusercontent.com/p/AF1QipMK_SUe4Ri3ufsb_c9JU7I-PGpxIAEMPJJejA9A=s1360-w1360-h1020',
    link_url: 'http://saxsegisa.com.ar',
    lat: -31.701604,
    lng: -68.5901271,
    telefono: '2644578366',
    horario: A_CONFIRMAR,
    sort_order: 4,
  },
  {
    id: 'quinta-pintada',
    section_slug: 'alojarte',
    titulo: 'Quinta La Pintada',
    descripcion: 'Alojamiento en quinta.',
    imagen_url:
      'https://lh3.googleusercontent.com/p/AF1QipNyYg1Bt5l9ayD8Y9NVxjmLZFHXq1qbrEZGRP9O=s1360-w1360-h1020',
    link_url: 'https://www.instagram.com/quintalapintada/',
    lat: -31.6859466,
    lng: -68.5662414,
    telefono: '2644145701',
    horario: A_CONFIRMAR,
    sort_order: 5,
  },
  {
    id: 'casonas-cerro',
    section_slug: 'alojarte',
    titulo: 'Casonas del Cerro',
    descripcion: 'Alojamiento en casonas.',
    imagen_url:
      'https://lh3.googleusercontent.com/p/AF1QipMlsDGX5CShZCFmwYWPMAbp2OJWfQndFwpWfQH8=s1360-w1360-h1020',
    link_url: 'http://casonasdelcerro.com.ar',
    lat: -31.6476277,
    lng: -68.6100204,
    telefono: '2645041720',
    horario: A_CONFIRMAR,
    sort_order: 6,
  },
  {
    id: 'tutuna-alojamiento',
    section_slug: 'alojarte',
    titulo: 'Finca Tutuna',
    descripcion:
      'Emprendimiento agroecológico. También se visita en la Ruta del Olivo: olivares, molino y degustación.',
    imagen_url:
      'https://lh3.googleusercontent.com/p/AF1QipM7YaFmnZwMqus8orTi98mttQw21for3NAfhbCZ=s1360-w1360-h1020',
    link_url: 'https://www.instagram.com/tutuna_san_juan/',
    lat: -31.6933871,
    lng: -68.5693175,
    telefono: '2644070766',
    horario: A_CONFIRMAR,
    sort_order: 7,
  },
  {
    id: 'la-colito',
    section_slug: 'alojarte',
    titulo: 'Finca La Colito',
    descripcion:
      'Sobre la Ruta 40: cabañas entre naturaleza y tranquilidad, con vista al paisaje de Pocito.',
    imagen_url: 'https://i.postimg.cc/pdj7W7MT/Finca-La-Colito.jpg',
    link_url: 'https://www.instagram.com/finca.lacolito/',
    lat: -31.6839855,
    lng: -68.5479364,
    telefono: '2645118965',
    horario: A_CONFIRMAR,
    sort_order: 8,
  },
  {
    id: 'tierras-negras-alojamiento',
    section_slug: 'alojarte',
    titulo: 'Tierras Negras Alojamientos',
    descripcion:
      'Apartamentos con cocina, Wi-Fi y estacionamiento, en entorno de club de campo con vista a la montaña.',
    imagen_url:
      'https://cf.bstatic.com/xdata/images/hotel/max1024x768/842222081.jpg?k=835aea1dfb057780dc363d3c4667f7425f9750d05796cadd591f49a7fb7cdde2&o=',
    link_url: 'https://www.instagram.com/tneventosyresto/',
    lat: -31.665046,
    lng: -68.537905,
    direccion: 'Calle 11, a metros de Ruta 40, Pocito',
    telefono: '+54 9 264 5656584',
    horario: A_CONFIRMAR,
    sort_order: 9,
  },
  {
    id: 'fabril-alto-verde',
    section_slug: 'vino',
    titulo: 'Bodega Fabril Alto Verde',
    descripcion:
      'Bodega orgánica familiar de vinos y espumantes. Visitas guiadas, degustaciones con maridajes, sala de vinos y Pasaporte Ruta 40.',
    imagen_url:
      'https://lh3.googleusercontent.com/p/AF1QipN_UN6cTV9HIOxi6brK1OzvT1_BXW5K3k-L1qAE=s1360-w1360-h1020',
    link_url: 'https://www.fabrilaltoverde.com.ar/turismo-3/',
    lat: -31.6909003,
    lng: -68.5498987,
    telefono: '2644697839',
    recomendado: true,
    sort_order: 0,
  },
  {
    id: 'miguel-mas',
    section_slug: 'vino',
    titulo: 'Champañera Miguel Mas',
    descripcion:
      'Champagne y vinos espumantes de alta gama. Visitas guiadas y degustaciones.',
    imagen_url:
      'https://lh3.googleusercontent.com/p/AF1QipNKz3IDFx5VHu5-95HduindegvZDVv2-R339jf0=s1360-w1360-h1020',
    link_url: 'https://miguelmas.com.ar/',
    lat: -31.6643529,
    lng: -68.5357054,
    telefono: '2646604901',
    sort_order: 1,
  },
  {
    id: 'segisa-bodega',
    section_slug: 'vino',
    titulo: 'Viñas de Segisa',
    descripcion: 'Bodega con visitas guiadas y degustaciones. También tiene cabañas.',
    imagen_url:
      'https://lh3.googleusercontent.com/p/AF1QipNJm0hsG_hkGSIvO33KmY-i8BPiR8eiKQGO80Yf=s1360-w1360-h1020',
    link_url: 'http://saxsegisa.com.ar',
    lat: -31.701604,
    lng: -68.5901271,
    telefono: '2644578366',
    sort_order: 2,
  },
  {
    id: 'finca-camunas',
    section_slug: 'vino',
    titulo: 'Finca Camuñas',
    descripcion:
      'Antigua bodega con más de 100 años en La Rinconada. Vinos y espumantes de partidas limitadas. Antes conocida como Bodega Las Marianas.',
    link_url: 'https://turismopocito.com',
    lat: -31.6525,
    lng: -68.572,
    telefono: '2645669061',
    sort_order: 3,
  },
  {
    id: 'la-pocitana',
    section_slug: 'olivo',
    titulo: 'La Pocitana',
    descripcion:
      'Visitas guiadas entre olivos con degustación de aceite y aceitunas, cata y triciclos accesibles. Primera empresa accesible rural certificada de San Juan.',
    imagen_url: 'https://lapocitana.ar/wp-content/uploads/2021/12/Aceites.png',
    link_url: 'https://lapocitana.ar/',
    lat: -31.6903003,
    lng: -68.548978,
    recomendado: true,
    sort_order: 0,
  },
  {
    id: 'tutuna-aceitera',
    section_slug: 'olivo',
    titulo: 'Finca Tutuna',
    descripcion:
      'Visitas por olivares centenarios, molino aceitero y degustación de varietales. Emprendimiento agroecológico.',
    imagen_url:
      'https://lh3.googleusercontent.com/p/AF1QipNCRLKiUgpu0RdVzuPyPZThap6r-APPMrTmr6sG=s1360-w1360-h1020',
    link_url: 'https://www.instagram.com/tutuna_san_juan/',
    lat: -31.6933871,
    lng: -68.5693175,
    telefono: '2644070766',
    sort_order: 1,
  },
  {
    id: 'seis-marias',
    section_slug: 'olivo',
    titulo: 'Seis Marías Olivícola',
    descripcion: 'Aceite de oliva de alta calidad, con visitas guiadas y degustaciones.',
    imagen_url: 'https://seismarias.com.ar/wp-content/themes/wp-seismarias/_img/_productos/apulia.jpg',
    link_url: 'https://seismarias.com.ar/',
    lat: -31.8065694,
    lng: -68.5421459,
    telefono: '2645421096',
    sort_order: 2,
  },
];

export const FAQ = [
  {
    id: 'faq-villa',
    pregunta: '¿Pocito es lo mismo que Villa Aberastain?',
    respuesta:
      'Villa Aberastain es la villa cabecera del departamento Pocito, en San Juan. Esta guía calcula las distancias desde **Plaza Libertad**.',
    sort_order: 0,
  },
  {
    id: 'faq-llegar',
    pregunta: '¿Cómo llego desde la Ciudad de San Juan?',
    respuesta:
      'Pocito está al sur de la ciudad, por Ruta 40. En auto suelen ser unos 15 a 20 minutos según el punto de partida. En cada ficha con mapa usá **Cómo llegar**.',
    sort_order: 1,
  },
  {
    id: 'faq-reservas',
    pregunta: '¿Hay que reservar bodegas y aceiteras?',
    respuesta:
      'Conviene escribir o llamar antes. Los horarios de comer y alojarse los carga la Cámara y pueden cambiar: confirmalos con el lugar.',
    sort_order: 2,
  },
  {
    id: 'faq-web',
    pregunta: '¿Dónde veo la información oficial de la Cámara?',
    respuesta:
      'En [turismopocito.com](https://turismopocito.com) y en Instagram [camaradeturismopocito](https://www.instagram.com/camaradeturismopocito/).',
    sort_order: 3,
  },
];
