import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { siteConfig } from '@/site.config'
import { WhatsAppIcon } from '@/components/shared/icons'

// The /proposal page is the demo-site equivalent of an opus "proposal" route:
// a designed page that shows the prospect what was built for them and which
// GEO/visibility gaps it fixes. It doubles as a sales asset linked from the
// outreach. Renders ONLY when siteConfig.proposal exists. Never indexed,
// regardless of the site's noindex flag. Server component; inherits the brand
// CSS vars and the active archetype's fonts injected on <html> in app/layout.tsx.

const { business, contact, lang, proposal } = siteConfig

const t = {
  es: {
    kicker: 'Diseñado por Ormus Solutions',
    forLabel: 'para',
    summaryLabel: 'La propuesta',
    improvementsLabel: 'Lo que mejora',
    visitCta: 'Ver el sitio en vivo',
    contactCta: 'Hablar por WhatsApp',
    callCta: 'Llamar',
  },
  en: {
    kicker: 'Designed by Ormus Solutions',
    forLabel: 'for',
    summaryLabel: 'The proposal',
    improvementsLabel: 'What it improves',
    visitCta: 'View the live site',
    contactCta: 'Chat on WhatsApp',
    callCta: 'Call',
  },
} as const

export function generateMetadata(): Metadata {
  const title = lang === 'es' ? `Propuesta — ${business.name}` : `Proposal — ${business.name}`
  return {
    title,
    // The proposal is never indexed, regardless of the site's noindex setting.
    robots: { index: false, follow: false },
  }
}

export default function ProposalPage() {
  if (!proposal) notFound()

  const copy = lang === 'es' ? t.es : t.en

  return (
    <main id="main-content" tabIndex={-1}>
      <section className="section-tight">
        <div className="container" style={{ maxWidth: '60rem' }}>
          <p className="label">{copy.kicker}</p>
          <h1 className="proposal-title">
            {copy.forLabel} {business.name}
          </h1>

          <div className="pro-hero-rule" />

          <p className="proposal-summary">{proposal.summary}</p>

          <div className="proposal-block">
            <p className="label">{copy.improvementsLabel}</p>
            <ol className="proposal-list">
              {proposal.improvements.map((item, i) => (
                <li key={item.title} className="proposal-item">
                  <span className="proposal-num" aria-hidden="true">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <div>
                    <h2 className="proposal-item-title">{item.title}</h2>
                    <p className="proposal-item-detail">{item.detail}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          <div className="proposal-cta">
            <Link href="/" className="btn btn-primary px-6 py-3">
              {copy.visitCta}
            </Link>
            {contact.whatsapp ? (
              <a
                href={contact.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-secondary inline-flex items-center gap-2 px-6 py-3"
              >
                <WhatsAppIcon size={16} /> {copy.contactCta}
              </a>
            ) : contact.phone ? (
              <a
                href={`tel:${contact.phone.replace(/\s/g, '')}`}
                className="btn btn-secondary px-6 py-3"
              >
                {copy.callCta}
              </a>
            ) : null}
          </div>
        </div>
      </section>
    </main>
  )
}
