import { siteConfig } from '@/site.config'
import { WhatsAppIcon } from './icons'

// Shared contact section. The heading font is passed by the archetype so the
// section inherits the right voice. Renders only the fields present in config.
type Labels = {
  contact: string
  phone: string
  email: string
  address: string
  hours: string
}

export default function Contact({
  labels,
  headingFont = 'var(--font-display)',
  bg = 'var(--neutral-05)',
}: {
  labels: Labels
  headingFont?: string
  bg?: string
}) {
  const { contact, business } = siteConfig
  return (
    <section id="contacto" className="section" style={{ background: bg }}>
      <div className="container">
        <h2 className="section-heading" style={{ fontFamily: headingFont }} data-reveal>
          {labels.contact}
        </h2>
        <div className="mt-10 grid gap-8 md:grid-cols-3" data-reveal>
          <div>
            {contact.address ? (
              <>
                <p className="label">{labels.address}</p>
                <p className="mt-1 text-[var(--neutral-90)]">{contact.address}</p>
              </>
            ) : null}
            {contact.hours ? (
              <>
                <p className="label mt-5">{labels.hours}</p>
                <p className="mt-1 text-[var(--neutral-90)]">{contact.hours}</p>
              </>
            ) : null}
          </div>
          <div className="flex flex-col gap-3">
            {contact.phone ? (
              <a href={`tel:${contact.phone.replace(/\s/g, '')}`} className="contact-link">
                <span className="label">{labels.phone}</span>
                <span className="mt-1 block text-[var(--brand-primary)]">{contact.phone}</span>
              </a>
            ) : null}
            {contact.email ? (
              <a href={`mailto:${contact.email}`} className="contact-link">
                <span className="label">{labels.email}</span>
                <span className="mt-1 block text-[var(--brand-primary)]">{contact.email}</span>
              </a>
            ) : null}
            {contact.whatsapp ? (
              <a
                href={contact.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Contactar por WhatsApp a ${business.name}`}
                className="btn btn-secondary mt-2 px-5 py-2.5 text-sm"
              >
                <WhatsAppIcon /> WhatsApp
              </a>
            ) : null}
          </div>
          <div>
            {contact.address ? (
              <div>
                {/* Keyless embed built from the address — the only iframe-safe
                    Google Maps form. mapUrl (a search/Waze link) is NOT
                    embeddable, so it is used only for the directions link. */}
                <iframe
                  title={`Ubicación de ${business.name}`}
                  src={`https://www.google.com/maps?q=${encodeURIComponent(contact.address)}&output=embed`}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="h-48 w-full rounded-[var(--radius)] border border-[var(--neutral-15)]"
                />
                <a
                  href={
                    contact.mapUrl ??
                    `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(contact.address)}`
                  }
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer-link mt-2 inline-block text-[length:var(--step--1)]"
                >
                  {siteConfig.lang === 'en' ? 'Get directions' : 'Cómo llegar'}
                </a>
              </div>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  )
}
