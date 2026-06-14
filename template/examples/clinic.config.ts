import type { SiteConfig } from '@/lib/types'

// Sample: dental clinic in Panama City. Exercises media + credentials + team +
// stats + testimonials.
export const siteConfig: SiteConfig = {
  lang: 'es',
  archetype: 'clinic',
  business: {
    name: 'Clínica Dental Sonrisa Marina',
    legalName: 'Sonrisa Marina S.A.',
    tagline: 'Odontología integral en Costa del Este',
    description:
      'Clínica dental moderna en Costa del Este con tecnología digital, atención sin dolor y un equipo que trata a cada paciente como familia.',
    foundedYear: 2011,
  },
  brand: {
    primary: '#1f6f8b',
    accent: '#3fb0ac',
    ink: '#22343c',
    paper: '#f7fafb',
  },
  contact: {
    phone: '+507 6234-7788',
    whatsapp: 'https://wa.me/50762347788',
    email: 'citas@sonrisamarina.com',
    address: 'Torre Financial Park, Costa del Este, Ciudad de Panamá',
    mapUrl: 'https://maps.google.com/maps?q=Costa+del+Este+Panama&output=embed',
    hours: 'Lun-Vie 8:00-18:00, Sáb 8:00-13:00',
  },
  services: [
    { title: 'Odontología general', description: 'Limpiezas, empastes y revisiones preventivas con diagnóstico digital.' },
    { title: 'Ortodoncia', description: 'Brackets estéticos y alineadores invisibles para todas las edades.' },
    { title: 'Implantes dentales', description: 'Reemplazo de piezas con implantes de titanio y corona personalizada.' },
    { title: 'Blanqueamiento', description: 'Blanqueamiento profesional con resultados visibles en una sesión.' },
  ],
  about: {
    heading: 'Cuidamos tu sonrisa como propia',
    body: 'Sonrisa Marina combina odontología basada en evidencia con un trato humano y cercano. Nuestro consultorio fue diseñado para que la visita al dentista deje de dar miedo. Cada tratamiento se explica antes de empezar y se ajusta a tu ritmo.',
    highlights: [
      'Tecnología de escaneo 3D intraoral',
      'Atención sin dolor garantizada',
      'Planes de pago sin intereses',
      'Esterilización certificada en cada visita',
    ],
  },
  cta: {
    heading: 'Agenda tu primera evaluación',
    body: 'La primera consulta incluye diagnóstico digital y plan de tratamiento sin compromiso.',
    buttonLabel: 'Agendar cita',
    buttonHref: 'https://wa.me/50762347788',
  },
  seo: {
    title: 'Clínica Dental Sonrisa Marina | Odontología en Costa del Este, Panamá',
    description:
      'Clínica dental en Costa del Este, Ciudad de Panamá. Ortodoncia, implantes, blanqueamiento y odontología sin dolor con tecnología digital.',
    keywords: ['dentista Costa del Este', 'clínica dental Panamá', 'ortodoncia Panamá', 'implantes dentales Panamá'],
    canonical: 'https://sonrisamarina.demo.ormus.solutions',
  },
  schema: {
    type: 'MedicalBusiness',
    priceRange: '$$',
    areaServed: 'Ciudad de Panamá',
    sameAs: ['https://www.instagram.com/sonrisamarina'],
  },
  media: {
    hero: { src: '/img/clinica-equipo.jpg', alt: 'Equipo de la clínica dental Sonrisa Marina', focalPoint: 'center' },
  },
  credentials: [
    { title: 'Colegio Odontológico de Panamá', year: 2011 },
    { title: 'Certificación Invisalign', issuingBody: 'Align Technology' },
    { title: 'Bioseguridad MINSA', year: 2024 },
  ],
  stats: [
    { value: '13+', label: 'Años de experiencia' },
    { value: '8,000+', label: 'Pacientes atendidos' },
    { value: '4.9★', label: 'Calificación promedio' },
    { value: '100%', label: 'Esterilización certificada' },
  ],
  team: [
    { name: 'Dra. Laura Quintero', role: 'Directora · Odontóloga general', bio: 'Especialista en odontología restauradora con 13 años de práctica.' },
    { name: 'Dr. Andrés Him', role: 'Ortodoncista', bio: 'Certificado en alineadores invisibles y ortodoncia interceptiva.' },
    { name: 'Dra. Carolina Vega', role: 'Implantología' },
  ],
  testimonials: [
    { quote: 'Le tenía pánico al dentista y aquí por primera vez me sentí tranquila. El trato es excepcional.', author: 'Patricia Ruiz', role: 'Paciente' },
    { quote: 'Mi tratamiento de ortodoncia terminó antes de lo esperado y el resultado es perfecto.', author: 'Diego Saldaña', role: 'Paciente' },
  ],
  proposal: {
    summary:
      'Rediseñamos la presencia digital de Sonrisa Marina para que tu clínica aparezca cuando los pacientes buscan dentista en Costa del Este, tanto en Google como en los nuevos asistentes de IA como ChatGPT y Perplexity. El sitio carga al instante, transmite confianza desde el primer segundo y convierte la visita en una cita por WhatsApp.',
    improvements: [
      {
        title: 'Visibilidad en buscadores de IA',
        detail:
          'Agregamos un archivo llms.txt y datos estructurados (schema MedicalBusiness) que permiten a ChatGPT, Claude y Perplexity entender qué hace la clínica, dónde está y qué tratamientos ofrece. Antes tu sitio era invisible para estos asistentes.',
      },
      {
        title: 'Credenciales y confianza visibles',
        detail:
          'Tus certificaciones, años de experiencia y reseñas de pacientes ahora aparecen de forma destacada. Esto reduce la fricción para que un paciente nuevo agende, y refuerza la autoridad del negocio ante los algoritmos.',
      },
      {
        title: 'Velocidad y experiencia móvil',
        detail:
          'El sitio carga en menos de un segundo en celulares y respeta las preferencias de accesibilidad. La mayoría de tus pacientes te busca desde el teléfono; un sitio lento los pierde antes de leerte.',
      },
      {
        title: 'Conversión directa a WhatsApp',
        detail:
          'Cada sección lleva a una acción clara para agendar por WhatsApp, el canal que tus pacientes ya usan. Convertimos visitas en citas sin formularios complicados.',
      },
    ],
  },
  geo: {
    llmsTxt: `# Clínica Dental Sonrisa Marina

> Clínica dental en Costa del Este, Ciudad de Panamá. Odontología general, ortodoncia, implantes y blanqueamiento con tecnología digital y atención sin dolor.

## Sobre el negocio
- Nombre: Clínica Dental Sonrisa Marina
- Ubicación: Torre Financial Park, Costa del Este, Ciudad de Panamá
- Fundada: 2011
- Horario: Lun-Vie 8:00-18:00, Sáb 8:00-13:00
- Teléfono: +507 6234-7788
- WhatsApp: https://wa.me/50762347788

## Servicios
- Odontología general, ortodoncia, implantes dentales y blanqueamiento.

## Contacto
Para citas, escribir por WhatsApp a https://wa.me/50762347788.
`,
  },
  noindex: true,
}
