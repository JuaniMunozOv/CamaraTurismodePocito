import { ASSETS } from '@/constants/site'
import type { Category, CategorySlug, Place } from '@/types/place'

export type { Category, CategorySlug, Place }

export const CATEGORIES: Category[] = [
  {
    slug: 'bodegas',
    label: 'Bodegas',
    short: 'Vinos y espumantes',
    icon: ASSETS.mapIcons.bodegas,
    description: 'Visitas guiadas, degustaciones y elaboraciones de la zona.',
  },
  {
    slug: 'aceiteras',
    label: 'Aceiteras',
    short: 'Ruta del olivo',
    icon: ASSETS.mapIcons.aceiteras,
    description: 'Olivares, molienda y degustación de aceites sanjuaninos.',
  },
  {
    slug: 'gastronomia',
    label: 'Gastronomía',
    short: 'Sabores locales',
    icon: ASSETS.mapIcons.gastronomia,
    description: 'Restaurantes, casas de té y propuestas regionales.',
  },
  {
    slug: 'alojamientos',
    label: 'Alojamientos',
    short: 'Descansá en Pocito',
    icon: ASSETS.mapIcons.alojamientos,
    description: 'Cabañas, fincas y casas de campo entre viñas y olivos.',
  },
  {
    slug: 'actividades',
    label: 'Actividades',
    short: 'Experiencias',
    icon: ASSETS.mapIcons.actividades,
    description: 'Agencias, aviación y propuestas para vivir la región.',
  },
]

