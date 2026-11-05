import { defineField, defineType } from 'sanity'

export default defineType({
  name: 'registration',
  title: 'PCD 2.0 Registrations',
  type: 'document',
  fields: [
    defineField({
      name: 'schoolName',
      title: 'School Name',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'schoolAddress',
      title: 'School Address / Location',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'coordinatorName',
      title: 'Contact Person / Coordinator Name',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'coordinatorEmail',
      title: 'Coordinator Email Address',
      type: 'string',
      validation: (Rule) => Rule.required().email(),
    }),
    defineField({
      name: 'coordinatorPhone',
      title: 'Coordinator Phone Number',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'numberOfStudents',
      title: 'Number of Students (Prefects)',
      type: 'number',
      validation: (Rule) => Rule.required().min(1),
    }),
    defineField({
      name: 'supervisorOption',
      title: 'Supervisor Option',
      type: 'string',
      options: {
        list: [
          { title: 'School will bring a supervisor', value: 'school_supervisor' },
          { title: 'Request a trusted delegate from our team', value: 'team_delegate' },
        ],
        layout: 'radio',
      },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'specialRequirements',
      title: 'Special Requirements / Notes',
      type: 'text',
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
