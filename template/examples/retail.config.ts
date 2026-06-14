import type { SiteConfig } from '@/lib/types'

// Sample: artisan home-goods shop in Boquete. Exercises product grid, category
// filter, featured products, catalog CTA. One product has NO image to exercise
// the initial-letter fallback.
export const siteConfig: SiteConfig = {
  lang: 'es',
  archetype: 'retail',
  business: {
    name: 'Taller Barro',
    legalName: 'Taller Barro S.A.',
    tagline: 'Cerámica y textiles hechos a mano en Panamá',
    description:
      'Tienda taller de objetos para el hogar: cerámica de alta cocción, textiles teñidos a mano y piezas de madera local, hechas en Boquete.',
    foundedYear: 2018,
  },
  brand: {
    primary: '#b5532f',
    accent: '#3f6f52',
    ink: '#2a211c',
    paper: '#fbf6f0',
  },
  contact: {
    phone: '+507 6555-2211',
    whatsapp: 'https://wa.me/50765552211',
    email: 'hola@tallerbarro.com',
    address: 'Calle Central, Bajo Boquete, Chiriquí',
    mapUrl: 'https://maps.google.com/maps?q=Bajo+Boquete+Chiriqui&output=embed',
    hours: 'Lun-Sáb 9:00-18:00',
  },
  services: [
    { title: 'Piezas por encargo', description: 'Vajillas y sets personalizados para hogares y restaurantes.' },
    { title: 'Talleres de cerámica', description: 'Clases de torno y modelado para principiantes.' },
  ],
  about: {
    heading: 'Hecho a mano, hecho para durar',
    body: 'Taller Barro es un estudio de cerámica y textiles en Boquete. Cada pieza se hace en lotes pequeños con materiales locales y técnicas tradicionales. No hay dos iguales, y esa es la idea.',
    highlights: ['Cerámica de alta cocción', 'Textiles teñidos a mano', 'Madera local', 'Lotes pequeños'],
  },
  cta: {
    heading: 'Lleva una pieza única a casa',
    body: 'Explora el catálogo completo o escríbenos para encargos personalizados.',
    buttonLabel: 'Ver catálogo',
    buttonHref: 'https://wa.me/50765552211',
  },
  seo: {
    title: 'Taller Barro | Cerámica y textiles artesanales en Boquete, Panamá',
    description:
      'Tienda taller de cerámica de alta cocción, textiles teñidos a mano y objetos de madera local, hechos en Boquete, Chiriquí.',
    keywords: ['cerámica Panamá', 'artesanía Boquete', 'textiles artesanales Panamá', 'objetos hogar Panamá'],
    canonical: 'https://tallerbarro.demo.ormus.solutions',
  },
  schema: {
    type: 'Store',
    priceRange: '$$',
    areaServed: 'Boquete, Chiriquí, Panamá',
    sameAs: ['https://www.instagram.com/tallerbarro'],
  },
  media: {
    logo: { src: '/img/barro-logo.svg', alt: 'Taller Barro', width: 120, height: 32 },
  },
  products: [
    { name: 'Tazón Volcán', description: 'Cerámica esmaltada en azul cobalto', price: '$38', imageSrc: '/img/p-tazon.jpg', imageAlt: 'Tazón de cerámica azul', category: 'Cerámica' },
    { name: 'Set de tazas Barú', description: 'Juego de 4 tazas de café', price: '$56', imageSrc: '/img/p-tazas.jpg', imageAlt: 'Set de cuatro tazas de café', category: 'Cerámica' },
    { name: 'Manta tejida Chiriquí', description: 'Algodón teñido con índigo natural', price: '$72', imageSrc: '/img/p-manta.jpg', imageAlt: 'Manta de algodón teñida a mano', category: 'Textiles' },
    { name: 'Cojín telar', description: 'Funda tejida en telar de pedal', price: '$34', imageSrc: '/img/p-cojin.jpg', imageAlt: 'Cojín tejido en telar', category: 'Textiles' },
    { name: 'Tabla de cortar Cocobolo', description: 'Madera local pulida a mano', price: '$45', imageSrc: '/img/p-tabla.jpg', imageAlt: 'Tabla de cortar de madera cocobolo', category: 'Madera' },
    // NO image — exercises the initial-letter fallback
    { name: 'Cuchara de servir', description: 'Madera de naranjo, edición limitada', price: '$22', category: 'Madera' },
  ],
  catalogUrl: 'https://wa.me/50765552211',
  stats: [
    { value: '7', label: 'Años de oficio' },
    { value: '1,200+', label: 'Piezas creadas' },
    { value: '100%', label: 'Hecho a mano' },
  ],
  testimonials: [
    { quote: 'Compré una vajilla por encargo y superó mis expectativas. Calidad de museo.', author: 'Gabriela Him', role: 'Cliente' },
  ],
  proposal: {
    summary:
      'Levantamos una vitrina digital para Taller Barro que pone las piezas en el centro y aparece cuando alguien busca cerámica artesanal panameña, tanto en buscadores como en asistentes de IA. Cada producto se presenta como objeto de diseño y empuja al cliente a encargar o visitar el taller.',
    improvements: [
      {
        title: 'Catálogo visible para la IA',
        detail:
          'Implementamos llms.txt y schema Store con OfferCatalog, para que ChatGPT y Perplexity puedan describir y recomendar las piezas del taller. Antes el inventario no existía para estos motores.',
      },
      {
        title: 'Producto como protagonista',
        detail:
          'Cada pieza tiene su ficha con imagen, precio y categoría, filtrable sin recargar la página. Esto mejora la indexación y deja que el cliente explore el inventario con facilidad.',
      },
      {
        title: 'Identidad artesanal fuerte',
        detail:
          'Tipografía expresiva y composición de galería comunican el valor hecho a mano. La marca se siente cuidada, lo que justifica el precio frente a la cerámica industrial.',
      },
      {
        title: 'Del antojo al encargo',
        detail:
          'Botones claros hacia el catálogo completo y el contacto por WhatsApp convierten la curiosidad en un pedido o una visita al taller, sin carrito complejo.',
      },
    ],
  },
  geo: {
    llmsTxt: `# Taller Barro

> Tienda taller de cerámica de alta cocción, textiles teñidos a mano y objetos de madera local, hechos en Boquete, Chiriquí.

## Sobre el negocio
- Nombre: Taller Barro
- Ubicación: Calle Central, Bajo Boquete, Chiriquí
- Fundado: 2018
- Horario: Lun-Sáb 9:00-18:00
- Teléfono: +507 6555-2211
- WhatsApp: https://wa.me/50765552211

## Productos
- Cerámica: tazones, sets de tazas.
- Textiles: mantas y cojines teñidos a mano.
- Madera: tablas y utensilios de madera local.

## Contacto
Para compras o encargos, escribir por WhatsApp a https://wa.me/50765552211.
`,
  },
  noindex: true,
}
