import { defineField, defineType } from 'sanity'

export default defineType({
  name: 'teaching',
  title: 'Teaching Resource',
  type: 'document',
  groups: [
    {
      name: 'externalLinks',
      title: 'External Streaming Links',
    },
  ],
  fields: [
    defineField({
      name: 'title',
      title: 'Title',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      options: {
        source: 'title',
        maxLength: 96,
      },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'speaker',
      title: 'Speaker',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'duration',
      title: 'Duration',
      type: 'string',
      description: 'e.g., 42 mins',
    }),
    defineField({
      name: 'date',
      title: 'Publish Date',
      type: 'date',
    }),
    defineField({
      name: 'category',
      title: 'Category',
      type: 'string',
      options: {
        list: [
          { title: 'Faith & Identity', value: 'Faith & Identity' },
          { title: 'Stewardship', value: 'Stewardship' },
          { title: 'Career Alignment', value: 'Career Alignment' },
          { title: 'Leadership', value: 'Leadership' },
        ],
      },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'description',
      title: 'Description',
      type: 'text',
    }),
    defineField({
      name: 'image',
      title: 'Cover Image',
      type: 'image',
      options: {
        hotspot: true,
      },
    }),
    defineField({
      name: 'studySheet',
      title: 'Study Sheet (PDF)',
      type: 'file',
    }),
    defineField({
      name: 'spotifyUrl',
      title: 'Spotify URL',
      type: 'string',
      description: 'Direct Spotify link for this teaching',
      group: 'externalLinks',
    }),
    defineField({
      name: 'youtubeUrl',
      title: 'YouTube URL',
      type: 'string',
      description: 'Direct YouTube video link for this teaching',
      group: 'externalLinks',
    }),
  ],
})
