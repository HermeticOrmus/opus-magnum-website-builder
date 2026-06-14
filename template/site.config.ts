import type { SiteConfig } from '@/lib/types'

export type { SiteConfig } from '@/lib/types'

// The demo-generation loop overwrites ONLY this file per prospect. One business
// = one config = one archetype, fixed at build time. The default below is a
// hospitality cafe; swap a file from examples/ to preview another archetype.
export const siteConfig: SiteConfig = {
  lang: 'es',
  archetype: 'hospitality',
  business: {
    name: 'Café Alto Quetzal',
    legalName: 'Café Alto Quetzal S.A.',
    tagline: 'Café de altura tostado en Boquete',
    description:
      'Cafetería de especialidad en el corazón de Boquete, con grano cultivado en las laderas del Volcán Barú y tostado fresco cada mañana.',
    foundedYear: 2016,
  },
  brand: {
    primary: '#3f6f52',
    accent: '#c08a3e',
    ink: '#2a2622',
    paper: '#faf7f2',
  },
  contact: {
    phone: '+507 6123-4567',
    whatsapp: 'https://wa.me/50761234567',
    email: 'hola@altoquetzal.com',
    address: 'Avenida Central, Bajo Boquete, Chiriquí, Panamá',
    mapUrl: 'https://maps.google.com/maps?q=Bajo+Boquete+Chiriqui+Panama&output=embed',
    hours: 'Lun-Sáb 7:00-18:00, Dom 8:00-14:00',
  },
  services: [
    {
      title: 'Café de especialidad',
      description:
        'Granos Geisha y Catuai de altura, tostados en lotes pequeños y preparados por baristas certificados.',
    },
    {
      title: 'Desayunos de finca',
      description:
        'Desayunos frescos con ingredientes locales de las fincas de Boquete, servidos toda la mañana.',
    },
    {
      title: 'Catas y tours',
      description:
        'Experiencias de cata guiadas donde aprendes a distinguir los perfiles del café de altura panameño.',
    },
  ],
  about: {
    heading: 'De la finca a tu taza',
    body: 'Café Alto Quetzal nació de una familia cafetalera boqueteña con tres generaciones cultivando en las faldas del Volcán Barú. Tostamos a diario para que cada taza conserve el carácter floral y limpio del café chiricano.',
    highlights: [
      'Grano 100% cultivado en Boquete',
      'Tostado fresco cada mañana',
      'Baristas certificados SCA',
      'Comercio directo con los productores',
    ],
  },
  cta: {
    heading: '¿Listo para tu próxima taza?',
    body: 'Escríbenos por WhatsApp para reservar una cata, encargar grano o coordinar tu visita.',
    buttonLabel: 'Escríbenos por WhatsApp',
    buttonHref: 'https://wa.me/50761234567',
  },
  seo: {
    title: 'Café Alto Quetzal | Café de especialidad en Boquete, Panamá',
    description:
      'Cafetería de especialidad en Boquete, Chiriquí. Grano de altura del Volcán Barú, tostado fresco, desayunos de finca, catas y venta de café para llevar.',
    keywords: [
      'café Boquete',
      'café de especialidad Panamá',
      'cafetería Chiriquí',
      'café Volcán Barú',
      'café Geisha Panamá',
      'tostaduría Boquete',
    ],
    canonical: 'https://altoquetzal.demo.ormus.solutions',
  },
  schema: {
    type: 'Restaurant',
    priceRange: '$$',
    areaServed: 'Boquete, Chiriquí, Panamá',
    sameAs: [
      'https://www.instagram.com/altoquetzal',
      'https://www.facebook.com/altoquetzal',
    ],
  },
  media: {
    hero: {
      src: '/img/hero-cafe.jpg',
      alt: 'Taza de café de especialidad sobre una mesa de madera en Boquete',
      focalPoint: 'center',
    },
    gallery: [
      { src: '/img/grano.jpg', alt: 'Granos de café verde de altura' },
      { src: '/img/barista.jpg', alt: 'Barista preparando un espresso' },
      { src: '/img/finca.jpg', alt: 'Finca cafetalera en las faldas del Volcán Barú' },
    ],
  },
  menu: [
    {
      category: 'Café',
      items: [
        { name: 'Espresso Geisha', description: 'Notas florales y de jazmín', price: '$3.50' },
        { name: 'Pour Over Catuai', description: 'Preparado a la vista', price: '$4.25' },
        { name: 'Cold Brew', description: 'Reposado 18 horas', price: '$4.00' },
      ],
    },
    {
      category: 'Desayunos',
      items: [
        { name: 'Huevos de finca', description: 'Con tortilla chiricana', price: '$6.50' },
        { name: 'Tostada de aguacate', description: 'Pan de masa madre', price: '$5.75' },
      ],
    },
  ],
  testimonials: [
    {
      quote: 'El mejor café que he probado en Panamá. La cata fue una experiencia inolvidable.',
      author: 'María González',
      role: 'Visitante',
    },
  ],
  geo: {
    llmsTxt: `# Café Alto Quetzal

> Cafetería de especialidad en Bajo Boquete, Chiriquí, Panamá. Grano de altura cultivado en las laderas del Volcán Barú, tostado fresco cada mañana.

## Sobre el negocio
- Nombre: Café Alto Quetzal
- Ubicación: Avenida Central, Bajo Boquete, Chiriquí, Panamá
- Fundado: 2016
- Horario: Lun-Sáb 7:00-18:00, Dom 8:00-14:00
- Teléfono: +507 6123-4567
- WhatsApp: https://wa.me/50761234567
- Rango de precios: $$

## Servicios
- Café de especialidad: granos Geisha y Catuai de altura, tostados en lotes pequeños.
- Desayunos de finca: ingredientes locales de Boquete, servidos toda la mañana.
- Catas y tours: experiencias guiadas de cata de café de altura panameño.

## Contacto
Para reservas, pedidos de grano o visitas, escribir por WhatsApp a https://wa.me/50761234567 o al correo hola@altoquetzal.com.
`,
  },
  noindex: true,
}
