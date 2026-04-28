'use client'

import React from 'react'
import Link from 'next/link'
import type { Post } from '@/payload-types'
import { SectionHead, Display, Italic, Placeholder } from './Primitives'
import { subscribe } from '@/app/actions/subscribe'

const CATS = ['All', 'Structural', 'MEP', 'SAP', 'Regs']

export function BlogPage({ posts }: { posts: Post[] }) {
  const [cat, setCat] = React.useState('All')
  const [query, setQuery] = React.useState('')
  const [email, setEmail] = React.useState('')
  const [subscribed, setSubscribed] = React.useState(false)
  const [subError, setSubError] = React.useState('')

  const featured = posts[0]
  const filtered = posts.filter(
    (p) =>
      (cat === 'All' || p.cat === cat) &&
      (query.trim() === '' ||
        ((p.title ?? '') + (p.excerpt ?? '')).toLowerCase().includes(query.toLowerCase())),
  )

  const formatDate = (d: string | null | undefined) =>
    d
      ? new Date(d).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })
      : ''

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault()
    const result = await subscribe(email)
    if (result.success) {
      setSubscribed(true)
      setEmail('')
    } else setSubError(result.error ?? 'Something went wrong')
  }

  if (!featured) return null

  const titleParts = featured.title?.split(':') ?? ['']

  return (
    <div>
      <Link
        href={`/blog/${featured.slug}`}
        style={{
          textDecoration: 'none',
          display: 'block',
          cursor: 'pointer',
          background: 'var(--sdmc-navy)',
          color: '#fff',
          padding: '120px 40px 96px',
        }}
      >
        <div style={{ maxWidth: 1280, margin: '0 auto' }}>
          <div
            style={{
              display: 'flex',
              gap: 10,
              fontFamily: 'var(--font-mono)',
              fontSize: 12,
              color: 'var(--sdmc-amber)',
              textTransform: 'uppercase',
              letterSpacing: '0.14em',
              marginBottom: 48,
            }}
          >
            <span>Featured</span>
            <span>—</span>
            <span>{featured.cat}</span>
            <span>—</span>
            <span>{formatDate(featured.publishedAt)}</span>
            <span>—</span>
            <span>{featured.readTime} read</span>
          </div>
          <h1
            style={{
              fontFamily: 'var(--font-body)',
              fontWeight: 400,
              fontSize: 'clamp(56px, 8vw, 140px)',
              lineHeight: 0.95,
              letterSpacing: '-0.05em',
              margin: 0,
              color: '#fff',
            }}
          >
            {titleParts[0]}:
            {titleParts.length > 1 && (
              <>
                <br />
                <span
                  style={{
                    fontFamily: "'Instrument Serif', Georgia, serif",
                    fontStyle: 'italic',
                    color: 'var(--sdmc-amber)',
                  }}
                >
                  {titleParts.slice(1).join(':').trim()}
                </span>
              </>
            )}
          </h1>
          <p
            style={{
              marginTop: 48,
              fontSize: 20,
              color: 'rgba(255,255,255,0.7)',
              maxWidth: 720,
              lineHeight: 1.55,
              borderTop: '1px solid rgba(255,255,255,0.15)',
              paddingTop: 32,
            }}
          >
            {featured.excerpt}
          </p>
          <div
            style={{
              marginTop: 32,
              fontSize: 15,
              color: 'var(--sdmc-amber)',
              textDecoration: 'underline',
              textUnderlineOffset: 6,
            }}
          >
            Read the article →
          </div>
        </div>
      </Link>

      <section
        style={{
          padding: '48px 40px',
          background: '#fff',
          borderBottom: '1px solid var(--neutral-200)',
        }}
      >
        <div
          style={{
            maxWidth: 1280,
            margin: '0 auto',
            display: 'flex',
            alignItems: 'center',
            gap: 24,
            flexWrap: 'wrap',
          }}
        >
          <span
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: 12,
              color: 'var(--fg3)',
              textTransform: 'uppercase',
              letterSpacing: '0.12em',
            }}
          >
            — Filter
          </span>
          <div style={{ display: 'flex', gap: 8 }}>
            {CATS.map((c) => {
              const active = cat === c
              return (
                <button
                  key={c}
                  onClick={() => setCat(c)}
                  style={{
                    padding: '8px 16px',
                    border: '1px solid',
                    borderColor: active ? 'var(--sdmc-navy)' : 'var(--neutral-200)',
                    background: active ? 'var(--sdmc-navy)' : 'transparent',
                    color: active ? '#fff' : 'var(--fg2)',
                    fontFamily: 'var(--font-body)',
                    fontSize: 14,
                    cursor: 'pointer',
                    borderRadius: 999,
                  }}
                >
                  {c}
                </button>
              )
            })}
          </div>
          <div
            style={{
              marginLeft: 'auto',
              display: 'flex',
              alignItems: 'center',
              gap: 8,
              borderBottom: '1px solid var(--neutral-200)',
              paddingBottom: 4,
              width: 280,
            }}
          >
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--fg3)' }}>
              /
            </span>
            <input
              placeholder="Search posts…"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              style={{
                border: 'none',
                background: 'transparent',
                outline: 'none',
                fontFamily: 'var(--font-body)',
                fontSize: 14,
                color: 'var(--sdmc-navy)',
                flex: 1,
              }}
            />
          </div>
        </div>
      </section>

      <section style={{ padding: '80px 40px 48px', background: '#fff' }}>
        <div style={{ maxWidth: 1280, margin: '0 auto' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 48 }}>
            {filtered.map((p, i) => (
              <Link
                key={p.slug}
                href={`/blog/${p.slug}`}
                className="reveal hover-lift"
                data-delay={String(i % 3)}
                style={{ cursor: 'pointer', display: 'block', textDecoration: 'none' }}
              >
                {p.heroImage && typeof p.heroImage === 'object' ? (
                  <img
                    src={(p.heroImage as any).url}
                    alt={p.title ?? ''}
                    style={{ width: '100%', aspectRatio: '3/2', objectFit: 'cover', display: 'block' }}
                  />
                ) : (
                  <Placeholder ratio="3/2" label={p.cat ?? undefined} />
                )}
                <div
                  style={{
                    marginTop: 18,
                    fontFamily: 'var(--font-mono)',
                    fontSize: 11,
                    color: 'var(--fg3)',
                    textTransform: 'uppercase',
                    letterSpacing: '0.12em',
                  }}
                >
                  {p.cat} · {formatDate(p.publishedAt)} · {p.readTime}
                </div>
                <h4
                  style={{
                    marginTop: 10,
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
          {filtered.length === 0 && (
            <p style={{ textAlign: 'center', color: 'var(--fg3)', padding: '80px 0' }}>
              No posts match.
            </p>
          )}
        </div>
      </section>

      <section
        style={{
          padding: '140px 40px',
          background: 'var(--neutral-25)',
          borderTop: '1px solid var(--neutral-100)',
        }}
      >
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
            — The newsletter
          </div>
          <Display size="lg">
            Insights, <Italic amber>in your inbox.</Italic>
          </Display>
          <p
            style={{
              marginTop: 28,
              fontSize: 17,
              color: 'var(--fg2)',
              maxWidth: 520,
              margin: '28px auto 0',
              lineHeight: 1.6,
            }}
          >
            One email a month. Reg changes, heat pump notes, the occasional calculation we think is
            clever.
          </p>
          {subscribed ? (
            <p style={{ marginTop: 40, fontSize: 18, color: 'var(--sdmc-amber-700)' }}>
              You&apos;re subscribed. Thank you.
            </p>
          ) : (
            <form
              onSubmit={handleSubscribe}
              style={{
                marginTop: 40,
                display: 'flex',
                gap: 0,
                maxWidth: 480,
                margin: '40px auto 0',
                borderBottom: '1px solid var(--neutral-300)',
              }}
            >
              <input
                placeholder="you@firm.co.uk"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                type="email"
                required
                style={{
                  flex: 1,
                  border: 'none',
                  background: 'transparent',
                  fontSize: 16,
                  padding: '14px 0',
                  outline: 'none',
                  color: 'var(--sdmc-navy)',
                  fontFamily: 'var(--font-body)',
                }}
              />
              <button
                type="submit"
                style={{
                  border: 'none',
                  background: 'transparent',
                  color: 'var(--sdmc-navy)',
                  fontFamily: 'var(--font-body)',
                  fontSize: 16,
                  cursor: 'pointer',
                  textDecoration: 'underline',
                  textDecorationColor: 'var(--sdmc-amber)',
                  textUnderlineOffset: 6,
                  textDecorationThickness: 2,
                }}
              >
                Subscribe →
              </button>
            </form>
          )}
          {subError && (
            <p style={{ marginTop: 12, fontSize: 14, color: 'var(--danger)' }}>{subError}</p>
          )}
        </div>
      </section>
    </div>
  )
}

export function PostDetailPage({ post, related }: { post: Post; related: Post[] }) {
  const formatDate = (d: string | null | undefined) =>
    d
      ? new Date(d).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })
      : ''

  const titleParts = post.title?.split(':') ?? ['']

  return (
    <div>
      <section style={{ padding: '120px 40px 48px', background: '#fff' }}>
        <div style={{ maxWidth: 820, margin: '0 auto' }}>
          <Link
            href="/blog"
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: 12,
              color: 'var(--fg3)',
              textTransform: 'uppercase',
              letterSpacing: '0.14em',
              textDecoration: 'none',
            }}
          >
            ← Back to blog
          </Link>
          <div style={{ height: 48 }} />
          <div
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: 11,
              color: 'var(--sdmc-amber-700)',
              textTransform: 'uppercase',
              letterSpacing: '0.12em',
            }}
          >
            {post.cat} · {formatDate(post.publishedAt)} · {post.readTime} read
          </div>
          <h1
            style={{
              marginTop: 16,
              fontFamily: 'var(--font-body)',
              fontWeight: 400,
              fontSize: 'clamp(44px, 5.5vw, 88px)',
              lineHeight: 1,
              letterSpacing: '-0.05em',
              color: 'var(--sdmc-navy)',
            }}
          >
            {titleParts[0]}
            {titleParts.length > 1 ? ':' : ''}
            {titleParts.length > 1 && (
              <>
                <br />
                <Italic amber>{titleParts.slice(1).join(':').trim()}</Italic>
              </>
            )}
          </h1>

          <div
            style={{
              marginTop: 40,
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              borderTop: '1px solid var(--neutral-200)',
              borderBottom: '1px solid var(--neutral-200)',
              padding: '16px 0',
            }}
          >
            <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
              <div
                style={{
                  width: 36,
                  height: 36,
                  borderRadius: 999,
                  background: 'var(--sdmc-navy)',
                  color: '#fff',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontFamily: 'var(--font-mono)',
                  fontSize: 12,
                }}
              >
                SC
              </div>
              <div>
                <div style={{ fontSize: 14, color: 'var(--sdmc-navy)' }}>Sarosh Chaudhry</div>
                <div style={{ fontSize: 12, color: 'var(--fg3)' }}>Director · Structural</div>
              </div>
            </div>
            <div
              style={{
                display: 'flex',
                gap: 16,
                fontFamily: 'var(--font-mono)',
                fontSize: 11,
                color: 'var(--fg3)',
                textTransform: 'uppercase',
                letterSpacing: '0.12em',
              }}
            >
              <span style={{ cursor: 'pointer' }}>Share ↗</span>
            </div>
          </div>

          <div style={{ marginTop: 48, fontSize: 18, lineHeight: 1.7, color: 'var(--fg2)' }}>
            <p>{post.excerpt}</p>
            {/* <p>
              Across the last 18 months we&apos;ve reviewed over 200 projects and the pattern is
              consistent: the small, unglamorous decisions taken at Stage 2 set the ceiling for
              what&apos;s achievable at Stage 5.
            </p>
            <h3
              style={{
                fontFamily: 'var(--font-body)',
                fontWeight: 600,
                fontSize: 28,
                color: 'var(--sdmc-navy)',
                margin: '48px 0 16px',
                letterSpacing: '-0.02em',
              }}
            >
              What actually matters
            </h3>
            <p>
              Three things, in order. Fabric first, ventilation second, plant third. Get the first
              right and the second two get smaller, cheaper and quieter.
            </p>
            <blockquote
              style={{
                margin: '48px 0',
                padding: '24px 0 24px 32px',
                borderLeft: '1px solid var(--sdmc-amber)',
                fontFamily: "'Instrument Serif', Georgia, serif",
                fontStyle: 'italic',
                fontSize: 28,
                color: 'var(--sdmc-navy)',
                lineHeight: 1.3,
              }}
            >
              &ldquo;The cheapest kilowatt is the one you never needed to specify.&rdquo;
            </blockquote> */}
          </div>

          <div
            style={{
              marginTop: 64,
              display: 'flex',
              gap: 10,
              flexWrap: 'wrap',
              borderTop: '1px solid var(--neutral-200)',
              paddingTop: 24,
            }}
          >
            {[post.cat, 'Part L', 'Compliance', 'Practice'].filter(Boolean).map((t) => (
              <span
                key={t}
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: 11,
                  color: 'var(--fg3)',
                  textTransform: 'uppercase',
                  letterSpacing: '0.08em',
                  padding: '6px 12px',
                  border: '1px solid var(--neutral-200)',
                  borderRadius: 999,
                }}
              >
                — {t}
              </span>
            ))}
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
          <SectionHead number="—" label="Related articles" right="Three more, short reads." />
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 48 }}>
            {related.map((r, i) => (
              <Link
                key={r.slug}
                href={`/blog/${r.slug}`}
                className="reveal hover-lift"
                data-delay={String(i)}
                style={{ cursor: 'pointer', display: 'block', textDecoration: 'none' }}
              >
                <Placeholder
                  ratio="3/2"
                  label={r.cat ?? undefined}
                  style={{ background: '#fff' }}
                />
                <div
                  style={{
                    marginTop: 16,
                    fontFamily: 'var(--font-mono)',
                    fontSize: 11,
                    color: 'var(--fg3)',
                    textTransform: 'uppercase',
                    letterSpacing: '0.12em',
                  }}
                >
                  {r.cat} · {formatDate(r.publishedAt)}
                </div>
                <h4
                  style={{
                    marginTop: 8,
                    fontFamily: 'var(--font-body)',
                    fontWeight: 400,
                    fontSize: 22,
                    color: 'var(--sdmc-navy)',
                    letterSpacing: '-0.02em',
                  }}
                >
                  {r.title}
                </h4>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
