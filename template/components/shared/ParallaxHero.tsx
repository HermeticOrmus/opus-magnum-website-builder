'use client'

import { useEffect, useRef } from 'react'

// The single scroll listener in the codebase. Updates one CSS custom property
// (--scroll-progress) on the image element; CSS does the transform. Disabled
// under reduced-motion. will-change is added on mount and removed once the hero
// scrolls out of view (IntersectionObserver cleanup) to free the compositor.
export default function ParallaxHero({
  src,
  alt,
  focalPoint = 'center',
}: {
  src: string
  alt: string
  focalPoint?: 'top' | 'center' | 'bottom'
}) {
  const imgRef = useRef<HTMLImageElement>(null)

  useEffect(() => {
    const img = imgRef.current
    if (!img) return
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced) return

    img.style.willChange = 'transform'
    let raf = 0
    const onScroll = () => {
      if (raf) return
      raf = requestAnimationFrame(() => {
        const p = Math.min(1, window.scrollY / window.innerHeight)
        img.style.setProperty('--scroll-progress', String(p))
        raf = 0
      })
    }
    window.addEventListener('scroll', onScroll, { passive: true })

    let io: IntersectionObserver | null = null
    if ('IntersectionObserver' in window) {
      io = new IntersectionObserver(([entry]) => {
        img.style.willChange = entry.isIntersecting ? 'transform' : 'auto'
      })
      io.observe(img)
    }

    return () => {
      window.removeEventListener('scroll', onScroll)
      if (raf) cancelAnimationFrame(raf)
      io?.disconnect()
    }
  }, [])

  return (
    <img
      ref={imgRef}
      src={src}
      alt={alt}
      className="hosp-hero-img"
      style={{ objectPosition: focalPoint }}
    />
  )
}
