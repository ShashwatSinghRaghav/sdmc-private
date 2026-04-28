import React from 'react'
import Link from 'next/link'
import type { Project } from '@/payload-types'
import { SectionHead, Display, Italic, MetaStrip, Placeholder } from './Primitives'
import { BeforeAfterSlider } from './PortfolioPages'
import RichText from '@/components/RichText'

export function ProjectDetailPage({ project, related }: { project: Project; related: Project[] }) {
  return (
    <div>
      {/* Header */}
      <section style={{ padding: '120px 40px 72px', background: '#fff' }}>
        <div style={{ maxWidth: 1280, margin: '0 auto' }}>
          <Link href="/projects" style={{ fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--fg3)', textTransform: 'uppercase', letterSpacing: '0.14em', textDecoration: 'none' }}>← All projects</Link>
          <div style={{ height: 48 }} />
          <MetaStrip items={[project.year ?? '', project.place ?? '', project.disciplines?.map((d) => d.discipline).join(' · ') ?? '']} />
          <div style={{ height: 40 }} />
          <Display size="xl">
            {project.title},<br />
            <Italic amber>{project.place}.</Italic>
          </Display>
          <div style={{ marginTop: 72, display: 'grid', gridTemplateColumns: '1.4fr 1fr', gap: 96, borderTop: '1px solid var(--neutral-200)', paddingTop: 32 }}>
            <p style={{ fontSize: 22, color: 'var(--fg2)', margin: 0, lineHeight: 1.45 }}>{project.summary}</p>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24, alignContent: 'start' }}>
              {project.stats?.map((s) => (
                <div key={s.id}>
                  <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--fg3)', textTransform: 'uppercase', letterSpacing: '0.12em' }}>{s.label}</div>
                  <div style={{ marginTop: 6, fontFamily: "'Instrument Serif', Georgia, serif", fontStyle: 'italic', fontSize: 40, color: 'var(--sdmc-navy)', lineHeight: 1, letterSpacing: '-0.02em' }}>{s.value}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Before / After slider */}
      <section style={{ padding: '80px 40px 120px', background: 'var(--neutral-25)', borderTop: '1px solid var(--neutral-100)' }}>
        <div style={{ maxWidth: 1280, margin: '0 auto' }}>
          <SectionHead number="01" label="Site &amp; outcome" right="Drag to compare." />
          <BeforeAfterSlider
            beforeImage={project.beforeImage && typeof project.beforeImage === 'object' ? (project.beforeImage as any).url : undefined}
            afterImage={project.afterImage && typeof project.afterImage === 'object' ? (project.afterImage as any).url : undefined}
          />
        </div>
      </section>

      {/* Rich text body — only rendered if content exists */}
      {project.content && (
        <section style={{ padding: '120px 40px', background: '#fff', borderTop: '1px solid var(--neutral-100)' }}>
          <div style={{ maxWidth: 860, margin: '0 auto' }}>
            <SectionHead number="02" label="Project detail" right="" />
            <RichText
              data={project.content as any}
              enableGutter={false}
              style={{
                fontSize: 18,
                lineHeight: 1.7,
                color: 'var(--fg2)',
              }}
            />
          </div>
        </section>
      )}

      {/* Related projects */}
      <section style={{ padding: '120px 40px', background: project.content ? 'var(--neutral-25)' : '#fff', borderTop: '1px solid var(--neutral-100)' }}>
        <div style={{ maxWidth: 1280, margin: '0 auto' }}>
          <SectionHead number={project.content ? '03' : '02'} label="Related projects" right="Nearby in scope." />
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 32 }}>
            {related.map((r, i) => (
              <Link key={r.slug} href={`/projects/${r.slug}`} className="reveal hover-lift" data-delay={String(i)}
                style={{ cursor: 'pointer', display: 'block', textDecoration: 'none' }}>
                {r.coverImage && typeof r.coverImage === 'object' ? (
                  <img src={(r.coverImage as any).url} alt={r.title} style={{ width: '100%', aspectRatio: '4/3', objectFit: 'cover', display: 'block' }} />
                ) : (
                  <Placeholder ratio="4/3" label={`${r.place} · ${r.tag}`} />
                )}
                <h4 style={{ marginTop: 18, fontFamily: 'var(--font-body)', fontWeight: 400, fontSize: 22, color: 'var(--sdmc-navy)', letterSpacing: '-0.02em' }}>
                  {r.title}, <Italic amber>{r.place}</Italic>
                </h4>
                <div style={{ marginTop: 4, fontSize: 13, color: 'var(--fg3)' }}>{r.year} · {r.disciplines?.map((d) => d.discipline).join(' · ')}</div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
