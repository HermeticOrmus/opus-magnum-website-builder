'use client'

import { useState } from 'react'
import type { MenuCategory } from '@/lib/types'

// Accessible tabbed menu. role=tablist/tab/tabpanel, arrow-key navigation.
// Panel transition is CSS (.menu-panel) honoring reduced-motion.
export default function MenuTabs({ menu }: { menu: MenuCategory[] }) {
  const [active, setActive] = useState(0)

  function onKey(e: React.KeyboardEvent, i: number) {
    if (e.key === 'ArrowRight') {
      e.preventDefault()
      setActive((i + 1) % menu.length)
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault()
      setActive((i - 1 + menu.length) % menu.length)
    }
  }

  return (
    <div>
      <div role="tablist" aria-label="Menú" className="menu-tablist">
        {menu.map((cat, i) => (
          <button
            key={cat.category}
            role="tab"
            type="button"
            id={`tab-${i}`}
            aria-selected={active === i}
            aria-controls={`panel-${i}`}
            tabIndex={active === i ? 0 : -1}
            onClick={() => setActive(i)}
            onKeyDown={(e) => onKey(e, i)}
            className={`menu-tab ${active === i ? 'is-active' : ''}`}
          >
            {cat.category}
          </button>
        ))}
      </div>

      {menu.map((cat, i) => (
        <div
          key={cat.category}
          role="tabpanel"
          id={`panel-${i}`}
          aria-labelledby={`tab-${i}`}
          hidden={active !== i}
          className="menu-panel"
        >
          <div className="grid gap-x-12 gap-y-5 md:grid-cols-2">
            {cat.items.map((item) => (
              <div key={item.name} className="menu-item">
                <div className="flex items-baseline justify-between gap-4">
                  <span className="font-[var(--font-body)] font-medium text-[var(--neutral-90)]">{item.name}</span>
                  {item.price ? <span className="menu-price">{item.price}</span> : null}
                </div>
                {item.description ? (
                  <p className="mt-1 text-[length:var(--step--1)] leading-[1.5] text-[var(--neutral-70)]">{item.description}</p>
                ) : null}
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  )
}
