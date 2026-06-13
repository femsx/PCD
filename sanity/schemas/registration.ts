import { defineField, defineType } from 'sanity'

export default defineType({
  name: 'registration',
  title: 'PCD 2.0 Registrations',
  type: 'document',
  fields: [
    defineField({
      name: 'fullName',
      title: 'Student Full Name',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'schoolName',
      title: 'School Name',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'studentClass',
      title: 'Current Class',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'email',
      title: 'Parent / Guardian Email',
      type: 'string',
      validation: (Rule) => Rule.required().email(),
    }),
    defineField({
      name: 'phone',
      title: 'Parent / Guardian Phone',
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
      name: 'cohort',
      title: 'Cohort Track',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'registeredAt',
      title: 'Registered At',
      type: 'datetime',
      initialValue: () => new Date().toISOString(),
      validation: (Rule) => Rule.required(),
    }),
  ],
})
