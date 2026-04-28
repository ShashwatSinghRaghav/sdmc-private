'use client'

import React from 'react'
import { Display, Italic, MetaStrip } from './Primitives'
import { sendEnquiry } from '@/app/actions/sendEnquiry'

export function ContactPage() {
  const [form, setForm] = React.useState({ name: '', email: '', phone: '', service: 'Structural Design', notes: '' })
  const [sent, setSent] = React.useState(false)
  const upd = (k: keyof typeof form) => (v: string) => setForm({ ...form, [k]: v })

  return (
    <div>
      <section style={{ padding: '120px 40px 72px', background: '#fff' }}>
        <div style={{ maxWidth: 1280, margin: '0 auto' }}>
          <MetaStrip items={['Contact', 'Milton Keynes', 'MK2 2DG']} />
          <div style={{ height: 56 }} />
          <Display size="xl">
            Get in<br />
            <Italic amber>touch.</Italic>
          </Display>
          <p style={{ marginTop: 56, fontSize: 20, color: 'var(--fg2)', maxWidth: 640, lineHeight: 1.55, borderTop: '1px solid var(--neutral-200)', paddingTop: 32 }}>
            Call, email or drop by. Proposals out within one working day.
          </p>
        </div>
      </section>

      <section style={{ padding: '40px 40px 140px', background: '#fff' }}>
        <div style={{ maxWidth: 1280, margin: '0 auto', display: 'grid', gridTemplateColumns: '1fr 1.2fr', gap: 96 }}>
          <div className="reveal">
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--sdmc-amber-700)', textTransform: 'uppercase', letterSpacing: '0.14em', marginBottom: 18 }}>— Details</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 0 }}>
              {[
                { label: 'Phone', content: <a href="tel:+442080047321" style={{ fontSize: 20, color: 'var(--sdmc-navy)', textDecoration: 'none', display: 'inline-block', marginTop: 4 }}>+44 20 8004 7321</a> },
                { label: 'WhatsApp', content: <a href="https://wa.me/442080047321" target="_blank" rel="noreferrer" style={{ fontSize: 18, color: 'var(--sdmc-navy)', textDecoration: 'underline', textDecorationColor: 'var(--sdmc-amber)', textUnderlineOffset: 5, display: 'inline-block', marginTop: 4 }}>Message +44 20 8004 7321 →</a> },
                { label: 'Email', content: <a href="mailto:hello@sdmc.co.uk" style={{ fontSize: 18, color: 'var(--sdmc-navy)', textDecoration: 'underline', textDecorationColor: 'var(--sdmc-amber)', textUnderlineOffset: 5, display: 'inline-block', marginTop: 4 }}>hello@sdmc.co.uk</a> },
                { label: 'Office', content: <div style={{ marginTop: 4, fontSize: 16, color: 'var(--sdmc-navy)' }}>1 Studio Court, Queensway, Bletchley<br />Milton Keynes MK2 2DG</div> },
                { label: 'Hours', content: <><div style={{ marginTop: 4, fontSize: 16, color: 'var(--sdmc-navy)' }}>Mon — Fri · 08:30 — 18:00</div><div style={{ marginTop: 2, fontSize: 13, color: 'var(--fg3)' }}>Weekends by appointment</div></> },
              ].map((row) => (
                <div key={row.label} style={{ padding: '16px 0', borderBottom: '1px solid var(--neutral-200)' }}>
                  <div style={{ fontSize: 13, color: 'var(--fg3)' }}>{row.label}</div>
                  {row.content}
                </div>
              ))}
              <div style={{ padding: '16px 0', borderBottom: '1px solid var(--neutral-200)' }}>
                <div style={{ fontSize: 13, color: 'var(--fg3)' }}>Socials</div>
                <div style={{ marginTop: 8, display: 'flex', gap: 20, fontFamily: 'var(--font-mono)', fontSize: 12, textTransform: 'uppercase', letterSpacing: '0.12em' }}>
                  <span style={{ color: 'var(--sdmc-navy)', cursor: 'pointer' }}>LinkedIn ↗</span>
                  <span style={{ color: 'var(--sdmc-navy)', cursor: 'pointer' }}>Instagram ↗</span>
                  <span style={{ color: 'var(--sdmc-navy)', cursor: 'pointer' }}>X ↗</span>
                </div>
              </div>
            </div>

            <div style={{ marginTop: 40 }}>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--sdmc-amber-700)', textTransform: 'uppercase', letterSpacing: '0.14em', marginBottom: 14 }}>— Map</div>
              <div style={{ position: 'relative', aspectRatio: '4/3', background: 'var(--neutral-25)', border: '1px solid var(--neutral-200)', overflow: 'hidden' }}>
                <svg viewBox="0 0 400 300" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}>
                  {Array.from({ length: 12 }).map((_, i) => (
                    <line key={`v${i}`} x1={i * 35} y1="0" x2={i * 35} y2="300" stroke="var(--neutral-200)" strokeWidth="0.5" />
                  ))}
                  {Array.from({ length: 10 }).map((_, i) => (
                    <line key={`h${i}`} x1="0" y1={i * 35} x2="400" y2={i * 35} stroke="var(--neutral-200)" strokeWidth="0.5" />
                  ))}
                  <path d="M0,180 C100,170 200,200 300,160 L400,150" fill="none" stroke="var(--neutral-300)" strokeWidth="8" />
                  <path d="M150,0 L170,300" fill="none" stroke="var(--neutral-300)" strokeWidth="6" />
                  <path d="M280,0 L290,300" fill="none" stroke="var(--neutral-200)" strokeWidth="4" />
                  <circle cx="190" cy="155" r="40" fill="rgba(237,174,3,0.12)" />
                  <circle cx="190" cy="155" r="22" fill="rgba(237,174,3,0.25)" />
                  <circle cx="190" cy="155" r="8" fill="var(--sdmc-amber)" />
                  <text x="205" y="150" fill="var(--sdmc-navy)" fontSize="11" fontFamily="var(--font-mono)">SDMC · MK2 2DG</text>
                </svg>
                <div style={{ position: 'absolute', top: 12, left: 12, fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--fg3)', textTransform: 'uppercase', letterSpacing: '0.12em' }}>— Milton Keynes</div>
                <div style={{ position: 'absolute', bottom: 12, right: 12 }}>
                  <a href="https://maps.google.com/?q=1+Studio+Court+Queensway+Bletchley+Milton+Keynes+MK2+2DG" target="_blank" rel="noreferrer" style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--sdmc-navy)', textTransform: 'uppercase', letterSpacing: '0.12em', textDecoration: 'underline', textDecorationColor: 'var(--sdmc-amber)', textUnderlineOffset: 4 }}>Open in Maps ↗</a>
                </div>
              </div>
            </div>
          </div>

          <div className="reveal" data-delay="1">
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--sdmc-amber-700)', textTransform: 'uppercase', letterSpacing: '0.14em', marginBottom: 18 }}>— Send a message</div>
            {sent ? (
              <div style={{ padding: '80px 0', textAlign: 'center' }}>
                <Display size="md">Thanks, <Italic amber>{form.name.split(' ')[0] || 'friend'}.</Italic></Display>
                <p style={{ marginTop: 24, fontSize: 18, color: 'var(--fg2)' }}>We&apos;ll reply within one working day.</p>
              </div>
            ) : (
              <form onSubmit={async (e) => { e.preventDefault(); await sendEnquiry('Contact Enquiry', { Name: form.name, Email: form.email, Phone: form.phone, Service: form.service, Message: form.notes }); setSent(true) }} style={{ display: 'flex', flexDirection: 'column' }}>
                {([
                  { k: 'name' as const,    l: 'Your name' },
                  { k: 'email' as const,   l: 'Email' },
                  { k: 'phone' as const,   l: 'Phone (opt.)' },
                  { k: 'service' as const, l: 'Service', select: ['Structural Design', 'MEP & HVAC', 'SAP Assessments', 'Planning & Architecture', 'Partnership', 'Careers', 'Other'] },
                ]).map((f) => (
                  <label key={f.k} style={{ display: 'grid', gridTemplateColumns: '200px 1fr', alignItems: 'center', borderBottom: '1px solid var(--neutral-200)', padding: '14px 0' }}>
                    <span style={{ fontSize: 13, color: 'var(--fg3)' }}>{f.l}</span>
                    {'select' in f && Array.isArray((f as { select?: string[] }).select) ? (
                      <select value={form[f.k]} onChange={(e) => upd(f.k)(e.target.value)}
                        style={{ border: 'none', background: 'transparent', fontFamily: 'var(--font-body)', fontSize: 16, color: 'var(--sdmc-navy)', outline: 'none', padding: 0 }}>
                        {((f as { select: string[] }).select).map((o) => <option key={o}>{o}</option>)}
                      </select>
                    ) : (
                      <input value={form[f.k]} onChange={(e) => upd(f.k)(e.target.value)}
                        style={{ border: 'none', background: 'transparent', fontFamily: 'var(--font-body)', fontSize: 16, color: 'var(--sdmc-navy)', outline: 'none', padding: 0 }} />
                    )}
                  </label>
                ))}
                <label style={{ display: 'grid', gridTemplateColumns: '200px 1fr', alignItems: 'flex-start', borderBottom: '1px solid var(--neutral-200)', padding: '14px 0' }}>
                  <span style={{ fontSize: 13, color: 'var(--fg3)', paddingTop: 4 }}>Message</span>
                  <textarea value={form.notes} onChange={(e) => upd('notes')(e.target.value)} rows={5}
                    style={{ border: 'none', background: 'transparent', fontFamily: 'var(--font-body)', fontSize: 16, color: 'var(--sdmc-navy)', outline: 'none', padding: 0, resize: 'vertical', width: '100%' }} />
                </label>
                <div style={{ marginTop: 28, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontSize: 12, color: 'var(--fg4)' }}>By submitting you agree to our privacy policy.</span>
                  <button type="submit" style={{ cursor: 'pointer', fontSize: 16, color: 'var(--sdmc-navy)', background: 'transparent', border: 'none', fontFamily: 'var(--font-body)', padding: 0, textDecoration: 'underline', textDecorationColor: 'var(--sdmc-amber)', textUnderlineOffset: 6, textDecorationThickness: 2 }}>
                    Send message →
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  )
}
