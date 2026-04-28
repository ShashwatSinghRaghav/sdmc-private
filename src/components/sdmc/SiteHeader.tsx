'use client'

import React from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

const NAV_ITEMS = [
  { id: 'about', label: 'About', href: '/about' },
  { id: 'services', label: 'Services', href: '/services' },
  { id: 'projects', label: 'Work', href: '/projects' },
  { id: 'partners', label: 'Partners', href: '/partners' },
  { id: 'blog', label: 'Blog', href: '/blog' },
  { id: 'careers', label: 'Careers', href: '/careers' },
  { id: 'contact', label: 'Contact', href: '/contact' },
]

export function SiteHeader() {
  const pathname = usePathname()
  const [scrolled, setScrolled] = React.useState(false)
  const [open, setOpen] = React.useState(false)

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  React.useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [open])

  const isActive = (href: string) => pathname === href || pathname.startsWith(href + '/')

  return (
    <>
      <header
        style={{
          position: 'sticky',
          top: 0,
          zIndex: 50,
          background: scrolled ? 'rgba(255,255,255,0.85)' : '#fff',
          backdropFilter: scrolled ? 'blur(14px)' : 'none',
          WebkitBackdropFilter: scrolled ? 'blur(14px)' : 'none',
          borderBottom: '1px solid var(--neutral-100)',
          transition: 'background 200ms',
        }}
      >
        <div
          className="sdmc-pad"
          style={{
            maxWidth: 1440,
            margin: '0 auto',
            padding: '18px 40px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 24,
          }}
        >
          <Link href="/" style={{ cursor: 'pointer', display: 'flex', alignItems: 'center', textDecoration: 'none' }}>
            <img src="/assets/logo-on-white.png" alt="SDMC Consultants" style={{ height: 22, width: 'auto' }} />
          </Link>
          <nav className="nav-desktop" style={{ display: 'flex', gap: 28 }}>
            {NAV_ITEMS.map((n) => (
              <Link
                key={n.id}
                href={n.href}
                style={{
                  cursor: 'pointer',
                  fontSize: 14,
                  textDecoration: 'none',
                  color: isActive(n.href) ? 'var(--sdmc-navy)' : 'var(--fg3)',
                  borderBottom: isActive(n.href) ? '1px solid var(--sdmc-amber)' : '1px solid transparent',
                  paddingBottom: 2,
                  transition: 'color 160ms',
                }}
              >
                {n.label}
              </Link>
            ))}
          </nav>
          <div className="nav-right-desktop" style={{ display: 'flex', gap: 20, alignItems: 'center' }}>
            <span style={{ fontSize: 13, color: 'var(--fg3)' }}>+44 20 8004 7321</span>
            <Link
              href="/contact"
              style={{
                cursor: 'pointer',
                fontSize: 14,
                color: 'var(--sdmc-navy)',
                textDecoration: 'underline',
                textDecorationColor: 'var(--sdmc-amber)',
                textUnderlineOffset: 4,
                textDecorationThickness: 2,
              }}
            >
              Start a project →
            </Link>
          </div>
          <button
            aria-label="Open menu"
            className="nav-mobile-toggle"
            onClick={() => setOpen(!open)}
            style={{
              background: 'transparent',
              border: 'none',
              cursor: 'pointer',
              fontFamily: 'var(--font-mono)',
              fontSize: 12,
              color: 'var(--sdmc-navy)',
              textTransform: 'uppercase',
              letterSpacing: '0.14em',
              alignItems: 'center',
              gap: 10,
              padding: 0,
            }}
          >
            <span style={{ display: 'inline-flex', flexDirection: 'column', gap: 4 }}>
              <span style={{ width: 20, height: 1.5, background: 'var(--sdmc-navy)' }} />
              <span style={{ width: 20, height: 1.5, background: 'var(--sdmc-navy)' }} />
            </span>
            <span>Menu</span>
          </button>
        </div>
      </header>
      <div className={`nav-drawer ${open ? 'open' : ''}`}>
        <button className="close" onClick={() => setOpen(false)}>Close ×</button>
        {NAV_ITEMS.map((n, i) => (
          <Link
            key={n.id}
            href={n.href}
            onClick={() => setOpen(false)}
            style={{
              color: isActive(n.href) ? 'var(--sdmc-navy)' : 'var(--fg2)',
              borderLeft: isActive(n.href) ? '2px solid var(--sdmc-amber)' : '2px solid transparent',
              paddingLeft: isActive(n.href) ? 12 : 0,
            }}
          >
            <span
              style={{
                fontFamily: "'Instrument Serif', Georgia, serif",
                fontStyle: 'italic',
                color: 'var(--sdmc-amber-700)',
                fontSize: 18,
                marginRight: 10,
                letterSpacing: 0,
              }}
            >
              0{i + 1}
            </span>
            {n.label}
          </Link>
        ))}
        <div style={{ marginTop: 'auto', paddingTop: 24, fontSize: 14, color: 'var(--fg3)' }}>
          <div>+44 20 8004 7321</div>
          <div style={{ marginTop: 4 }}>hello@sdmc.co.uk</div>
        </div>
      </div>
    </>
  )
}
