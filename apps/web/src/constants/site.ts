export const SITE = {
  name: 'Cámara de Turismo de Pocito',
  shortName: 'Turismo Pocito',
  domain: 'turismopocito.com',
  email: 'camaradeturismopocito@gmail.com',
  instagram: 'https://www.instagram.com/camaradeturismopocito/',
  tagline: 'Donde cada experiencia se teje con el encanto de nuestras tierras.',
} as const

export const ASSETS = {
  logo: '/images/CamaraLOGO.png',
  hero: '/images/DescubriPocito.jpg',
  gallery: '/images/IMG_4207.jpg',
  vines: '/images/VinasPocito.jpg',
  emailIcon: '/images/correo-electronico.png',
  instagramIcon: '/images/instagram.png',
  mapIcons: {
    bodegas: '/icons/map/Bodegas.png',
    aceiteras: '/icons/map/Aceiteras.png',
    gastronomia: '/icons/map/Gastronomia.png',
    alojamientos: '/icons/map/Alojamiento.png',
    actividades: '/icons/map/AgenciadeViajes.png',
  },
} as const

export const ROUTES = {
  home: '/',
  about: '/quienes-somos',
  map: '/#mapa',
  admin: '/admin',
  adminLogin: '/admin/login',
  category: (slug: string) => `/servicios/${slug}`,
} as const
