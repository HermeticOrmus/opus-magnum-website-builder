'use client'

import { useEffect } from 'react'

// Progressive enhancement only: the CSS radio/:has() filter does the visual
// work. This island syncs aria-hidden on filtered-out cards so screen readers
// stay in step. No filtering logic lives here.

// Must match RetailLayout.slug exactly.
function toSlug(s: string): string {
  return s
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
}

export default function CategoryFilterAria() {
  useEffect(() => {
    const root = document.getElementById('product-grid')
    if (!root) return

    const sync = () => {
      const checked = document.querySelector<HTMLInputElement>('input[name="category-filter"]:checked')
      // Radio value is the original category string; data-category stores the
      // slug (same transform as toSlug above). Slugify before comparing.
      const rawValue = checked?.value ?? 'all'
      const value = rawValue === 'all' ? 'all' : toSlug(rawValue)
      root.querySelectorAll<HTMLElement>('.product-card').forEach((card) => {
        const cat = card.dataset.category ?? ''
        const visible = value === 'all' || cat === value
        card.setAttribute('aria-hidden', visible ? 'false' : 'true')
      })
    }

    sync()
    const inputs = document.querySelectorAll<HTMLInputElement>('input[name="category-filter"]')
    inputs.forEach((i) => i.addEventListener('change', sync))
    return () => inputs.forEach((i) => i.removeEventListener('change', sync))
  }, [])

  return null
}
