'use client'

import React from 'react'
import Link from 'next/link'
import type { Project } from '@/payload-types'
import { SectionHead, Display, Italic, MetaStrip, Placeholder } from './Primitives'
import { sendEnquiry } from '@/app/actions/sendEnquiry'

const SERVICE_DATA = {
  structural: {
    num: '01',
    title: 'Structural',
    italic: 'design',
    summary:
      'Calculations, drawings and specifications for new build, refurb and extensions — coordinated with architecture from RIBA 2 onwards.',
    deliverables: [
      [
        'Extensions',
        'Rear, side-return, wraparound and dormer. Beam design, foundations and temporary works.',
      ],
      [
        'Internal alterations',
        'Feasibility, structural openings, roof alterations and load path calcs. Party wall included.',
      ],
      ['New build', 'From single dwellings to 14-unit terraces. Steel, timber, masonry and RC.'],
      [
        'Commercial',
        'Cat A/B fit-outs, mezzanines, plant platforms. Retrofit assessments for change of use.',
      ],
      [
        'Refurb',
        'Listed buildings, historic masonry, façade retention. Slab penetrations & new openings.',
      ],
      [
        'Reporting',
        'Structural survey reports, crack monitoring, defect diagnosis and remediation design.',
      ],
    ],
    stat: ['340', 'calc sets issued, 2024'],
  },
  mep: {
    num: '02',
    title: 'MEP',
    italic: '& HVAC',
    summary:
      'Mechanical, electrical and plumbing design coordinated with fabric. Heating and ventilation sized from first principles.',
    deliverables: [
      [
        'Mechanical',
        'Heat pump strategies, radiator & UFH design, thermal store sizing, DHW schematics.',
      ],
      [
        'Electrical',
        'BS 7671 installation design, lighting layouts, distribution boards and load assessments.',
      ],
      ['Plumbing', 'Hot & cold water, drainage, rainwater. WRAS-compliant schematics.'],
      ['HVAC', 'CIBSE-method cooling loads, VRF/VRV schemes, ductwork layouts.'],
      ['Ventilation', 'MVHR sizing for retrofit and new build. Part F compliance checks.'],
      ['Energy', 'Low-carbon strategies, BREEAM input, Part L coordination with the SAP team.'],
    ],
    stat: ['180', 'MEP packages, 2024'],
  },
  sap: {
    num: '03',
    title: 'SAP',
    italic: 'assessments',
    summary:
      'Design-stage and as-built SAP 10.2 for Part L compliance. EPCs lodged, carbon footprint assigned. Three working day turnaround, typical.',
    deliverables: [
      ['Part L1A', 'New-build dwellings. Design-stage SAP and as-built compliance.'],
      ['Part L1B', 'Extensions and refurbs. Elemental & target U-value routes.'],
      ['Part L2', 'Non-domestic SBEM assessments and EPCs.'],
      [
        'EPC lodgement',
        'Elmhurst, Stroma and Quidos. Lodged and delivered within 24h of sign-off.',
      ],
      [
        'Carbon footprint',
        'Whole-life and operational CO₂e assignment per dwelling. RICS WLCA-aligned.',
      ],
      ['Retrofit', 'PAS 2035 pathways, whole-house retrofit plans, medium & high-depth upgrades.'],
      ['Overheating', 'TM59 overheating checks and Part O compliance.'],
    ],
    stat: ['740', 'SAPs lodged, 2024'],
  },
  planning: {
    num: '04',
    title: 'Planning',
    italic: '& architecture',
    summary:
      'Feasibility, planning applications and architectural design — from first sketch to discharge of conditions. RIBA Stages 0–4.',
    deliverables: [
      [
        'Feasibility',
        'Site appraisals, massing studies, pre-application advice and planning strategy.',
      ],
      [
        'Full applications',
        'Householder, full and outline submissions. Drawings, DAS, planning statements.',
      ],
      [
        'Permitted development',
        'Prior approvals, Class E to C3, upward extensions and change of use.',
      ],
      [
        'Listed & conservation',
        'Listed building consent and conservation area applications with heritage statements.',
      ],
      [
        'Concept & developed design',
        'RIBA Stages 2–3 architectural packages coordinated in-house with structural.',
      ],
      ['Technical design', 'Stage 4 drawings, specifications and Building Regs submission.'],
    ],
    stat: ['120', 'applications lodged, 2024'],
  },
} as const

