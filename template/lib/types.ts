export type Archetype = 'clinic' | 'professional' | 'hospitality' | 'retail' | 'trades'

export type Service = { title: string; description: string }

export type MediaImage = {
  src: string
  alt: string
  width?: number
  height?: number
}

export type HeroImage = {
  src: string
  alt: string
  focalPoint?: 'top' | 'center' | 'bottom'
}

export type GalleryImage = {
  src: string
  alt: string
  caption?: string
}

export type Testimonial = {
  quote: string
  author: string
  role?: string
  avatarSrc?: string
}

export type Stat = {
  value: string
  label: string
}

export type Credential = {
  title: string
  issuingBody?: string
  year?: number
}

export type TeamMember = {
  name: string
  role: string
  bio?: string
  photoSrc?: string
}

export type MenuItem = {
  name: string
  description?: string
  price?: string
}

export type MenuCategory = {
  category: string
  items: MenuItem[]
}

export type Product = {
  name: string
  description?: string
  price?: string
  imageSrc?: string
  imageAlt?: string
  category?: string
}

export type SiteConfig = {
  lang: 'es' | 'en'
  archetype: Archetype
  business: {
    name: string
    legalName?: string
    tagline: string
    description: string
    foundedYear?: number
  }
  brand: {
    primary: string
    accent: string
    ink: string
    paper: string
  }
  contact: {
    phone?: string
    whatsapp?: string
    email?: string
    address?: string
    mapUrl?: string
    hours?: string
  }
  services: Service[]
  about: { heading: string; body: string; highlights?: string[] }
  cta: { heading: string; body: string; buttonLabel: string; buttonHref: string }
  seo: { title: string; description: string; keywords: string[]; canonical?: string }
  schema: {
    type:
      | 'LocalBusiness'
      | 'ProfessionalService'
      | 'MedicalBusiness'
      | 'VeterinaryCare'
      | 'Store'
      | 'Restaurant'
      | 'Organization'
    priceRange?: string
    areaServed?: string
    sameAs?: string[]
  }
  geo: { llmsTxt: string }
  noindex: boolean

  // Optional media (scraped from prospect site; graceful fallback when absent)
  media?: {
    logo?: MediaImage
    hero?: HeroImage
    gallery?: GalleryImage[]
  }

  // Archetype-optional content blocks. Components render nothing when absent.
  testimonials?: Testimonial[]
  stats?: Stat[]
  credentials?: Credential[]
  team?: TeamMember[] // clinic + professional
  menu?: MenuCategory[] // hospitality
  reservationUrl?: string // hospitality
  products?: Product[] // retail
  catalogUrl?: string // retail

  // Sales asset: the /proposal page. Renders only when present.
  proposal?: {
    summary: string // 2-3 sentences: what we built and why
    improvements: { title: string; detail: string }[] // the GEO/UX gaps this demo fixes
  }
}
