'use client'

import React from 'react'
import Link from 'next/link'
import type { Project } from '@/payload-types'
import { SectionHead, Display, Italic, MetaStrip, Placeholder } from './Primitives'

export function BeforeAfterSlider({ beforeImage, afterImage }: { beforeImage?: string; afterImage?: string }) {
  const [pos, setPos] = React.useState(50)
  return (
    <div style={{ position: 'relative', userSelect: 'none' }}>
      <div style={{ position: 'relative', aspectRatio: '16/9', width: '100%', overflow: 'hidden', border: '1px solid var(--neutral-200)' }}>
        {/* After — right side base layer */}
        <div style={{ position: 'absolute', inset: 0 }}>
          {afterImage ? (
            <img src={afterImage} alt="After" style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
          ) : (
            <div style={{
              width: '100%', height: '100%',
              background: `repeating-linear-gradient(135deg, var(--neutral-50), var(--neutral-50) 10px, var(--neutral-100) 10px, var(--neutral-100) 11px)`,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
              <span style={{ fontFamily: "'Instrument Serif', Georgia, serif", fontStyle: 'italic', fontSize: 48, color: 'var(--fg4)' }}>After</span>
            </div>
          )}
        </div>
        {/* Before — clipped left side */}
        <div style={{ position: 'absolute', inset: 0, clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
          {beforeImage ? (
            <img src={beforeImage} alt="Before" style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
          ) : (
            <div style={{
              width: '100%', height: '100%', background: 'var(--sdmc-navy)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
              <span style={{ fontFamily: "'Instrument Serif', Georgia, serif", fontStyle: 'italic', fontSize: 48, color: 'rgba(255,255,255,0.3)' }}>Before</span>
            </div>
          )}
        </div>
        {/* Divider handle */}
        <div style={{ position: 'absolute', top: 0, bottom: 0, left: `${pos}%`, width: 1, background: 'var(--sdmc-amber)', pointerEvents: 'none' }}>
          <div style={{
            position: 'absolute', top: '50%', left: '50%',
            transform: 'translate(-50%, -50%)', width: 40, height: 40, borderRadius: 999,
            background: '#fff', border: '1px solid var(--sdmc-amber)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            color: 'var(--sdmc-navy)', fontSize: 18, fontFamily: 'var(--font-mono)',
          }}>⇔</div>
        </div>
        <div style={{ position: 'absolute', top: 16, left: 16, fontFamily: 'var(--font-mono)', fontSize: 11, color: 'rgba(255,255,255,0.7)', textTransform: 'uppercase', letterSpacing: '0.12em' }}>— Before</div>
        <div style={{ position: 'absolute', top: 16, right: 16, fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--fg3)', textTransform: 'uppercase', letterSpacing: '0.12em' }}>After —</div>
      </div>
      <input type="range" min={0} max={100} value={pos} onChange={(e) => setPos(+e.target.value)}
        style={{ marginTop: 16, width: '100%', accentColor: 'var(--sdmc-amber)' }} />
      <div style={{ marginTop: 8, fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--fg3)', textTransform: 'uppercase', letterSpacing: '0.12em', textAlign: 'center' }}>Before / After — drag to compare</div>
    </div>
  )
}

const FILTER_TABS = [
  { id: 'all', label: 'All' },
  { id: 'structural', label: 'Structural' },
  { id: 'mep', label: 'MEP & HVAC' },
  { id: 'sap', label: 'SAP' },
]

export function PortfolioPage({ projects }: { projects: Project[] }) {
  const [filter, setFilter] = React.useState('all')
  const filtered = filter === 'all' ? projects : projects.filter((p) => p.tag === filter)

  return (
    <div>
      <section style={{ padding: '120px 40px 72px', background: '#fff' }}>
        <div style={{ maxWidth: 1280, margin: '0 auto' }}>
          <MetaStrip items={['Portfolio', 'Selected work', '2022 — 2026']} />
          <div style={{ height: 56 }} />
          <Display size="xl">
            Buildings<br />
            <Italic>we helped</Italic><br />
            stand <Italic amber>up.</Italic>
          </Display>
          <div style={{ marginTop: 72, display: 'flex', gap: 24, alignItems: 'center', borderTop: '1px solid var(--neutral-200)', borderBottom: '1px solid var(--neutral-200)', padding: '18px 0' }}>
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--fg3)', textTransform: 'uppercase', letterSpacing: '0.12em' }}>— Filter</span>
            <div style={{ display: 'flex', gap: 8 }}>
              {FILTER_TABS.map((t) => {
                const active = filter === t.id
                return (
                  <button key={t.id} onClick={() => setFilter(t.id)} style={{
                    padding: '8px 16px', border: '1px solid',
                    borderColor: active ? 'var(--sdmc-navy)' : 'var(--neutral-200)',
                    background: active ? 'var(--sdmc-navy)' : 'transparent',
                    color: active ? '#fff' : 'var(--fg2)',
                    fontFamily: 'var(--font-body)', fontSize: 14, cursor: 'pointer', borderRadius: 999,
                  }}>{t.label}</button>
                )
              })}
            </div>
            <span style={{ marginLeft: 'auto', fontSize: 13, color: 'var(--fg3)' }}>{filtered.length} project{filtered.length !== 1 ? 's' : ''}</span>
          </div>
        </div>
      </section>

      <section style={{ padding: '64px 40px 140px', background: '#fff' }}>
        <div style={{ maxWidth: 1280, margin: '0 auto' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 48 }}>
            {filtered.map((p, i) => (
              <Link key={p.slug} href={`/projects/${p.slug}`} className="reveal hover-lift" data-delay={String(i % 3)}
                style={{ cursor: 'pointer', display: 'block', textDecoration: 'none' }}>
                {p.coverImage && typeof p.coverImage === 'object' ? (
                  <img
                    src={(p.coverImage as any).url}
                    alt={p.title}
                    style={{ width: '100%', aspectRatio: '4/3', objectFit: 'cover', display: 'block' }}
                  />
                ) : (
                  <Placeholder ratio="4/3" label={`${p.place} · ${p.tag}`} />
                )}
                <div style={{ marginTop: 18, display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
                  <h4 style={{ fontFamily: 'var(--font-body)', fontWeight: 400, fontSize: 26, color: 'var(--sdmc-navy)', margin: 0, letterSpacing: '-0.02em', lineHeight: 1.15 }}>
                    {p.title}, <Italic amber>{p.place}</Italic>
                  </h4>
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: 13, color: 'var(--fg3)' }}>{p.year}</span>
                </div>
                <div style={{ marginTop: 6, fontSize: 13, color: 'var(--fg3)' }}>{p.disciplines?.map((d) => d.discipline).join(' · ')}</div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

