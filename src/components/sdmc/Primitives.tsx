'use client'

import React from 'react'

export function useReveal(delay?: number) {
  const ref = React.useRef<HTMLElement>(null)
  React.useEffect(() => {
    if (ref.current) {
      const el = ref.current as HTMLElement & { __obs?: boolean }
      if (!el.__obs) {
        el.__obs = true
        const io = new IntersectionObserver(
          (entries) => {
            entries.forEach((e) => {
              if (e.isIntersecting) {
                e.target.classList.add('in')
                io.unobserve(e.target)
              }
            })
          },
          { threshold: 0.12, rootMargin: '0px 0px -40px 0px' },
        )
        io.observe(el)
      }
    }
  }, [])
  return ref
}

export function SectionHead({
  number,
  label,
  right,
  dark,
}: {
  number: string
  label: string
  right?: string
  dark?: boolean
}) {
  return (
    <div
      className="reveal amber-rule"
      style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'baseline',
        borderBottom: dark ? '1px solid rgba(255,255,255,0.12)' : '1px solid var(--neutral-200)',
        marginBottom: 80,
      }}
    >
      <span
        style={{
          fontFamily: 'var(--font-mono)',
          fontSize: 12,
          color: dark ? 'var(--sdmc-amber)' : 'var(--fg3)',
          textTransform: 'uppercase',
          letterSpacing: '0.14em',
        }}
      >
        {number} — {label}
      </span>
      {right && (
        <span style={{ fontSize: 14, color: dark ? 'rgba(255,255,255,0.6)' : 'var(--fg3)' }}>
          {right}
        </span>
      )}
    </div>
  )
}

export function Display({
  size = 'xl',
  children,
  style,
}: {
  size?: 'xl' | 'lg' | 'md' | 'sm'
  children: React.ReactNode
  style?: React.CSSProperties
}) {
  const sizes = {
    xl: 'clamp(72px, 11vw, 180px)',
    lg: 'clamp(56px, 8vw, 128px)',
    md: 'clamp(48px, 6vw, 96px)',
    sm: 'clamp(40px, 5vw, 72px)',
  }
  return (
    <h1
      style={{
        fontFamily: 'var(--font-body)',
        fontWeight: 400,
        fontSize: sizes[size],
        lineHeight: 0.92,
        letterSpacing: '-0.055em',
        margin: 0,
        color: 'var(--sdmc-navy)',
        ...style,
      }}
    >
      {children}
    </h1>
  )
}

export function Italic({
  children,
  amber,
  style,
}: {
  children: React.ReactNode
  amber?: boolean
  style?: React.CSSProperties
}) {
  return (
    <span
      style={{
        fontFamily: "'Instrument Serif', Georgia, serif",
        fontStyle: 'italic',
        fontWeight: 400,
        letterSpacing: '-0.03em',
        color: amber ? 'var(--sdmc-amber-700)' : 'inherit',
        ...style,
      }}
    >
      {children}
    </span>
  )
}

export function MetaStrip({ items }: { items: string[] }) {
  return (
    <div
      style={{
        display: 'flex',
        gap: 10,
        fontFamily: 'var(--font-mono)',
        fontSize: 12,
        color: 'var(--fg3)',
        textTransform: 'uppercase',
        letterSpacing: '0.14em',
        flexWrap: 'wrap',
      }}
    >
      {items.map((t, i) => (
        <React.Fragment key={i}>
          <span>{t}</span>
          {i < items.length - 1 && <span>—</span>}
        </React.Fragment>
      ))}
    </div>
  )
}

export function TextLink({
  href,
  children,
  style,
  onClick,
}: {
  href: string
  children: React.ReactNode
  style?: React.CSSProperties
  onClick?: (e: React.MouseEvent) => void
}) {
  return (
    <a
      href={href}
      onClick={onClick}
      style={{
        cursor: 'pointer',
        fontSize: 15,
        color: 'var(--sdmc-navy)',
        textDecoration: 'underline',
        textDecorationColor: 'var(--sdmc-amber)',
        textUnderlineOffset: 6,
        textDecorationThickness: 2,
        ...style,
      }}
    >
      {children}
    </a>
  )
}

export function PageHeader({
  eyebrow,
  children,
  sub,
}: {
  eyebrow: string[]
  children: React.ReactNode
  sub?: string
}) {
  return (
    <section style={{ padding: '120px 40px 72px', background: '#fff' }}>
      <div style={{ maxWidth: 1280, margin: '0 auto' }}>
        <MetaStrip items={eyebrow} />
        <div style={{ height: 56 }} />
        {children}
        {sub && (
          <p
            style={{
              marginTop: 40,
              fontSize: 20,
              color: 'var(--fg2)',
              lineHeight: 1.55,
              maxWidth: 640,
              borderTop: '1px solid var(--neutral-200)',
              paddingTop: 24,
            }}
          >
            {sub}
          </p>
        )}
      </div>
    </section>
  )
}

export function Placeholder({
  ratio = '4/3',
  label,
  style,
}: {
  ratio?: string
  label?: string
  style?: React.CSSProperties
}) {
  return (
    <div
      style={{
        aspectRatio: ratio,
        width: '100%',
        position: 'relative',
        background: `repeating-linear-gradient(135deg, var(--neutral-50), var(--neutral-50) 10px, var(--neutral-100) 10px, var(--neutral-100) 11px)`,
        border: '1px solid var(--neutral-200)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        ...style,
      }}
    >
      {label && (
        <span
          style={{
            fontFamily: 'var(--font-mono)',
            fontSize: 11,
            color: 'var(--fg4)',
            textTransform: 'uppercase',
            letterSpacing: '0.12em',
          }}
        >
          {label}
        </span>
      )}
    </div>
  )
}
