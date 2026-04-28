import type { GlobalConfig } from 'payload'
import { authenticated } from '../access/authenticated'

export const SiteSettings: GlobalConfig = {
  slug: 'site-settings',
  admin: {
    group: 'Settings',
  },
  access: {
    read: () => true,
    update: authenticated,
  },
  fields: [
    {
      name: 'heroHeadline',
      type: 'text',
    },
    {
      name: 'heroSubline',
      type: 'text',
    },
    {
      name: 'heroCTAPrimary',
      type: 'text',
    },
    {
      name: 'heroCTASecondary',
      type: 'text',
    },
    {
      name: 'team',
      type: 'array',
      fields: [
        { name: 'name', type: 'text' },
        { name: 'role', type: 'text' },
        { name: 'bio', type: 'textarea' },
        { name: 'photo', type: 'upload', relationTo: 'media' as const },
      ],
    },
    {
      name: 'accreditations',
      type: 'array',
      fields: [
        { name: 'name', type: 'text' },
      ],
    },
    {
      name: 'partners',
      type: 'array',
      fields: [
        { name: 'category', type: 'text' },
        {
          name: 'items',
          type: 'array',
          fields: [{ name: 'name', type: 'text' }],
        },
      ],
    },
    {
      name: 'testimonials',
      type: 'array',
      fields: [
        { name: 'quote', type: 'textarea' },
        { name: 'name', type: 'text' },
        { name: 'role', type: 'text' },
      ],
    },
    {
      name: 'roles',
      type: 'array',
      admin: { description: 'Open job roles listed on the Careers page' },
      fields: [
        { name: 'slug', type: 'text', required: true },
        { name: 'title', type: 'text' },
        { name: 'discipline', type: 'text' },
        { name: 'location', type: 'text' },
        { name: 'type', type: 'text', admin: { description: 'e.g. Full-time, Contract' } },
      ],
    },
    {
      name: 'careersEmail',
      type: 'email',
    },
    {
      name: 'officeAddress',
      type: 'textarea',
    },
    {
      name: 'contactEmail',
      type: 'email',
    },
    {
      name: 'contactPhone',
      type: 'text',
    },
    {
      name: 'companiesHouseNumber',
      type: 'text',
    },
    {
      name: 'socialLinkedIn',
      type: 'text',
    },
  ],
}
