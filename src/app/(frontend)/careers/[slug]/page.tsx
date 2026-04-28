import { getPayload } from 'payload'
import config from '@payload-config'
import { notFound } from 'next/navigation'
import { RoleDetailPage } from '@/components/sdmc/CareersPages'

export default async function RolePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const payload = await getPayload({ config })
  const settings = await payload.findGlobal({ slug: 'site-settings' })

  const role = (settings.roles ?? []).find((r) => r.slug === slug)
  if (!role) notFound()

  return <RoleDetailPage role={role} />
}
