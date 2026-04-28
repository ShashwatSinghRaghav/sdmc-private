'use client'

import React from 'react'
import type { SiteSetting } from '@/payload-types'
import { SectionHead, Display, Italic, MetaStrip } from './Primitives'
import { sendEnquiry } from '@/app/actions/sendEnquiry'

type Partner = NonNullable<SiteSetting['partners']>[number]

const PARTNER_TIERS = [
  {
    n: '01',
    tier: 'Referral',
    blurb: 'Send a project our way, we send the quote in 24h. 5% referral fee on delivered work.',
  },
  {
    n: '02',
    tier: 'Preferred',
    blurb: 'Priority scheduling, single day SAP turnaround, quarterly coordination call.',
  },
  {
    n: '03',
    tier: 'Accredited',
    blurb:
      'Joint-branded deliverables, stamped drawings within your standard templates, CPD sessions.',
  },
]

const PARTNER_TESTIMONIALS = [
  {
    q: "They lodge our SAPs before the site meeting. We've made them the default on every scheme.",
    name: 'Rachel Kynoch',
    role: 'PM · Kynoch Build',
  },
  {
    q: "A preferred partner since 2019. We've never had a structural package delivered late.",
    name: 'Ade Lawal',
    role: 'Developer · Prescott Living',
  },
]

