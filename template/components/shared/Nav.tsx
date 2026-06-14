'use client'

import { useEffect, useRef, useState } from 'react'
import { MenuIcon, CloseIcon } from './icons'

export type NavLink = { label: string; href: string }

type NavProps = {
  businessName: string
  logoSrc?: string
  logoAlt?: string
  links: NavLink[]
  ctaLabel: string
  ctaHref: string
  lang?: 'es' | 'en'
  // display-font wordmark vs body-font wordmark for the brand name fallback
  wordmarkClass?: string
}

// Shared sticky nav. Background opacity goes 0 -> 1 after a sentinel scrolls
// out (IntersectionObserver, not a scroll listener). Mobile uses a side drawer
// closing on outside-click / Escape. Active-link styling is underline (not
// color-only) and lives in the consuming page via aria-current if needed.
export default function Nav({
  businessName,
  logoSrc,
  logoAlt,
  links,
  ctaLabel,
  ctaHref,
  lang = 'es',
  wordmarkClass = '',
}: NavProps) {
  const i18n =
    lang === 'es'
      ? { open: 'Abrir menú', close: 'Cerrar menú', nav: 'Menú', footer: 'Pie de página' }
      : { open: 'Open menu', close: 'Close menu', nav: 'Menu', footer: 'Footer navigation' }
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const sentinelRef = useRef<HTMLDivElement>(null)
  const drawerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const sentinel = sentinelRef.current
    if (!sentinel || !('IntersectionObserver' in window)) {
      setScrolled(true)
      return
    }
    const io = new IntersectionObserver(
      ([entry]) => setScrolled(!entry.isIntersecting),
      { threshold: 0 },
    )
    io.observe(sentinel)
    return () => io.disconnect()
  }, [])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false)
    }
    const onClick = (e: MouseEvent) => {
      if (drawerRef.current && !drawerRef.current.contains(e.target as Node)) {
        setOpen(false)
      }
    }
    document.addEventListener('keydown', onKey)
    document.addEventListener('mousedown', onClick)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.removeEventListener('mousedown', onClick)
    }
  }, [open])

  const ctaExternal = /^https?:\/\//.test(ctaHref)

  return (
    <>
      <div ref={sentinelRef} aria-hidden="true" className="absolute top-0 h-[60px] w-px" />
      <nav
        data-scrolled={scrolled}
        className="site-nav fixed inset-x-0 top-0 z-50 flex h-14 items-center sm:h-16"
      >
        <div className="mx-auto flex w-full max-w-[1280px] items-center justify-between px-5 sm:px-8">
          <a href="#main-content" className={`nav-wordmark ${wordmarkClass}`}>
            {logoSrc ? (
              <img
                src={logoSrc}
                alt={logoAlt ?? businessName}
                height={32}
                className="h-8 w-auto"
                style={{ maxHeight: 32 }}
              />
            ) : (
              businessName
            )}
          </a>

          <ul className="hidden items-center gap-8 md:flex">
            {links.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="nav-link">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-3">
            <a
              href={ctaHref}
              className="btn btn-primary hidden px-5 py-2 text-sm md:inline-flex"
              {...(ctaExternal ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
            >
              {ctaLabel}
            </a>
            <button
              type="button"
              aria-label={i18n.open}
              aria-expanded={open}
              aria-controls="nav-drawer"
              onClick={() => setOpen(true)}
              className="nav-burger md:hidden"
            >
              <MenuIcon />
            </button>
          </div>
        </div>
      </nav>

      <div
        className={`nav-drawer-scrim ${open ? 'is-open' : ''} md:hidden`}
        aria-hidden={!open}
      >
        <div id="nav-drawer" ref={drawerRef} className="nav-drawer" role="dialog" aria-label={i18n.nav}>
          <button
            type="button"
            aria-label={i18n.close}
            onClick={() => setOpen(false)}
            className="nav-burger self-end"
          >
            <CloseIcon />
          </button>
          <ul className="mt-6 flex flex-col gap-5">
            {links.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="nav-link text-lg" onClick={() => setOpen(false)}>
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
          <a
            href={ctaHref}
            className="btn btn-primary mt-8 px-5 py-3"
            onClick={() => setOpen(false)}
            {...(ctaExternal ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
          >
            {ctaLabel}
          </a>
        </div>
      </div>
    </>
  )
}
