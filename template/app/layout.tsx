import type { Metadata } from 'next'
import { siteConfig } from '@/site.config'
import { buildBrandVars } from '@/lib/brand-vars'
import { fontVariablesFor } from '@/lib/fonts'
import { tokens } from '@/lib/archetype'
import './globals.css'

const { business, brand, contact, schema, seo, noindex, lang, archetype, testimonials, menu, products, media } =
  siteConfig
const url = seo.canonical ?? 'https://example.com'

export const metadata: Metadata = {
  metadataBase: new URL(url),
  title: seo.title,
  description: seo.description,
  keywords: seo.keywords,
  alternates: seo.canonical ? { canonical: seo.canonical } : undefined,
  robots: { index: !noindex, follow: !noindex },
  openGraph: {
    title: seo.title,
    description: seo.description,
    url,
    siteName: business.name,
    locale: lang === 'es' ? 'es_PA' : 'en_US',
    type: 'website',
    ...(media?.hero ? { images: [{ url: media.hero.src, alt: media.hero.alt }] } : {}),
  },
  twitter: {
    card: 'summary_large_image',
    title: seo.title,
    description: seo.description,
    ...(media?.hero ? { images: [media.hero.src] } : {}),
  },
}

function jsonLd() {
  const organization = {
    '@type': 'Organization',
    '@id': `${url}#organization`,
    name: business.legalName ?? business.name,
    url,
    description: business.description,
    ...(media?.logo ? { logo: media.logo.src } : {}),
    ...(business.foundedYear ? { foundingDate: String(business.foundedYear) } : {}),
    ...(schema.sameAs?.length ? { sameAs: schema.sameAs } : {}),
  }

  // aggregateRating from testimonials (presence only; rating is editorial).
  const rated = testimonials?.length
    ? {
        aggregateRating: {
          '@type': 'AggregateRating',
          ratingValue: '5',
          reviewCount: String(testimonials.length),
        },
        review: testimonials.map((t) => ({
          '@type': 'Review',
          reviewBody: t.quote,
          author: { '@type': 'Person', name: t.author },
        })),
      }
    : {}

  // menu / catalog as hasMenu / hasOfferCatalog where schema-relevant.
  const offerings =
    archetype === 'hospitality' && menu?.length
      ? {
          hasMenu: {
            '@type': 'Menu',
            hasMenuSection: menu.map((cat) => ({
              '@type': 'MenuSection',
              name: cat.category,
              hasMenuItem: cat.items.map((it) => ({
                '@type': 'MenuItem',
                name: it.name,
                ...(it.description ? { description: it.description } : {}),
                ...(it.price ? { offers: { '@type': 'Offer', price: it.price } } : {}),
              })),
            })),
          },
        }
      : archetype === 'retail' && products?.length
        ? {
            hasOfferCatalog: {
              '@type': 'OfferCatalog',
              name: business.name,
              itemListElement: products.map((p) => ({
                '@type': 'Offer',
                itemOffered: {
                  '@type': 'Product',
                  name: p.name,
                  ...(p.description ? { description: p.description } : {}),
                  ...(p.imageSrc ? { image: p.imageSrc } : {}),
                },
                ...(p.price ? { price: p.price } : {}),
              })),
            },
          }
        : {}

  const local: Record<string, unknown> = {
    '@type': schema.type,
    '@id': `${url}#business`,
    name: business.name,
    description: business.description,
    url,
    ...(media?.logo ? { image: media.logo.src } : media?.hero ? { image: media.hero.src } : {}),
    ...(contact.phone ? { telephone: contact.phone } : {}),
    ...(contact.email ? { email: contact.email } : {}),
    ...(contact.hours ? { openingHours: contact.hours } : {}),
    ...(schema.priceRange ? { priceRange: schema.priceRange } : {}),
    ...(schema.areaServed ? { areaServed: schema.areaServed } : {}),
    ...(schema.sameAs?.length ? { sameAs: schema.sameAs } : {}),
    ...(contact.address
      ? { address: { '@type': 'PostalAddress', streetAddress: contact.address } }
      : {}),
    parentOrganization: { '@id': `${url}#organization` },
    ...rated,
    ...offerings,
  }

  return {
    '@context': 'https://schema.org',
    '@graph': [organization, local],
  }
}

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const { css: brandCss } = buildBrandVars(brand)
  const fontVars = fontVariablesFor(archetype)
  const radius = tokens[archetype].radius
  const motion = tokens[archetype]
  // Per-archetype CSS knobs read by globals.css.
  const themeCss = `:root{--radius:${radius}px;--reveal-duration:${motion.revealDuration}s;--reveal-distance:${motion.revealDistance}px;}`

  return (
    <html lang={lang} className={fontVars} data-archetype={archetype}>
      <head>
        <style dangerouslySetInnerHTML={{ __html: brandCss + themeCss }} />
        {media?.hero ? <link rel="preload" as="image" href={media.hero.src} /> : null}
        {archetype === 'retail' && products?.[0]?.imageSrc ? (
          <link rel="preload" as="image" href={products[0].imageSrc} />
        ) : null}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            // Escape </ to prevent </script> injection in serialized strings.
            __html: JSON.stringify(jsonLd()).replace(/</g, '\\u003c'),
          }}
        />
      </head>
      <body>{children}</body>
    </html>
  )
}
