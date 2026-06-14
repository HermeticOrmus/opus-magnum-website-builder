# Opus Magnum Automatic Website Builder

An autonomous loop that turns a local business into a free, professionally-designed, AI-search-optimized demo website — from a bare domain to a live site — with no human touch, then drafts the outreach for a human to review and send.

It is the system behind a real gift-economy outreach program: build a small business a genuinely better website than the one they have, host it, sign it, and offer it to them as the opening of a conversation. The only human step is approving the outreach. The site itself is fully automated.

This repository is a working reference: the complete design system (`template/`) plus a sanitized copy of the orchestration loop (`loop/`).

## What one build does on its own

Given a single domain, one run autonomously:

1. Reads the business's current website for real content, brand colors, services, and contact info.
2. Picks the right design archetype for their sector (clinic, professional, hospitality, retail, or trades).
3. Pulls their real logo and photos.
4. Writes all the copy, a strategy document, and a `/proposal` sales page grounded in an AI-search audit.
5. Generates a fast Next.js site with structured data, `llms.txt`, sitemap, and robots baked in — the exact discoverability gaps most small-business sites have.
6. Enforces WCAG AA text contrast, auto-correcting the palette if needed.
7. Creates a private GitHub repo, deploys to Vercel, and wires the subdomain + SSL on Cloudflare.
8. Screenshots the live site and runs an AI design review that flags anything that looks templated, broken, or off-brand.
9. Sends a human the live link plus a ready-to-send outreach draft.

Roughly a few minutes and a few dollars of model spend per site. Nothing is ever sent to the business automatically — the site goes live, the outreach is always a draft a human reviews and sends by hand.

## The design system: five archetypes

The template is one Next.js (App Router) + Tailwind v4 codebase with five sector archetypes selected by a single config field. Each is a distinct layout, type pairing, and motion character — not one layout reskinned. The business's brand color is injected at build time as CSS variables, so the body wears *their* colors; archetypes differentiate through typography, layout, density, and imagery, never a fixed hue.

| Archetype | Type pairing | Layout signature | Sectors |
|-----------|--------------|------------------|---------|
| `clinic` | Lora / DM Sans | asymmetric split hero, floating trust-stat card | medical, dental, vet |
| `professional` | Playfair Display / IBM Plex Sans | editorial margin labels, count-up stats | accounting, legal, consulting, B2B |
| `hospitality` | Cormorant Garamond / Jost | full-bleed image hero, gallery + menu | restaurant, hotel, cafe, tourism |
| `retail` | Syne / Plus Jakarta Sans | editorial product cards, filter grid | shop, store, products |
| `trades` | Bricolage Grotesque / Public Sans | bold service-forward hero, call-now CTAs, trust strip | plumber, electrician, HVAC, contractor, cleaning |

Every archetype ships with GEO scaffolding (JSON-LD, `/llms.txt`, sitemap, robots), a lang-aware design (Spanish/English), graceful image fallbacks for image-poor businesses, an optional `/proposal` page, and a configurable footer signature. Only the active archetype's fonts load, and content renders visible by default (no JavaScript-dependent flash) for clean Core Web Vitals.

## Repository layout

```
template/   The five-archetype Next.js design system. Content-as-data: one
            site.config.ts file drives an entire site. See template/README.md
            and template/docs/ for the design specification.
loop/       The orchestration, sanitized for sharing:
              builder.sh          one prospect -> live site (the pipeline)
              lib.sh              guard, budget ledger, headless-model runner,
                                  notification helper
              enforce_contrast.py WCAG AA contrast auto-fix
            See loop/LOOP.md for a stage-by-stage walkthrough.
```

## How the loop works

```
prospector  ->  audit (AI-search visibility)  ->  builder  ->  live demo + /proposal
(find SMBs)     (report + gaps)                   (this repo)    + DRAFT outreach -> human review
```

The builder is queue-driven and deterministic. Seed a queue with domains worth gifting; one run processes one domain. A run uses an AI model only for judgment — choosing the archetype, writing content, pulling imagery, and the final design review. Everything else (scaffold, build, GitHub, Vercel, Cloudflare, verification) is plain, auditable shell.

`loop/` is a reference. The scripts read infrastructure identifiers and credentials from environment variables and a credentials directory — replace the `YOUR_*` placeholders with your own Vercel team, Cloudflare zone, domain, GitHub user, and notification target. They are written for a self-hosted "loops" substrate (cron → script → budget guard → headless model → ledger → notification) but the pipeline is portable.

## Design principles

- Research-first, anti-template. The design system was authored against an explicit anti-generic checklist (no centered-hero-gradient cliche, no single-font layouts, no lone hover-scale).
- The business's reality drives the site. Real photos, real colors, real services — never stock or invented contact details.
- Automated quality gates. A post-deploy visual review and a contrast check catch the failure modes a human reviewer would, on every build.
- One human gate. The build is autonomous; outreach is always human-approved. Nothing is sent to a business without a person deciding to send it.

## Live examples

Built by this exact system, each from the business's own content and photos:

- A dental clinic (`clinic`)
- An AC/refrigeration company (`trades`)
- A boutique hotel and an outdoor-adventure operator (`hospitality`)
- Real-estate, accounting, and logistics firms (`professional`)

## Status and attribution

A working system by [Ormus Solutions](https://ormus.solutions), shared as a reference. The footer signature, brand, and outreach copy are Ormus's and live in obvious, configurable places (`template/components/shared/Footer.tsx`, `loop/builder.sh`). Adapt freely.

## License

MIT. See [LICENSE](LICENSE).
