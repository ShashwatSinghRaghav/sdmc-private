import { getPayload } from 'payload'
import config from '@payload-config'
import { PartnersPage } from '@/components/sdmc/PartnersPage'

export default async function Partners() {
  const payload = await getPayload({ config })
  const settings = await payload.findGlobal({ slug: 'site-settings' })
  return <PartnersPage partners={settings.partners ?? []} />
}

export const metadata = { title: 'Partners — SDMC Consultants' }
