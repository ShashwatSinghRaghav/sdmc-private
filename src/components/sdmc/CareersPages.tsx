'use client'

import React from 'react'
import Link from 'next/link'
import type { SiteSetting } from '@/payload-types'
import { SectionHead, Display, Italic, MetaStrip } from './Primitives'
import { sendEnquiry } from '@/app/actions/sendEnquiry'

type Role = NonNullable<SiteSetting['roles']>[number]

const ROLE_DETAIL = {
  about:
    "We're looking for someone who cares about getting the detail right and explaining it simply. You'll own projects from brief to sign-off, working closely with architects and contractors.",
  req: [
    '3+ years in a consultancy or practice',
    'Chartered or on the path',
    'Comfortable speaking directly with clients',
    'Happy in AutoCAD / Revit / Tekla',
  ],
  offer: [
    'Competitive salary · £55–70k depending on experience',
    'Hybrid · 2 days in Milton Keynes / 3 remote',
    '25 days + bank + birthday',
    'CPD & chartership support',
  ],
}

const PILLARS = [
  {
    n: '01',
    t: 'We own the detail',
    d: 'Engineers answer their own RFIs. No handoffs, no chasing.',
  },
  {
    n: '02',
    t: 'Fixed fees',
    d: "You'll never be asked to pad a timesheet. Deliver the work, move on.",
  },
  {
    n: '03',
    t: 'Small by design',
    d: 'Twelve of us. Everyone you ship alongside will still be here in five years.',
  },
  {
    n: '04',
    t: 'Time to think',
    d: '10% of the week is yours — CPD, research, tooling, writing for the blog.',
  },
]

