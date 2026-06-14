# Design systems specification

Reusable Next.js demo template for Panama small businesses. Four sector archetypes share one structural core but diverge in typography, layout, motion, density, and imagery treatment. Brand color is always injected at runtime via CSS variables; archetypes never hardcode a palette.

---

## Table of contents

1. [SiteConfig extensions](#siteconfigextensions)
2. [Shared core](#shared-core)
3. [Archetype: clinic](#archetype-clinic)
4. [Archetype: professional](#archetype-professional)
5. [Archetype: hospitality](#archetype-hospitality)
6. [Archetype: retail](#archetype-retail)
7. [Cross-archetype a11y and CWV baseline](#cross-archetype-a11y-and-cwv-baseline)

---

## SiteConfig extensions

These additions must be reflected in `site.config.example.ts` and the loop's content generator before build.

```ts
// Add to top-level SiteConfig

archetype: 'clinic' | 'professional' | 'hospitality' | 'retail'

media: {
  logo?: {
    src: string          // URL scraped from prospect site
    alt: string
    width?: number       // px, if known
    height?: number
  }
  hero?: {
    src: string
    alt: string
    focalPoint?: 'top' | 'center' | 'bottom'  // for object-position
  }
  gallery?: Array<{
    src: string
    alt: string
    caption?: string
  }>                     // max 6 items pulled by loop; renders 0-6 gracefully
}

// Archetype-optional blocks (loop populates what it finds; components render
// nothing when the array/field is absent — never placeholder text)

testimonials?: Array<{
  quote: string
  author: string
  role?: string          // e.g. "Paciente", "Director Financiero"
  avatarSrc?: string
}>

stats?: Array<{
  value: string          // e.g. "12+" — loop formats this, not the component
  label: string          // e.g. "Años de experiencia"
}>

credentials?: Array<{
  title: string          // e.g. "CPA certificado", "Colegio de Abogados"
  issuingBody?: string
  year?: number
}>

// clinic + professional
team?: Array<{
  name: string
  role: string
  bio?: string
  photoSrc?: string
}>

// hospitality
menu?: Array<{
  category: string       // e.g. "Entradas", "Platos fuertes"
  items: Array<{
    name: string
    description?: string
    price?: string       // formatted string, e.g. "$12.50"
  }>
}>

reservationUrl?: string  // external booking link (OpenTable, etc.)

// retail
products?: Array<{
  name: string
  description?: string
  price?: string
  imageSrc?: string
  imageAlt?: string
  category?: string
}>

catalogUrl?: string      // link to full catalog / Shopify / etc.
```

### Design rationale for each addition

- `archetype` — required router. Components import a layout variant based on this field.
- `media` — images are scraped from the prospect's live site by the loop. All fields optional; every component has a typographic/gradient fallback so absent images produce intentional design, not broken layouts.
- `testimonials` — social proof unit. Renders as a strip (clinic, professional) or immersive pull-quote (hospitality). Hidden when array is absent or empty.
- `stats` — numerical trust signals. Renders only when 2+ items present (a single stat looks orphaned).
- `credentials` — credential badge strip below the hero for clinic and professional. Absent = section removed entirely.
- `team` — optional team/doctor section. Graceful: 1 card = full-width centered bio; 2-4 = grid.
- `menu` — hospitality only. Rendered as category tabs or accordion. Absent = "Consultar disponibilidad" CTA replaces the section.
- `reservationUrl` — powers the primary CTA in hospitality when present.
- `products` — retail only. 3-12 items render as a product grid. Absent = services grid fallback.
- `catalogUrl` — retail secondary CTA: "Ver catálogo completo".

---

## Shared core

Every archetype builds on this foundation. Deviations are specified per archetype.

### CSS variable contract

The `brand` object in `SiteConfig` maps directly to root CSS variables. Components ONLY reference these variables, never raw hex.

```css
:root {
  --brand-primary:   /* hex from config.brand.primary */;
  --brand-accent:    /* hex from config.brand.accent */;
  --brand-ink:       /* hex from config.brand.ink */;
  --brand-paper:     /* hex from config.brand.paper */;

  /* Derived tints — computed once at layout mount via inline style injection */
  /* Use HSL decomposition of --brand-primary to generate these: */
  --brand-primary-10:  /* primary at 10% opacity on paper bg */
  --brand-primary-20:  /* primary at 20% opacity */
  --brand-primary-60:  /* primary at 60% opacity (hover states) */
  --brand-accent-10:
  --brand-accent-20:

  /* Neutral scale — derived from ink and paper */
  /* Interpolate between ink and paper at fixed stops */
  --neutral-90:  /* 90% ink / 10% paper — near-ink */
  --neutral-70:  /* 70% ink — body text */
  --neutral-40:  /* 40% ink — secondary text, borders */
  --neutral-15:  /* 15% ink — subtle backgrounds, dividers */
  --neutral-05:  /* 5% ink  — very light fill */
}
```

Tint generation: a small script (`lib/brand-vars.ts`) receives the hex values from `SiteConfig.brand`, converts to HSL, generates the derived stops as hex, and returns an object of CSS custom properties. These are injected via `<style>` in the root layout's `<head>` alongside the four primary vars. This is static-site-compatible: the values are known at build time.

Contrast rule: any text rendered on `--brand-primary` must achieve WCAG AA (4.5:1) against it. The script computes whether `--brand-ink` or `--brand-paper` provides better contrast and sets `--on-primary` accordingly. Same logic produces `--on-accent`. Components use `--on-primary` for text on colored backgrounds — never hardcode white or black.

### Type scale (shared baseline)

Fluid `clamp()` scale on a 1.25 minor-third ratio, 16px base at 375px viewport / 20px at 1280px. All archetypes use this scale; they differ in which font family fills each role.

```css
--step--1: clamp(0.80rem, 0.77rem + 0.14vw, 0.88rem);
--step-0:  clamp(1.00rem, 0.93rem + 0.32vw, 1.20rem);   /* body */
--step-1:  clamp(1.25rem, 1.16rem + 0.44vw, 1.50rem);   /* lead / large body */
--step-2:  clamp(1.56rem, 1.44rem + 0.57vw, 1.88rem);   /* h3 */
--step-3:  clamp(1.95rem, 1.78rem + 0.82vw, 2.34rem);   /* h2 */
--step-4:  clamp(2.44rem, 2.19rem + 1.17vw, 2.93rem);   /* h1 */
--step-5:  clamp(3.05rem, 2.70rem + 1.67vw, 3.66rem);   /* display */
--step-6:  clamp(3.81rem, 3.33rem + 2.24vw, 4.58rem);   /* hero display */
```

Line height: `1.2` for display/h1, `1.35` for h2/h3, `1.6` for body. Letter spacing: `-0.02em` on display/h1, `0` on body, `0.06em` on uppercase labels.

### Spacing and grid

Base unit: 4px. All spacing values are multiples: 4, 8, 12, 16, 24, 32, 48, 64, 96, 128. Sections use `padding-block: clamp(64px, 8vw, 128px)`.

Grid: 12-column with `gap: 24px` at ≥1024px, 4-column with `gap: 16px` at 640-1023px, single column at <640px. Max content width: 1280px, centered. Full-bleed sections (hero, image bands) escape the max-width wrapper.

### Navigation (shared structure, archetype-specific typography)

- Sticky `nav` with `backdrop-filter: blur(12px)` and a subtle border-bottom in `--neutral-15`.
- Logo left, links center (hidden on mobile), CTA button right.
- Mobile: hamburger opens a full-height side drawer (not an overlay menu), closing on outside-click or Escape.
- Nav height: 64px desktop, 56px mobile.
- Active link: underline in `--brand-primary`, 2px, offset 4px. Not color-only (a11y).
- Scroll behavior: nav background opacity transitions from 0 to 1 after 60px scroll, using `IntersectionObserver` on a sentinel element (not a scroll event listener — CWV-safe).

### Footer (shared, lang-aware)

Two-row structure:
- Row 1: logo + contact snippet (phone, WhatsApp link, address one-liner) | nav links | social icons.
- Row 2: copyright + "Diseñado por Ormus Solutions" (Spanish) / "Designed by Ormus Solutions" (English), linked to `https://ormus.solutions`, in `--neutral-40` at `--step--1`.

Footer background: `--neutral-05` (near-paper). Separator: 1px `--neutral-15`.

### GEO scaffold (every build, no config needed)

- `app/llms.txt/route.ts` — serves `config.geo.llmsTxt` as `text/plain`.
- `app/sitemap.ts` — generates sitemap with `config.seo.canonical` as the single URL.
- `app/robots.ts` — `Disallow: /` when `config.noindex` is true; otherwise `Allow: /`.
- `<script type="application/ld+json">` in root layout — Organization + LocalBusiness schema from `config.schema` and `config.contact`, with full NAP (Name, Address, Phone).
- OpenGraph meta: `og:title`, `og:description`, `og:type` (website), `og:locale` from `config.lang`.

### Motion system (shared, CSS-first)

All animations are CSS-only or use `IntersectionObserver` to toggle a class. No JavaScript animation libraries. All animations respect `prefers-reduced-motion: reduce` — set `animation-duration: 0.01ms` and `transition-duration: 0.01ms` globally inside that media query.

**Scroll reveal**: Elements marked `data-reveal` start with `opacity: 0; transform: translateY(24px)`. When `IntersectionObserver` fires (threshold 0.15), add class `.is-visible` which transitions to `opacity: 1; transform: translateY(0)` over `0.5s ease-out`. Staggered children: `nth-child` selectors apply `transition-delay` in 80ms increments, max 400ms.

**Hover base**: Links and buttons transition color/background in `0.2s ease`. No `transform` on hover unless specified per archetype — `hover:scale-105` is banned.

**Button press**: `transform: translateY(1px)` on `:active` with `transition: 0.1s`. Subtle, physical.

### Button components (shared contract)

Three variants, styled per archetype's font:

- `primary`: background `--brand-primary`, color `--on-primary`, border-radius per archetype, padding `0.75em 1.75em`, font-weight 600.
- `secondary` (outline): border `1.5px solid --brand-primary`, color `--brand-primary`, transparent background. Hover: fills to `--brand-primary-10`.
- `ghost`: no border, color `--brand-primary`, underline on hover. Used for inline text links that need button semantics.

WhatsApp CTA (present in clinic and hospitality): `secondary` variant with WhatsApp logo icon (SVG, inline, 18px). Never a full-width "floating WhatsApp button" — integrated in the CTA section.

---

## Archetype: clinic

**Personality**: Trusted Partner. Calm, safe, reassuring. Signals competence without coldness.

**Reference design direction**: Noa Health (noahealth.com) for approachable clinical warmth; Dental Associates (dentalassociates.com) for structured trust hierarchy.

### Typography

Display font: **Lora** (Google Fonts) — Weights 400, 500, 600. A humanist serif with warm ink-stroke contrast. Communicates care, longevity, and expertise without stiffness. Used for: hero heading, section headings (h2), pull quotes.

Body font: **DM Sans** (Google Fonts) — Weights 300, 400, 500. A geometric sans with optical corrections that make it highly legible at small sizes. Used for: body text, nav, buttons, captions, credential labels.

Pairing logic: Lora's bracketed serifs signal trust and tradition; DM Sans's geometry signals clinical precision. The contrast is clear enough to create hierarchy without visual tension.

```css
--font-display: 'Lora', Georgia, serif;
--font-body:    'DM Sans', system-ui, sans-serif;
```

Font loading: `next/font/google` with `display: swap`. Subset: `latin` only.

Hero heading: `--step-5` Lora 500, `--brand-ink`, letter-spacing `-0.01em`.
Section headings: `--step-3` Lora 500.
Lead paragraph: `--step-1` DM Sans 300, `--neutral-70`, `line-height: 1.55`.
Body: `--step-0` DM Sans 400, `--neutral-70`.
Labels / credential badges: `--step--1` DM Sans 500, uppercase, `letter-spacing: 0.06em`, `--neutral-40`.

### Layout signature

**The asymmetric trust split**: The hero section uses a 7-5 column split (desktop). Left 7 columns: vertical center-aligned heading + subhead + two CTA buttons + a trust bar (credentials strip). Right 5 columns: a portrait-oriented clinic/team image with a `--brand-primary-10` fill frame that shows when the image is absent, overlaid with a floating stat card (e.g. "12+ años de experiencia") in `--brand-paper` with a `--neutral-15` border and `--brand-primary` accent line on the left edge. The float card uses absolute positioning within the image column, bottom-left, offset `-16px` to cross the gutter.

This split prevents the "centered headline + two buttons" anti-pattern and immediately signals professionalism.

**Section order**: `nav → hero (split) → trust strip (credentials) → services (alternating row layout) → about (offset) → team (optional grid) → testimonials (optional strip) → stats bar (optional) → cta → contact → footer`

**Services**: Alternating two-column rows: odd rows have text left / icon/illustration right; even rows reverse. No card grids. This forces a reader to scan down, not across, extending time-on-page.

**About**: 8-4 split. Left: heading + 3-paragraph body. Right: `highlights` list styled as a checklist with `--brand-primary` checkmark SVGs, and an optional second stat.

**Contact**: Single full-width section. Three columns: address + hours | phone + WhatsApp button | map iframe (lazy loaded, `loading="lazy"`). If `mapUrl` is absent, the third column shows an address card with a pinpoint SVG.

**Credential strip** (below hero): Horizontal scrolling strip on mobile, inline flex on desktop. Each credential is a pill: `--neutral-05` background, `--neutral-15` border, icon (stethoscope/diploma SVG set) + label. Hidden entirely if `credentials` array is absent.

### Color usage

`--brand-primary`: used sparingly — section headings, checklist icons, active nav indicator, button primary fill, credential pill hover border. Never as a large background block except the CTA section.

CTA section: `background: --brand-primary`. Text: `--on-primary`. Secondary button: outline in `--on-primary`.

Accent (`--brand-accent`): floating stat card's accent line, WhatsApp button icon color, hover state on ghost links.

Section backgrounds alternate: `--brand-paper` → `--neutral-05` → `--brand-paper`. This creates rhythm without color noise.

### Imagery treatment

**Hero image**: Portrait crop (3:4 or 4:5). `object-fit: cover`, `object-position` from `media.hero.focalPoint`. Rounded corners `border-radius: 12px`.

**No-hero fallback**: The right column fills with `background: linear-gradient(135deg, --brand-primary-10, --brand-accent-10)`. Centered in the column: a large SVG illustration (cross/stethoscope/tooth depending on `schema.type`) in `--brand-primary-20`. The stat card still renders. The result is intentional: a branded placeholder, not a broken image.

**Team photos**: Circular crop, `object-fit: cover`. No-photo fallback: initials in `--brand-primary-10` circle with `--brand-primary` text.

**Gallery**: Not prominently featured in clinic. If `media.gallery` has items, they appear as a 3-column `aspect-ratio: 1` grid in the about section, collapsed on mobile.

### Motion

**Scroll reveal**: All sections use the shared `data-reveal` pattern. Credential pills stagger at 60ms.

**Signature animation — trust pulse**: The floating stat card (hero) enters with a gentle scale from `0.95` to `1` over `0.6s cubic-bezier(0.34, 1.56, 0.64, 1)` (a subtle spring with a slight overshoot). This runs once on page load, not on scroll, with a 0.8s delay after hero text appears. It draws the eye to the trust signal without feeling frivolous.

**Hover — credential pills**: `background` transitions to `--brand-primary-10`, border color to `--brand-primary`, over 0.2s.

**Service rows**: Each row slides in from the side matching its text column (odd: from left, even: from right) at `translateX(32px)`, `opacity: 0` → visible.

### A11y and CWV notes

- Hero image must have a descriptive `alt` from `media.hero.alt`. Loop must be instructed to scrape and generate alt text.
- Credential pills: role `list`/`listitem` on the container/items.
- Map iframe: title attribute required — set to `"Ubicación de {business.name}"`.
- Font: Lora is 4 weight files; load only 500 for display to save ~20KB. DM Sans: load 300 and 400 only (500 is optional, use CSS font-weight synthesis for 500 labels).
- LCP candidate is the hero image. Preload it: `<link rel="preload" as="image" href={src} />` in head when `media.hero` is present. When absent (gradient fallback), LCP is the h1 — fast by default.
- Stat card `position: absolute` must not cause reflow. Set a `min-height` on the image container so it does not depend on image load.

---

## Archetype: professional

**Personality**: Expert Authority. Trust through competence, structure, and evidence. No warmth theater.

**Reference design direction**: Breyer IP (breyerip.com) for editorial authority; Kroll (kroll.com) for dense-yet-readable information hierarchy.

### Typography

Display font: **Playfair Display** (Google Fonts) — Weights 400, 700. High-contrast didone with visible ink trap detail at large sizes. Signals gravitas, intellectual rigor, and established expertise. Used for: hero heading, section headings, large pull-quotes, key stat numerals.

Body font: **IBM Plex Sans** (Google Fonts) — Weights 300, 400, 500, 600. Designed for information-dense environments with careful tracking correction. Signals precision, systematic thinking. Used for: body text, nav, buttons, tables, legal/credential labels.

Pairing logic: Playfair's dramatic weight contrast at display sizes reads as authority; IBM Plex Sans's engineered evenness reads as rigor. The pair signals "thoughtful professional" not "hip startup."

```css
--font-display: 'Playfair Display', 'Times New Roman', serif;
--font-body:    'IBM Plex Sans', 'Helvetica Neue', sans-serif;
```

Hero heading: `--step-6` Playfair Display 700, `--brand-ink`, letter-spacing `-0.02em`. This is the archetype where the largest type step is used.
Section headings: `--step-3` or `--step-4` Playfair Display 400 (not bold — contrast with hero).
Lead paragraph: `--step-1` IBM Plex Sans 300, `--neutral-70`.
Body: `--step-0` IBM Plex Sans 400, `--neutral-70`, max line-length `68ch`.
Labels: `--step--1` IBM Plex Sans 600 uppercase, `letter-spacing: 0.08em`, `--neutral-40`.
Stat numerals: `--step-5` Playfair Display 700, `--brand-primary`.

### Layout signature

**The editorial grid**: This archetype's defining structural move is a persistent left sidebar column (desktop). On a 12-column grid, columns 1-2 are reserved as a "margin" for section labels, pull-out numbers, and anchor links. Main content occupies columns 3-12, or 3-8 for body text with a 9-12 aside for supporting data. This is the Josef Müller-Brockmann grid — asymmetric, information-first.

The hero is a full-width typographic hero: no image, or image as a right-column element rather than background. A large Playfair heading anchors the left. Below it: a one-line services descriptor in IBM Plex Sans, then two stacked CTAs. No centered text anywhere in this archetype.

**Section order**: `nav → hero (editorial, asymmetric) → credential strip → services (table/list style) → stats bar → about (sidebar layout) → team (optional, card grid) → testimonials (optional, quote strip) → cta (high-contrast bar) → contact → footer`

**Services**: NOT cards. A structured list with a subtle left border rule in `--neutral-15`. Each service is: bold service title in IBM Plex Sans 600 + description in 400. Optional: a right-aligned "Solicitar cotización" ghost link per item. On desktop, services render as two columns of this list. The density signals there is real content here, not marketing copy.

**Stats bar**: Full-width section, `--brand-primary` background, 3-4 stats in a row. Numeral in Playfair Display 700, label in IBM Plex Sans 400 `--on-primary`. Present only when `stats` array has ≥2 items.

**About section**: 3-9 column split. Left (3 cols): section label ("Sobre la firma"), rotated 90° clockwise, position sticky, aligns with the editorial grid margin. Right (9 cols): heading + body text. Below the body: `credentials` list if present, rendered as a compact table (credential | issuing body | year), no card chrome. `highlights` render as an inline-flex tag list in `--neutral-15` pill backgrounds.

**CTA**: High-contrast full-width bar, `--brand-primary` background, 8-4 column split: heading + body left, button(s) right, vertically centered. No background image.

### Color usage

`--brand-primary`: stat numerals, stats bar background, CTA section background, active nav dot, service list left-border accent (3px), button fill.

`--brand-accent`: rarely used. Appears only on the "tertiary" data point or on hover of the service list items' ghost CTA.

Section backgrounds: `--brand-paper` throughout. A single `--neutral-05` background break for the about section. No alternating pattern — uniform paper with typography doing the sectioning work.

No large `--brand-primary` sections except stats bar and CTA. This restraint is the point: professional trust is not achieved through saturated color.

### Imagery treatment

**Hero**: Optional. If `media.hero` is present, it occupies columns 7-12 as a right-aligned portrait (4:5 ratio), `border-radius: 4px` (minimal). The heading runs full 12 columns and the image overlaps the last 6, with the heading text z-indexed above it, creating a typographic-over-image editorial layout — but only if the image loads. If absent, the 12-column heading with a thin rule below it is the layout. The absence is intentional: professional services sell expertise, not atmospherics.

**No-hero fallback**: Left side: large-type heading + tagline. A thin 2px horizontal rule in `--brand-primary` spans cols 3-9 below the tagline — the structural element that anchors the page in lieu of image.

**Team photos**: Grayscale (`filter: grayscale(1)`). On hover: `filter: grayscale(0)` with a 0.4s transition. Conveys editorial seriousness, individuates on hover.

**Gallery**: Not used. If `media.gallery` items exist, they are ignored in this archetype.

### Motion

**Scroll reveal**: Shared pattern with one variation — elements in the sidebar margin (`section labels`) appear first, then the main content follows with a 150ms delay. This reinforces the grid hierarchy even in motion.

**Signature animation — stat count-up**: When the stats bar enters the viewport, each numeral counts up from 0 to its displayed value over 1.2s using a CSS `counter()` trick with `@keyframes` on a custom property. Pure CSS, no JavaScript. Implementation: `@property --n { syntax: '<integer>'; initial-value: 0; inherits: false; }` + `animation: count-up 1.2s ease-out forwards`. The label appears at 0.3s delay after the counter starts. This is the archetype's only "showpiece" animation.

**Hover — service list items**: Left border width transitions `3px → 6px` in `--brand-primary` over 0.15s. Background tints to `--neutral-05`. No transform.

**Team photos**: Grayscale-to-color transition on hover as noted above.

### A11y and CWV notes

- Rotated section label ("Sobre la firma"): must be `aria-hidden="true"` with a visually equivalent heading present for screen readers. Use `position: sticky` with care — test on Safari iOS.
- Stats bar: counter animation requires `prefers-reduced-motion` guard. In reduced-motion mode, display the final value immediately.
- `@property` for CSS counter-up: not supported in Firefox ≤ 127. Fallback: display the static value; the animation is purely progressive enhancement.
- Service list: use `<dl>` (description list) with `<dt>` for service title and `<dd>` for description. Correct semantics for this content type.
- IBM Plex Sans: load only weights 300, 400, 600 (3 files). Skip 500 — CSS synthesis handles intermediate weights acceptably.
- LCP: in the no-image layout, LCP is the h1 (rendered immediately, no image dependency). In image layout, preload the hero. Professional archetype should have excellent LCP scores.

---

## Archetype: hospitality

**Personality**: Premium Craftsman. Aspiration and sensory pull. The food/place is the hero; the brand amplifies it.

**Reference design direction**: Noma (noma.dk) for image-text editorial contrast; Aesop (aesop.com, retail but closest to "premium craft" in hospitality adjacency) for the role of whitespace as luxury signal.

### Typography

Display font: **Cormorant Garamond** (Google Fonts) — Weights 300, 500, 600 Italic. A refined high-contrast Garamond revival with extreme thin strokes at headline sizes. Italic weight conveys handcraft, provenance, warmth. Used for: hero heading (Italic 300 or 600 for contrast), section headings, menu category labels, pull quotes in italic.

Body font: **Jost** (Google Fonts) — Weights 300, 400, 500. A geometric sans with warm proportions — less clinical than Futura, more considered than Montserrat. Used for: body copy, nav, buttons, captions, price labels, reservation CTA.

Pairing logic: Cormorant's extreme contrast and calligraphic flavor signals a kitchen that takes craft seriously. Jost's warm geometry keeps readability high in menus and body text. The pair is the culinary world's version of "editorial luxury."

```css
--font-display: 'Cormorant Garamond', 'Palatino Linotype', serif;
--font-body:    'Jost', 'Gill Sans', sans-serif;
```

Hero heading: `--step-6` Cormorant Garamond 300 Italic, `--brand-paper` (on image) or `--brand-ink` (on gradient). The light weight at display size exploits the font's calligraphic thin strokes maximally.
Section headings: `--step-4` Cormorant Garamond 500 (not italic).
Menu category labels: `--step-1` Cormorant Garamond 600 Italic.
Body: `--step-0` Jost 300, `--neutral-70`, `line-height: 1.65` (generous — matches unhurried dining pace).
Price labels: `--step-0` Jost 500, `--neutral-40`.
CTA button labels: Jost 500 uppercase, `letter-spacing: 0.08em`, `--step--1`.

### Layout signature

**Full-bleed image immersion**: The hero occupies 100vh (min 600px), image as `position: fixed` background that unsticks on scroll (achieved via `background-attachment: scroll` on a container, not `fixed`, for iOS compatibility). The heading sits in the bottom third of the viewport, text-shadow `0 2px 16px rgba(0,0,0,0.4)` for legibility. A translucent gradient overlay: `linear-gradient(to top, rgba(0,0,0,0.65) 0%, transparent 60%)` covers only the bottom half, preserving the image in the upper portion.

This is the ONE archetype where the hero is image-forward and full-bleed. Every other archetype avoids this cliché by using split layouts.

After scroll, the nav becomes opaque. The hero `position: relative` with a `z-index` ensures the rest of the page scrolls over it naturally.

**Section order**: `nav → hero (full-bleed 100vh) → tagline interlude → services/highlights → menu (optional, tabbed) → gallery (masonry band) → about (immersive text) → testimonials (optional, large quote) → cta (reservation) → contact → footer`

**Tagline interlude**: A full-width text section immediately after the hero. Large centered text (the antithesis of the "centered hero" anti-pattern because it is NOT the hero — it is positioned as a palate cleanser after the image). One line: `config.business.tagline`. Background `--brand-paper`. Padding: `clamp(80px, 10vw, 160px)` block. Text: `--step-4` Cormorant Garamond 500 Italic. This is atmospheric, not functional. Present always.

**Gallery band**: 3-row masonry (CSS `columns: 3`, `gap: 4px`) — no gutters, cells bleed into each other. Image hover: a thin `--brand-primary` border insets inside the image with `box-shadow: inset 0 0 0 3px --brand-primary`. On mobile: `columns: 2`. If `media.gallery` has 0-1 items, the section is hidden entirely.

**Menu section**: Tabbed by category. Tab bar uses Cormorant Garamond 600 Italic for category labels. Each tab panel is a two-column responsive grid of menu items (name + description left, price right). Hidden if `menu` is absent.

**About section**: Reverse of professional — image-led. If `media.gallery[0]` exists, it fills the left 6 columns as `aspect-ratio: 16/9` with a slight parallax scroll effect (CSS `transform: translateY()` driven by a scroll-linked CSS custom property, not JS). Right 6 columns: heading + body. If no image: right 8 columns of body text with a decorative initial-cap (CSS `::first-letter` styled in Cormorant Garamond at 3x size, `float: left`).

### Color usage

`--brand-primary`: CTA button fill, tab active underline (3px), gallery hover border inset, nav active link, `--brand-primary-10` as a section background for the about section.

`--brand-accent`: price label color, star/decorative SVGs in testimonials, the initial-cap color in about section.

Image overlay: not a brand color — always a dark-to-transparent gradient for readability. The brand colors appear in the UI chrome, not over the food/place imagery.

The hospitality archetype uses brand color the least ostentatiously of the four, because the imagery carries the sensory load.

### Imagery treatment

**Hero image**: Full-bleed, `object-fit: cover`, `object-position` from `media.hero.focalPoint` (default: center). `min-height: 100vh`. Must be high-quality; the loop should select the largest available image from the prospect's site for this slot.

**No-hero fallback**: Background: `linear-gradient(135deg, --brand-primary, --brand-accent)`. A large centered SVG pattern (geometric tiles, e.g. a diamond repeat) in `--on-primary` at 8% opacity tiles the gradient, creating texture. The heading uses `--on-primary` color. The result is atmospheric without a photograph. This fallback is usable and not embarrassing.

**Gallery**: CSS columns masonry, images at full bleed within each cell. No captions visible by default; `caption` from config surfaces as a tooltip on hover (`title` attribute). Alt text required — loop must generate it.

**Logo**: Displayed in the nav. If `media.logo` is absent, `business.name` in the nav font (Cormorant Garamond 600) serves as the logo wordmark. Never a placeholder image.

### Motion

**Scroll reveal**: Sections fade in with a longer duration: `0.7s ease-out`. The hospitality pacing is slower and more considered than clinic.

**Signature animation — image parallax float**: On desktop, the hero image has a `transform: translateY(calc(var(--scroll-progress) * 80px))` where `--scroll-progress` is a CSS custom property updated by a single `scroll` listener that calculates `window.scrollY / window.innerHeight`. This produces a classic parallax at the hero. Importantly, this is the ONLY place a scroll listener is used in the entire codebase. It updates a CSS variable, not DOM properties, making it cheap. Guard: only applied when `media.hero` is present and motion is not reduced.

**Gallery hover**: `box-shadow: inset 0 0 0 3px --brand-primary` transitions from `box-shadow: inset 0 0 0 0px --brand-primary` in `0.2s`.

**Menu tab switch**: Tab panel transitions: `opacity: 0 → 1` over `0.3s`, `transform: translateX(-8px) → 0`. Feels like turning a page.

**Nav appearance after hero**: At the hero/tagline boundary, the nav gains `background: --brand-paper` smoothly — driven by `IntersectionObserver` on the tagline section.

### A11y and CWV notes

- Menu tab component: use `role="tablist"`, `role="tab"`, `role="tabpanel"`, `aria-selected`, `aria-controls`, `id` associations. Keyboard: left/right arrows switch tabs.
- Gallery images: all must have `alt`. If `media.gallery[n].alt` is an empty string, the loop has failed; the build should surface a warning (not an error, but a lint check).
- `100vh` hero on iOS Safari: use `min-height: 100svh` (small viewport height) as the modern value, with `100vh` as fallback.
- LCP: hero image is always LCP. Preload it unconditionally. Use `sizes` attribute with responsive breakpoints so the browser fetches the right resolution.
- CSS parallax `translateY` on the hero: use `will-change: transform` on the image element. Remove `will-change` after the hero scrolls out of view (IntersectionObserver cleanup).
- Cormorant Garamond at `--step-6` weight 300: at high DPI this is beautiful. At 1x DPI (older Android), the extreme thin strokes can disappear. Test at 1x. If degraded, bump hero to weight 500 via a CSS `@media (-webkit-device-pixel-ratio: 1)` query.
- Reduced motion: parallax disabled, gallery hover is instant, tab transition is instant. Tagline interlude entrance: no animation.

---

## Archetype: retail

**Personality**: Confident + inviting. The catalog is the hero. Curiosity leads to desire.

**Reference design direction**: Warby Parker (warbyparker.com) for product-first grid with editorial moments; Aesop (aesop.com) for how to make a product page feel considered rather than commercial.

### Typography

Display font: **Syne** (Google Fonts) — Weights 600, 700, 800. A contemporary display face with wide proportions and strong weight contrast between thin and thick strokes, designed for editorial layouts with energy. Used for: hero heading, product card price/name, section headings. The Extra-Bold (800) at large sizes creates the "confident" feeling.

Body font: **Plus Jakarta Sans** (Google Fonts) — Weights 300, 400, 500, 600. A neutral geometric sans with Indonesian design roots; excellent at small sizes on product cards, professional enough for body copy, energetic without being aggressive. Used for: product descriptions, nav, buttons, category labels, body text.

Pairing logic: Syne's wideness and weight at display sizes creates energy and confidence. Plus Jakarta Sans at body sizes keeps it grounded and commercial-readable. Together: a store that takes its products seriously.

```css
--font-display: 'Syne', 'Arial Black', sans-serif;
--font-body:    'Plus Jakarta Sans', system-ui, sans-serif;
```

Hero heading: `--step-5` or `--step-6` Syne 800, `--brand-ink`, tight letter-spacing `-0.03em`.
Product card name: `--step-0` Syne 600.
Product card price: `--step-0` Plus Jakarta Sans 500, `--brand-primary`.
Section headings: `--step-3` Syne 700.
Body text: `--step-0` Plus Jakarta Sans 400, `--neutral-70`.
Category labels: `--step--1` Plus Jakarta Sans 600 uppercase, `letter-spacing: 0.06em`.
CTA buttons: Plus Jakarta Sans 600.

### Layout signature

**The offset product grid**: The defining structural move is a hero section that breaks the grid intentionally. On desktop: a large Syne heading occupies the full width but is left-aligned (not centered). Below it, the first 1-2 products from `config.products` appear as "featured" cards in a large-format row: one card at 8/12 columns, one at 4/12, both with `aspect-ratio: 3/4`. This is the editorial product reveal — no "hero image + text overlay" pattern.

Below the featured products, the main product grid: a 3-column grid at desktop, 2-column at tablet, 1-column at mobile. Each card: image (4:3 ratio) → name → category tag → price → "Consultar" ghost link.

This layout makes products the first visual element, not a hero image or heading, which is unconventional and effective for retail.

**Section order**: `nav → hero (typographic + featured products) → category filters → product grid → services (if applicable, compact list) → about (brand story) → stats bar (optional) → testimonials (optional) → cta (strong bar) → contact → footer`

**Category filter bar**: If `products` has items with `category` set, a horizontal scroll filter bar appears above the grid (sticky below nav). Clicking a category filters the grid. Pure CSS filter using `:checked` state on radio inputs styled as pill buttons — no JavaScript for the filter state. One `<input type="radio">` per category, `name="category-filter"`, labels styled as pills. `:checked + label` changes background to `--brand-primary`, `--on-primary`. Uses CSS sibling combinators to show/hide grid items: `.product-card[data-category="X"]` is shown when the corresponding radio is checked.

**About / brand story**: A single 6-column section with the heading on the left and `config.about.body` on the right, with `config.about.highlights` rendered as a horizontal tag row below the body, not a checklist. Compact. The about section is intentionally smaller than in other archetypes — the products speak louder.

**CTA section**: Full-width, `--brand-primary` background. Large Syne 800 heading + body + two buttons: primary (catalog URL or WhatsApp) + secondary (contact). Horizontal layout on desktop.

### Color usage

`--brand-primary`: product card price text, category filter active state, product grid "Consultar" link hover underline, CTA section background, featured product card's bottom accent bar (4px rule below the image).

`--brand-accent`: category label text in cards, "new" badges if loop generates them, stat values.

Section backgrounds: `--brand-paper` for all content sections. Product grid section: `--neutral-05`. Featured hero area: `--brand-paper`. No heavy color blocking — the product images carry the visual weight.

Cards: `--brand-paper` background, `--neutral-15` border on rest state, `--brand-primary-20` border on hover (no shadow bloom — too decorative for this aesthetic).

### Imagery treatment

**Featured product cards (hero area)**: `aspect-ratio: 3/4` portrait. `object-fit: cover`. Rendered large — the largest images on the page.

**Product grid cards**: `aspect-ratio: 4/3`. `object-fit: cover` or `object-contain` (configurable per card via a `displayMode: 'cover' | 'contain'` optional field — not added to SiteConfig since this is rendering detail, handled as a default). Default: `cover`.

**No-product-image fallback**: A `--brand-primary-10` fill with the product initial letter in `--brand-primary` at `--step-4` Syne 700, centered. Intentional, not apologetic.

**No-hero-image fallback**: The hero is typographic by default in this archetype — `media.hero` is not featured. If present, it is used as a right-column element in the 12-column hero row, cropped to `aspect-ratio: 1`. Absent: no effect on layout, because layout does not depend on it.

**Logo**: Nav + footer. Wordmark fallback: `business.name` in Syne 700.

**Gallery**: If `media.gallery` is present and `products` is absent, gallery images fill the product grid slots. If both are present, products take priority; gallery is ignored.

### Motion

**Scroll reveal**: Faster than other archetypes: `0.4s ease-out`. Retail has energy; things should appear crisply.

**Signature animation — product card stagger**: The product grid cards enter with a stagger of 50ms per card (not per row), using `data-reveal` with `nth-child` transition-delay. The first 6 cards stagger; cards 7+ animate as a batch. This creates the feeling of a store "stocking its shelves" as you scroll down.

**Category filter**: When a filter is applied, the hidden cards exit with `opacity: 0; transform: scale(0.96)` in `0.15s`. Shown cards enter at `opacity: 1; scale: 1` in `0.2s`. Pure CSS via the radio/sibling combinator approach — but since CSS cannot animate elements becoming `display: none`, use `visibility: hidden; opacity: 0; position: absolute` for hidden items and `visibility: visible; opacity: 1; position: static` for shown items. The `position` swap is instantaneous; only opacity and visibility animate.

**Product card hover**: Border color transitions to `--brand-primary-20`. Image: `transform: scale(1.02)` with `overflow: hidden` on the card's image container — a contained, subtle zoom. This is the ONE place `scale` is used, because it is on the image inside the card (not the card itself), it is subtle (1.02 not 1.05), and it is clipped. The card itself does not scale.

**CTA section**: The two buttons stagger: primary appears at 0, secondary at 120ms delay.

### A11y and CWV notes

- Category filter: radio input approach means the filter works without JavaScript. Screen readers get `<fieldset>` + `<legend>` wrapping the filter group.
- Product grid: if using CSS `position: absolute` for hidden items, ensure they are also `aria-hidden="true"` when filtered out. A small JS progressive enhancement can handle this alongside the CSS — the CSS handles the visual, JS handles the aria attribute.
- Product cards: each card must be a `<article>` with a heading (`<h3>` or `<h4>` depending on hierarchy) for the product name. Price in a `<p>` with `aria-label="Precio: $12.50"`.
- LCP: in this archetype, the LCP candidate is one of the featured product images. Since these are sourced from `config.products`, they must be preloaded. Preload the first featured product image only.
- Image `sizes`: product grid images at 3-column desktop = `calc(33vw - 24px)`. Set `sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"` on all grid images.
- Syne 800: large WOFF2 file. Subset to `latin` and load only weights 700 and 800 (2 files). Skip 600 — synthesis acceptable at body-level use.
- The CSS radio-filter approach has a limitation: `:has()` is needed for the sibling combinators to work in some configurations. Check browser support: `:has()` is Baseline 2023. Fallback: all products visible (no filter) in browsers that don't support `:has()`.

---

## Cross-archetype a11y and CWV baseline

The following requirements apply to all four archetypes equally.

### Accessibility

- Color contrast: `--brand-ink` on `--brand-paper` must meet WCAG AA (4.5:1 minimum). The loop that fills `SiteConfig.brand` must validate this or warn. The build tool should surface a warning when the ratio falls below 4.5:1.
- No color as sole differentiator: active states, focus states, and status indicators always include a non-color signal (underline, border, icon, pattern).
- Focus styles: `outline: 2px solid --brand-primary; outline-offset: 3px` on all interactive elements. Never `outline: none` without a custom visible replacement.
- Heading hierarchy: one `<h1>` per page (the hero heading). Sections use `<h2>`, service/product items use `<h3>`. No skipped levels.
- Skip link: `<a href="#main-content">Skip to main content</a>` as the first DOM element, visually hidden until focused.
- WhatsApp links: `aria-label="Contactar por WhatsApp a {business.name}"`.

### Core Web Vitals targets

- LCP ≤ 2.5s: hero image preloaded when present; typographic LCP (h1) is fast by default.
- INP ≤ 200ms: no heavy JS on interaction. The CSS filter and motion are the only interactive JS in the page.
- CLS = 0: all images have explicit `width` and `height` (or `aspect-ratio` in CSS) before load to reserve layout space. Font fallbacks matched with `size-adjust`, `ascent-override`, `descent-override` via `next/font` automatic adjustment.
- Font display: `swap` for all Google Fonts via `next/font/google`. Fallback fonts specified in CSS `font-family` stack.
- No layout shift from nav: nav height is fixed (`64px`/`56px`), never driven by content.

### Image delivery

All images from `media.*` and `products[].imageSrc` are served via `next/image` with:
- `loading="lazy"` except the hero (LCP) and first featured product (clinic: team lead photo in view; professional: hero if present; hospitality: hero image; retail: first featured product).
- Explicit `width` and `height` on all `<Image>` components (or `fill` with a sized container).
- AVIF + WebP format negotiation (Next.js handles this automatically).
- `placeholder="blur"` with a generated low-quality blur hash when the image is known at build time; `placeholder="empty"` with a styled skeleton otherwise.

### No-image graceful degradation guarantee

Every section that can display an image must render an intentional typographic or brand-derived alternative when the image is absent. The four fallback patterns:

1. **Gradient fill**: `linear-gradient(135deg, --brand-primary-10, --brand-accent-10)` for hero columns (clinic, professional).
2. **Dark gradient**: `linear-gradient(to top, rgba(0,0,0,0.65), transparent)` overlay on the hospitality gradient hero fallback.
3. **Initial letter**: Product card or team photo — the first letter of the name in `--brand-primary` on a `--brand-primary-10` circle/square background.
4. **Pattern tile**: Hospitality hero fallback — SVG geometric tile in `--on-primary` at 8% opacity over `--brand-primary` gradient.

None of these fallbacks use a grey box, a broken image icon, or placeholder text.
