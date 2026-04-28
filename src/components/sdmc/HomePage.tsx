'use client'

import React from 'react'
import Link from 'next/link'
import type { Project, Post, SiteSetting } from '@/payload-types'
import { SectionHead, Display, Italic, MetaStrip, TextLink, Placeholder } from './Primitives'
import { sendEnquiry } from '@/app/actions/sendEnquiry'

type Testimonial = NonNullable<SiteSetting['testimonials']>[number]

function HomeHero() {
  return (
    <section
      className="sdmc-pad sdmc-hero"
      style={{ background: '#fff', color: 'var(--sdmc-navy)', padding: '96px 40px 80px' }}
    >
      <div style={{ maxWidth: 1280, margin: '0 auto' }}>
        <div className="hero-rise">
          <MetaStrip items={['Est. 2014', 'Milton Keynes, Buckinghamshire', 'UK wide']} />
          <div style={{ height: 80 }} />
          <Display>
            Your Vision
            <br />
            <Italic>Our Design</Italic>
            <br />A Legacy that{' '}
            <Italic amber>
              Lasts
              <span className="amber-caret" aria-hidden="true" />
            </Italic>
          </Display>
          <div
            className="sdmc-two-col"
            style={{
              marginTop: 80,
              display: 'grid',
              gridTemplateColumns: '1.4fr 1fr',
              gap: 64,
              alignItems: 'end',
              borderTop: '1px solid var(--neutral-200)',
              paddingTop: 32,
            }}
          >
            <p
              style={{
                fontSize: 20,
                color: 'var(--fg2)',
                margin: 0,
                lineHeight: 1.5,
                maxWidth: 560,
                fontWeight: 400,
              }}
            >
              From structural calculations and MEP &amp; HVAC design, to SAP energy assessments and
              full planning &amp; architecture. Every discipline you need, one team, one fee. No
              hand-offs. No surprises. Buildings that pass first time.
            </p>
            <div
              style={{
                display: 'flex',
                gap: 24,
                justifyContent: 'flex-end',
                alignItems: 'center',
                flexWrap: 'wrap',
              }}
            >
              <Link
                href="/services"
                style={{
                  cursor: 'pointer',
                  fontSize: 15,
                  color: 'var(--fg2)',
                  textDecoration: 'none',
                }}
              >
                See services
              </Link>
              <TextLink href="/contact">Start a project →</TextLink>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function ServicesStrip() {
  const svcs = [
    {
      id: 'structural',
      n: '01',
      t: 'Structural',
      it: 'design',
      d: 'Calcs, drawings and specs for new build, refurb and extensions.',
    },
    {
      id: 'mep',
      n: '02',
      t: 'MEP',
      it: '& HVAC',
      d: 'Mechanical, electrical and plumbing design coordinated with fabric.',
    },
    {
      id: 'sap',
      n: '03',
      t: 'SAP',
      it: 'assessments',
      d: 'Design-stage and as-built SAP 10.2. EPCs lodged, carbon footprint assigned.',
    },
    {
      id: 'planning',
      n: '04',
      t: 'Planning',
      it: '& architecture',
      d: 'Feasibility through Stage 4 drawings. Applications lodged, conditions discharged.',
    },
  ]
  return (
    <section
      className="sdmc-pad sdmc-section"
      style={{ padding: '120px 40px', background: '#fff' }}
    >
      <div style={{ maxWidth: 1280, margin: '0 auto' }}>
        <SectionHead number="01" label="Services" right="Four disciplines, one team." />
        <div
          className="svc-grid"
          style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 0 }}
        >
          {svcs.map((s, i) => (
            <Link
              key={s.id}
              href={`/services/${s.id}`}
              className="svc-cell reveal hover-lift"
              data-delay={String(i)}
              style={{
                padding: '32px 32px 32px',
                cursor: 'pointer',
                textDecoration: 'none',
                borderLeft: i === 0 ? 'none' : '1px solid var(--neutral-200)',
                paddingLeft: i === 0 ? 0 : 32,
                display: 'block',
              }}
            >
              <div
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: 12,
                  color: 'var(--sdmc-amber-700)',
                  textTransform: 'uppercase',
                  letterSpacing: '0.12em',
                  marginBottom: 18,
                }}
              >
                {s.n}
              </div>
              <h3
                style={{
                  fontFamily: 'var(--font-body)',
                  fontWeight: 400,
                  fontSize: 48,
                  color: 'var(--sdmc-navy)',
                  margin: 0,
                  letterSpacing: '-0.04em',
                  lineHeight: 1,
                }}
              >
                {s.t} <Italic>{s.it}</Italic>
              </h3>
              <p
                style={{
                  marginTop: 20,
                  color: 'var(--fg2)',
                  fontSize: 15,
                  lineHeight: 1.55,
                  maxWidth: 320,
                }}
              >
                {s.d}
              </p>
              <div
                style={{
                  marginTop: 28,
                  fontSize: 14,
                  color: 'var(--sdmc-navy)',
                  textDecoration: 'underline',
                  textDecorationColor: 'var(--sdmc-amber)',
                  textUnderlineOffset: 5,
                }}
              >
                Explore {s.t.toLowerCase()} →
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}

const SITE_INDEX_PAGES = [
  {
    num: 'First',
    t: 'About',
    it: 'who we are',
    d: 'A team of ten engineers and assessors across Milton Keynes and the UK. Mission, team, process, accreditations and UK coverage.',
    href: '/about',
    meta: 'Team · Process · Accreditations',
  },
  {
    num: 'Second',
    t: 'Services',
    it: 'what we do',
    d: 'Structural design, MEP & HVAC, SAP assessments and planning & architecture — under one project manager, one drawing register, one fee.',
    href: '/services',
    meta: 'Four disciplines · fixed fees',
  },
  {
    num: 'Third',
    t: 'Portfolio',
    it: "what we've built",
    d: 'Selected projects, filterable by discipline. Drag-to-compare before/after sliders, deliverables, programmes and outcomes.',
    href: '/projects',
    meta: '500+ completed · 2014 — 2026',
  },
  {
    num: 'Fourth',
    t: 'Partners',
    it: 'who we work with',
    d: 'Architects, developers, contractors and local authorities we collaborate with across the South East and home counties.',
    href: '/partners',
    meta: '120+ practices',
  },
  {
    num: 'Fifth',
    t: 'Blog',
    it: 'what we think',
    d: 'Notes on Part L, Future Homes Standard, SAP 10.2, party-wall, and the practicalities of getting buildings through consent.',
    href: '/blog',
    meta: 'Fortnightly · technical notes',
  },
  {
    num: 'Sixth',
    t: 'Careers',
    it: 'join the team',
    d: 'Graduate and senior openings across structural, MEP and assessments. Chartered pathways, mentoring, hybrid working.',
    href: '/careers',
    meta: 'Open roles · mentoring',
  },
]

function SiteIndex() {
  return (
    <section
      className="sdmc-pad sdmc-section"
      style={{
        padding: '140px 40px',
        background: 'var(--neutral-25)',
        borderTop: '1px solid var(--neutral-100)',
      }}
    >
      <div style={{ maxWidth: 1280, margin: '0 auto' }}>
        <SectionHead number="02" label="The site, in full" right="Six sections · one index." />
        <div className="reveal">
          <Display size="md">
            Everything
            <br />
            <Italic>you&apos;ll find</Italic> <Italic amber>here.</Italic>
          </Display>
        </div>
        <div style={{ height: 64 }} />
        <div
          className="sdmc-three-col"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: 0,
            borderTop: '1px solid var(--neutral-200)',
            borderLeft: '1px solid var(--neutral-200)',
          }}
        >
          {SITE_INDEX_PAGES.map((p, i) => (
            <Link
              key={p.href}
              href={p.href}
              className="idx-card reveal"
              data-delay={String(i % 3)}
              style={{
                padding: '36px 32px 40px',
                cursor: 'pointer',
                textDecoration: 'none',
                borderRight: '1px solid var(--neutral-200)',
                borderBottom: '1px solid var(--neutral-200)',
                display: 'flex',
                flexDirection: 'column',
                minHeight: 300,
              }}
            >
              <div
                style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}
              >
                <span
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: 12,
                    color: 'var(--sdmc-amber-700)',
                    textTransform: 'uppercase',
                    letterSpacing: '0.14em',
                  }}
                >
                  — {p.num}
                </span>
                <span
                  className="idx-arrow"
                  style={{ fontFamily: 'var(--font-mono)', fontSize: 16, color: 'var(--fg3)' }}
                >
                  ↗
                </span>
              </div>
              <h4
                style={{
                  marginTop: 20,
                  fontFamily: 'var(--font-body)',
                  fontWeight: 400,
                  fontSize: 44,
                  color: 'var(--sdmc-navy)',
                  letterSpacing: '-0.035em',
                  lineHeight: 1,
                  margin: 0,
                }}
              >
                {p.t} <Italic>{p.it}</Italic>
              </h4>
              <p
                style={{
                  marginTop: 18,
                  fontSize: 14.5,
                  color: 'var(--fg2)',
                  lineHeight: 1.55,
                  flex: 1,
                }}
              >
                {p.d}
              </p>
              <div
                style={{
                  marginTop: 20,
                  paddingTop: 18,
                  borderTop: '1px dashed var(--neutral-200)',
                  fontFamily: 'var(--font-mono)',
                  fontSize: 11,
                  color: 'var(--fg3)',
                  textTransform: 'uppercase',
                  letterSpacing: '0.12em',
                }}
              >
                {p.meta}
              </div>
            </Link>
          ))}
        </div>
        <div
          style={{
            marginTop: 40,
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'baseline',
            flexWrap: 'wrap',
            gap: 16,
          }}
        >
          <span
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: 12,
              color: 'var(--fg3)',
              textTransform: 'uppercase',
              letterSpacing: '0.14em',
            }}
          >
            — Or jump straight to a project
          </span>
          <TextLink href="/contact">
            Start a project <span className="link-arrow">→</span>
          </TextLink>
        </div>
      </div>
    </section>
  )
}

