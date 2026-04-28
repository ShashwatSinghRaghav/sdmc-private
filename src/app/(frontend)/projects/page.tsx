import { getPayload } from 'payload'
import config from '@payload-config'
import { PortfolioPage } from '@/components/sdmc/PortfolioPages'

export default async function ProjectsPage() {
  const payload = await getPayload({ config })
  const { docs } = await payload.find({ collection: 'projects', limit: 100, sort: '-year' })
  return <PortfolioPage projects={docs} />
}

export const metadata = { title: 'Projects — SDMC Consultants' }
