import { siteConfig } from '@/site.config'
import type { NavLink } from './Nav'
import { WhatsAppIcon } from './icons'

// Shared lang-aware footer. Two rows: contact + nav + social, then copyright +
// the Ormus signature. Present on every archetype.
export default function Footer({ links }: { links: NavLink[] }) {
  const { business, contact, lang, schema, proposal } = siteConfig
  const year = new Date().getFullYear()
  const signature =
    lang === 'es' ? 'Diseñado por Ormus Solutions' : 'Designed by Ormus Solutions'
  const proposalLabel =
    lang === 'es' ? 'Cómo se construyó este sitio' : 'How this site was built'

  return (
    <footer className="site-footer">
      <div className="mx-auto grid max-w-[1280px] gap-10 px-5 py-14 sm:px-8 md:grid-cols-3">
        <div>
          <p className="footer-wordmark">{business.name}</p>
          {contact.address ? (
            <p className="mt-3 text-[var(--step--1)] text-[var(--neutral-40)]">{contact.address}</p>
          ) : null}
          <div className="mt-3 flex flex-col gap-1 text-[var(--step--1)]">
            {contact.phone ? (
              <a href={`tel:${contact.phone.replace(/\s/g, '')}`} className="footer-link">
                {contact.phone}
              </a>
            ) : null}
            {contact.whatsapp ? (
              <a
                href={contact.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Contactar por WhatsApp a ${business.name}`}
                className="footer-link inline-flex items-center gap-1.5"
              >
                <WhatsAppIcon size={14} /> WhatsApp
              </a>
            ) : null}
          </div>
        </div>

        <nav aria-label="Pie de página">
          <ul className="flex flex-col gap-2 text-[var(--step--1)]">
            {links.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="footer-link">
                  {l.label}
                </a>
              </li>
            ))}
            {proposal ? (
              <li>
                <a href="/proposal" className="footer-link">
                  {proposalLabel}
                </a>
              </li>
            ) : null}
          </ul>
        </nav>

        {schema.sameAs?.length ? (
          <nav aria-label="Redes sociales">
            <ul className="flex flex-col gap-2 text-[var(--step--1)]">
              {schema.sameAs.map((s) => {
                let host = s
                try {
                  host = new URL(s).hostname.replace('www.', '')
                } catch {
                  host = s
                }
                return (
                  <li key={s}>
                    <a href={s} target="_blank" rel="noopener noreferrer" className="footer-link">
                      {host}
                    </a>
                  </li>
                )
              })}
            </ul>
          </nav>
        ) : null}
      </div>

      <div className="footer-rule">
        <div className="mx-auto flex max-w-[1280px] flex-col gap-1 px-5 py-6 text-[var(--step--1)] text-[var(--neutral-40)] sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <p>
            © {year} {business.legalName ?? business.name}
          </p>
          <p>
            <a
              href="https://ormus.solutions"
              target="_blank"
              rel="noopener noreferrer"
              className="footer-link"
            >
              {signature}
            </a>
          </p>
        </div>
      </div>
    </footer>
  )
}
