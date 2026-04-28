'use client'

import React from 'react'
import type { SiteSetting } from '@/payload-types'
import { SectionHead, Display, Italic, MetaStrip, Placeholder } from './Primitives'

type TeamMember = NonNullable<SiteSetting['team']>[number]

const WHY_REASONS = [
  { n: '01', t: 'Four disciplines, one PM.', d: "Architects don't have to stitch structural, MEP, SAP and planning together. One point of contact, one fee, one drawing register." },
  { n: '02', t: 'Fixed fees, no surprises.', d: "95% of our engagements are fixed-fee from brief to sign-off. You know the cost before work starts." },
  { n: '03', t: 'Fast, not rushed.', d: "SAPs lodged in three working days. Structural packages in two to three weeks. Because we don't queue behind other clients." },
  { n: '04', t: 'We own the detail.', d: "Our engineers answer their own RFIs. No handoffs, no delays — the person who designed it picks up the phone." },
]

const THREE_STEPS = [
  { n: '01', t: 'Consult', d: 'A 30-minute call, drawings reviewed, scope fixed. We respond within one working day.' },
  { n: '02', t: 'Design', d: 'Calcs, schematics and specifications issued as a single coordinated package.' },
  { n: '03', t: 'Deliver', d: 'Stamped drawings issued, EPCs lodged, RFIs handled directly with building control.' },
]