const PARTNER_LOGOS = [
  'Mensah A',
  'North+South',
  'Jha & Partners',
  'Kynoch Build',
  'Meridian',
  'Fold Studio',
  'Prescott Living',
  'Eleven Studio',
  'Boundary',
  'Fairford',
  'Tala Homes',
  'Arbor',
]

function PartnersLogos() {
  const doubled = [...PARTNER_LOGOS, ...PARTNER_LOGOS]
  return (
    <section
      className="sdmc-pad"
      style={{
        padding: '80px 0',
        background: 'var(--neutral-25)',
        borderTop: '1px solid var(--neutral-100)',
        borderBottom: '1px solid var(--neutral-100)',
      }}
    >
      <div style={{ maxWidth: 1280, margin: '0 auto', padding: '0 40px 32px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
          <span
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: 12,
              color: 'var(--fg3)',
              textTransform: 'uppercase',
              letterSpacing: '0.14em',
            }}
          >
            — Trusted by
          </span>
          <span className="sdmc-hide-mobile" style={{ fontSize: 13, color: 'var(--fg3)' }}>
            120+ practices, developers &amp; contractors
          </span>
        </div>
      </div>
      <div className="marquee-mask">
        <div
          className="marquee-track"
          style={{
            fontFamily: "'Instrument Serif', Georgia, serif",
            fontStyle: 'italic',
            fontSize: 36,
            color: 'var(--fg2)',
          }}
        >
          {doubled.map((l, i) => (
            <span key={i} style={{ display: 'inline-flex', alignItems: 'center', gap: 72 }}>
              {l}
              <span
                style={{
                  color: 'var(--sdmc-amber)',
                  fontFamily: 'var(--font-body)',
                  fontStyle: 'normal',
                  fontSize: 10,
                }}
              >
                ◆
              </span>
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}

function FeaturedProjects({ projects }: { projects: Project[] }) {
  return (
    <section
      className="sdmc-pad sdmc-section"
      style={{ padding: '120px 40px', background: '#fff' }}
    >
      <div style={{ maxWidth: 1280, margin: '0 auto' }}>
        <SectionHead number="03" label="Featured work" right="A recent pair." />
        <div
          className="sdmc-two-col"
          style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 64 }}
        >
          {projects.map((p, i) => (
            <Link
              key={p.slug}
              href={`/projects/${p.slug}`}
              className="reveal hover-lift"
              data-delay={String(i)}
              style={{ cursor: 'pointer', display: 'block', textDecoration: 'none' }}
            >
              {p.coverImage && typeof p.coverImage === 'object' ? (
                <img
                  src={(p.coverImage as any).url}
                  alt={p.title}
                  style={{
                    width: '100%',
                    aspectRatio: '4/3',
                    objectFit: 'cover',
                    display: 'block',
                  }}
                />
              ) : (
                <Placeholder ratio="4/3" label={`${p.place} · ${p.tag}`} />
              )}
              <div
                style={{
                  marginTop: 24,
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'baseline',
                }}
              >
                <h3
                  style={{
                    fontFamily: 'var(--font-body)',
                    fontWeight: 400,
                    fontSize: 32,
                    color: 'var(--sdmc-navy)',
                    margin: 0,
                    letterSpacing: '-0.03em',
                    lineHeight: 1.1,
                  }}
                >
                  {p.title}, <Italic amber>{p.place}</Italic>
                </h3>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: 13, color: 'var(--fg3)' }}>
                  {p.year} ↗
                </span>
              </div>
              <p style={{ marginTop: 10, fontSize: 14, color: 'var(--fg3)' }}>
                {p.disciplines?.map((d) => d.discipline).join(' · ')} · {p.meta}
              </p>
            </Link>
          ))}
        </div>
        <div style={{ marginTop: 48, textAlign: 'right' }}>
          <TextLink href="/projects">See all projects →</TextLink>
        </div>
      </div>
    </section>
  )
}

