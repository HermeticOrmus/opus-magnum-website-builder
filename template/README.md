# Ormus Demo Template

A GEO-optimized Next.js 16 template used to generate free demo websites for Panama small businesses. One config file drives the entire site, and one of five sector archetypes drives its look.

## How it works

All content lives in **`site.config.ts`**, which exports a typed `siteConfig` object. The demo-generation loop overwrites *only this file* per prospect (one business = one config = one archetype) and deploys. The rest of the template is fixed.

The `archetype` field selects one of five genuinely distinct designs — `clinic`, `professional`, `hospitality`, `retail`, `trades` — each with its own font pairing, layout signature, motion, density, and imagery treatment. The archetype is fixed at build time, so only the active archetype's two fonts load (the other eight families are never fetched). Archetypes never hardcode a palette: the body always wears the prospect's `brand` colors.

The `trades` archetype targets home/field services (plumber, electrician, contractor, HVAC, mechanic, cleaning, landscaping, locksmith). It pairs **Bricolage Grotesque** (display) with **Public Sans** (body), and its signature is a bold banded, asymmetric hero on the brand-primary panel with a dual call/WhatsApp CTA, an availability + service-area strip (hours, `areaServed`, and a 24/7 emergency badge when present), a dense grid of sturdy service cards, a licensed/insured/years/response trust strip (driven from `credentials` + `stats` + `business.foundedYear`), an optional recent-work gallery (from `media.gallery`), optional testimonials, and the shared contact section. Reliable and direct, not editorial.

A working example (`site.config.example.ts`) ships in the repo so `npm run build` succeeds out of the box. The committed `site.config.ts` is a copy of it. Five realistic sample configs live in `examples/` — copy one over `site.config.ts` to preview that archetype.

## Preview locally

```bash
npm install
npm run dev    # http://localhost:3000
```

```bash
npm run build  # production build
npm run start  # serve the production build
```

## What you get per demo

- One of five archetype layouts, selected by `archetype`, sharing a structural core but diverging in type/layout/motion/density/imagery
- Brand palette applied via CSS variables (`--brand-*`) from `siteConfig.brand`, with derived tints, a neutral scale, and WCAG-checked `--on-primary`/`--on-accent` computed at build time
- JSON-LD (`Organization` + chosen `LocalBusiness`-family node) with full NAP, plus `aggregateRating` from testimonials, `hasMenu` (hospitality) or `hasOfferCatalog` (retail) when relevant
- `/llms.txt`, `robots.txt`, `sitemap.xml` route handlers; `robots` honors `noindex`
- Open Graph + Twitter metadata (incl. hero image when present), canonical URL
- Plain `<img>` imagery from `media.*` with per-archetype graceful no-image fallbacks (gradient / typographic / pattern / initial-letter)
- "Diseñado por / Designed by Ormus Solutions" footer signature linking to ormus.solutions

## The contract

`site.config.ts` must export `siteConfig: SiteConfig`. The type is defined in `lib/types.ts` and re-exported from `site.config.ts`. Fields:

Required:

- `lang` — `'es' | 'en'` (drives `<html lang>`, UI labels, footer signature)
- `archetype` — `'clinic' | 'professional' | 'hospitality' | 'retail' | 'trades'` (selects the design)
- `business` — `name`, `tagline`, `description`, optional `legalName`/`foundedYear`
- `brand` — `primary`, `accent`, `ink`, `paper` hex colors
- `contact` — `phone`, `whatsapp`, `email`, `address`, `mapUrl`, `hours` (all optional)
- `services` — array of `{ title, description }`
- `about` — `{ heading, body, highlights? }`
- `cta` — `{ heading, body, buttonLabel, buttonHref }`
- `seo` — `{ title, description, keywords, canonical? }`
- `schema` — `{ type, priceRange?, areaServed?, sameAs? }` for JSON-LD (`type` now also accepts `Restaurant`)
- `geo.llmsTxt` — full body served at `/llms.txt` (prebuilt by the loop)
- `noindex` — `true` for demos (kept out of search until the prospect adopts)

Optional media (scraped from the prospect's site; every consumer has a graceful fallback):

- `media.logo` — `{ src, alt, width?, height? }` (nav/footer wordmark fallback)
- `media.hero` — `{ src, alt, focalPoint? }` (`focalPoint`: `'top' | 'center' | 'bottom'`)
- `media.gallery` — up to 6 `{ src, alt, caption? }` (hospitality masonry; retail product fallback; trades recent-work grid)

Optional content blocks. Each component renders nothing when its block is absent — never placeholder text:

- `testimonials` — `{ quote, author, role?, avatarSrc? }[]` (also feeds `aggregateRating`)
- `stats` — `{ value, label }[]` (renders only when 2+ present)
- `credentials` — `{ title, issuingBody?, year? }[]` (clinic/professional; trades trust strip)
- `team` — `{ name, role, bio?, photoSrc? }[]` (clinic/professional)
- `menu` — `{ category, items: { name, description?, price? }[] }[]` (hospitality)
- `reservationUrl` — external booking link, powers the hospitality primary CTA
- `products` — `{ name, description?, price?, imageSrc?, imageAlt?, category? }[]` (retail; 3-12)
- `catalogUrl` — retail secondary CTA ("Ver catálogo completo")
- `proposal` — `{ summary, improvements: { title, detail }[] }` powers the `/proposal` sales page (see below)

The `/proposal` page is a designed, lang-aware sales asset that shows the prospect what was built and which GEO/visibility gaps the demo fixes. It renders only when `proposal` is present (returns 404 otherwise), is always `noindex` regardless of the site's `noindex` flag, and surfaces a subtle footer link ("Cómo se construyó este sitio" / "How this site was built") when present. `summary` is 2-3 sentences; `improvements` is the numbered list of gaps fixed.

Sample configs for each archetype: `examples/clinic.config.ts`, `examples/professional.config.ts`, `examples/hospitality.config.ts`, `examples/retail.config.ts`, `examples/trades.config.ts`.

## Stack

Next.js 16 (App Router, React Server Components) · TypeScript · Tailwind CSS v4 · `next/font/google` · npm. No UI/animation libraries, no CMS, no i18n framework. Motion is CSS-first with three tiny client islands (scroll-reveal observer, nav scroll/drawer, hospitality parallax) and one menu-tabs island; all respect `prefers-reduced-motion`.
