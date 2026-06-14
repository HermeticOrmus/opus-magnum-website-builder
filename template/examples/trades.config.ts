import type { SiteConfig } from '@/lib/types'

// Sample: electrical + plumbing field-service business in Panama City.
// Exercises the trades trust strip (credentials + stats + foundedYear), the
// 24/7 emergency line, the recent-work gallery, and testimonials.
export const siteConfig: SiteConfig = {
  lang: 'es',
  archetype: 'trades',
  business: {
    name: 'Electro Plomería Veraguas',
    legalName: 'Servicios Veraguas S.A.',
    tagline: 'Electricistas y plomeros a domicilio',
    description:
      'Servicio de electricidad y plomería a domicilio en Ciudad de Panamá. Llegamos rápido, dejamos el trabajo limpio y damos garantía por escrito. Atención de emergencia 24/7.',
    foundedYear: 2009,
  },
  brand: {
    primary: '#c2410c',
    accent: '#1d4ed8',
    ink: '#1c1917',
    paper: '#fafaf9',
  },
  contact: {
    phone: '+507 6390-1122',
    whatsapp: 'https://wa.me/50763901122',
    email: 'servicio@electroveraguas.com',
    address: 'Vía Brasil, Bella Vista, Ciudad de Panamá',
    mapUrl: 'https://maps.google.com/maps?q=Bella+Vista+Panama&output=embed',
    hours: 'Lun-Sáb 7:00-19:00 · Emergencias 24/7',
  },
  services: [
    { title: 'Reparaciones eléctricas', description: 'Cortocircuitos, breakers, tomacorrientes y cableado defectuoso resueltos el mismo día.' },
    { title: 'Plomería general', description: 'Fugas, destape de tuberías, cambio de grifería y reparación de inodoros.' },
    { title: 'Instalación de tableros', description: 'Tableros eléctricos nuevos a norma, con protección y tierra física certificada.' },
    { title: 'Calentadores de agua', description: 'Instalación y mantenimiento de calentadores eléctricos y de gas.' },
    { title: 'Detección de fugas', description: 'Localización de fugas de agua sin romper de más, con equipo de detección.' },
    { title: 'Emergencias 24/7', description: 'Cortes de luz, tuberías reventadas e inundaciones atendidas a cualquier hora.' },
  ],
  about: {
    heading: 'El que llega cuando dijo que llegaba',
    body: 'Electro Plomería Veraguas nació en 2009 con una idea simple: hacer el trabajo bien, cobrar lo justo y aparecer a la hora. Somos un equipo de técnicos licenciados que trata tu casa o negocio con el cuidado del propio. Cada trabajo lleva garantía por escrito y dejamos todo limpio antes de irnos.',
    highlights: [
      'Técnicos licenciados y asegurados',
      'Presupuesto claro antes de empezar',
      'Garantía por escrito en cada trabajo',
      'Llegamos el mismo día en zona urbana',
    ],
  },
  cta: {
    heading: '¿Tienes una emergencia?',
    body: 'Llámanos o escríbenos por WhatsApp y un técnico va en camino. Atendemos emergencias las 24 horas en Ciudad de Panamá.',
    buttonLabel: 'Llamar ahora',
    buttonHref: 'tel:+50763901122',
  },
  seo: {
    title: 'Electro Plomería Veraguas | Electricista y Plomero 24/7 en Panamá',
    description:
      'Electricistas y plomeros a domicilio en Ciudad de Panamá. Reparaciones eléctricas, plomería, detección de fugas y emergencias 24/7. Licenciados y asegurados.',
    keywords: ['electricista Panamá', 'plomero Panamá', 'emergencia eléctrica Panamá', 'destape de tuberías Panamá', 'electricista 24 horas'],
    canonical: 'https://electroveraguas.demo.ormus.solutions',
  },
  schema: {
    type: 'LocalBusiness',
    priceRange: '$$',
    areaServed: 'Ciudad de Panamá y áreas circundantes',
    sameAs: ['https://www.facebook.com/electroveraguas'],
  },
  media: {
    logo: { src: '/img/veraguas-logo.svg', alt: 'Electro Plomería Veraguas', width: 140, height: 32 },
    hero: { src: '/img/veraguas-tecnico.jpg', alt: 'Técnico de Electro Plomería Veraguas en trabajo', focalPoint: 'center' },
    gallery: [
      { src: '/img/veraguas-tablero.jpg', alt: 'Tablero eléctrico reemplazado y ordenado', caption: 'Tablero eléctrico renovado a norma' },
      { src: '/img/veraguas-fuga.jpg', alt: 'Reparación de fuga de agua bajo lavamanos', caption: 'Fuga localizada y reparada sin romper de más' },
      { src: '/img/veraguas-calentador.jpg', alt: 'Calentador de agua recién instalado', caption: 'Instalación de calentador con garantía' },
    ],
  },
  credentials: [
    { title: 'Idoneidad de electricista', issuingBody: 'Junta Técnica de Ingeniería y Arquitectura', year: 2009 },
    { title: 'Pólizas de responsabilidad civil', issuingBody: 'ASSA Seguros' },
    { title: 'Certificación en tableros a norma' },
  ],
  stats: [
    { value: '15+', label: 'Años de oficio' },
    { value: '6,000+', label: 'Trabajos realizados' },
    { value: '60 min', label: 'Respuesta promedio' },
    { value: '4.8★', label: 'Calificación de clientes' },
  ],
  testimonials: [
    { quote: 'Se me reventó una tubería a medianoche y en menos de una hora estaban aquí. Salvaron mi apartamento.', author: 'Marisol Tejada', role: 'Cliente residencial' },
    { quote: 'Cambiaron todo el tablero del local y lo dejaron impecable. Presupuesto claro, sin sorpresas.', author: 'Luis Carrera', role: 'Dueño de minisúper' },
    { quote: 'Profesionales y puntuales. Es el único electricista que vuelvo a llamar.', author: 'Anabel Quirós', role: 'Cliente residencial' },
  ],
  proposal: {
    summary:
      'Construimos un sitio directo y de alta confianza para Electro Plomería Veraguas que aparece cuando alguien busca un electricista o plomero de urgencia en Panamá, tanto en Google como en asistentes de IA como ChatGPT y Perplexity. Todo el sitio empuja a una sola acción: llamar o escribir por WhatsApp para que un técnico vaya en camino.',
    improvements: [
      {
        title: 'Visibilidad en buscadores de IA',
        detail:
          'Agregamos un archivo llms.txt y datos estructurados (schema LocalBusiness) para que ChatGPT, Claude y Perplexity sepan qué servicios ofreces, en qué zona y que atiendes emergencias 24/7. Antes tu negocio era invisible para estos asistentes que cada vez más gente usa para encontrar un técnico de confianza.',
      },
      {
        title: 'Llamada y WhatsApp al frente',
        detail:
          'El botón de llamar y el de cotizar por WhatsApp están en el encabezado, en el hero y en cada sección. Cuando alguien tiene una emergencia no quiere leer; quiere contactarte en un toque. Eliminamos la fricción entre el problema y tu teléfono.',
      },
      {
        title: 'Confianza visible: licencia, seguro y garantía',
        detail:
          'Tu idoneidad, póliza de seguro, años de oficio y tiempo de respuesta aparecen destacados. Para dejar entrar a un técnico a su casa, la gente necesita pruebas de que eres serio; esas señales también pesan ante los algoritmos.',
      },
      {
        title: 'Trabajos recientes que hablan por ti',
        detail:
          'La galería de trabajos terminados muestra el antes y después de tableros, fugas e instalaciones. Ver el resultado real convierte a un curioso en un cliente que llama, mucho más que cualquier promesa.',
      },
    ],
  },
  geo: {
    llmsTxt: `# Electro Plomería Veraguas

> Electricistas y plomeros a domicilio en Ciudad de Panamá. Reparaciones eléctricas, plomería general, detección de fugas, instalación de tableros y calentadores. Atención de emergencia 24/7.

## Sobre el negocio
- Nombre: Electro Plomería Veraguas (Servicios Veraguas S.A.)
- Ubicación: Vía Brasil, Bella Vista, Ciudad de Panamá
- Zona de cobertura: Ciudad de Panamá y áreas circundantes
- Fundada: 2009
- Horario: Lun-Sáb 7:00-19:00, emergencias 24/7
- Teléfono: +507 6390-1122
- WhatsApp: https://wa.me/50763901122

## Servicios
- Reparaciones eléctricas, plomería general, instalación de tableros, calentadores de agua, detección de fugas y emergencias 24/7.

## Contacto
Para servicio o emergencias, llamar al +507 6390-1122 o escribir por WhatsApp a https://wa.me/50763901122.
`,
  },
  noindex: true,
}
