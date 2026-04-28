import { getPayload } from 'payload'
import config from '@payload-config'
import { AboutPage } from '@/components/sdmc/AboutPage'

export default async function About() {
  const payload = await getPayload({ config })
  const settings = await payload.findGlobal({ slug: 'site-settings' })

  const team = settings.team ?? []
  const accreditations = (settings.accreditations ?? []).map((a) => a.name ?? '').filter(Boolean)

  return <AboutPage team={team} accreditations={accreditations} />
}

export const metadata = { title: 'About — SDMC Consultants' }
