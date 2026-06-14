import type { ReactNode } from 'react'

type Variant = 'primary' | 'secondary' | 'ghost'

type ButtonProps = {
  href: string
  variant?: Variant
  children: ReactNode
  external?: boolean
  ariaLabel?: string
  className?: string
}

// Shared button contract. Styled per archetype via the active font and the
// --radius custom property (set on <html> per archetype). Colors always come
// from brand vars — never hardcoded white/black.
const base =
  'btn inline-flex items-center justify-center gap-2 font-[var(--font-body)] font-semibold leading-none transition-colors duration-200'

const variants: Record<Variant, string> = {
  primary: 'btn-primary px-7 py-3',
  secondary: 'btn-secondary px-7 py-3',
  ghost: 'btn-ghost',
}

export function Button({
  href,
  variant = 'primary',
  children,
  external,
  ariaLabel,
  className = '',
}: ButtonProps) {
  const isExternal = external ?? /^https?:\/\//.test(href)
  return (
    <a
      href={href}
      aria-label={ariaLabel}
      className={`${base} ${variants[variant]} ${className}`}
      {...(isExternal ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
    >
      {children}
    </a>
  )
}
