import { getPayload } from 'payload'
import config from '@payload-config'
import { HomePage } from '@/components/sdmc/HomePage'
import type { SiteSetting } from '@/payload-types'

export default async function Home() {
  const payload = await getPayload({ config })

  const [{ docs: projects }, { docs: posts }, settings] = await Promise.all([
    payload.find({ collection: 'projects', limit: 2, sort: '-year' }),
    payload.find({
      collection: 'posts',
      where: { _status: { equals: 'published' } },
      limit: 3,
      sort: '-publishedAt',
    }),
    payload.findGlobal({ slug: 'site-settings' }) as Promise<SiteSetting>,
  ])

  const testimonials = (settings.testimonials ?? []).map((t) => ({
    quote: t.quote ?? '',
    name: t.name ?? '',
    role: t.role ?? '',
  }))

  return <HomePage projects={projects} posts={posts} testimonials={testimonials} />
}

export const metadata = { title: 'SDMC Consultants — Structural, MEP & SAP Engineers' }
