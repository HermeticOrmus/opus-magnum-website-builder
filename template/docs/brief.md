# OPVS brief — ormus-demo design system

Not a single site. A reusable, brand-injectable Next.js design system that an unattended loop fills per Panama small-business prospect, then deploys under `*.ormus.solutions` as a free gift-demo.

## Soul

"You took our business and made it look like it belongs to the future." A demo so good the owner wants to keep it — built once, adapts to any sector and any brand color.

## Hard constraints (do not break)

- Next 16 + Tailwind v4, clean `npm run build`, Vercel-deployable.
- Content-as-data via `site.config.ts` (one file the loop overwrites). Contract may grow; shape changes must be documented for the loop's content generator.
- GEO baked in: JSON-LD Organization + LocalBusiness with full NAP, `/llms.txt` route, sitemap, robots, `noindex` flag.
- Lang-aware footer signature "Diseñado por / Designed by Ormus Solutions" → ormus.solutions.
- Brand palette injected per prospect via CSS variables. The BODY wears the prospect's colors, not Ormus obsidian/gold. Archetypes differentiate through type, layout, motion, density, and imagery treatment — never through a fixed brand color.
- Imagery is pulled from the prospect's real site (logo, hero, gallery) with graceful fallback when sparse.

## Aesthetic

Japanese Minimalism x Swiss Engineering: generous whitespace, strong type hierarchy, restraint, real responsive, excellent Core Web Vitals. Motion gives life but is CSS-first (scroll reveals, hover, micro-feedback) — no heavy scroll-hijack libraries, RSC-friendly.

## Archetypes (selected by `archetype` config field)

1. `clinic` — medical/dental/vet. Trusted Partner. Feeling: calm + safe. Action: book / WhatsApp. Airy, soft, reassuring; credentials and facility/team imagery; trust signals (years, certifications).
2. `professional` — CPA/legal/consulting/B2B services. Expert Authority. Feeling: trust + competence. Action: book consultation / request quote. Editorial, grid-driven, sober, serif-display credibility, data and credentials.
3. `hospitality` — restaurant/hotel/cafe/tourism. Premium Craftsman. Feeling: aspiration + sensory pull. Action: reserve / view menu / order. Image-forward, immersive hero, warm, expressive display, gallery + menu.
4. `retail` — shop/store/products. Confident + inviting. Feeling: curiosity + desire. Action: shop / browse / contact to buy. Product-grid forward, crisp cards, strong CTAs, catalog energy.

## Anti-vibecode (banned)

Centered-hero → big-heading → two-buttons → three-cards. Tailwind blue-500 primary. Inter as sole font. Uniform symmetry. Blob/wave dividers. `hover:scale-105` as the only interaction. "Welcome to [brand]" / "We are dedicated to" copy. Static, motionless pages.
