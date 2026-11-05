import { defineField, defineType } from 'sanity'

export default defineType({
  name: 'pcdEvent',
  title: 'PCD Event Configuration',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Event Title',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'eventFlyer',
      title: 'Event Flyer Image',
      type: 'image',
      options: {
        hotspot: true,
      },
    }),
    defineField({
      name: 'phase1Status',
      title: 'Phase 1: Secondary Students Status',
      type: 'string',
      options: {
        list: [
          { title: 'Active (Registration Open)', value: 'active' },
          { title: 'Locked (Coming Soon)', value: 'locked' },
        ],
        layout: 'radio',
      },
      initialValue: 'active',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'phase2Status',
      title: 'Phase 2: Youth & Young Adults Status',
      type: 'string',
      options: {
        list: [
          { title: 'Active (Registration Open)', value: 'active' },
          { title: 'Locked (Coming Soon)', value: 'locked' },
        ],
        layout: 'radio',
      },
      initialValue: 'locked',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'registrationDeadline',
      title: 'Registration Deadline',
      type: 'datetime',
      description: 'The date and time after which the registration form will automatically disable and show "Registration Closed".',
    }),
    defineField({
      name: 'phase2Flyer',
      title: 'Phase 2 Flyer Image',
      type: 'image',
      description: 'Flyer shown on the Phase 2 (Youth & Young Adults) card on /pcd2.',
      options: {
        hotspot: true,
      },
    }),
    defineField({
      name: 'flashbackImages',
      title: 'Flashback Gallery Collections (PCD 1.0 Moments)',
      type: 'array',
      description: 'Select up to 3 gallery collections from the Media Gallery to preview on the landing page. Each collection\'s cover image and title are shown.',
      of: [
        {
          type: 'reference',
          to: [{ type: 'galleryCollection' }],
        },
      ],
      validation: (Rule) => Rule.max(3),
    }),
  ],
})
