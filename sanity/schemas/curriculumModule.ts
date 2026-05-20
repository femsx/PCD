import { defineField, defineType } from 'sanity'

export default defineType({
  name: 'curriculumModule',
  title: 'Curriculum Module',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Module Title',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'description',
      title: 'Short Description',
      type: 'text',
      validation: (Rule) => Rule.required().max(250),
    }),
    defineField({
      name: 'outcomes',
      title: 'Key Outcomes / What Participants Gain',
      type: 'array',
      of: [{ type: 'string' }],
      validation: (Rule) => Rule.required().min(3).max(3),
      description: 'Provide exactly 3 key outcomes or bullet points.',
    }),
  ],
})
