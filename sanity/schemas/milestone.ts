import { defineField, defineType } from 'sanity'

export default defineType({
  name: 'milestone',
  title: 'Timeline Milestone',
  type: 'document',
  fields: [
    defineField({
      name: 'year',
      title: 'Year',
      type: 'string',
      description: 'e.g., 2023 or Late 2024',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'title',
      title: 'Milestone Title',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'description',
      title: 'Description',
      type: 'text',
      validation: (Rule) => Rule.required().max(250),
    }),
  ],
})
