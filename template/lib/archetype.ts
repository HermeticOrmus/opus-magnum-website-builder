import type { Archetype } from './types'

// Per-archetype design tokens. Components read these instead of hardcoding,
// so the four archetypes differ in radius, density, motion timing, and the
// brand-derived fallback glyph — not in brand color.

export type ArchetypeTokens = {
  // border-radius applied to buttons / cards (px)
  radius: number
  // scroll-reveal transition duration (seconds)
  revealDuration: number
  // reveal translate distance (px)
  revealDistance: number
  // default fallback glyph family for image-poor sections
  fallbackGlyph: 'medical' | 'rule' | 'tile' | 'initial'
}

export const tokens: Record<Archetype, ArchetypeTokens> = {
  clinic: { radius: 12, revealDuration: 0.5, revealDistance: 24, fallbackGlyph: 'medical' },
  professional: { radius: 4, revealDuration: 0.5, revealDistance: 24, fallbackGlyph: 'rule' },
  hospitality: { radius: 2, revealDuration: 0.7, revealDistance: 24, fallbackGlyph: 'tile' },
  retail: { radius: 8, revealDuration: 0.4, revealDistance: 16, fallbackGlyph: 'initial' },
  trades: { radius: 6, revealDuration: 0.35, revealDistance: 16, fallbackGlyph: 'initial' },
}