type ServiceKey = keyof typeof SERVICE_DATA

function QuoteForm({ defaultService }: { defaultService: string }) {
  const [form, setForm] = React.useState({
    name: '',
    company: '',
    email: '',
    postcode: '',
    notes: '',
  })
  const [sent, setSent] = React.useState(false)
  const upd = (k: keyof typeof form) => (v: string) => setForm({ ...form, [k]: v })

  return (
    <section style={{ padding: '140px 40px', background: 'var(--sdmc-navy)', color: '#fff' }}>
      <div style={{ maxWidth: 1280, margin: '0 auto' }}>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'baseline',
            borderBottom: '1px solid rgba(255,255,255,0.15)',
            paddingBottom: 24,
            marginBottom: 64,
          }}
        >
          <span
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: 12,
              color: 'var(--sdmc-amber)',
              textTransform: 'uppercase',
              letterSpacing: '0.14em',
            }}
          >
            — Request a quote
          </span>
          <span style={{ fontSize: 13, color: 'rgba(255,255,255,0.5)' }}>
            One working day · fixed fee
          </span>
        </div>
        {sent ? (
          <div style={{ textAlign: 'center', padding: '60px 0' }}>
            <div
              style={{
                fontFamily: "'Instrument Serif', Georgia, serif",
                fontStyle: 'italic',
                fontSize: 96,
                color: 'var(--sdmc-amber)',
                lineHeight: 1,
              }}
            >
              Received.
            </div>
            <p style={{ marginTop: 24, color: 'rgba(255,255,255,0.7)', fontSize: 18 }}>
              We&apos;ll reply within one working day.
            </p>
          </div>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.3fr', gap: 96 }}>
            <div>
              <h2
                style={{
                  fontFamily: 'var(--font-body)',
                  fontWeight: 400,
                  fontSize: 'clamp(40px, 6vw, 88px)',
                  lineHeight: 0.95,
                  letterSpacing: '-0.05em',
                  margin: 0,
                }}
              >
                Quote for
                <br />
                <span
                  style={{
                    fontFamily: "'Instrument Serif', Georgia, serif",
                    fontStyle: 'italic',
                    color: 'var(--sdmc-amber)',
                  }}
                >
                  {defaultService}.
                </span>
              </h2>
              <p
                style={{
                  marginTop: 24,
                  color: 'rgba(255,255,255,0.65)',
                  fontSize: 16,
                  lineHeight: 1.6,
                  maxWidth: 380,
                }}
              >
                Drop your postcode and a short brief. We&apos;ll respond with a fixed-fee proposal
                and programme.
              </p>
            </div>
            <form
              onSubmit={async (e) => {
                e.preventDefault()
                await sendEnquiry(`Quote Request — ${defaultService}`, {
                  Name: form.name,
                  Company: form.company,
                  Email: form.email,
                  Postcode: form.postcode,
                  Notes: form.notes,
                })
                setSent(true)
              }}
              style={{ display: 'flex', flexDirection: 'column', gap: 0 }}
            >
              {[
                { k: 'name' as const, l: 'Name' },
                { k: 'company' as const, l: 'Company' },
                { k: 'email' as const, l: 'Email' },
                { k: 'postcode' as const, l: 'Postcode' },
              ].map((f) => (
                <label
                  key={f.k}
                  style={{
                    display: 'grid',
                    gridTemplateColumns: '160px 1fr',
                    alignItems: 'center',
                    borderBottom: '1px solid rgba(255,255,255,0.15)',
                    padding: '14px 0',
                  }}
                >
                  <span style={{ fontSize: 13, color: 'rgba(255,255,255,0.5)' }}>{f.l}</span>
                  <input
                    value={form[f.k]}
                    onChange={(e) => upd(f.k)(e.target.value)}
                    style={{
                      border: 'none',
                      background: 'transparent',
                      fontFamily: 'var(--font-body)',
                      fontSize: 16,
                      color: '#fff',
                      outline: 'none',
                      padding: 0,
                    }}
                  />
                </label>
              ))}
              <label
                style={{
                  display: 'grid',
                  gridTemplateColumns: '160px 1fr',
                  alignItems: 'flex-start',
                  borderBottom: '1px solid rgba(255,255,255,0.15)',
                  padding: '14px 0',
                }}
              >
                <span style={{ fontSize: 13, color: 'rgba(255,255,255,0.5)', paddingTop: 4 }}>
                  Notes
                </span>
                <textarea
                  value={form.notes}
                  onChange={(e) => upd('notes')(e.target.value)}
                  rows={3}
                  style={{
                    border: 'none',
                    background: 'transparent',
                    fontFamily: 'var(--font-body)',
                    fontSize: 16,
                    color: '#fff',
                    outline: 'none',
                    padding: 0,
                    resize: 'vertical',
                    width: '100%',
                  }}
                />
              </label>
              <div style={{ marginTop: 24, textAlign: 'right' }}>
                <button
                  type="submit"
                  style={{
                    cursor: 'pointer',
                    fontSize: 16,
                    color: '#fff',
                    background: 'transparent',
                    border: 'none',
                    fontFamily: 'var(--font-body)',
                    padding: 0,
                    textDecoration: 'underline',
                    textDecorationColor: 'var(--sdmc-amber)',
                    textUnderlineOffset: 6,
                    textDecorationThickness: 2,
                  }}
                >
                  Send quote request →
                </button>
              </div>
            </form>
          </div>
        )}
      </div>
    </section>
  )
}