export const PLACES: Place[] = [
  // —— Bodegas ——
  {
    id: 'segisa-bodega',
    name: 'Viñas de Segisa Bodega y Cabañas',
    category: 'bodegas',
    description:
      'Bodega y alojamiento en cabañas. Ofrecen visitas guiadas y degustaciones.',
    image:
      'https://lh3.googleusercontent.com/p/AF1QipNJm0hsG_hkGSIvO33KmY-i8BPiR8eiKQGO80Yf=s1360-w1360-h1020',
    images: [
      'https://lh3.googleusercontent.com/p/AF1QipNJm0hsG_hkGSIvO33KmY-i8BPiR8eiKQGO80Yf=s1360-w1360-h1020',
      'https://lh3.googleusercontent.com/p/AF1QipMK_SUe4Ri3ufsb_c9JU7I-PGpxIAEMPJJejA9A=s1360-w1360-h1020',
    ],
    website: 'http://saxsegisa.com.ar',
    phone: '2644578366',
    instagram: 'https://www.instagram.com/bodega_segisa/',
    coords: [-31.701604, -68.5901271],
    onMap: true,
  },
  {
    id: 'miguel-mas',
    name: 'Champañera Miguel Mas',
    category: 'bodegas',
    description:
      'Producen champagne y vinos espumantes de alta gama. Ofrecen visitas guiadas y degustaciones.',
    image:
      'https://lh3.googleusercontent.com/p/AF1QipNKz3IDFx5VHu5-95HduindegvZDVv2-R339jf0=s1360-w1360-h1020',
    website: 'https://miguelmas.com.ar/',
    phone: '2646604901',
    instagram: 'https://www.instagram.com/champaneramas/',
    coords: [-31.6643529, -68.5357054],
    onMap: true,
  },
  {
    id: 'fabril-alto-verde',
    name: 'Bodega Fabril Alto Verde',
    category: 'bodegas',
    description:
      'Bodega orgánica familiar que elabora vinos y espumantes de calidad internacional. Visitas guiadas, degustaciones con maridajes, sala de vinos y Pasaporte Ruta 40.',
    image:
      'https://lh3.googleusercontent.com/p/AF1QipN_UN6cTV9HIOxi6brK1OzvT1_BXW5K3k-L1qAE=s1360-w1360-h1020',
    website: 'https://www.fabrilaltoverde.com.ar/turismo-3/',
    phone: '2644697839',
    instagram: 'https://www.instagram.com/bodegafabrilaltoverde/',
    coords: [-31.6909003, -68.5498987],
    onMap: true,
  },
  {
    id: 'finca-camunas',
    name: 'Finca Camuñas',
    category: 'bodegas',
    description:
      'Antigua bodega con más de 100 años en la ladera de la Sierra Chica de Zonda (La Rinconada, Pocito). Elabora vinos y espumantes de partidas limitadas. Antes conocida como Bodega Las Marianas.',
    image: ASSETS.vines,
    images: [ASSETS.vines, ASSETS.hero, ASSETS.gallery],
    phone: '2645669061',
    coords: [-31.6525, -68.572],
    onMap: true,
  },

  // —— Aceiteras ——
  {
    id: 'la-pocitana',
    name: 'La Pocitana',
    category: 'aceiteras',
    description:
      'Primera empresa accesible rural certificada de San Juan. Visitas guiadas entre olivos con degustación de aceite y aceitunas, cata divertida y triciclos accesibles.',
    image: 'https://lapocitana.ar/wp-content/uploads/2021/12/Aceites.png',
    website: 'https://lapocitana.ar/',
    instagram: 'https://www.instagram.com/lapocitanasanjuan/',
    coords: [-31.6903003, -68.548978],
    onMap: true,
  },
  {
    id: 'tutuna-aceitera',
    name: 'Finca Tutuna',
    category: 'aceiteras',
    description:
      'Emprendimiento agroecológico con visitas guiadas por olivares centenarios, molino aceitero y degustación de varietales.',
    image:
      'https://lh3.googleusercontent.com/p/AF1QipNCRLKiUgpu0RdVzuPyPZThap6r-APPMrTmr6sG=s1360-w1360-h1020',
    images: [
      'https://lh3.googleusercontent.com/p/AF1QipNCRLKiUgpu0RdVzuPyPZThap6r-APPMrTmr6sG=s1360-w1360-h1020',
      'https://lh3.googleusercontent.com/p/AF1QipM7YaFmnZwMqus8orTi98mttQw21for3NAfhbCZ=s1360-w1360-h1020',
    ],
    website: 'https://www.instagram.com/tutuna_san_juan/',
    phone: '2644070766',
    instagram: 'https://www.instagram.com/tutuna_san_juan/',
    coords: [-31.6933871, -68.5693175],
    onMap: true,
  },
  {
    id: 'seis-marias',
    name: 'Establecimiento Seis Marías Olivícola',
    category: 'aceiteras',
    description:
      'Producción de aceite de oliva de alta calidad. Ofrecen visitas guiadas y degustaciones.',
    image:
      'https://seismarias.com.ar/wp-content/themes/wp-seismarias/_img/_productos/apulia.jpg',
    website: 'https://seismarias.com.ar/',
    phone: '2645421096',
    instagram: 'https://www.instagram.com/seismariasoliva/',
    coords: [-31.8065694, -68.5421459],
    onMap: true,
  },

  // —— Gastronomía ——
  {
    id: 'la-14',
    name: 'La 14 Gourmet',
    category: 'gastronomia',
    description:
      'La primera casa del té de la Ruta del Olivo. Té en hebras, pastelería artesanal a base de aceite de oliva, desayunos, meriendas y brunch.',
    image:
      'https://lh3.googleusercontent.com/p/AF1QipNpirHfxq4k4kjApxk5Jej36IVuxufmD1qsXq0=s1360-w1360-h1020',
    website: 'https://www.instagram.com/la14gourmet/',
    phone: '2644624777',
    instagram: 'https://www.instagram.com/la14gourmet/',
    coords: [-31.6905886, -68.5859846],
    onMap: true,
  },
  {
    id: 'la-trama',
    name: 'La Trama',
    category: 'gastronomia',
    description:
      'Espacio de café, heladería y confitería frente a la Plaza Libertad. Consumo en el lugar y para llevar. Abierto de lunes a lunes.',
    image:
      'https://lh3.googleusercontent.com/p/AF1QipMXKkqzfbKskWWWS3s-VX0LUuwBHcOG5YFBZEnJ=s1360-w1360-h1020',
    phone: '2646716329',
    instagram: 'https://www.instagram.com/latramaespacio/',
    coords: [-31.6584155, -68.5789342],
    onMap: true,
  },
  {
    id: 'tierras-negras',
    name: 'Tierras Negras',
    category: 'gastronomia',
    description:
      'Eventos y resto. Viernes de 21:00 a 02:30 · Sábados de 13:00 a 17:00 y de 21:30 a 03:00 · Domingos de 13:00 a 17:00.',
    image:
      'https://cf.bstatic.com/xdata/images/hotel/max1024x768/842222081.jpg?k=835aea1dfb057780dc363d3c4667f7425f9750d05796cadd591f49a7fb7cdde2&o=',
    website: 'https://www.instagram.com/tneventosyresto/',
    phone: '+54 9 264 5656584',
    instagram: 'https://www.instagram.com/tneventosyresto/',
    coords: [-31.6648729, -68.5404433],
    onMap: true,
  },

  // —— Alojamientos ——
  {
    id: 'cabanas-olga',
    name: 'Cabañas de Olga',
    category: 'alojamientos',
    description: 'Alojamiento en cabañas.',
    image:
      'https://lh3.googleusercontent.com/p/AF1QipOlq5na6iahYT5LApb8h4qFkB5DA8HljX2EZwEu=s1360-w1360-h1020',
    website: 'http://cabañasdeolga.com.ar',
    phone: '2645271477',
    instagram: 'https://www.instagram.com/cabanasdeolga/',
    coords: [-31.6367047, -68.5355302],
    onMap: true,
  },
  {
    id: 'don-elias',
    name: 'Finca Don Elías - Casas de Campo',
    category: 'alojamientos',
    description: 'Alojamiento en casas de campo sobre la Ruta 40.',
    image:
      'https://lh3.googleusercontent.com/p/AF1QipOonY0eKE_bi4ZnOdIvUT5o_ovOZPhWZiUWKMxj=s1360-w1360-h1020',
    website: 'http://fincadonelias.com',
    phone: '2644418500',
    instagram: 'https://www.instagram.com/fincadonelias.sj/',
    coords: [-31.7231445, -68.5604074],
    onMap: true,
  },
  {
    id: 'olivos-del-sol',
    name: 'Olivos del Sol - Cabañas y Apart Hotel',
    category: 'alojamientos',
    description: 'Alojamiento en cabañas y apart hotel.',
    image:
      'https://lh3.googleusercontent.com/p/AF1QipPQCXuyjBajvVYJ_8C77RX7vvPJgmst0962PVkS=s1360-w1360-h1020',
    website: 'http://apartolivosdelsol.com.ar',
    phone: '264444000',
    instagram: 'https://www.instagram.com/hotel_olivosdelsol/',
    coords: [-31.6354047, -68.5350302],
    onMap: true,
  },
  {
    id: 'el-rosario',
    name: 'El Rosario',
    category: 'alojamientos',
    description:
      'Departamento familiar para turistas. Equipado para 3 personas, Wi-Fi, TV, cochera, ropa de cama y cocina equipada.',
    image:
      'https://cf.bstatic.com/xdata/images/hotel/max1024x768/449148580.jpg?k=862669a6d2',
    website: 'https://www.instagram.com/elrosario.hospedaje/',
    phone: '2644773612',
    coords: [-31.6898651, -68.5906105],
    onMap: true,
  },
  {
    id: 'segisa-alojamiento',
    name: 'Viñas de Segisa Bodega y Cabañas',
    category: 'alojamientos',
    description:
      'Bodega y alojamiento en cabañas. Ofrecen visitas guiadas y degustaciones.',
    image:
      'https://lh3.googleusercontent.com/p/AF1QipMK_SUe4Ri3ufsb_c9JU7I-PGpxIAEMPJJejA9A=s1360-w1360-h1020',
    website: 'http://saxsegisa.com.ar',
    phone: '2644578366',
    instagram: 'https://www.instagram.com/bodega_segisa/',
    coords: [-31.701604, -68.5901271],
    onMap: true,
  },
  {
    id: 'quinta-pintada',
    name: 'Quinta La Pintada',
    category: 'alojamientos',
    description: 'Alojamiento en quinta.',
    image:
      'https://lh3.googleusercontent.com/p/AF1QipNyYg1Bt5l9ayD8Y9NVxjmLZFHXq1qbrEZGRP9O=s1360-w1360-h1020',
    phone: '2644145701',
    instagram: 'https://www.instagram.com/quintalapintada/',
    coords: [-31.6859466, -68.5662414],
    onMap: true,
  },
  {
    id: 'casonas-cerro',
    name: 'Casonas del Cerro',
    category: 'alojamientos',
    description: 'Alojamiento en casonas.',
    image:
      'https://lh3.googleusercontent.com/p/AF1QipMlsDGX5CShZCFmwYWPMAbp2OJWfQndFwpWfQH8=s1360-w1360-h1020',
    website: 'http://casonasdelcerro.com.ar',
    phone: '2645041720',
    instagram: 'https://www.instagram.com/casonas_del_cerro/',
    coords: [-31.6476277, -68.6100204],
    onMap: true,
  },
  {
    id: 'tutuna-alojamiento',
    name: 'Finca Tutuna',
    category: 'alojamientos',
    description:
      'Emprendimiento agroecológico con visitas guiadas por los olivares centenarios.',
    image:
      'https://lh3.googleusercontent.com/p/AF1QipM7YaFmnZwMqus8orTi98mttQw21for3NAfhbCZ=s1360-w1360-h1020',
    website: 'https://www.instagram.com/tutuna_san_juan/',
    phone: '2644070766',
    instagram: 'https://www.instagram.com/tutuna_san_juan/',
    coords: [-31.6933871, -68.5693175],
    onMap: true,
  },
  {
    id: 'la-colito',
    name: 'Finca La Colito',
    category: 'alojamientos',
    description:
      'Sobre la Ruta 40 en Pocito: naturaleza, aventura y tranquilidad en cabañas rodeadas de paisajes únicos.',
    image: 'https://i.postimg.cc/pdj7W7MT/Finca-La-Colito.jpg',
    website: 'https://www.instagram.com/finca.lacolito/',
    phone: '2645118965',
    instagram: 'https://www.instagram.com/finca.lacolito/',
    coords: [-31.6839855, -68.5479364],
    onMap: true,
  },
  {
    id: 'tierras-negras-alojamiento',
    name: 'Tierras Negras Alojamientos',
    category: 'alojamientos',
    description:
      'Club de campo en Calle 11, a metros de Ruta 40. Apartamentos con cocina, Wi-Fi, estacionamiento y entorno natural con vista a la montaña.',
    image:
      'https://cf.bstatic.com/xdata/images/hotel/max1024x768/842222081.jpg?k=835aea1dfb057780dc363d3c4667f7425f9750d05796cadd591f49a7fb7cdde2&o=',
    website: 'https://www.instagram.com/tneventosyresto/',
    phone: '+54 9 264 5656584',
    instagram: 'https://www.instagram.com/tneventosyresto/',
    coords: [-31.665046, -68.537905],
    onMap: true,
  },

  // —— Actividades ——
  {
    id: 'aeroclub',
    name: 'Aeroclub San Juan',
    category: 'actividades',
    description:
      'Actividades aeronáuticas, aeromodelismo, vuelo a vela, paracaidismo y vuelo a motor. Escuela por cada disciplina.',
    image: 'https://pocito.gob.ar/images/turismo/aviacion_civil_1280.jpg',
    website: 'https://www.facebook.com/sanjuanaeroclub',
    phone: '2644240219',
    instagram: 'https://www.instagram.com/aeroclubsanjuan/',
    coords: [-31.61, -68.54701],
    onMap: true,
  },
]

export function getCategory(slug: string): Category | undefined {
  return CATEGORIES.find((c) => c.slug === slug)
}

export function placesByCategory(slug: CategorySlug): Place[] {
  return PLACES.filter((p) => p.category === slug)
}

export function mapPlacesByCategory(): Record<CategorySlug, Place[]> {
  const result = {} as Record<CategorySlug, Place[]>
  for (const cat of CATEGORIES) {
    result[cat.slug] = PLACES.filter((p) => p.category === cat.slug && p.onMap && p.coords)
  }
  return result
}
