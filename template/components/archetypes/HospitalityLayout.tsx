import { siteConfig } from '@/site.config'
import Nav, { type NavLink } from '@/components/shared/Nav'
import Footer from '@/components/shared/Footer'
import Contact from '@/components/shared/Contact'
import MenuTabs from '@/components/shared/MenuTabs'
import ParallaxHero from '@/components/shared/ParallaxHero'

// hospitality — Premium Craftsman. Full-bleed 100vh image hero (or gradient +
// tile pattern fallback), tagline interlude, services, tabbed menu, masonry
// gallery, immersive about, large testimonial, reservation CTA.
export default function HospitalityLayout() {
  const c = siteConfig
  const t = c.lang === 'es'
    ? { services: 'Experiencia', menu: 'Menú', gallery: 'Galería', about: c.about.heading, contact: 'Contacto', phone: 'Teléfono', email: 'Correo', address: 'Dirección', hours: 'Horario', reserve: 'Reservar', check: 'Consultar disponibilidad' }
    : { services: 'Experience', menu: 'Menu', gallery: 'Gallery', about: c.about.heading, contact: 'Contact', phone: 'Phone', email: 'Email', address: 'Address', hours: 'Hours', reserve: 'Reserve', check: 'Check availability' }

  const reserveHref = c.reservationUrl ?? c.contact.whatsapp ?? c.cta.buttonHref
  const links: NavLink[] = [
    ...(c.menu?.length ? [{ label: t.menu, href: '#menu' }] : []),
    { label: t.about, href: '#nosotros' },
    { label: t.contact, href: '#contacto' },
  ]
  const gallery = c.media?.gallery ?? []
  const aboutImage = gallery[0]

  return (
    <>
      <Nav
        businessName={c.business.name}
        logoSrc={c.media?.logo?.src}
        logoAlt={c.media?.logo?.alt}
        links={links}
        ctaLabel={t.reserve}
        ctaHref={reserveHref}
        lang={c.lang}
        wordmarkClass="font-[var(--font-display)] text-[length:var(--step-1)]"
      />

      <main id="main-content" tabIndex={-1}>
        {/* Full-bleed hero */}
        <header className="hosp-hero">
          {c.media?.hero ? (
            <ParallaxHero src={c.media.hero.src} alt={c.media.hero.alt} focalPoint={c.media.hero.focalPoint} />
          ) : (
            <div className="hosp-hero-fallback" role="img" aria-label={c.business.name} />
          )}
          <div className="hosp-hero-overlay" />
          <div className="hosp-hero-content container">
            <h1 className="hosp-hero-title font-[var(--font-display)]">{c.business.name}</h1>
          </div>
        </header>

        {/* Tagline interlude */}
        <section className="hosp-interlude">
          <div className="container">
            <p className="font-[var(--font-display)] text-[length:var(--step-4)] font-medium italic leading-[1.3]" data-reveal>
              {c.business.tagline}
            </p>
          </div>
        </section>

        {/* Services / highlights */}
        <section className="section bg-[var(--brand-primary-10)]">
          <div className="container">
            <h2 className="section-heading font-[var(--font-display)] not-italic" data-reveal>{t.services}</h2>
            <div className="mt-12 grid gap-10 md:grid-cols-2 lg:grid-cols-3">
              {c.services.map((s) => (
                <div key={s.title} data-reveal>
                  <h3 className="font-[var(--font-display)] text-[length:var(--step-2)] font-medium italic">{s.title}</h3>
                  <p className="mt-3 leading-[1.65] text-[var(--neutral-70)]">{s.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Menu (tabs) or availability CTA fallback */}
        <section id="menu" className="section">
          <div className="container">
            <h2 className="section-heading font-[var(--font-display)] not-italic" data-reveal>{t.menu}</h2>
            <div className="mt-10" data-reveal>
              {c.menu?.length ? (
                <MenuTabs menu={c.menu} />
              ) : (
                <a href={reserveHref} className="btn btn-primary px-7 py-3" {...(/^https?:/.test(reserveHref) ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
                  {t.check}
                </a>
              )}
            </div>
          </div>
        </section>

        {/* Gallery masonry band (hidden if <2 items) */}
        {gallery.length >= 2 ? (
          <section className="hosp-gallery" aria-label={t.gallery}>
            {gallery.map((g, i) => (
              <figure key={i} className="hosp-gallery-cell">
                <img src={g.src} alt={g.alt} loading="lazy" className="hosp-gallery-img" />
                {g.caption ? <figcaption className="sr-only">{g.caption}</figcaption> : null}
              </figure>
            ))}
          </section>
        ) : null}

        {/* About: image-led or initial-cap */}
        <section id="nosotros" className="section" style={{ background: 'var(--brand-primary-10)' }}>
          <div className="container grid items-center gap-10 lg:grid-cols-2">
            {aboutImage ? (
              <div data-reveal>
                <img src={aboutImage.src} alt={aboutImage.alt} loading="lazy" className="w-full rounded-[var(--radius)] object-cover" style={{ aspectRatio: '16 / 9' }} />
              </div>
            ) : null}
            <div data-reveal className={aboutImage ? '' : 'lg:col-span-2 max-w-3xl mx-auto'}>
              <h2 className="section-heading font-[var(--font-display)] not-italic">{c.about.heading}</h2>
              <p className={`mt-6 leading-[1.7] text-[var(--neutral-70)] ${aboutImage ? '' : 'hosp-dropcap'}`}>{c.about.body}</p>
            </div>
          </div>
        </section>

        {/* Large testimonial (optional) */}
        {c.testimonials?.length ? (
          <section className="section">
            <div className="container text-center" data-reveal>
              <blockquote className="mx-auto max-w-3xl">
                <p className="font-[var(--font-display)] text-[length:var(--step-3)] italic leading-[1.4]">“{c.testimonials[0].quote}”</p>
                <footer className="mt-6 label">{c.testimonials[0].author}{c.testimonials[0].role ? ` · ${c.testimonials[0].role}` : ''}</footer>
              </blockquote>
            </div>
          </section>
        ) : null}

        {/* Reservation CTA */}
        <section className="section" style={{ background: 'var(--brand-primary)' }}>
          <div className="container text-center" data-reveal>
            <h2 className="font-[var(--font-display)] text-[length:var(--step-3)] italic text-[var(--on-primary)]">{c.cta.heading}</h2>
            <p className="mx-auto mt-4 max-w-xl leading-[1.65] text-[var(--on-primary)] opacity-90">{c.cta.body}</p>
            <div className="mt-9">
              <a href={reserveHref} className="btn btn-on-primary px-8 py-3.5" {...(/^https?:/.test(reserveHref) ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
                {t.reserve}
              </a>
            </div>
          </div>
        </section>

        <Contact labels={t} headingFont="var(--font-display)" bg="var(--brand-paper)" />
      </main>

      <Footer links={links} />
    </>
  )
}
