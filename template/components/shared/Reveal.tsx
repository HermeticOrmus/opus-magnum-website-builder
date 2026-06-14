'use client'

import { useEffect } from 'react'

// Minimal scroll-reveal island. Content renders VISIBLE by default (LCP-safe,
// no-JS-safe). On mount we hide only the elements still below the fold
// (.pre-hide) and reveal them as they scroll in. Above-the-fold content is
// never hidden, so there is no flash and no LCP penalty. One observer per page.
// Honors prefers-reduced-motion by leaving everything visible.
export default function Reveal() {
  useEffect(() => {
    const els = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]'))
    if (els.length === 0) return

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced || !('IntersectionObserver' in window)) return // stay visible

    const vh = window.innerHeight
    const toAnimate: HTMLElement[] = []
    for (const el of els) {
      // Only animate what the visitor hasn't seen yet.
      if (el.getBoundingClientRect().top >= vh) {
        el.classList.add('pre-hide')
        toAnimate.push(el)
      }
    }
    if (toAnimate.length === 0) return

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            io.unobserve(entry.target)
          }
        }
      },
      { threshold: 0.15 },
    )
    toAnimate.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])

  return null
}
