import { siteConfig } from '@/site.config'
import Nav, { type NavLink } from '@/components/shared/Nav'
import Footer from '@/components/shared/Footer'
import Contact from '@/components/shared/Contact'
import CategoryFilterAria from '@/components/shared/CategoryFilterAria'
import type { Product } from '@/lib/types'

// retail — Confident + inviting. Typographic left-aligned hero + featured
// product cards, CSS-only category filter, product grid, compact brand story.
export default function RetailLayout() {
  const c = siteConfig
  const t = c.lang === 'es'
    ? { products: 'Productos', all: 'Todos', about: c.about.heading, contact: 'Contacto', phone: 'Teléfono', email: 'Correo', address: 'Dirección', hours: 'Horario', shop: 'Comprar', consult: 'Consultar', catalog: 'Ver catálogo completo' }
    : { products: 'Products', all: 'All', about: c.about.heading, contact: 'Contact', phone: 'Phone', email: 'Email', address: 'Address', hours: 'Hours', shop: 'Shop', consult: 'Enquire', catalog: 'View full catalog' }

  // products take priority; fall back to gallery-as-products, then services.
  const products: Product[] = c.products?.length
    ? c.products
    : (c.media?.gallery?.length
        ? c.media.gallery.map((g) => ({ name: g.caption ?? g.alt, imageSrc: g.src, imageAlt: g.alt }))
        : [])

  const links: NavLink[] = [
    ...(products.length ? [{ label: t.products, href: '#productos' }] : []),
    { label: t.about, href: '#nosotros' },
    { label: t.contact, href: '#contacto' },
  ]
  const ctaHref = c.catalogUrl ?? c.contact.whatsapp ?? c.cta.buttonHref

  const featured = products.slice(0, 2)
  const grid = products.slice(2)
  const categories = Array.from(new Set(products.map((p) => p.category).filter((x): x is string => !!x)))

  return (
    <>
      <Nav
        businessName={c.business.name}
        logoSrc={c.media?.logo?.src}
        logoAlt={c.media?.logo?.alt}
        links={links}
        ctaLabel={t.shop}
        ctaHref={ctaHref}
        lang={c.lang}
        wordmarkClass="font-[var(--font-display)] font-bold"
      />

      <main id="main-content" tabIndex={-1}>
        {/* Typographic hero + featured products */}
        <header className="section pt-28 sm:pt-32">
          <div className="container">
            <p className="label" data-reveal>{c.business.tagline}</p>
            <h1 className="mt-3 max-w-4xl font-[var(--font-display)] text-[length:var(--step-6)] font-extrabold leading-[1.02] tracking-[-0.03em]" data-reveal>
              {c.business.name}
            </h1>
            <p className="mt-5 max-w-2xl leading-[1.6] text-[var(--neutral-70)]" data-reveal>{c.business.description}</p>

            {featured.length ? (
              <div className="mt-12 grid gap-6 lg:grid-cols-12">
                {featured.map((p, i) => (
                  <article key={p.name} className={`retail-featured ${i === 0 ? 'lg:col-span-8' : 'lg:col-span-4'}`} data-reveal>
                    <ProductMedia product={p} ratio="3 / 4" priority={i === 0} sizes="(max-width:1024px) 100vw, 50vw" />
                    <div className="retail-featured-bar" />
                    <h2 className="mt-4 font-[var(--font-display)] text-[length:var(--step-1)] font-bold">{p.name}</h2>
                    {p.price ? <p className="retail-price" aria-label={`Precio: ${p.price}`}>{p.price}</p> : null}
                  </article>
                ))}
              </div>
            ) : null}
          </div>
        </header>

        {/* Product grid with CSS-only category filter */}
        {grid.length || categories.length ? (
          <section id="productos" className="section bg-[var(--neutral-05)]">
            <div className="container retail-shop">
              {categories.length ? (
                <>
                  <style dangerouslySetInnerHTML={{ __html: filterCss(categories) }} />
                  <fieldset className="retail-filter" data-reveal>
                    <legend className="sr-only">{t.products}</legend>
                    <input type="radio" name="category-filter" id="cat-all" value="all" defaultChecked className="sr-only" />
                    <label htmlFor="cat-all" className="retail-pill">{t.all}</label>
                    {categories.map((cat) => (
                      <span key={cat} className="contents">
                        <input type="radio" name="category-filter" id={`cat-${slug(cat)}`} value={cat} className="sr-only" />
                        <label htmlFor={`cat-${slug(cat)}`} className="retail-pill">{cat}</label>
                      </span>
                    ))}
                  </fieldset>
                </>
              ) : null}

              <div id="product-grid" className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {grid.map((p, i) => (
                  <article
                    key={p.name}
                    className="product-card"
                    data-category={p.category ? slug(p.category) : ''}
                    data-reveal
                    style={{ ['--stagger' as string]: String(Math.min(i, 5)) }}
                  >
                    <div className="product-card-media">
                      <ProductMedia product={p} ratio="4 / 3" sizes="(max-width:640px) 100vw, (max-width:1024px) 50vw, 33vw" />
                    </div>
                    {p.category ? <p className="retail-cat-label">{p.category}</p> : null}
                    <h3 className="mt-1 font-[var(--font-display)] text-[length:var(--step-0)] font-semibold">{p.name}</h3>
                    {p.description ? <p className="mt-1 text-[length:var(--step--1)] text-[var(--neutral-70)]">{p.description}</p> : null}
                    {p.price ? <p className="retail-price mt-1" aria-label={`Precio: ${p.price}`}>{p.price}</p> : null}
                  </article>
                ))}
              </div>
              {categories.length ? <CategoryFilterAria /> : null}

              {c.catalogUrl ? (
                <div className="mt-12 text-center" data-reveal>
                  <a href={c.catalogUrl} className="btn btn-secondary px-7 py-3" target="_blank" rel="noopener noreferrer">{t.catalog}</a>
                </div>
              ) : null}
            </div>
          </section>
        ) : (
          // services fallback when no products at all
          <section id="productos" className="section bg-[var(--neutral-05)]">
            <div className="container">
              <h2 className="section-heading font-[var(--font-display)] font-bold" data-reveal>{t.products}</h2>
              <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {c.services.map((s) => (
                  <article key={s.title} className="product-card" data-reveal>
                    <h3 className="font-[var(--font-display)] text-[length:var(--step-1)] font-semibold">{s.title}</h3>
                    <p className="mt-2 text-[length:var(--step--1)] text-[var(--neutral-70)]">{s.description}</p>
                  </article>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Compact brand story */}
        <section id="nosotros" className="section">
          <div className="container grid gap-8 lg:grid-cols-2">
            <h2 className="section-heading font-[var(--font-display)] font-bold" data-reveal>{c.about.heading}</h2>
            <div data-reveal>
              <p className="leading-[1.6] text-[var(--neutral-70)]">{c.about.body}</p>
              {c.about.highlights?.length ? (
                <ul className="mt-5 flex flex-wrap gap-2">
                  {c.about.highlights.map((h) => (
                    <li key={h} className="retail-tag">{h}</li>
                  ))}
                </ul>
              ) : null}
            </div>
          </div>
        </section>

        {/* Stats (optional) */}
        {c.stats && c.stats.length >= 2 ? (
          <section className="section-tight bg-[var(--neutral-05)]">
            <div className="container grid grid-cols-2 gap-8 text-center sm:grid-cols-4" data-reveal>
              {c.stats.map((s) => (
                <div key={s.label}>
                  <div className="font-[var(--font-display)] text-[length:var(--step-4)] font-extrabold text-[var(--brand-accent)]">{s.value}</div>
                  <div className="label mt-1">{s.label}</div>
                </div>
              ))}
            </div>
          </section>
        ) : null}

        {/* Testimonials (optional) */}
        {c.testimonials?.length ? (
          <section className="section">
            <div className="container grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {c.testimonials.map((tm, i) => (
                <blockquote key={i} className="testimonial-card" data-reveal>
                  <p className="leading-[1.5]">“{tm.quote}”</p>
                  <footer className="mt-4 label">{tm.author}{tm.role ? ` · ${tm.role}` : ''}</footer>
                </blockquote>
              ))}
            </div>
          </section>
        ) : null}

        {/* Strong CTA bar */}
        <section className="section" style={{ background: 'var(--brand-primary)' }}>
          <div className="container grid items-center gap-6 lg:grid-cols-12" data-reveal>
            <div className="lg:col-span-8">
              <h2 className="font-[var(--font-display)] text-[length:var(--step-4)] font-extrabold text-[var(--on-primary)]">{c.cta.heading}</h2>
              <p className="mt-3 max-w-2xl leading-[1.6] text-[var(--on-primary)] opacity-90">{c.cta.body}</p>
            </div>
            <div className="flex flex-wrap gap-3 lg:col-span-4 lg:justify-end">
              <a href={ctaHref} className="btn btn-on-primary px-7 py-3 retail-cta-1" {...(/^https?:/.test(ctaHref) ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>{c.cta.buttonLabel}</a>
              {c.contact.whatsapp && c.contact.whatsapp !== ctaHref ? (
                <a href="#contacto" className="btn btn-on-primary-outline px-7 py-3 retail-cta-2">{t.contact}</a>
              ) : null}
            </div>
          </div>
        </section>

        <Contact labels={t} headingFont="var(--font-display)" bg="var(--brand-paper)" />
      </main>

      <Footer links={links} />
    </>
  )
}

function slug(s: string): string {
  return s
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
}

// Emit one CSS rule per category. When that category's radio is checked, every
// product card whose data-category does NOT match is filtered out. Pure CSS
// via :has(); browsers without :has() ignore these rules and show all cards.
// Both the data-category attribute and the CSS selector use the slug value to
// avoid attribute selector injection from raw category strings.
function filterCss(categories: string[]): string {
  return categories
    .map(
      (cat) =>
        `.retail-shop:has(#cat-${slug(cat)}:checked) .product-card:not([data-category="${slug(cat)}"]){visibility:hidden;opacity:0;position:absolute;pointer-events:none;transform:scale(0.96);}`,
    )
    .join('')
}

function ProductMedia({
  product,
  ratio,
  priority,
  sizes,
}: {
  product: Product
  ratio: string
  priority?: boolean
  sizes?: string
}) {
  if (product.imageSrc) {
    return (
      <img
        src={product.imageSrc}
        alt={product.imageAlt ?? product.name}
        loading={priority ? 'eager' : 'lazy'}
        sizes={sizes}
        className="retail-product-img"
        style={{ aspectRatio: ratio }}
      />
    )
  }
  return (
    <div className="retail-product-fallback" style={{ aspectRatio: ratio }} role="img" aria-label={product.name}>
      <span>{product.name.charAt(0)}</span>
    </div>
  )
}