export function ServicesPage() {
  const entries = Object.entries(SERVICE_DATA) as [ServiceKey, (typeof SERVICE_DATA)[ServiceKey]][]
  return (
    <div>
      <section style={{ padding: '120px 40px 140px', background: '#fff' }}>
        <div style={{ maxWidth: 1280, margin: '0 auto' }}>
          <MetaStrip items={['Services', 'Four disciplines', 'One team']} />
          <div style={{ height: 56 }} />
          <Display size="xl">
            Four
            <br />
            <Italic>disciplines,</Italic>
            <br />
            one <Italic amber>team.</Italic>
          </Display>
          <p
            style={{
              marginTop: 56,
              fontSize: 20,
              color: 'var(--fg2)',
              maxWidth: 640,
              lineHeight: 1.55,
              borderTop: '1px solid var(--neutral-200)',
              paddingTop: 32,
            }}
          >
            Structural, MEP &amp; HVAC, SAP and planning &amp; architecture under one roof —
            architects and developers don&apos;t have to stitch disciplines together or wait for
            four consultants to reply.
          </p>
          <ul style={{ listStyle: 'none', margin: '80px 0 0', padding: 0 }}>
            {entries.map(([id, s], i) => (
              <li
                key={id}
                className="reveal hover-lift"
                data-delay={String(i)}
                style={{
                  borderTop: i === 0 ? '1px solid var(--neutral-200)' : 'none',
                  borderBottom: '1px solid var(--neutral-200)',
                  padding: '40px 0',
                  display: 'grid',
                  gridTemplateColumns: '80px 1fr 1fr 40px',
                  gap: 32,
                  alignItems: 'center',
                }}
              >
                <Link
                  href={`/services/${id}`}
                  style={{ display: 'contents', textDecoration: 'none', color: 'inherit' }}
                >
                  <span
                    style={{ fontFamily: 'var(--font-mono)', fontSize: 13, color: 'var(--fg3)' }}
                  >
                    {s.num}
                  </span>
                  <h3
                    style={{
                      fontFamily: 'var(--font-body)',
                      fontWeight: 400,
                      fontSize: 'clamp(40px, 5vw, 64px)',
                      margin: 0,
                      color: 'var(--sdmc-navy)',
                      letterSpacing: '-0.04em',
                      lineHeight: 1,
                    }}
                  >
                    {s.title} <Italic>{s.italic}</Italic>
                  </h3>
                  <p
                    style={{
                      fontSize: 15,
                      color: 'var(--fg2)',
                      margin: 0,
                      lineHeight: 1.55,
                      maxWidth: 420,
                    }}
                  >
                    {s.summary}
                  </p>
                  <span style={{ fontSize: 22, color: 'var(--fg4)' }}>→</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  )
}

export function ServiceDetailPage({
  slug,
  relatedProjects,
}: {
  slug: string
  relatedProjects: Project[]
}) {
  const s = SERVICE_DATA[slug as ServiceKey]
  if (!s)
    return (
      <section style={{ padding: 120, textAlign: 'center' }}>
        <Display size="md">Service not found.</Display>
      </section>
    )

  return (
    <div>
      <section style={{ padding: '120px 40px 80px', background: '#fff' }}>
        <div style={{ maxWidth: 1280, margin: '0 auto' }}>
          <Link
            href="/services"
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: 12,
              color: 'var(--fg3)',
              textTransform: 'uppercase',
              letterSpacing: '0.14em',
              textDecoration: 'none',
            }}
          >
            ← All services
          </Link>
          <div style={{ height: 48 }} />
          <MetaStrip items={['Services', `${s.num} · ${s.title}`, s.stat[1]]} />
          <div style={{ height: 40 }} />
          <Display size="xl">
            {s.title}
            <br />
            <Italic amber>{s.italic}.</Italic>
          </Display>
          <div
            style={{
              marginTop: 80,
              display: 'grid',
              gridTemplateColumns: '1.4fr 1fr',
              gap: 64,
              borderTop: '1px solid var(--neutral-200)',
              paddingTop: 32,
              alignItems: 'start',
            }}
          >
            <p
              style={{
                fontSize: 22,
                color: 'var(--fg2)',
                margin: 0,
                lineHeight: 1.5,
                maxWidth: 620,
              }}
            >
              {s.summary}
            </p>
            <div style={{ textAlign: 'right' }}>
              <div
                style={{
                  fontFamily: "'Instrument Serif', Georgia, serif",
                  fontStyle: 'italic',
                  fontSize: 96,
                  lineHeight: 1,
                  color: 'var(--sdmc-navy)',
                  letterSpacing: '-0.02em',
                }}
              >
                {s.stat[0]}
              </div>
              <div
                style={{
                  marginTop: 12,
                  fontSize: 13,
                  color: 'var(--fg3)',
                  textTransform: 'uppercase',
                  letterSpacing: '0.12em',
                  fontFamily: 'var(--font-mono)',
                }}
              >
                {s.stat[1]}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section
        style={{
          padding: '120px 40px',
          background: 'var(--neutral-25)',
          borderTop: '1px solid var(--neutral-100)',
        }}
      >
        <div style={{ maxWidth: 1280, margin: '0 auto' }}>
          <SectionHead number={s.num} label="What we deliver" right="Core offerings." />
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(3, 1fr)',
              gap: 0,
              borderTop: '1px solid var(--neutral-200)',
              borderLeft: '1px solid var(--neutral-200)',
            }}
          >
            {s.deliverables.map(([t, d], i) => (
              <div
                key={i}
                className="reveal"
                data-delay={String(i % 3)}
                style={{
                  borderRight: '1px solid var(--neutral-200)',
                  borderBottom: '1px solid var(--neutral-200)',
                  padding: '32px 28px',
                  background: '#fff',
                }}
              >
                <h4
                  style={{
                    fontFamily: "'Instrument Serif', Georgia, serif",
                    fontStyle: 'italic',
                    fontWeight: 400,
                    fontSize: 34,
                    color: 'var(--sdmc-navy)',
                    margin: 0,
                    letterSpacing: '-0.02em',
                    lineHeight: 1,
                  }}
                >
                  {t}.
                </h4>
                <p style={{ marginTop: 14, fontSize: 14, color: 'var(--fg2)', lineHeight: 1.55 }}>
                  {d}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {relatedProjects.length > 0 && (
        <section style={{ padding: '120px 40px', background: '#fff' }}>
          <div style={{ maxWidth: 1280, margin: '0 auto' }}>
            <SectionHead number="—" label="Relevant projects" right="Recent & representative." />
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 32 }}>
              {relatedProjects.map((p, i) => (
                <Link
                  key={p.slug}
                  href={`/projects/${p.slug}`}
                  className="reveal hover-lift"
                  data-delay={String(i)}
                  style={{ cursor: 'pointer', display: 'block', textDecoration: 'none' }}
                >
                  <Placeholder ratio="4/3" label={`${p.place} · ${p.tag}`} />
                  <h4
                    style={{
                      marginTop: 18,
                      fontFamily: 'var(--font-body)',
                      fontWeight: 400,
                      fontSize: 24,
                      color: 'var(--sdmc-navy)',
                      letterSpacing: '-0.02em',
                    }}
                  >
                    {p.title}, <Italic amber>{p.place}</Italic>
                  </h4>
                  <div style={{ marginTop: 6, fontSize: 13, color: 'var(--fg3)' }}>
                    {p.year} · {p.disciplines?.map((d) => d.discipline).join(' · ')}
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <QuoteForm defaultService={s.title} />
    </div>
  )
}
