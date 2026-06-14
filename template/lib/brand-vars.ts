import type { SiteConfig } from './types'

// Build-time brand-variable generator. Receives the four prospect hex colors,
// derives tints (via rgba composited onto paper), a neutral scale (ink->paper
// interpolation), and accessible on-color choices (WCAG contrast). Returns a
// CSS string injected into <head>. All values are static at build time.

type Rgb = { r: number; g: number; b: number }

function hexToRgb(hex: string): Rgb {
  let h = hex.trim().replace('#', '')
  if (h.length === 3) {
    h = h
      .split('')
      .map((c) => c + c)
      .join('')
  }
  const n = parseInt(h, 16)
  return { r: (n >> 16) & 255, g: (n >> 8) & 255, b: n & 255 }
}

function rgbToHex({ r, g, b }: Rgb): string {
  const c = (v: number) => Math.round(Math.max(0, Math.min(255, v))).toString(16).padStart(2, '0')
  return `#${c(r)}${c(g)}${c(b)}`
}

// Composite a color at the given alpha over a solid background. Produces an
// opaque hex equivalent so we never depend on stacking-context opacity.
function over(fg: Rgb, bg: Rgb, alpha: number): Rgb {
  return {
    r: fg.r * alpha + bg.r * (1 - alpha),
    g: fg.g * alpha + bg.g * (1 - alpha),
    b: fg.b * alpha + bg.b * (1 - alpha),
  }
}

// Linear interpolation between two colors (t=0 -> a, t=1 -> b).
function mix(a: Rgb, b: Rgb, t: number): Rgb {
  return {
    r: a.r + (b.r - a.r) * t,
    g: a.g + (b.g - a.g) * t,
    b: a.b + (b.b - a.b) * t,
  }
}

// Relative luminance per WCAG 2.1.
function luminance({ r, g, b }: Rgb): number {
  const f = (v: number) => {
    const s = v / 255
    return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4)
  }
  return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b)
}

function contrastRatio(a: Rgb, b: Rgb): number {
  const la = luminance(a)
  const lb = luminance(b)
  const [hi, lo] = la > lb ? [la, lb] : [lb, la]
  return (hi + 0.05) / (lo + 0.05)
}

// Pick whichever of ink/paper reads better against the given background.
function bestOn(bg: Rgb, ink: Rgb, paper: Rgb): Rgb {
  return contrastRatio(bg, ink) >= contrastRatio(bg, paper) ? ink : paper
}

export type BrandWarning = { kind: 'contrast'; ratio: number; message: string }

export function buildBrandVars(brand: SiteConfig['brand']): {
  css: string
  warnings: BrandWarning[]
} {
  const primary = hexToRgb(brand.primary)
  const accent = hexToRgb(brand.accent)
  const ink = hexToRgb(brand.ink)
  const paper = hexToRgb(brand.paper)
  const warnings: BrandWarning[] = []

  const bodyContrast = contrastRatio(ink, paper)
  if (bodyContrast < 4.5) {
    warnings.push({
      kind: 'contrast',
      ratio: bodyContrast,
      message: `brand.ink on brand.paper is ${bodyContrast.toFixed(2)}:1 (below WCAG AA 4.5:1).`,
    })
  }

  const onPrimary = bestOn(primary, ink, paper)
  const onAccent = bestOn(accent, ink, paper)

  const vars: Record<string, string> = {
    '--brand-primary': rgbToHex(primary),
    '--brand-accent': rgbToHex(accent),
    '--brand-ink': rgbToHex(ink),
    '--brand-paper': rgbToHex(paper),

    '--brand-primary-10': rgbToHex(over(primary, paper, 0.1)),
    '--brand-primary-20': rgbToHex(over(primary, paper, 0.2)),
    '--brand-primary-60': rgbToHex(over(primary, paper, 0.6)),
    '--brand-accent-10': rgbToHex(over(accent, paper, 0.1)),
    '--brand-accent-20': rgbToHex(over(accent, paper, 0.2)),

    '--neutral-90': rgbToHex(mix(ink, paper, 0.1)),
    '--neutral-70': rgbToHex(mix(ink, paper, 0.3)),
    '--neutral-40': rgbToHex(mix(ink, paper, 0.6)),
    '--neutral-15': rgbToHex(mix(ink, paper, 0.85)),
    '--neutral-05': rgbToHex(mix(ink, paper, 0.95)),

    '--on-primary': rgbToHex(onPrimary),
    '--on-accent': rgbToHex(onAccent),
  }

  const css = `:root{${Object.entries(vars)
    .map(([k, v]) => `${k}:${v}`)
    .join(';')}}`

  return { css, warnings }
}
