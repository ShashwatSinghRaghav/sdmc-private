import { getPayload } from 'payload'
import config from '@payload-config'
import { CareersPage } from '@/components/sdmc/CareersPages'

export default async function Careers() {
  const payload = await getPayload({ config })
  const settings = await payload.findGlobal({ slug: 'site-settings' })
  return <CareersPage roles={settings.roles ?? []} />
}

export const metadata = { title: 'Careers — SDMC Consultants' }
