import { getPayload } from 'payload'
import config from '@payload-config'
import { notFound } from 'next/navigation'
import { PostDetailPage } from '@/components/sdmc/BlogPages'

export default async function PostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const payload = await getPayload({ config })

  const { docs } = await payload.find({
    collection: 'posts',
    where: { slug: { equals: slug } },
    limit: 1,
  })

  if (!docs[0]) notFound()

  const { docs: related } = await payload.find({
    collection: 'posts',
    where: {
      and: [
        { cat: { equals: docs[0].cat } },
        { slug: { not_equals: slug } },
        { _status: { equals: 'published' } },
      ],
    },
    limit: 3,
    sort: '-publishedAt',
  })

  return <PostDetailPage post={docs[0]} related={related} />
}
