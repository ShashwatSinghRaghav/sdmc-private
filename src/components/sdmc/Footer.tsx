import React from 'react'
import Link from 'next/link'

const COLS = [
  {
    t: 'Services',
    items: [
      ['Structural Design', '/services/structural'],
      ['MEP & HVAC', '/services/mep'],
      ['SAP Assessments', '/services/sap'],
      ['Planning & Architecture', '/services/planning'],
      ['All services', '/services'],
    ] as [string, string][],
  },
  {
    t: 'Company',
    items: [
      ['About', '/about'],
      ['Work', '/projects'],
      ['Partners', '/partners'],
      ['Careers', '/careers'],
      ['Contact', '/contact'],
    ] as [string, string][],
  },
  {
    t: 'Resources',
    items: [
      ['Blog', '/blog'],
      ['SAP FAQ', '/blog/sap-rookie-errors'],
      ['Part L guide', '/blog/part-l-2025'],
      ['Fee schedule', '/contact'],
    ] as [string, string][],
  },
]

export function Footer() {
  return (
    <footer
      className="sdmc-pad"
      style={{
        background: '#fff',
        color: 'var(--sdmc-navy)',
        padding: '96px 40px 40px',
        borderTop: '1px solid var(--neutral-200)',
      }}
    >
      <div style={{ maxWidth: 1280, margin: '0 auto' }}>
        <div
          className="sdmc-footer-cols"
          style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 1fr', gap: 56 }}
        >
          <div>
            <img src="/assets/logo-on-white.png" alt="SDMC" style={{ height: 24, width: 'auto' }} />
            <p
              style={{
                marginTop: 24,
                color: 'var(--fg2)',
                fontSize: 16,
                lineHeight: 1.55,
                maxWidth: 360,
              }}
            >
              UK engineering &amp; design consultancy.{' '}
              <span
                style={{
                  fontFamily: "'Instrument Serif', Georgia, serif",
                  fontStyle: 'italic',
                }}
              >
                Structural, MEP &amp; HVAC, SAP, planning.
              </span>
            </p>
          </div>
          {COLS.map((c) => (
            <div key={c.t}>
              <div
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: 11,
                  textTransform: 'uppercase',
                  letterSpacing: '0.14em',
                  color: 'var(--fg3)',
                  marginBottom: 16,
                }}
              >
                {c.t}
              </div>
              <ul
                style={{
                  listStyle: 'none',
                  padding: 0,
                  margin: 0,
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 10,
                }}
              >
                {c.items.map(([label, dest]) => (
                  <li key={label}>
                    <Link
                      href={dest}
                      style={{
                        color: 'var(--sdmc-navy)',
                        fontSize: 15,
                        textDecoration: 'none',
                      }}
                    >
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div
          style={{
            marginTop: 16,
            display: 'flex',
            justifyContent: 'space-between',
            fontSize: 13,
            color: 'var(--fg3)',
            flexWrap: 'wrap',
            gap: 12,
          }}
        >
          <span>© 2026 SDMC Consultants Ltd · Co. 09482173 · Milton Keynes MK2 2DG</span>
          <span>Privacy · Cookies · Modern slavery</span>
        </div>
      </div>
    </footer>
  )
}
