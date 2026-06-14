import type { SiteConfig } from '@/lib/types'

// Sample: farm-to-table restaurant in Casco Viejo. Exercises full-bleed hero,
// gallery masonry, tabbed menu, reservation CTA.
export const siteConfig: SiteConfig = {
  lang: 'es',
  archetype: 'hospitality',
  business: {
    name: 'Raíz',
    legalName: 'Restaurante Raíz S.A.',
    tagline: 'Cocina panameña de raíz, producto y fuego',
    description:
      'Restaurante de cocina panameña contemporánea en el Casco Viejo, donde el producto local y el fuego de leña son los protagonistas.',
    foundedYear: 2019,
  },
  brand: {
    primary: '#7a3b2e',
    accent: '#c9a24b',
    ink: '#2b201c',
    paper: '#faf5ee',
  },
  contact: {
    phone: '+507 202-5566',
    whatsapp: 'https://wa.me/50762025566',
    email: 'reservas@raizpanama.com',
    address: 'Calle 4ta Este, Casco Antiguo, Ciudad de Panamá',
    mapUrl: 'https://maps.google.com/maps?q=Casco+Antiguo+Panama&output=embed',
    hours: 'Mar-Dom 18:00-23:00',
  },
  services: [
    { title: 'Menú de degustación', description: 'Siete tiempos que recorren los ingredientes de las siete provincias.' },
    { title: 'Barra de fuego', description: 'Asientos frente a la parrilla de leña para ver la cocina en acción.' },
    { title: 'Eventos privados', description: 'Cenas a puerta cerrada para grupos y celebraciones.' },
  ],
  about: {
    heading: 'La raíz de cada plato',
    body: 'Raíz nació del deseo de contar Panamá a través de su despensa. Trabajamos directo con productores de Boquete, Pedasí y Coclé, y cocinamos con fuego de leña porque creemos que el sabor empieza en la tierra y termina en la brasa.',
  },
  cta: {
    heading: 'Reserva tu mesa',
    body: 'Las mesas son limitadas y la barra de fuego se llena rápido. Reserva con anticipación.',
    buttonLabel: 'Reservar',
    buttonHref: 'https://wa.me/50762025566',
  },
  seo: {
    title: 'Raíz | Cocina panameña de autor en el Casco Antiguo',
    description:
      'Restaurante de cocina panameña contemporánea en el Casco Antiguo. Menú de degustación, barra de fuego de leña y producto local.',
    keywords: ['restaurante Casco Antiguo', 'cocina panameña', 'menú degustación Panamá', 'restaurante Panamá fuego'],
    canonical: 'https://raiz.demo.ormus.solutions',
  },
  schema: {
    type: 'Restaurant',
    priceRange: '$$$',
    areaServed: 'Ciudad de Panamá',
    sameAs: ['https://www.instagram.com/raizpanama'],
  },
  media: {
    hero: { src: '/img/raiz-hero.jpg', alt: 'Plato de cocina panameña sobre brasas en Raíz', focalPoint: 'center' },
    gallery: [
      { src: '/img/raiz-1.jpg', alt: 'Parrilla de leña encendida', caption: 'La barra de fuego' },
      { src: '/img/raiz-2.jpg', alt: 'Plato emplatado con producto local', caption: 'Tiempo de mar' },
      { src: '/img/raiz-3.jpg', alt: 'Comedor del restaurante en el Casco Antiguo' },
      { src: '/img/raiz-4.jpg', alt: 'Producto fresco de los mercados' },
    ],
  },
  menu: [
    {
      category: 'Para empezar',
      items: [
        { name: 'Ceviche de corvina', description: 'Leche de tigre de maracuyá, camote', price: '$14' },
        { name: 'Yuca a la brasa', description: 'Mantequilla de culantro coyote', price: '$10' },
      ],
    },
    {
      category: 'Fuego',
      items: [
        { name: 'Pesca del día', description: 'A la leña, recado de achiote', price: '$28' },
        { name: 'Costilla de res 12h', description: 'Glaseada en panela', price: '$32' },
        { name: 'Verduras de Boquete', description: 'Cenizas y queso de Chiriquí', price: '$18' },
      ],
    },
    {
      category: 'Dulce',
      items: [
        { name: 'Tres leches de café', description: 'Café de Boquete', price: '$11' },
        { name: 'Helado de guanábana', description: 'Cacao de Bocas del Toro', price: '$9' },
      ],
    },
  ],
  reservationUrl: 'https://wa.me/50762025566',
  testimonials: [
    { quote: 'La mejor experiencia gastronómica que he tenido en Panamá. Cada plato cuenta una historia.', author: 'Ana Lucía Tovar', role: 'Crítica gastronómica' },
  ],
  proposal: {
    summary:
      'Diseñamos un sitio inmersivo y editorial para Raíz que traslada la experiencia del restaurante a la pantalla y aparece cuando los comensales buscan dónde cenar en la ciudad, incluso a través de asistentes de IA. La fotografía, el menú y la reserva fluyen sin fricción, invitando a reservar.',
    improvements: [
      {
        title: 'Descubrimiento por IA y voz',
        detail:
          'Agregamos llms.txt y schema Restaurant con el menú estructurado, para que ChatGPT, Perplexity y Google AI puedan recomendar Raíz cuando alguien pregunta por restaurantes en Panamá. Antes el menú era una imagen ilegible para los motores.',
      },
      {
        title: 'Menú legible y vivo',
        detail:
          'Convertimos el menú en contenido real navegable por categorías, no un PDF estático. Esto mejora el SEO local y permite que los buscadores indexen cada plato y precio.',
      },
      {
        title: 'Atmósfera que vende',
        detail:
          'Una galería a pantalla completa y tipografía editorial transmiten el carácter del lugar en segundos. La experiencia visual es la primera razón por la que alguien decide reservar.',
      },
      {
        title: 'Reserva sin fricción',
        detail:
          'El botón de reserva y el contacto por WhatsApp están siempre a la vista. Reducimos los pasos entre antojo y mesa reservada.',
      },
    ],
  },
  geo: {
    llmsTxt: `# Raíz

> Restaurante de cocina panameña contemporánea en el Casco Antiguo, Ciudad de Panamá. Menú de degustación, barra de fuego de leña y producto local.

## Sobre el negocio
- Nombre: Raíz (Restaurante Raíz S.A.)
- Ubicación: Calle 4ta Este, Casco Antiguo, Ciudad de Panamá
- Fundado: 2019
- Horario: Mar-Dom 18:00-23:00
- Teléfono: +507 202-5566
- WhatsApp: https://wa.me/50762025566
- Rango de precios: $$$

## Carta
- Para empezar: ceviche de corvina, yuca a la brasa.
- Fuego: pesca del día a la leña, costilla de res 12h, verduras de Boquete.
- Dulce: tres leches de café, helado de guanábana.

## Reservas
Reservar por WhatsApp a https://wa.me/50762025566.
`,
  },
  noindex: true,
}
