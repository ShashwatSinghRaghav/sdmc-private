'use server'

import nodemailer from 'nodemailer'

export type EnquiryData = Record<string, string>

export async function sendEnquiry(
  subject: string,
  fields: EnquiryData,
): Promise<{ success: boolean; error?: string }> {
  const to = process.env.ENQUIRY_TO ?? 'info@sdmccon.co.uk'
  const from = process.env.SMTP_FROM ?? 'noreply@sdmccon.co.uk'
  const replyTo = fields.email ?? fields.Email ?? undefined

  const body = Object.entries(fields)
    .map(([k, v]) => `${k}: ${v}`)
    .join('\n')

  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT ?? 587),
    secure: Number(process.env.SMTP_PORT) === 465,
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  })

  try {
    await transporter.sendMail({
      from,
      to,
      replyTo,
      subject: `SDMC Website — ${subject}`,
      text: body,
      html: `<pre style="font-family:sans-serif;font-size:14px;line-height:1.6">${body}</pre>`,
    })
    return { success: true }
  } catch (err) {
    console.error('sendEnquiry error:', err)
    return { success: false, error: 'Failed to send. Please email us directly.' }
  }
}
