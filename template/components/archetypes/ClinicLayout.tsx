import { siteConfig } from '@/site.config'
import Nav, { type NavLink } from '@/components/shared/Nav'
import Footer from '@/components/shared/Footer'
import { Button } from '@/components/shared/Button'
import Contact from '@/components/shared/Contact'
import { CheckIcon, WhatsAppIcon, MedicalGlyph } from '@/components/shared/icons'

// clinic — Trusted Partner. Asymmetric 7-5 trust split hero, alternating
// service rows, credential pills, offset about, optional team/testimonials/stats.
export default function ClinicLayout() {
  const c = siteConfig
  const t = c.lang === 'es'
    ? { services: 'Servicios', about: c.about.heading, team: 'Nuestro equipo', testimonials: 'Lo que dicen', contact: 'Contacto', phone: 'Teléfono', email: 'Correo', address: 'Dirección', hours: 'Horario', book: 'Agendar cita' } as const
    : { services: 'Services', about: c.about.heading, team: 'Our team', testimonials: 'Testimonials', contact: 'Contact', phone: 'Phone', email: 'Email', address: 'Address', hours: 'Hours', book: 'Book appointment' } as const

  const links: NavLink[] = [
    { label: t.services, href: '#servicios' },
    { label: t.about, href: '#nosotros' },
    { label: t.contact, href: '#contacto' },
  ]
  const wa = c.contact.whatsapp
  const lead = c.about.body.split('. ')[0] + '.'
  const heroStat = c.stats?.[0]

  return (
    <>
      <Nav
        businessName={c.business.name}
        logoSrc={c.media?.logo?.src}
        logoAlt={c.media?.logo?.alt}
        links={links}
        ctaLabel={t.book}
        ctaHref={wa ?? c.cta.buttonHref}
        lang={c.lang}
        wordmarkClass="font-[var(--font-display)]"
      />

      <main id="main-content" tabIndex={-1}>
        {/* Hero: 7-5 asymmetric trust split */}
        <header className="section pt-28 sm:pt-32">
          <div className="container grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7" data-reveal>
              <p className="label">{c.business.tagline}</p>
              <h1 className="mt-4 font-[var(--font-display)] text-[length:var(--step-5)] font-medium leading-[1.1] tracking-[-0.01em]">
                {c.business.name}
              </h1>
              <p className="mt-6 max-w-xl font-[var(--font-body)] text-[length:var(--step-1)] font-light leading-[1.55] text-[var(--neutral-70)]">
                {c.business.description}
              </p>
              <div className="mt-9 flex flex-wrap gap-4">
                <Button href={c.cta.buttonHref} variant="primary">
                  {c.cta.buttonLabel}
                </Button>
                {wa ? (
                  <Button href={wa} variant="secondary" ariaLabel={`Contactar por WhatsApp a ${c.business.name}`}>
                    <WhatsAppIcon /> WhatsApp
                  </Button>
                ) : null}
              </div>
            </div>

            {/* pb-6 reserves space for the stat card protruding -16px below the frame */}
            <div className="relative pb-6 lg:col-span-5" data-reveal>
              <div className="clinic-hero-frame">
                {c.media?.hero ? (
                  <img
                    src={c.media.hero.src}
                    alt={c.media.hero.alt}
                    width={600}
                    height={760}
                    className="clinic-hero-img"
                    style={{ objectPosition: c.media.hero.focalPoint ?? 'center' }}
                  />
                ) : (
                  <div className="clinic-hero-fallback" role="img" aria-label={c.business.name}>
                    <MedicalGlyph size={140} />
                  </div>
                )}
              </div>
              {heroStat ? (
                <div className="clinic-stat-card">
                  <span className="clinic-stat-value">{heroStat.value}</span>
                  <span className="clinic-stat-label">{heroStat.label}</span>
                </div>
              ) : null}
            </div>
          </div>
        </header>

        {/* Credential strip */}
        {c.credentials?.length ? (
          <section className="section-tight bg-[var(--neutral-05)]">
            <div className="container">
              <ul className="credential-strip" data-reveal>
                {c.credentials.map((cr, i) => (
                  <li key={i} className="credential-pill">
                    <CheckIcon size={16} />
                    <span>
                      {cr.title}
                      {cr.issuingBody ? ` · ${cr.issuingBody}` : ''}
                      {cr.year ? ` (${cr.year})` : ''}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        ) : null}

        {/* Services: alternating rows */}
        <section id="servicios" className="section">
          <div className="container">
            <h2 className="section-heading font-[var(--font-display)]" data-reveal>{t.services}</h2>
            <div className="mt-12 flex flex-col gap-12">
              {c.services.map((s, i) => (
                <div
                  key={s.title}
                  className={`clinic-service-row ${i % 2 === 1 ? 'is-reverse' : ''}`}
                  data-reveal
                >
                  <div className="clinic-service-text">
                    <h3 className="font-[var(--font-display)] text-[length:var(--step-2)] font-medium text-[var(--brand-primary)]">
                      {s.title}
                    </h3>
                    <p className="mt-3 leading-[1.6] text-[var(--neutral-70)]">{s.description}</p>
                  </div>
                  <div className="clinic-service-icon" aria-hidden="true">
                    <MedicalGlyph size={64} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* About: 8-4 split with checklist */}
        <section id="nosotros" className="section bg-[var(--neutral-05)]">
          <div className="container grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-8" data-reveal>
              <h2 className="section-heading font-[var(--font-display)]">{c.about.heading}</h2>
              <p className="mt-6 max-w-2xl text-[length:var(--step-1)] font-light leading-[1.55] text-[var(--neutral-70)]">
                {lead}
              </p>
              <p className="mt-4 max-w-2xl leading-[1.6] text-[var(--neutral-70)]">{c.about.body}</p>
            </div>
            {c.about.highlights?.length ? (
              <ul className="flex flex-col justify-center gap-4 lg:col-span-4" data-reveal>
                {c.about.highlights.map((h) => (
                  <li key={h} className="flex items-start gap-3">
                    <CheckIcon className="mt-0.5 shrink-0 text-[var(--brand-primary)]" size={20} />
                    <span className="text-[var(--neutral-90)]">{h}</span>
                  </li>
                ))}
              </ul>
            ) : null}
          </div>
        </section>

        {/* Team (optional) */}
        {c.team?.length ? (
          <section className="section">
            <div className="container">
              <h2 className="section-heading font-[var(--font-display)]" data-reveal>{t.team}</h2>
              <div className={`mt-12 grid gap-8 ${c.team.length === 1 ? 'max-w-md mx-auto' : 'sm:grid-cols-2 lg:grid-cols-3'}`}>
                {c.team.map((m) => (
                  <div key={m.name} className="text-center" data-reveal>
                    {m.photoSrc ? (
                      <img src={m.photoSrc} alt={m.name} width={120} height={120} loading="lazy" className="mx-auto h-28 w-28 rounded-full object-cover" />
                    ) : (
                      <div className="team-initial mx-auto" aria-hidden="true">{m.name.charAt(0)}</div>
                    )}
                    <h3 className="mt-4 font-[var(--font-display)] text-[length:var(--step-1)] font-medium">{m.name}</h3>
                    <p className="label mt-1">{m.role}</p>
                    {m.bio ? <p className="mt-2 text-[length:var(--step--1)] text-[var(--neutral-70)]">{m.bio}</p> : null}
                  </div>
                ))}
              </div>
            </div>
          </section>
        ) : null}

        {/* Testimonials strip (optional) */}
        {c.testimonials?.length ? (
          <section className="section bg-[var(--neutral-05)]">
            <div className="container">
              <h2 className="section-heading font-[var(--font-display)]" data-reveal>{t.testimonials}</h2>
              <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {c.testimonials.map((tm, i) => (
                  <blockquote key={i} className="testimonial-card" data-reveal>
                    <p className="font-[var(--font-display)] text-[length:var(--step-1)] leading-[1.4]">“{tm.quote}”</p>
                    <footer className="mt-4 label">
                      {tm.author}{tm.role ? ` · ${tm.role}` : ''}
                    </footer>
                  </blockquote>
                ))}
              </div>
            </div>
          </section>
        ) : null}

        {/* Stats bar (optional, 2+) */}
        {c.stats && c.stats.length >= 2 ? (
          <section className="section-tight">
            <div className="container grid grid-cols-2 gap-8 text-center sm:grid-cols-4" data-reveal>
              {c.stats.map((s) => (
                <div key={s.label}>
                  <div className="font-[var(--font-display)] text-[length:var(--step-4)] font-medium text-[var(--brand-primary)]">{s.value}</div>
                  <div className="label mt-1">{s.label}</div>
                </div>
              ))}
            </div>
          </section>
        ) : null}

        {/* CTA */}
        <section className="section" style={{ background: 'var(--brand-primary)' }}>
          <div className="container text-center" data-reveal>
            <h2 className="font-[var(--font-display)] text-[length:var(--step-3)] font-medium text-[var(--on-primary)]">{c.cta.heading}</h2>
            <p className="mx-auto mt-4 max-w-xl leading-[1.6] text-[var(--on-primary)] opacity-90">{c.cta.body}</p>
            <div className="mt-9 flex justify-center gap-4">
              <a href={c.cta.buttonHref} className="btn btn-on-primary px-7 py-3" {...(/^https?:/.test(c.cta.buttonHref) ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
                {c.cta.buttonLabel}
              </a>
            </div>
          </div>
        </section>

        {/* Contact */}
        <Contact labels={t} />
      </main>

      <Footer links={links} />
    </>
  )
}
