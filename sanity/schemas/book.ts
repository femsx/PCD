import { defineField, defineType } from 'sanity'

export default defineType({
  name: 'book',
  title: 'Recommended Book',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Book Title',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'subtitle',
      title: 'Subtitle / Tagline',
      type: 'string',
    }),
    defineField({
      name: 'author',
      title: 'Author',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'category',
      title: 'Category',
      type: 'string',
      options: {
        list: [
          { title: 'Vocational Identity', value: 'Vocational Identity' },
          { title: 'Marketplace Theology', value: 'Marketplace Theology' },
          { title: 'Spiritual Growth', value: 'Spiritual Growth' },
        ],
      },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'coverImage',
      title: 'Cover Image',
      type: 'image',
      options: {
        hotspot: true,
      },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'description',
      title: 'Description',
      type: 'array',
      of: [{ type: 'block' }],
      description: 'Detailed book synopsis and recommendation reviews (Rich Text)',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'purchaseUrl',
      title: 'Purchase URL',
      type: 'string',
      description: 'External store link, e.g., Amazon storefront',
    }),
    defineField({
      name: 'workbookUrl',
      title: 'Workbook URL',
      type: 'string',
      description: 'Link to the downloadable study workbook PDF resource',
    }),
  ],
})
