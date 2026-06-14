import {
  Lora,
  DM_Sans,
  Playfair_Display,
  IBM_Plex_Sans,
  Cormorant_Garamond,
  Jost,
  Syne,
  Plus_Jakarta_Sans,
  Bricolage_Grotesque,
  Public_Sans,
} from 'next/font/google'
import type { Archetype } from './types'

// One font pair per archetype, each exposed as the SAME two CSS variables
// (--font-display / --font-body) so components stay archetype-agnostic.
// Only the active archetype's `.variable` className is rendered on <html>,
// so Next emits preload <link>s for that pair alone — the other six font
// families are tree-shaken out of the page payload. This keeps CWV excellent
// because each generated site fixes one archetype at build time.

// clinic — Lora (display 500) + DM Sans (300/400)
const clinicDisplay = Lora({
  subsets: ['latin'],
  weight: ['500'],
  display: 'swap',
  variable: '--font-display',
  fallback: ['Georgia', 'serif'],
})
const clinicBody = DM_Sans({
  subsets: ['latin'],
  weight: ['300', '400'],
  display: 'swap',
  variable: '--font-body',
  fallback: ['system-ui', 'sans-serif'],
})

// professional — Playfair Display (400/700) + IBM Plex Sans (300/400/600)
const professionalDisplay = Playfair_Display({
  subsets: ['latin'],
  weight: ['400', '700'],
  display: 'swap',
  variable: '--font-display',
  fallback: ['Times New Roman', 'serif'],
})
const professionalBody = IBM_Plex_Sans({
  subsets: ['latin'],
  weight: ['300', '400', '600'],
  display: 'swap',
  variable: '--font-body',
  fallback: ['Helvetica Neue', 'sans-serif'],
})

// hospitality — Cormorant Garamond (300/500/600 + italic) + Jost (300/400/500)
const hospitalityDisplay = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['300', '500', '600'],
  style: ['normal', 'italic'],
  display: 'swap',
  variable: '--font-display',
  fallback: ['Palatino Linotype', 'serif'],
})
const hospitalityBody = Jost({
  subsets: ['latin'],
  weight: ['300', '400', '500'],
  display: 'swap',
  variable: '--font-body',
  fallback: ['Gill Sans', 'sans-serif'],
})

// retail — Syne (700/800) + Plus Jakarta Sans (300/400/500/600)
const retailDisplay = Syne({
  subsets: ['latin'],
  weight: ['700', '800'],
  display: 'swap',
  variable: '--font-display',
  fallback: ['Arial Black', 'sans-serif'],
})
const retailBody = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  display: 'swap',
  variable: '--font-body',
  fallback: ['system-ui', 'sans-serif'],
})

// trades — Bricolage Grotesque (600/700/800) + Public Sans (400/500/600/700)
const tradesDisplay = Bricolage_Grotesque({
  subsets: ['latin'],
  weight: ['600', '700', '800'],
  display: 'swap',
  variable: '--font-display',
  fallback: ['Arial Black', 'system-ui', 'sans-serif'],
})
const tradesBody = Public_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  display: 'swap',
  variable: '--font-body',
  fallback: ['system-ui', 'sans-serif'],
})

const pairs: Record<Archetype, { variable: string }> = {
  clinic: { variable: `${clinicDisplay.variable} ${clinicBody.variable}` },
  professional: {
    variable: `${professionalDisplay.variable} ${professionalBody.variable}`,
  },
  hospitality: {
    variable: `${hospitalityDisplay.variable} ${hospitalityBody.variable}`,
  },
  retail: { variable: `${retailDisplay.variable} ${retailBody.variable}` },
  trades: { variable: `${tradesDisplay.variable} ${tradesBody.variable}` },
}

export function fontVariablesFor(archetype: Archetype): string {
  return pairs[archetype].variable
}