export function CareersPage({ roles }: { roles: Role[] }) {
  return (
    <div>
      <section style={{ padding: '120px 40px 96px', background: '#fff' }}>
        <div style={{ maxWidth: 1280, margin: '0 auto' }}>
          <MetaStrip items={['Careers', '12 on the team', 'UK wide']} />
          <div style={{ height: 56 }} />
          <Display size="xl">
            Join the
            <br />
            <Italic>SDMC</Italic>
            <Italic amber> team.</Italic>
          </Display>
          <div
            style={{
              marginTop: 80,
              display: 'grid',
              gridTemplateColumns: '1.4fr 1fr',
              gap: 96,
              borderTop: '1px solid var(--neutral-200)',
              paddingTop: 32,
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
              A small engineering consultancy with an outsized pipeline. We want to stay small — so
              we hire carefully, and we invest heavily when we do.
            </p>
            <div style={{ alignSelf: 'center', textAlign: 'right' }}>
              <div
                style={{
                  fontFamily: "'Instrument Serif', Georgia, serif",
                  fontStyle: 'italic',
                  fontSize: 88,
                  color: 'var(--sdmc-navy)',
                  lineHeight: 1,
                  letterSpacing: '-0.02em',
                }}
              >
                {roles.length}
              </div>
              <div
                style={{
                  marginTop: 12,
                  fontSize: 13,
                  color: 'var(--fg3)',
                  fontFamily: 'var(--font-mono)',
                  textTransform: 'uppercase',
                  letterSpacing: '0.12em',
                }}
              >
                open roles
              </div>
            </div>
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
          <SectionHead number="01" label="Why work here" right="Four value pillars." />
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 0 }}>
            {PILLARS.map((p, i) => (
              <div
                key={p.n}
                className="reveal"
                data-delay={String(i % 2)}
                style={{
                  padding: '40px 32px 40px 0',
                  borderTop: i < 2 ? '1px solid var(--neutral-200)' : 'none',
                  borderBottom: '1px solid var(--neutral-200)',
                  borderLeft: i % 2 === 1 ? '1px solid var(--neutral-200)' : 'none',
                  paddingLeft: i % 2 === 1 ? 32 : 0,
                }}
              >
                <div
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: 12,
                    color: 'var(--sdmc-amber-700)',
                    textTransform: 'uppercase',
                    letterSpacing: '0.12em',
                    marginBottom: 14,
                  }}
                >
                  {p.n}
                </div>
                <h4
                  style={{
                    fontFamily: "'Instrument Serif', Georgia, serif",
                    fontStyle: 'italic',
                    fontWeight: 400,
                    fontSize: 44,
                    color: 'var(--sdmc-navy)',
                    margin: 0,
                    letterSpacing: '-0.02em',
                    lineHeight: 1,
                  }}
                >
                  {p.t}.
                </h4>
                <p
                  style={{
                    marginTop: 16,
                    fontSize: 15,
                    color: 'var(--fg2)',
                    lineHeight: 1.55,
                    maxWidth: 460,
                  }}
                >
                  {p.d}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section style={{ padding: '140px 40px', background: '#fff' }}>
        <div style={{ maxWidth: 1280, margin: '0 auto' }}>
          <SectionHead number="02" label="Open roles" right={`${roles.length} roles open`} />
          <ul style={{ listStyle: 'none', margin: 0, padding: 0 }}>
            {roles.map((r, i) => (
              <li
                key={r.id ?? i}
                className="reveal"
                data-delay={String(i % 3)}
                style={{
                  borderTop: i === 0 ? '1px solid var(--neutral-200)' : 'none',
                  borderBottom: '1px solid var(--neutral-200)',
                  padding: '28px 0',
                  display: 'grid',
                  gridTemplateColumns: '80px 1.4fr 1fr 1fr 40px',
                  gap: 32,
                  alignItems: 'center',
                }}
              >
                <Link
                  href={`/careers/${r.slug}`}
                  style={{
                    display: 'contents',
                    textDecoration: 'none',
                    color: 'inherit',
                    cursor: 'pointer',
                  }}
                >
                  <span
                    style={{ fontFamily: 'var(--font-mono)', fontSize: 13, color: 'var(--fg3)' }}
                  >
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <h4
                    style={{
                      fontFamily: 'var(--font-body)',
                      fontWeight: 400,
                      fontSize: 32,
                      color: 'var(--sdmc-navy)',
                      margin: 0,
                      letterSpacing: '-0.02em',
                      lineHeight: 1,
                    }}
                  >
                    {r.title}
                  </h4>
                  <span style={{ fontSize: 14, color: 'var(--fg3)' }}>{r.discipline}</span>
                  <span style={{ fontSize: 14, color: 'var(--fg3)' }}>
                    {r.location} · {r.type}
                  </span>
                  <span style={{ fontSize: 22, color: 'var(--fg4)' }}>→</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section
        style={{
          padding: '140px 40px',
          background: 'var(--sdmc-navy)',
          color: '#fff',
          textAlign: 'center',
        }}
      >
        <div style={{ maxWidth: 900, margin: '0 auto' }}>
          <div
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: 12,
              color: 'var(--sdmc-amber)',
              textTransform: 'uppercase',
              letterSpacing: '0.14em',
              marginBottom: 24,
            }}
          >
            — Open door
          </div>
          <h2
            style={{
              fontFamily: 'var(--font-body)',
              fontWeight: 400,
              fontSize: 'clamp(48px, 7vw, 104px)',
              lineHeight: 0.95,
              letterSpacing: '-0.05em',
              margin: 0,
            }}
          >
            Don&apos;t see your role?
            <br />
            <Italic style={{ color: 'var(--sdmc-amber)' }}>Still write.</Italic>
          </h2>
          <p
            style={{
              marginTop: 32,
              fontSize: 18,
              color: 'rgba(255,255,255,0.7)',
              maxWidth: 560,
              margin: '32px auto 0',
              lineHeight: 1.55,
            }}
          >
            If you&apos;re a serious engineer and we&apos;re not currently hiring your role,
            we&apos;d still like to hear from you.
          </p>
          <div style={{ marginTop: 36 }}>
            <Link
              href="/careers/speculative"
              style={{
                cursor: 'pointer',
                fontSize: 16,
                color: '#fff',
                textDecoration: 'underline',
                textDecorationColor: 'var(--sdmc-amber)',
                textUnderlineOffset: 6,
                textDecorationThickness: 2,
              }}
            >
              Send speculative application →
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}

export function RoleDetailPage({ role }: { role: Role }) {
  const [form, setForm] = React.useState({ name: '', email: '', cv: '', cover: '' })
  const [sent, setSent] = React.useState(false)
  const upd = (k: keyof typeof form) => (v: string) => setForm({ ...form, [k]: v })

  const titleWords = (role.title ?? '').split(' ')
  const titleLast = titleWords.slice(-1)[0]
  const titleFirst = titleWords.slice(0, -1).join(' ')

  return (
    <div>
      <section style={{ padding: '120px 40px 72px', background: '#fff' }}>
        <div style={{ maxWidth: 960, margin: '0 auto' }}>
          <Link
            href="/careers"
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: 12,
              color: 'var(--fg3)',
              textTransform: 'uppercase',
              letterSpacing: '0.14em',
              textDecoration: 'none',
            }}
          >
            ← All roles
          </Link>
          <div style={{ height: 48 }} />
          <MetaStrip items={[role.discipline ?? '', role.location ?? '', role.type ?? '']} />
          <div style={{ height: 40 }} />
          <Display size="lg">
            {titleFirst} <Italic amber>{titleLast}.</Italic>
          </Display>
          <p
            style={{
              marginTop: 48,
              fontSize: 20,
              color: 'var(--fg2)',
              lineHeight: 1.6,
              borderTop: '1px solid var(--neutral-200)',
              paddingTop: 32,
            }}
          >
            {ROLE_DETAIL.about}
          </p>

          <div style={{ marginTop: 72, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 64 }}>
            <div>
              <div
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: 12,
                  color: 'var(--sdmc-amber-700)',
                  textTransform: 'uppercase',
                  letterSpacing: '0.14em',
                  marginBottom: 14,
                }}
              >
                — What we&apos;re after
              </div>
              <ul
                style={{
                  padding: 0,
                  margin: 0,
                  listStyle: 'none',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 12,
                }}
              >
                {ROLE_DETAIL.req.map((x) => (
                  <li
                    key={x}
                    style={{
                      fontSize: 16,
                      color: 'var(--fg2)',
                      borderBottom: '1px solid var(--neutral-100)',
                      paddingBottom: 10,
                    }}
                  >
                    — {x}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <div
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: 12,
                  color: 'var(--sdmc-amber-700)',
                  textTransform: 'uppercase',
                  letterSpacing: '0.14em',
                  marginBottom: 14,
                }}
              >
                — What we offer
              </div>
              <ul
                style={{
                  padding: 0,
                  margin: 0,
                  listStyle: 'none',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 12,
                }}
              >
                {ROLE_DETAIL.offer.map((x) => (
                  <li
                    key={x}
                    style={{
                      fontSize: 16,
                      color: 'var(--fg2)',
                      borderBottom: '1px solid var(--neutral-100)',
                      paddingBottom: 10,
                    }}
                  >
                    — {x}
                  </li>
                ))}
              </ul>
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
        <div style={{ maxWidth: 960, margin: '0 auto' }}>
          <SectionHead number="—" label="Apply" right="Two minutes." />
          {sent ? (
            <div style={{ textAlign: 'center', padding: '60px 0' }}>
              <Display size="md">
                Thanks, <Italic amber>{form.name.split(' ')[0] || 'friend'}.</Italic>
              </Display>
              <p style={{ marginTop: 24, fontSize: 18, color: 'var(--fg2)' }}>
                Application received — we&apos;ll be in touch within a week.
              </p>
            </div>
          ) : (
            <form
              onSubmit={async (e) => {
                e.preventDefault()
                await sendEnquiry('Job Application', {
                  Name: form.name,
                  Email: form.email,
                  'CV Filename': form.cv,
                  'Cover Note': form.cover,
                })
                setSent(true)
              }}
              style={{ display: 'flex', flexDirection: 'column' }}
            >
              {[
                { k: 'name' as const, l: 'Full name', type: 'text' },
                { k: 'email' as const, l: 'Email', type: 'email' },
                { k: 'cv' as const, l: 'CV (upload)', type: 'file' },
              ].map((f) => (
                <label
                  key={f.k}
                  style={{
                    display: 'grid',
                    gridTemplateColumns: '200px 1fr',
                    alignItems: 'center',
                    borderBottom: '1px solid var(--neutral-200)',
                    padding: '14px 0',
                  }}
                >
                  <span style={{ fontSize: 13, color: 'var(--fg3)' }}>{f.l}</span>
                  <input
                    type={f.type}
                    onChange={(e) =>
                      upd(f.k)(
                        f.type === 'file' ? (e.target.files?.[0]?.name ?? '') : e.target.value,
                      )
                    }
                    value={f.type === 'file' ? undefined : form[f.k]}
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
                </label>
              ))}
              <label
                style={{
                  display: 'grid',
                  gridTemplateColumns: '200px 1fr',
                  alignItems: 'flex-start',
                  borderBottom: '1px solid var(--neutral-200)',
                  padding: '14px 0',
                }}
              >
                <span style={{ fontSize: 13, color: 'var(--fg3)', paddingTop: 4 }}>Cover note</span>
                <textarea
                  value={form.cover}
                  onChange={(e) => upd('cover')(e.target.value)}
                  rows={4}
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
                  Send application →
                </button>
              </div>
            </form>
          )}
        </div>
      </section>
    </div>
  )
}
