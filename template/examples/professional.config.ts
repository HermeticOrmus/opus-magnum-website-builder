import type { SiteConfig } from '@/lib/types'

// Sample: accounting/advisory firm in Panama City. NO media at all — exercises
// the no-image typographic fallback (editorial rule under the hero, etc.).
export const siteConfig: SiteConfig = {
  lang: 'es',
  archetype: 'professional',
  business: {
    name: 'Castillo & Asociados',
    legalName: 'Castillo Vargas y Asociados, S.A.',
    tagline: 'Auditoría, impuestos y consultoría financiera',
    description:
      'Firma de contadores públicos autorizados con más de dos décadas asesorando a empresas panameñas en auditoría, cumplimiento fiscal y estructuración financiera.',
    foundedYear: 2003,
  },
  brand: {
    primary: '#3a3f6b',
    accent: '#9a7b3f',
    ink: '#1c1d2b',
    paper: '#f8f8fb',
  },
  contact: {
    phone: '+507 263-9900',
    email: 'contacto@castilloasociados.com.pa',
    address: 'Edificio Plaza 2000, Calle 50, Ciudad de Panamá',
    hours: 'Lun-Vie 8:00-17:00',
  },
  services: [
    { title: 'Auditoría externa', description: 'Auditoría de estados financieros bajo NIIF con dictámenes para banca y reguladores.' },
    { title: 'Cumplimiento fiscal', description: 'Declaraciones de renta, ITBMS y precios de transferencia ante la DGI.' },
    { title: 'Consultoría financiera', description: 'Estructuración de capital, valoración de empresas y due diligence.' },
    { title: 'Constitución de sociedades', description: 'Apertura de sociedades anónimas y fundaciones de interés privado.' },
    { title: 'Outsourcing contable', description: 'Contabilidad mensual, planillas y reportes gerenciales.' },
    { title: 'Asesoría en zona libre', description: 'Cumplimiento para empresas en Zona Libre de Colón y regímenes especiales.' },
  ],
  about: {
    heading: 'Rigor que sostiene decisiones',
    body: 'Castillo & Asociados nació en 2003 con una premisa simple: los números son la base de toda buena decisión empresarial. Acompañamos a nuestros clientes con criterio técnico, independencia y un conocimiento profundo del marco regulatorio panameño. No vendemos optimismo; entregamos certeza.',
    highlights: ['NIIF', 'Precios de transferencia', 'Due diligence', 'Cumplimiento DGI', 'Zona Libre de Colón'],
  },
  cta: {
    heading: 'Conversemos sobre su firma',
    body: 'Solicite una consulta inicial para evaluar sus necesidades de auditoría o cumplimiento.',
    buttonLabel: 'Solicitar consulta',
    buttonHref: 'mailto:contacto@castilloasociados.com.pa',
  },
  seo: {
    title: 'Castillo & Asociados | Contadores Públicos Autorizados en Panamá',
    description:
      'Firma de auditoría, impuestos y consultoría financiera en Ciudad de Panamá. CPA con más de 20 años asesorando empresas en NIIF y cumplimiento DGI.',
    keywords: ['contador Panamá', 'auditoría Panamá', 'CPA Panamá', 'precios de transferencia Panamá', 'consultoría fiscal Panamá'],
    canonical: 'https://castilloasociados.demo.ormus.solutions',
  },
  schema: {
    type: 'ProfessionalService',
    priceRange: '$$$',
    areaServed: 'Panamá',
    sameAs: ['https://www.linkedin.com/company/castillo-asociados'],
  },
  credentials: [
    { title: 'Junta Técnica de Contabilidad', issuingBody: 'República de Panamá', year: 2003 },
    { title: 'Miembro del Colegio de Contadores Públicos Autorizados' },
    { title: 'Certificación NIIF', issuingBody: 'IFRS Foundation' },
    { title: 'Registro de Agentes Residentes' },
  ],
  stats: [
    { value: '20+', label: 'Años de trayectoria' },
    { value: '350+', label: 'Empresas asesoradas' },
    { value: '12', label: 'Profesionales en planta' },
    { value: '100%', label: 'Dictámenes a tiempo' },
  ],
  team: [
    { name: 'Ramón Castillo', role: 'Socio director · CPA' },
    { name: 'Vielka Vargas', role: 'Socia de auditoría' },
    { name: 'Iván Mendoza', role: 'Gerente fiscal' },
    { name: 'Sofía Lasso', role: 'Gerente de consultoría' },
  ],
  testimonials: [
    { quote: 'Su dictamen nos abrió las puertas con la banca local. Trabajo impecable y a tiempo.', author: 'Roberto Achurra', role: 'Director Financiero, Grupo Achurra' },
  ],
  proposal: {
    summary:
      'Construimos un sitio sobrio y autoritario para Castillo & Asociados que comunica solidez jurídica desde el primer vistazo y posiciona al despacho cuando los clientes buscan asesoría legal en Panamá, incluyendo las búsquedas en asistentes de IA. La estructura guía al visitante hacia una consulta inicial sin perder el tono profesional.',
    improvements: [
      {
        title: 'Presencia en respuestas de IA',
        detail:
          'Implementamos llms.txt y schema ProfessionalService para que ChatGPT, Claude y Perplexity citen al despacho al responder consultas legales. Tu firma ahora es legible para los motores que cada vez más clientes usan antes de llamar.',
      },
      {
        title: 'Áreas de práctica claras',
        detail:
          'Estructuramos los servicios legales de forma que tanto un cliente como un motor de búsqueda entienden de inmediato en qué materias atiende el despacho. Antes el contenido era genérico y difícil de indexar.',
      },
      {
        title: 'Autoridad y credenciales',
        detail:
          'Destacamos trayectoria, casos y reconocimientos. La señal de experiencia y confianza (E-E-A-T) es decisiva para que tanto Google como los clientes te tomen en serio.',
      },
      {
        title: 'Captación de consultas',
        detail:
          'Cada página conduce a una acción concreta para agendar una consulta inicial, con contacto directo por WhatsApp y teléfono. Reducimos los pasos entre interés y contacto.',
      },
    ],
  },
  geo: {
    llmsTxt: `# Castillo & Asociados

> Firma de contadores públicos autorizados en Ciudad de Panamá. Auditoría externa, cumplimiento fiscal, consultoría financiera y constitución de sociedades.

## Sobre el negocio
- Nombre: Castillo & Asociados (Castillo Vargas y Asociados, S.A.)
- Ubicación: Edificio Plaza 2000, Calle 50, Ciudad de Panamá
- Fundada: 2003
- Horario: Lun-Vie 8:00-17:00
- Teléfono: +507 263-9900
- Correo: contacto@castilloasociados.com.pa

## Servicios
- Auditoría externa bajo NIIF, cumplimiento fiscal DGI, consultoría financiera, constitución de sociedades, outsourcing contable.

## Contacto
Para consultas, escribir a contacto@castilloasociados.com.pa o llamar al +507 263-9900.
`,
  },
  noindex: true,
}
