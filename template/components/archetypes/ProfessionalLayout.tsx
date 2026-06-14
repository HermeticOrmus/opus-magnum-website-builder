import { siteConfig } from '@/site.config'
import Nav, { type NavLink } from '@/components/shared/Nav'
import Footer from '@/components/shared/Footer'
import Contact from '@/components/shared/Contact'
import { Button } from '@/components/shared/Button'

// professional — Expert Authority. Editorial Müller-Brockmann grid, full-width
// typographic hero, dl-based service list, count-up stats bar, sidebar about.
export default function ProfessionalLayout() {
  const c = siteConfig
  const t = c.lang === 'es'
    ? { services: 'Servicios', team: 'El equipo', testimonials: 'Referencias', contact: 'Contacto', phone: 'Teléfono', email: 'Correo', address: 'Dirección', hours: 'Horario', consult: 'Solicitar consulta', quote: 'Solicitar cotización', aboutLabel: 'Sobre la firma' }
    : { services: 'Services', team: 'The team', testimonials: 'References', contact: 'Contact', phone: 'Phone', email: 'Email', address: 'Address', hours: 'Hours', consult: 'Request consultation', quote: 'Request a quote', aboutLabel: 'About the firm' }

  const links: NavLink[] = [
    { label: t.services, href: '#servicios' },
    { label: c.about.heading, href: '#nosotros' },
    { label: t.contact, href: '#contacto' },
  ]
  const half = Math.ceil(c.services.length / 2)
  const cols = [c.services.slice(0, half), c.services.slice(half)]

  return (
    <>
      <Nav
        businessName={c.business.name}
        logoSrc={c.media?.logo?.src}
        logoAlt={c.media?.logo?.alt}
        links={links}
        ctaLabel={t.consult}
        ctaHref={c.cta.buttonHref}
        lang={c.lang}
        wordmarkClass="font-[var(--font-display)]"
      />

      <main id="main-content" tabIndex={-1}>
        {/* Editorial hero: full-width type, optional right-column portrait */}
        <header className="section pt-28 sm:pt-36">
          <div className="container grid gap-8 lg:grid-cols-12">
            <div className="lg:col-span-2" aria-hidden="true">
              <span className="pro-margin-label">01 — {c.business.tagline}</span>
            </div>
            <div className={c.media?.hero ? 'lg:col-span-6' : 'lg:col-span-10'} data-reveal>
              <h1 className="font-[var(--font-display)] text-[length:var(--step-6)] font-bold leading-[1.05] tracking-[-0.02em]">
                {c.business.name}
              </h1>
              <p className="mt-6 max-w-[60ch] font-[var(--font-body)] text-[length:var(--step-1)] font-light leading-[1.5] text-[var(--neutral-70)]">
                {c.business.description}
              </p>
              {!c.media?.hero ? <div className="pro-hero-rule" /> : null}
              <div className="mt-9 flex flex-col items-start gap-3">
                <Button href={c.cta.buttonHref} variant="primary">{c.cta.buttonLabel}</Button>
                {c.contact.phone ? (
                  <Button href={`tel:${c.contact.phone.replace(/\s/g, '')}`} variant="ghost" external={false}>
                    {c.contact.phone}
                  </Button>
                ) : null}
              </div>
            </div>
            {c.media?.hero ? (
              <div className="lg:col-span-4" data-reveal>
                <img
                  src={c.media.hero.src}
                  alt={c.media.hero.alt}
                  width={480}
                  height={600}
                  className="w-full rounded-[var(--radius)] object-cover"
                  style={{ aspectRatio: '4 / 5', objectPosition: c.media.hero.focalPoint ?? 'center' }}
                />
              </div>
            ) : null}
          </div>
        </header>

        {/* Credential strip as a compact rule list */}
        {c.credentials?.length ? (
          <section className="section-tight">
            <div className="container grid gap-6 lg:grid-cols-12">
              <div className="lg:col-span-2" />
              <ul className="grid gap-x-10 gap-y-3 sm:grid-cols-2 lg:col-span-10" data-reveal>
                {c.credentials.map((cr, i) => (
                  <li key={i} className="pro-credential">
                    <span className="font-[var(--font-body)] font-semibold text-[var(--neutral-90)]">{cr.title}</span>
                    {cr.issuingBody ? <span className="text-[var(--neutral-40)]"> — {cr.issuingBody}</span> : null}
                    {cr.year ? <span className="text-[var(--neutral-40)]"> {cr.year}</span> : null}
                  </li>
                ))}
              </ul>
            </div>
          </section>
        ) : null}

        {/* Services as a structured dl, two columns */}
        <section id="servicios" className="section">
          <div className="container grid gap-8 lg:grid-cols-12">
            <div className="lg:col-span-2" aria-hidden="true">
              <span className="pro-margin-label">02 — {t.services}</span>
            </div>
            <div className="lg:col-span-10">
              <h2 className="section-heading font-[var(--font-display)] font-normal" data-reveal>{t.services}</h2>
              <div className="mt-10 grid gap-x-10 md:grid-cols-2">
                {cols.map((col, ci) => (
                  <dl key={ci} className="flex flex-col">
                    {col.map((s) => (
                      <div key={s.title} className="pro-service" data-reveal>
                        <dt className="font-[var(--font-body)] text-[length:var(--step-1)] font-semibold text-[var(--neutral-90)]">{s.title}</dt>
                        <dd className="mt-2 leading-[1.6] text-[var(--neutral-70)]">{s.description}</dd>
                      </div>
                    ))}
                  </dl>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Stats bar with CSS count-up */}
        {c.stats && c.stats.length >= 2 ? (
          <section className="section" style={{ background: 'var(--brand-primary)' }}>
            <div className="container grid grid-cols-2 gap-8 text-center sm:grid-cols-4">
              {c.stats.map((s) => (
                <div key={s.label} data-reveal>
                  <ProStat value={s.value} />
                  <div className="label mt-2 text-[var(--on-primary)]">{s.label}</div>
                </div>
              ))}
            </div>
          </section>
        ) : null}

        {/* About: sidebar layout, rotated label */}
        <section id="nosotros" className="section bg-[var(--neutral-05)]">
          <div className="container grid gap-8 lg:grid-cols-12">
            <div className="lg:col-span-3">
              <span className="pro-rotated-label" aria-hidden="true">{t.aboutLabel}</span>
            </div>
            <div className="lg:col-span-9" data-reveal>
              <h2 className="section-heading font-[var(--font-display)] font-normal">{c.about.heading}</h2>
              <p className="mt-6 max-w-[68ch] leading-[1.6] text-[var(--neutral-70)]">{c.about.body}</p>
              {c.about.highlights?.length ? (
                <ul className="mt-6 flex flex-wrap gap-2">
                  {c.about.highlights.map((h) => (
                    <li key={h} className="pro-tag">{h}</li>
                  ))}
                </ul>
              ) : null}
            </div>
          </div>
        </section>

        {/* Team (optional, grayscale grid) */}
        {c.team?.length ? (
          <section className="section">
            <div className="container">
              <h2 className="section-heading font-[var(--font-display)] font-normal" data-reveal>{t.team}</h2>
              <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
                {c.team.map((m) => (
                  <div key={m.name} data-reveal>
                    {m.photoSrc ? (
                      <img src={m.photoSrc} alt={m.name} width={300} height={360} loading="lazy" className="pro-team-photo w-full object-cover" style={{ aspectRatio: '5 / 6' }} />
                    ) : (
                      <div className="pro-team-fallback" aria-hidden="true">{m.name.charAt(0)}</div>
                    )}
                    <h3 className="mt-3 font-[var(--font-display)] text-[length:var(--step-1)]">{m.name}</h3>
                    <p className="label mt-1">{m.role}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>
        ) : null}

        {/* Testimonials quote strip (optional) */}
        {c.testimonials?.length ? (
          <section className="section bg-[var(--neutral-05)]">
            <div className="container grid gap-8 md:grid-cols-2">
              {c.testimonials.map((tm, i) => (
                <blockquote key={i} className="pro-quote" data-reveal>
                  <p className="font-[var(--font-display)] text-[length:var(--step-2)] leading-[1.4]">“{tm.quote}”</p>
                  <footer className="mt-4 label">{tm.author}{tm.role ? ` · ${tm.role}` : ''}</footer>
                </blockquote>
              ))}
            </div>
          </section>
        ) : null}

        {/* CTA high-contrast bar */}
        <section className="section" style={{ background: 'var(--brand-primary)' }}>
          <div className="container grid items-center gap-6 lg:grid-cols-12" data-reveal>
            <div className="lg:col-span-8">
              <h2 className="font-[var(--font-display)] text-[length:var(--step-3)] text-[var(--on-primary)]">{c.cta.heading}</h2>
              <p className="mt-3 max-w-2xl leading-[1.6] text-[var(--on-primary)] opacity-90">{c.cta.body}</p>
            </div>
            <div className="lg:col-span-4 lg:text-right">
              <a href={c.cta.buttonHref} className="btn btn-on-primary px-7 py-3" {...(/^https?:/.test(c.cta.buttonHref) ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
                {c.cta.buttonLabel}
              </a>
            </div>
          </div>
        </section>

        <Contact labels={t} bg="var(--brand-paper)" />
      </main>

      <Footer links={links} />
    </>
  )
}

// Stat numeral. When the value is a clean integer (optionally with a single
// prefix/suffix like "+" or "%"), it counts up via @property + counter() —
// pure CSS, no JS. Otherwise (e.g. "4.9★", "$8,000+") it renders the static
// formatted string. @property is unsupported in Firefox <=127; there the
// counter shows its final value immediately. Reduced-motion is honored in CSS.
function ProStat({ value }: { value: string }) {
  const m = value.match(/^([^\d]*)(\d{1,9})([^\d]*)$/)
  if (m) {
    const [, prefix, digits, suffix] = m
    return (
      <div className="pro-stat-num font-[var(--font-display)] text-[var(--on-primary)]">
        {prefix}
        <span
          className="pro-count"
          style={{ ['--target' as string]: digits }}
          aria-hidden="true"
        />
        <span className="sr-only">{digits}</span>
        {suffix}
      </div>
    )
  }
  return (
    <div className="pro-stat-num font-[var(--font-display)] text-[var(--on-primary)]">{value}</div>
  )
}