export function AboutPage({ team, accreditations }: {
  team: TeamMember[]
  accreditations: string[]
}) {
  return (
    <div>
      {/* Mission */}
      <section style={{ padding: '120px 40px 72px', background: '#fff' }}>
        <div style={{ maxWidth: 1280, margin: '0 auto' }}>
          <MetaStrip items={['About', 'Since 2014', 'Milton Keynes']} />
          <div style={{ height: 56 }} />
          <Display size="xl">
            A small team that<br />
            <Italic>cares about the</Italic><br />
            <Italic amber>details.</Italic>
          </Display>
          <div style={{ marginTop: 80, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 96, borderTop: '1px solid var(--neutral-200)', paddingTop: 40 }}>
            <div className="reveal">
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--sdmc-amber-700)', textTransform: 'uppercase', letterSpacing: '0.14em', marginBottom: 18 }}>— Mission</div>
              <p style={{ fontSize: 22, lineHeight: 1.45, color: 'var(--sdmc-navy)', margin: 0, fontWeight: 400, letterSpacing: '-0.01em' }}>
                To deliver structural, MEP and SAP engineering that is pragmatic, coordinated and demonstrably compliant — so our clients ship on time.
              </p>
            </div>
            <div className="reveal" data-delay="1">
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--sdmc-amber-700)', textTransform: 'uppercase', letterSpacing: '0.14em', marginBottom: 18 }}>— Vision</div>
              <p style={{ fontSize: 22, lineHeight: 1.45, color: 'var(--sdmc-navy)', margin: 0, fontWeight: 400, letterSpacing: '-0.01em' }}>
                A UK where every building is <Italic>safe, efficient and compliant</Italic> — by design, not by remediation.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Team */}
      <section style={{ padding: '140px 40px', background: '#fff' }}>
        <div style={{ maxWidth: 1280, margin: '0 auto' }}>
          <SectionHead number="01" label="The team" right="Directors &amp; seniors." />
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 32 }}>
            {team.map((m, i) => (
              <div key={m.id ?? i} className="reveal hover-lift" data-delay={String(i % 4)}>
                {(m as any).photo && typeof (m as any).photo === 'object' ? (
                  <img
                    src={(m as any).photo.url}
                    alt={m.name ?? ''}
                    style={{ width: '100%', aspectRatio: '4/5', objectFit: 'cover', display: 'block' }}
                  />
                ) : (
                  <Placeholder ratio="4/5" label="Portrait" />
                )}
                <h4 style={{ marginTop: 20, fontFamily: 'var(--font-body)', fontWeight: 400, fontSize: 22, color: 'var(--sdmc-navy)', letterSpacing: '-0.02em' }}>{m.name}</h4>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--fg3)', textTransform: 'uppercase', letterSpacing: '0.12em', marginTop: 4 }}>{m.role}</div>
                <p style={{ marginTop: 14, fontSize: 14, color: 'var(--fg2)', lineHeight: 1.55 }}>{m.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Three step */}
      <section style={{ padding: '140px 40px', background: 'var(--neutral-25)', borderTop: '1px solid var(--neutral-100)' }}>
        <div style={{ maxWidth: 1280, margin: '0 auto' }}>
          <SectionHead number="02" label="How we work" right="Three steps, no surprises." />
          <Display size="lg" style={{ marginBottom: 80, maxWidth: 1000 }}>
            Consult, design, <Italic amber>deliver.</Italic>
          </Display>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 0 }}>
            {THREE_STEPS.map((s, i) => (
              <div key={i} className="reveal" data-delay={String(i)} style={{
                paddingLeft: i === 0 ? 0 : 32,
                borderLeft: i === 0 ? 'none' : '1px solid var(--neutral-200)',
              }}>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--sdmc-amber-700)', textTransform: 'uppercase', letterSpacing: '0.12em', marginBottom: 18 }}>{s.n}</div>
                <h4 style={{ fontFamily: "'Instrument Serif', Georgia, serif", fontStyle: 'italic', fontWeight: 400, fontSize: 56, color: 'var(--sdmc-navy)', margin: 0, letterSpacing: '-0.02em', lineHeight: 1 }}>{s.t}.</h4>
                <p style={{ marginTop: 20, fontSize: 15, color: 'var(--fg2)', lineHeight: 1.55, maxWidth: 320 }}>{s.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Accreditations */}
      <section style={{ padding: '96px 40px', background: '#fff', borderTop: '1px solid var(--neutral-100)' }}>
        <div style={{ maxWidth: 1280, margin: '0 auto' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 40 }}>
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--fg3)', textTransform: 'uppercase', letterSpacing: '0.14em' }}>— Accreditations</span>
            <span style={{ fontSize: 13, color: 'var(--fg3)' }}>Eight schemes &amp; bodies.</span>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 0, borderTop: '1px solid var(--neutral-200)', borderLeft: '1px solid var(--neutral-200)' }}>
            {accreditations.map((a, i) => (
              <div key={a} className="reveal" data-delay={String(i % 4)} style={{
                borderRight: '1px solid var(--neutral-200)', borderBottom: '1px solid var(--neutral-200)',
                padding: '36px 28px', display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontFamily: 'var(--font-mono)', fontSize: 14, color: 'var(--fg2)', letterSpacing: '0.04em',
              }}>{a}</div>
            ))}
          </div>
        </div>
      </section>

      {/* Coverage map */}
      <section style={{ padding: '140px 40px', background: 'var(--sdmc-navy)', color: '#fff' }}>
        <div style={{ maxWidth: 1280, margin: '0 auto', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 96, alignItems: 'center' }}>
          <div>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--sdmc-amber)', textTransform: 'uppercase', letterSpacing: '0.14em', marginBottom: 28 }}>— Coverage</div>
            <h2 style={{ fontFamily: 'var(--font-body)', fontWeight: 400, fontSize: 'clamp(48px, 6vw, 96px)', lineHeight: 0.95, letterSpacing: '-0.05em', margin: 0 }}>
              Milton Keynes<br />
              <Italic style={{ color: 'var(--sdmc-amber)' }}>&amp; beyond.</Italic>
            </h2>
            <p style={{ marginTop: 28, fontSize: 17, color: 'rgba(255,255,255,0.7)', maxWidth: 480, lineHeight: 1.6 }}>
              Based in Milton Keynes, full UK reach. We run projects from our studio and travel for site visits anywhere across the UK.
            </p>
            <div style={{ marginTop: 40, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 32 }}>
              {[{ l: 'HQ', n: 'Milton Keynes', s: 'MK2 2DG' }].map((o) => (
                <div key={o.l} style={{ borderTop: '1px solid rgba(255,255,255,0.18)', paddingTop: 18 }}>
                  <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--sdmc-amber)', textTransform: 'uppercase', letterSpacing: '0.12em' }}>{o.l}</div>
                  <div style={{ marginTop: 8, fontSize: 18 }}>{o.n}</div>
                  <div style={{ fontSize: 13, color: 'rgba(255,255,255,0.5)', marginTop: 4 }}>{o.s}</div>
                </div>
              ))}
            </div>
          </div>
          <div style={{ position: 'relative', aspectRatio: '1/1' }}>
            <svg viewBox="0 0 400 400" style={{ width: '100%', height: '100%' }}>
              <path d="M160,40 C180,30 220,32 240,50 L260,90 L270,130 L265,170 L285,200 L280,240 L260,280 L240,310 L220,345 L195,365 L170,355 L150,320 L145,275 L120,245 L115,210 L135,180 L140,140 L125,110 L130,75 Z"
                fill="none" stroke="rgba(255,255,255,0.25)" strokeWidth="1" />
              <circle cx="220" cy="240" r="60" fill="none" stroke="rgba(237,174,3,0.15)" />
              <circle cx="220" cy="240" r="35" fill="none" stroke="rgba(237,174,3,0.35)" />
              <circle cx="220" cy="240" r="6" fill="var(--sdmc-amber)" />
              <text x="232" y="244" fill="var(--sdmc-amber)" fontSize="11" fontFamily="var(--font-mono)">LONDON · HQ</text>
              <circle cx="195" cy="200" r="30" fill="none" stroke="rgba(237,174,3,0.2)" />
              <circle cx="195" cy="200" r="4" fill="var(--sdmc-amber)" />
              <text x="145" y="195" fill="rgba(255,255,255,0.7)" fontSize="11" fontFamily="var(--font-mono)">MK</text>
              <text x="20" y="380" fill="rgba(255,255,255,0.35)" fontSize="10" fontFamily="var(--font-mono)">— UK COVERAGE · ALL RIBA STAGES</text>
            </svg>
          </div>
        </div>
      </section>

      {/* Why */}
      <section style={{ padding: '140px 40px', background: '#fff' }}>
        <div style={{ maxWidth: 1280, margin: '0 auto' }}>
          <SectionHead number="03" label="Why SDMC" right="Four reasons, short." />
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 0 }}>
            {WHY_REASONS.map((r, i) => (
              <div key={i} className="reveal" data-delay={String(i % 2)} style={{
                padding: '40px 32px 40px 0',
                borderTop: i < 2 ? '1px solid var(--neutral-200)' : 'none',
                borderBottom: '1px solid var(--neutral-200)',
                borderLeft: i % 2 === 1 ? '1px solid var(--neutral-200)' : 'none',
                paddingLeft: i % 2 === 1 ? 32 : 0,
              }}>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--sdmc-amber-700)', textTransform: 'uppercase', letterSpacing: '0.12em', marginBottom: 14 }}>{r.n}</div>
                <h4 style={{ fontFamily: 'var(--font-body)', fontWeight: 400, fontSize: 32, color: 'var(--sdmc-navy)', margin: 0, letterSpacing: '-0.03em', lineHeight: 1.1 }}>{r.t}</h4>
                <p style={{ marginTop: 14, fontSize: 15, color: 'var(--fg2)', lineHeight: 1.55, maxWidth: 460 }}>{r.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
