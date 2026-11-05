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
      description: 'Enter your primary business WhatsApp phone number (e.g. 2348030000000) without "+" or spaces.',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'introVideoUrl',
      title: 'Intro Video URL (YouTube)',
      type: 'url',
      description: 'YouTube link for the "Watch: What is PCD?" section on the homepage. Leave empty to show a "coming soon" state.',
    }),
  ],
})
