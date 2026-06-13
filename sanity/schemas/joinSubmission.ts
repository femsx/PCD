import { defineField, defineType } from 'sanity'

export default defineType({
  name: 'joinSubmission',
  title: 'Join Applications',
  type: 'document',
  fields: [
    defineField({
      name: 'name',
      title: 'Applicant Name',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'email',
      title: 'Applicant Email',
      type: 'string',
      validation: (Rule) => Rule.required().email(),
    }),
    defineField({
      name: 'phone',
      title: 'Phone Number',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'location',
      title: 'City & Country of Residence',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'referral',
      title: 'How they heard about PCD',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'motivation',
      title: 'Motivation / Expectations',
      type: 'text',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'joinType',
      title: 'Join Track Type',
      type: 'string',
      options: {
        list: [
          { title: 'Blueprint Series', value: 'blueprint' },
          { title: 'PCD Representative', value: 'representative' },
          { title: 'PCD 2.0 Volunteer', value: 'pcd2' },
        ],
      },
      validation: (Rule) => Rule.required(),
    }),
    // Blueprint Specific fields
    defineField({
      name: 'status',
      title: 'Current Status (Blueprint)',
      type: 'string',
    }),
    defineField({
      name: 'field',
      title: 'Career Field (Blueprint) or Skill Area (Volunteer)',
      type: 'string',
    }),
    // Representative Specific fields
    defineField({
      name: 'institution',
      title: 'University / Organization (Representative)',
      type: 'string',
    }),
    // Volunteer Specific fields
    defineField({
      name: 'portfolio',
      title: 'Portfolio / LinkedIn (Volunteer)',
      type: 'string',
    }),
    defineField({
      name: 'submittedAt',
      title: 'Submitted At',
      type: 'datetime',
      initialValue: () => new Date().toISOString(),
      validation: (Rule) => Rule.required(),
    }),
  ],
})
