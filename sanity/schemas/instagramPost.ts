import { defineField, defineType } from 'sanity'

export default defineType({
  name: 'instagramPost',
  title: 'Social Media Feed Post',
  type: 'document',
  fields: [
    defineField({
      name: 'caption',
      title: 'Caption / Excerpt',
      type: 'text',
      description: 'The description or excerpt text of the social post.',
      validation: (Rule) => Rule.required().max(400),
    }),
    defineField({
      name: 'platform',
      title: 'Platform',
      type: 'string',
      options: {
        list: [
          { title: 'Instagram', value: 'instagram' },
          { title: 'Facebook', value: 'facebook' },
        ],
        layout: 'dropdown',
      },
      initialValue: 'instagram',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'postUrl',
      title: 'Post Link / URL',
      type: 'url',
      description: 'The direct web link to this post on Instagram or Facebook.',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'image',
      title: 'Post Image Preview',
      type: 'image',
      options: {
        hotspot: true,
      },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'publishedAt',
      title: 'Publish Date',
      type: 'datetime',
      validation: (Rule) => Rule.required(),
    }),
  ],
})