export function PartnersPage({ partners }: { partners: Partner[] }) {
  const [form, setForm] = React.useState({
    company: '',
    contact: '',
    email: '',
    type: 'Architect',
    notes: '',
  })
  const [sent, setSent] = React.useState(false)
  const upd = (k: keyof typeof form) => (v: string) => setForm({ ...form, [k]: v })

  return (
    <div>
      <section style={{ padding: '120px 40px 100px', background: '#fff' }}>
        <div style={{ maxWidth: 1280, margin: '0 auto' }}>
          <MetaStrip items={['Partners', '120+ practices', 'UK wide']} />
          <div style={{ height: 56 }} />
          <Display size="xl">
            We work with
            <br />
            <Italic>
              the <Italic amber> best.</Italic>
            </Italic>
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
            Architects, contractors and developers — the firms who&apos;ve made SDMC their
            engineering default. We return the favour with priority slots and honest numbers.
          </p>
        </div>
      </section>

      <section
        style={{
          padding: '80px 40px',
          background: 'var(--neutral-25)',
          borderTop: '1px solid var(--neutral-100)',
        }}
      >
        <div style={{ maxWidth: 1280, margin: '0 auto' }}>
          <SectionHead
            number="01"
            label="Current partners"
            right="Architects · Contractors · Developers"
          />
          {partners.map((cat, ci) => (
            <div key={cat.id ?? ci} style={{ marginBottom: ci === partners.length - 1 ? 0 : 48 }}>
              <div
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: 12,
                  color: 'var(--sdmc-amber-700)',
                  textTransform: 'uppercase',
                  letterSpacing: '0.12em',
                  marginBottom: 16,
                }}
              >
                — {cat.category}
              </div>
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(3, 1fr)',
                  gap: 0,
                  borderTop: '1px solid var(--neutral-200)',
                  borderLeft: '1px solid var(--neutral-200)',
                }}
              >
                {cat.items?.map((item, ii) => (
                  <div
                    key={item.id ?? ii}
                    className="reveal"
                    data-delay={String(ii % 3)}
                    style={{
                      borderRight: '1px solid var(--neutral-200)',
                      borderBottom: '1px solid var(--neutral-200)',
                      padding: '32px 28px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontFamily: "'Instrument Serif', Georgia, serif",
                      fontStyle: 'italic',
                      fontSize: 22,
                      color: 'var(--fg2)',
                      background: '#fff',
                    }}
                  >
                    {item.name}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section style={{ padding: '140px 40px', background: '#fff' }}>
        <div style={{ maxWidth: 1280, margin: '0 auto' }}>
          <SectionHead number="02" label="Categories" right="Three streams of partnership." />
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 0 }}>
            {[
              {
                t: 'Professional',
                d: 'Architects, planning consultants, interior designers. Joint deliverables at RIBA 2–4.',
              },
              {
                t: 'Trade',
                d: 'Contractors, specialist sub-trades, M&E installers. Buildability reviews and shop-drawing sign-off.',
              },
              {
                t: 'Accreditation',
                d: 'Elmhurst, Stroma, CHAS, Constructionline. Scheme memberships we renew annually.',
              },
            ].map((c, i) => (
              <div
                key={i}
                className="reveal"
                data-delay={String(i)}
                style={{
                  paddingLeft: i === 0 ? 0 : 32,
                  borderLeft: i === 0 ? 'none' : '1px solid var(--neutral-200)',
                }}
              >
                <h4
                  style={{
                    fontFamily: "'Instrument Serif', Georgia, serif",
                    fontStyle: 'italic',
                    fontWeight: 400,
                    fontSize: 48,
                    color: 'var(--sdmc-navy)',
                    margin: 0,
                    letterSpacing: '-0.02em',
                    lineHeight: 1,
                  }}
                >
                  {c.t}.
                </h4>
                <p
                  style={{
                    marginTop: 20,
                    fontSize: 15,
                    color: 'var(--fg2)',
                    lineHeight: 1.55,
                    maxWidth: 320,
                  }}
                >
                  {c.d}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section style={{ padding: '140px 40px', background: 'var(--sdmc-navy)', color: '#fff' }}>
        <div style={{ maxWidth: 1280, margin: '0 auto' }}>
          <div
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: 12,
              color: 'var(--sdmc-amber)',
              textTransform: 'uppercase',
              letterSpacing: '0.14em',
              marginBottom: 28,
              borderBottom: '1px solid rgba(255,255,255,0.15)',
              paddingBottom: 24,
            }}
          >
            03 — Partnership tiers
          </div>
          <h2
            style={{
              fontFamily: 'var(--font-body)',
              fontWeight: 400,
              fontSize: 'clamp(48px, 7vw, 104px)',
              lineHeight: 0.95,
              letterSpacing: '-0.05em',
              margin: '0 0 80px',
            }}
          >
            Three ways
            <br />
            <Italic style={{ color: 'var(--sdmc-amber)' }}>To work together.</Italic>
          </h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 0 }}>
            {PARTNER_TIERS.map((t, i) => (
              <div
                key={t.n}
                className="reveal"
                data-delay={String(i)}
                style={{
                  paddingLeft: i === 0 ? 0 : 32,
                  borderLeft: i === 0 ? 'none' : '1px solid rgba(255,255,255,0.15)',
                }}
              >
                <div
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: 12,
                    color: 'var(--sdmc-amber)',
                    textTransform: 'uppercase',
                    letterSpacing: '0.12em',
                    marginBottom: 14,
                  }}
                >
                  {t.n}
                </div>
                <h4
                  style={{
                    fontFamily: "'Instrument Serif', Georgia, serif",
                    fontStyle: 'italic',
                    fontWeight: 400,
                    fontSize: 48,
                    color: 'rgba(255, 255, 255, 1)',
                    margin: 0,
                    letterSpacing: '-0.02em',
                    lineHeight: 1,
                  }}
                >
                  {t.tier}.
                </h4>
                <p
                  style={{
                    marginTop: 20,
                    fontSize: 15,
                    color: 'rgba(255,255,255,0.65)',
                    lineHeight: 1.55,
                    maxWidth: 320,
                  }}
                >
                  {t.blurb}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section style={{ padding: '140px 40px', background: '#fff' }}>
        <div style={{ maxWidth: 1280, margin: '0 auto' }}>
          <SectionHead number="04" label="Partner voices" right="Two, briefly." />
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 64 }}>
            {PARTNER_TESTIMONIALS.map((t, i) => (
              <div
                key={i}
                className="reveal"
                data-delay={String(i)}
                style={{
                  borderLeft: i === 1 ? '1px solid var(--neutral-200)' : 'none',
                  paddingLeft: i === 1 ? 32 : 0,
                }}
              >
                <p
                  style={{
                    fontFamily: "'Instrument Serif', Georgia, serif",
                    fontStyle: 'italic',
                    fontWeight: 400,
                    fontSize: 32,
                    color: 'var(--sdmc-navy)',
                    margin: 0,
                    lineHeight: 1.3,
                  }}
                >
                  &ldquo;{t.q}&rdquo;
                </p>
                <div style={{ marginTop: 24, fontSize: 14, color: 'var(--sdmc-navy)' }}>
                  {t.name}
                </div>
                <div style={{ fontSize: 13, color: 'var(--fg3)' }}>{t.role}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section
        style={{
          padding: '140px 40px',
          background: 'var(--neutral-25)',
          borderTop: '1px solid var(--neutral-100)',
        }}
      >
        <div style={{ maxWidth: 1280, margin: '0 auto' }}>
          <SectionHead
            number="05"
            label="Become a partner"
            right="Two steps — brief chat, trial project."
          />
          {sent ? (
            <div style={{ textAlign: 'center', padding: '60px 0' }}>
              <Display size="md">
                Talk soon, <Italic amber>{form.contact.split(' ')[0] || 'partner'}.</Italic>
              </Display>
              <p style={{ marginTop: 24, color: 'var(--fg2)', fontSize: 18 }}>
                We&apos;ll reach out within two working days.
              </p>
            </div>
          ) : (
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.3fr', gap: 96 }}>
              <div>
                <Display size="md">
                  Let&apos;s <Italic amber>talk.</Italic>
                </Display>
                <p
                  style={{
                    marginTop: 24,
                    fontSize: 16,
                    color: 'var(--fg2)',
                    lineHeight: 1.6,
                    maxWidth: 400,
                  }}
                >
                  Tell us a bit about your firm and we&apos;ll schedule a 30-minute call.
                </p>
              </div>
              <form
                onSubmit={async (e) => {
                  e.preventDefault()
                  await sendEnquiry('Partner Request', {
                    Company: form.company,
                    Contact: form.contact,
                    Email: form.email,
                    Type: form.type,
                    Notes: form.notes,
                  })
                  setSent(true)
                }}
                style={{ display: 'flex', flexDirection: 'column' }}
              >
                {[
                  { k: 'company' as const, l: 'Company' },
                  { k: 'contact' as const, l: 'Contact' },
                  { k: 'email' as const, l: 'Email' },
                  {
                    k: 'type' as const,
                    l: 'Type',
                    select: ['Architect', 'Contractor', 'Developer', 'Other'],
                  },
                ].map((f) => (
                  <label
                    key={f.k}
                    style={{
                      display: 'grid',
                      gridTemplateColumns: '160px 1fr',
                      alignItems: 'center',
                      borderBottom: '1px solid var(--neutral-200)',
                      padding: '14px 0',
                    }}
                  >
                    <span style={{ fontSize: 13, color: 'var(--fg3)' }}>{f.l}</span>
                    {'select' in f && Array.isArray((f as { select?: string[] }).select) ? (
                      <select
                        value={form[f.k]}
                        onChange={(e) => upd(f.k)(e.target.value)}
                        style={{
                          border: 'none',
                          background: 'transparent',
                          fontFamily: 'var(--font-body)',
                          fontSize: 16,
                          color: 'var(--sdmc-navy)',
                          outline: 'none',
                          padding: 0,
                        }}
                      >
                        {(f as { select: string[] }).select.map((o) => (
                          <option key={o}>{o}</option>
                        ))}
                      </select>
                    ) : (
                      <input
                        value={form[f.k]}
                        onChange={(e) => upd(f.k)(e.target.value)}
                        style={{
                          border: 'none',
                          background: 'transparent',
                          fontFamily: 'var(--font-body)',
                          fontSize: 16,
                          color: 'var(--sdmc-navy)',
                          outline: 'none',
                          padding: 0,
                        }}
                      />
                    )}
                  </label>
                ))}
                <label
                  style={{
                    display: 'grid',
                    gridTemplateColumns: '160px 1fr',
                    alignItems: 'flex-start',
                    borderBottom: '1px solid var(--neutral-200)',
                    padding: '14px 0',
                  }}
                >
                  <span style={{ fontSize: 13, color: 'var(--fg3)', paddingTop: 4 }}>Notes</span>
                  <textarea
                    value={form.notes}
                    onChange={(e) => upd('notes')(e.target.value)}
                    rows={3}
                    style={{
                      border: 'none',
                      background: 'transparent',
                      fontFamily: 'var(--font-body)',
                      fontSize: 16,
                      color: 'var(--sdmc-navy)',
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
                      color: 'var(--sdmc-navy)',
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
                    Send partner request →
                  </button>
                </div>
              </form>
            </div>
          )}
        </div>
      </section>
    </div>
  )
}
