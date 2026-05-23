import { defineField, defineType } from 'sanity'

export default defineType({
  name: 'siteSettings',
  title: 'Global Settings',
  type: 'document',
  fields: [
    defineField({
      name: 'whatsappNumber',
      title: 'WhatsApp Number',
      type: 'string',
      description: '[REPLACE WITH REAL WHATSAPP NUMBER] Enter your primary business WhatsApp phone number (e.g. 2348030000000) without "+" or spaces.',
      validation: (Rule) => Rule.required(),
    }),
  ],
})
