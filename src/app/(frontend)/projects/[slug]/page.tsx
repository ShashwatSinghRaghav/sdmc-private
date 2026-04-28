import { getPayload } from 'payload'
import config from '@payload-config'
import { notFound } from 'next/navigation'
import { ProjectDetailPage } from '@/components/sdmc/ProjectDetailPage'

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const payload = await getPayload({ config })

  const { docs } = await payload.find({
    collection: 'projects',
    where: { slug: { equals: slug } },
    limit: 1,
  })

  if (!docs[0]) notFound()

  const { docs: related } = await payload.find({
    collection: 'projects',
    where: {
      and: [
        { tag: { equals: docs[0].tag } },
        { slug: { not_equals: slug } },
      ],
    },
    limit: 3,
  })

  return <ProjectDetailPage project={docs[0]} related={related} />
}
