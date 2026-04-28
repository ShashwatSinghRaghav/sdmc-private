import { getPayload } from 'payload'
import config from '@payload-config'
import { BlogPage } from '@/components/sdmc/BlogPages'

export default async function BlogIndexPage() {
  const payload = await getPayload({ config })
  const { docs } = await payload.find({
    collection: 'posts',
    where: { _status: { equals: 'published' } },
    limit: 100,
    sort: '-publishedAt',
  })
  return <BlogPage posts={docs} />
}

export const metadata = { title: 'Blog — SDMC Consultants' }