const HOME_STATS = [
  { n: '10', suf: 'yrs', l: 'practising' },
  { n: '1000+', l: 'projects delivered' },
  { n: '740', l: 'SAPs lodged, 2024' },
  { n: '3', suf: 'days', l: 'SAP turnaround, typical' },
]

function StatsRow() {
  return (
    <section
      className="sdmc-pad sdmc-section"
      style={{ padding: '120px 40px', background: 'var(--sdmc-navy)', color: '#fff' }}
    >
      <div style={{ maxWidth: 1280, margin: '0 auto' }}>
        <SectionHead number="04" label="By the numbers" right="A decade on." dark />
        <div
          className="sdmc-four-col"
          style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 0 }}
        >
          {HOME_STATS.map((s, i) => (
            <div
              key={i}
              className="stat-cell reveal"
              data-delay={String(i)}
              style={{
                paddingLeft: i === 0 ? 0 : 32,
                borderLeft: i === 0 ? 'none' : '1px solid rgba(255,255,255,0.12)',
              }}
            >
              <div
                style={{
                  fontFamily: "'Instrument Serif', Georgia, serif",
                  fontStyle: 'italic',
                  fontSize: 96,
                  lineHeight: 1,
                  letterSpacing: '-0.02em',
                  color: '#fff',
                }}
              >
                {s.n}
                {s.suf && (
                  <span style={{ fontSize: 42, marginLeft: 8, color: 'var(--sdmc-amber)' }}>
                    {s.suf}
                  </span>
                )}
              </div>
              <div style={{ marginTop: 16, color: 'rgba(255,255,255,0.6)', fontSize: 14 }}>
                {s.l}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function Testimonials({ testimonials }: { testimonials: Testimonial[] }) {
  return (
    <section
      className="sdmc-pad sdmc-section"
      style={{ padding: '140px 40px', background: '#fff' }}
    >
      <div style={{ maxWidth: 1280, margin: '0 auto' }}>
        <SectionHead
          number="05"
          label="In their words"
          right="From architects, developers &amp; contractors."
        />
        <div
          className="sdmc-three-col"
          style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 0 }}
        >
          {testimonials.map((t, i) => (
            <div
              key={i}
              className="testimonial-cell reveal"
              data-delay={String(i)}
              style={{
                padding: i === 0 ? '0 32px 0 0' : '0 32px',
                borderLeft: i === 0 ? 'none' : '1px solid var(--neutral-200)',
                paddingLeft: i === 0 ? 0 : 32,
              }}
            >
              <p
                style={{
                  fontFamily: "'Instrument Serif', Georgia, serif",
                  fontStyle: 'italic',
                  fontWeight: 400,
                  fontSize: 28,
                  lineHeight: 1.3,
                  color: 'var(--sdmc-navy)',
                  margin: 0,
                }}
              >
                &ldquo;{t.quote}&rdquo;
              </p>
              <div style={{ marginTop: 32, fontSize: 14, color: 'var(--sdmc-navy)' }}>{t.name}</div>
              <div style={{ fontSize: 13, color: 'var(--fg3)' }}>{t.role}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function BlogPreview({ posts }: { posts: Post[] }) {
  return (
    <section
      className="sdmc-pad sdmc-section"
      style={{
        padding: '140px 40px',
        background: 'var(--neutral-25)',
        borderTop: '1px solid var(--neutral-100)',
      }}
    >
      <div style={{ maxWidth: 1280, margin: '0 auto' }}>
        <SectionHead number="06" label="Latest thinking" right="From the SDMC blog." />
        <div
          className="sdmc-three-col"
          style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 0 }}
        >
          {posts.map((p, i) => (
            <Link
              key={p.slug}
              href={`/blog/${p.slug}`}
              className="blog-cell reveal hover-lift"
              data-delay={String(i)}
              style={{
                cursor: 'pointer',
                textDecoration: 'none',
                padding: i === 0 ? '0 32px 0 0' : '0 32px',
                borderLeft: i === 0 ? 'none' : '1px solid var(--neutral-200)',
                paddingLeft: i === 0 ? 0 : 32,
                display: 'block',
              }}
            >
              {p.heroImage && typeof p.heroImage === 'object' ? (
                <img
                  src={(p.heroImage as any).url}
                  alt={p.title ?? ''}
                  style={{
                    width: '100%',
                    aspectRatio: '3/2',
                    objectFit: 'cover',
                    display: 'block',
                    background: '#fff',
                  }}
                />
              ) : (
                <Placeholder
                  ratio="3/2"
                  label={p.cat ?? undefined}
                  style={{ background: '#fff' }}
                />
              )}
              <div
                style={{
                  marginTop: 20,
                  fontFamily: 'var(--font-mono)',
                  fontSize: 11,
                  color: 'var(--fg3)',
                  textTransform: 'uppercase',
                  letterSpacing: '0.12em',
                }}
              >
                {p.cat} ·{' '}
                {p.publishedAt
                  ? new Date(p.publishedAt).toLocaleDateString('en-GB', {
                      day: 'numeric',
                      month: 'short',
                      year: 'numeric',
                    })
                  : ''}{' '}
                · {p.readTime}
              </div>
              <h4
                style={{
                  marginTop: 12,
                  fontFamily: 'var(--font-body)',
                  fontWeight: 400,
                  fontSize: 24,
                  color: 'var(--sdmc-navy)',
                  letterSpacing: '-0.02em',
                  lineHeight: 1.2,
                }}
              >
                {p.title}
              </h4>
              <p style={{ marginTop: 10, fontSize: 14, color: 'var(--fg2)', lineHeight: 1.55 }}>
                {p.excerpt}
              </p>
            </Link>
          ))}
        </div>
        <div style={{ marginTop: 48, textAlign: 'right' }}>
          <TextLink href="/blog">Read the blog →</TextLink>
        </div>
      </div>
    </section>
  )
}

type ContactForm = { name: string; email: string; postcode: string; service: string; notes: string }

function HomeContactForm() {
  const [submitted, setSubmitted] = React.useState(false)
  const [form, setForm] = React.useState<ContactForm>({
    name: '',
    email: '',
    postcode: '',
    service: 'Structural Design',
    notes: '',
  })
  const upd = (k: keyof ContactForm) => (v: string) => setForm({ ...form, [k]: v })

  if (submitted) {
    return (
      <section id="contact-lite" style={{ padding: '140px 40px', background: '#fff' }}>
        <div style={{ maxWidth: 900, margin: '0 auto', textAlign: 'center' }}>
          <div
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: 12,
              color: 'var(--sdmc-amber-700)',
              textTransform: 'uppercase',
              letterSpacing: '0.14em',
              marginBottom: 24,
            }}
          >
            — Received
          </div>
          <Display size="lg">
            Proposal <Italic amber>on its way.</Italic>
          </Display>
          <p style={{ marginTop: 28, fontSize: 18, color: 'var(--fg2)' }}>
            We&apos;ll be back within one working day.
          </p>
          <div style={{ marginTop: 24 }}>
            <TextLink href="#" onClick={() => setSubmitted(false)}>
              Submit another →
            </TextLink>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section
      className="sdmc-pad sdmc-section"
      style={{
        padding: '140px 40px',
        background: '#fff',
        borderTop: '1px solid var(--neutral-100)',
      }}
    >
      <div style={{ maxWidth: 1280, margin: '0 auto' }}>
        <SectionHead number="07" label="Start a project" right="Fixed fee · one working day." />
        <div
          className="sdmc-two-col"
          style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 96 }}
        >
          <div>
            <Display size="md">
              Tell us about
              <br />
              <Italic amber>the project.</Italic>
            </Display>
            <p
              style={{
                marginTop: 28,
                fontSize: 17,
                color: 'var(--fg2)',
                lineHeight: 1.55,
                maxWidth: 440,
              }}
            >
              We&apos;ll respond within one working day with a fixed-fee proposal and programme.
            </p>
          </div>
          <form
            onSubmit={async (e) => {
              e.preventDefault()
              await sendEnquiry('Proposal Request', {
                Name: form.name,
                Email: form.email,
                Postcode: form.postcode,
                Service: form.service,
                Notes: form.notes,
              })
              setSubmitted(true)
            }}
            style={{ display: 'flex', flexDirection: 'column', gap: 0 }}
          >
            {[
              { k: 'name' as const, l: 'Name' },
              { k: 'email' as const, l: 'Email' },
              { k: 'postcode' as const, l: 'Postcode' },
              {
                k: 'service' as const,
                l: 'Service',
                select: [
                  'Structural Design',
                  'MEP & HVAC',
                  'SAP Assessments',
                  'Planning & Architecture',
                  'All disciplines',
                ],
              },
            ].map((f) => (
              <label
                key={f.k}
                className="sdmc-form-row"
                style={{
                  display: 'grid',
                  gridTemplateColumns: '160px 1fr',
                  alignItems: 'center',
                  borderBottom: '1px solid var(--neutral-200)',
                  padding: '14px 0',
                }}
              >
                <span style={{ fontSize: 13, color: 'var(--fg3)' }}>{f.l}</span>
                {f.select ? (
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
                    {f.select.map((o) => (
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
              className="sdmc-form-row"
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
                Send proposal request →
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  )
}

export function HomePage({
  projects,
  posts,
  testimonials,
}: {
  projects: Project[]
  posts: Post[]
  testimonials: Testimonial[]
}) {
  return (
    <div>
      <HomeHero />
      <ServicesStrip />
      <SiteIndex />
      <PartnersLogos />
      <FeaturedProjects projects={projects} />
      <StatsRow />
      <Testimonials testimonials={testimonials} />
      <BlogPreview posts={posts} />
      <HomeContactForm />
    </div>
  )
}
