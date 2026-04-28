import { getPayload } from 'payload'
import config from '@payload-config'
import { ServiceDetailPage } from '@/components/sdmc/ServicesPages'

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const payload = await getPayload({ config })

  const tagMap: Record<string, string> = {
    structural: 'structural',
    mep: 'mep',
    sap: 'sap',
    planning: 'structural',
  }

  const { docs: relatedProjects } = await payload.find({
    collection: 'projects',
    where: { tag: { equals: tagMap[slug] ?? slug } },
    limit: 3,
  })

  return <ServiceDetailPage slug={slug} relatedProjects={relatedProjects} />
}
