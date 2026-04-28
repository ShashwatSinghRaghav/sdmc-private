'use server'

import { getPayload } from 'payload'
import config from '@payload-config'

export async function subscribe(email: string): Promise<{ success: boolean; error?: string }> {
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return { success: false, error: 'Please enter a valid email address.' }
  }

  try {
    const payload = await getPayload({ config })
    await payload.create({
      collection: 'newsletter',
      data: { email },
    })
    return { success: true }
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : String(err)
    if (msg.toLowerCase().includes('duplicate') || msg.toLowerCase().includes('unique')) {
      return { success: false, error: 'This email is already subscribed.' }
    }
    return { success: false, error: 'Something went wrong. Please try again.' }
  }
}
