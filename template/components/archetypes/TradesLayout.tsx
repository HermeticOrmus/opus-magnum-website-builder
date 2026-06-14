import { siteConfig } from '@/site.config'
import Nav, { type NavLink } from '@/components/shared/Nav'
import Footer from '@/components/shared/Footer'
import Contact from '@/components/shared/Contact'
import {
  PhoneIcon,
  WhatsAppIcon,
  ClockIcon,
  ShieldIcon,
  CheckIcon,
  ToolGlyph,
} from '@/components/shared/icons'

// trades — Reliable Local Operator. Bold banded hero on brand-primary with a
// dual call/WhatsApp CTA, an availability + service-area strip, a dense service
// grid of sturdy cards, a licensed/insured/years/response trust strip, an
// optional recent-work gallery, optional testimonials, then shared Contact.
// Personality: gets-it-done, a little urgent. NOT an editorial white-collar look.
export default function TradesLayout() {
  const c = siteConfig
  const t =
    c.lang === 'es'
      ? {
          services: 'Servicios',
          about: c.about.heading,
          work: 'Trabajos recientes',
          testimonials: 'Lo que dicen',
          contact: 'Contacto',
          phone: 'Teléfono',
          email: 'Correo',
          address: 'Dirección',
          hours: 'Horario',
          callNow: 'Llamar ahora',
          quote: 'Cotización por WhatsApp',
          quoteShort: 'Cotizar',
          serviceArea: 'Zona de cobertura',
          emergency: 'Atención de emergencia 24/7',
          licensed: 'Licenciado y asegurado',
          experience: 'de experiencia',
          response: 'Respuesta rápida',
        }
      : {
          services: 'Services',
          about: c.about.heading,
          work: 'Recent work',
          testimonials: 'What they say',
          contact: 'Contact',
          phone: 'Phone',
          email: 'Email',
          address: 'Address',
          hours: 'Hours',
          callNow: 'Call now',
          quote: 'Quote on WhatsApp',
          quoteShort: 'Get a quote',
          serviceArea: 'Service area',
          emergency: '24/7 emergency service',
          licensed: 'Licensed & insured',
          experience: 'of experience',
          response: 'Fast response',
        }

  const links: NavLink[] = [
    { label: t.services, href: '#servicios' },
    { label: t.about, href: '#nosotros' },
    { label: t.contact, href: '#contacto' },
  ]

  const wa = c.contact.whatsapp
  const tel = c.contact.phone ? `tel:${c.contact.phone.replace(/\s/g, '')}` : undefined
  const emergency =
    /24\s*\/?\s*7|emergenc/i.test(c.contact.hours ?? '') ||
    /24\s*\/?\s*7|emergenc/i.test(c.business.description)
  const years = c.business.foundedYear
    ? new Date().getFullYear() - c.business.foundedYear
    : undefined

  // Trust strip items, driven from credentials + stats + foundedYear. Hidden
  // entirely when nothing resolves.
  type Trust = { icon: 'shield' | 'clock' | 'check'; label: string }
  const trust: Trust[] = []
  if (c.credentials?.length) {
    trust.push({ icon: 'shield', label: t.licensed })
  }
  if (years && years > 0) {
    trust.push({ icon: 'clock', label: `${years}+ ${c.lang === 'es' ? 'años' : 'years'} ${t.experience}` })
  }
  for (const s of c.stats ?? []) {
    if (trust.length >= 4) break
    trust.push({ icon: 'check', label: `${s.value} ${s.label}` })
  }

  return (
    <>
      <Nav
        businessName={c.business.name}
        logoSrc={c.media?.logo?.src}
        logoAlt={c.media?.logo?.alt}
        links={links}
        ctaLabel={t.callNow}
        ctaHref={tel ?? wa ?? c.cta.buttonHref}
        lang={c.lang}
        wordmarkClass="font-[var(--font-display)] font-extrabold uppercase tracking-tight"
      />

      <main id="main-content" tabIndex={-1}>
        {/* Hero: bold banded, asymmetric. Brand-primary panel carries the name
            + dual CTA; an optional image fills the right band. */}
        <header className="trades-hero">
          <div className="container grid items-stretch gap-0 lg:grid-cols-12">
            <div className="trades-hero-panel lg:col-span-7" data-reveal>
              <p className="trades-eyebrow">{c.business.tagline}</p>
              <h1 className="trades-hero-title">{c.business.name}</h1>
              <p className="trades-hero-desc">{c.business.description}</p>
              <div className="mt-8 flex flex-wrap gap-3">
                {tel ? (
                  <a href={tel} className="btn trades-btn-call px-7 py-4">
                    <PhoneIcon /> {t.callNow}
                  </a>
                ) : null}
                {wa ? (
                  <a
                    href={wa}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${t.quote} — ${c.business.name}`}
                    className="btn trades-btn-wa px-7 py-4"
                  >
                    <WhatsAppIcon /> {t.quote}
                  </a>
                ) : (
                  <a
                    href={c.cta.buttonHref}
                    className="btn trades-btn-wa px-7 py-4"
                    {...(/^https?:/.test(c.cta.buttonHref)
                      ? { target: '_blank', rel: 'noopener noreferrer' }
                      : {})}
                  >
                    {c.cta.buttonLabel}
                  </a>
                )}
              </div>
            </div>
            <div className="trades-hero-media lg:col-span-5" data-reveal>
              {c.media?.hero ? (
                <img
                  src={c.media.hero.src}
                  alt={c.media.hero.alt}
                  width={640}
                  height={720}
                  className="trades-hero-img"
                  style={{ objectPosition: c.media.hero.focalPoint ?? 'center' }}
                />
              ) : (
                <div className="trades-hero-fallback" role="img" aria-label={c.business.name}>
                  <ToolGlyph size={160} />
                </div>
              )}
            </div>
          </div>
        </header>

        {/* Availability / service-area strip: hours + area + emergency line */}
        {c.contact.hours || c.schema.areaServed || emergency ? (
          <section className="trades-avail">
            <div className="container flex flex-wrap items-center gap-x-8 gap-y-3">
              {c.contact.hours ? (
                <span className="trades-avail-item">
                  <ClockIcon size={18} /> {c.contact.hours}
                </span>
              ) : null}
              {c.schema.areaServed ? (
                <span className="trades-avail-item">
                  <ShieldIcon size={18} /> {t.serviceArea}: {c.schema.areaServed}
                </span>
              ) : null}
              {emergency ? (
                <span className="trades-avail-emergency">{t.emergency}</span>
              ) : null}
            </div>
          </section>
        ) : null}

        {/* Services: dense grid of sturdy cards */}
        <section id="servicios" className="section">
          <div className="container">
            <h2 className="section-heading font-[var(--font-display)] font-extrabold uppercase tracking-tight" data-reveal>
              {t.services}
            </h2>
            <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {c.services.map((s, i) => (
                <div key={s.title} className="trades-service-card" data-reveal>
                  <span className="trades-service-num" aria-hidden="true">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <h3 className="trades-service-title">{s.title}</h3>
                  <p className="trades-service-desc">{s.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Trust strip: licensed/insured + years + stats */}
        {trust.length ? (
          <section className="trades-trust">
            <div className="container grid grid-cols-2 gap-6 md:grid-cols-4" data-reveal>
              {trust.map((item, i) => (
                <div key={i} className="trades-trust-item">
                  {item.icon === 'shield' ? (
                    <ShieldIcon size={26} />
                  ) : item.icon === 'clock' ? (
                    <ClockIcon size={26} />
                  ) : (
                    <CheckIcon size={26} />
                  )}
                  <span className="trades-trust-label">{item.label}</span>
                </div>
              ))}
            </div>
          </section>
        ) : null}

        {/* About: blocky split with checklist */}
        <section id="nosotros" className="section bg-[var(--neutral-05)]">
          <div className="container grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7" data-reveal>
              <h2 className="section-heading font-[var(--font-display)] font-extrabold uppercase tracking-tight">
                {c.about.heading}
              </h2>
              <p className="mt-6 max-w-2xl leading-[1.6] text-[var(--neutral-70)]">{c.about.body}</p>
            </div>
            {c.about.highlights?.length ? (
              <ul className="flex flex-col justify-center gap-3 lg:col-span-5" data-reveal>
                {c.about.highlights.map((h) => (
                  <li key={h} className="flex items-start gap-3">
                    <CheckIcon className="mt-0.5 shrink-0 text-[var(--brand-primary)]" size={22} />
                    <span className="font-semibold text-[var(--neutral-90)]">{h}</span>
                  </li>
                ))}
              </ul>
            ) : null}
          </div>
        </section>

        {/* Recent work gallery (optional, before/after framing) */}
        {c.media?.gallery?.length ? (
          <section className="section">
            <div className="container">
              <h2 className="section-heading font-[var(--font-display)] font-extrabold uppercase tracking-tight" data-reveal>
                {t.work}
              </h2>
              <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {c.media.gallery.map((g, i) => (
                  <figure key={i} className="trades-work-cell" data-reveal>
                    <img
                      src={g.src}
                      alt={g.alt}
                      loading="lazy"
                      className="trades-work-img"
                    />
                    {g.caption ? <figcaption className="trades-work-caption">{g.caption}</figcaption> : null}
                  </figure>
                ))}
              </div>
            </div>
          </section>
        ) : null}

        {/* Testimonials (optional) */}
        {c.testimonials?.length ? (
          <section className="section bg-[var(--neutral-05)]">
            <div className="container">
              <h2 className="section-heading font-[var(--font-display)] font-extrabold uppercase tracking-tight" data-reveal>
                {t.testimonials}
              </h2>
              <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {c.testimonials.map((tm, i) => (
                  <blockquote key={i} className="trades-quote" data-reveal>
                    <p className="leading-[1.5] text-[var(--neutral-90)]">“{tm.quote}”</p>
                    <footer className="mt-4 label">
                      {tm.author}
                      {tm.role ? ` · ${tm.role}` : ''}
                    </footer>
                  </blockquote>
                ))}
              </div>
            </div>
          </section>
        ) : null}

        {/* CTA banner: high-contrast, urgent */}
        <section className="trades-cta">
          <div className="container grid items-center gap-6 lg:grid-cols-12" data-reveal>
            <div className="lg:col-span-7">
              <h2 className="font-[var(--font-display)] text-[length:var(--step-4)] font-extrabold uppercase leading-[1.05] tracking-tight text-[var(--on-primary)]">
                {c.cta.heading}
              </h2>
              <p className="mt-3 max-w-2xl leading-[1.6] text-[var(--on-primary)] opacity-90">{c.cta.body}</p>
            </div>
            <div className="flex flex-wrap gap-3 lg:col-span-5 lg:justify-end">
              {tel ? (
                <a href={tel} className="btn btn-on-primary px-7 py-4">
                  <PhoneIcon /> {t.callNow}
                </a>
              ) : null}
              {wa ? (
                <a
                  href={wa}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${t.quote} — ${c.business.name}`}
                  className="btn btn-on-primary-outline px-7 py-4"
                >
                  <WhatsAppIcon /> {t.quoteShort}
                </a>
              ) : (
                <a
                  href={c.cta.buttonHref}
                  className="btn btn-on-primary px-7 py-4"
                  {...(/^https?:/.test(c.cta.buttonHref)
                    ? { target: '_blank', rel: 'noopener noreferrer' }
                    : {})}
                >
                  {c.cta.buttonLabel}
                </a>
              )}
            </div>
          </div>
        </section>

        <Contact labels={t} />
      </main>

      <Footer links={links} />
    </>
  )
}
