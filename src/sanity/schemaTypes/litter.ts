import { defineField, defineType } from 'sanity'

export const litterType = defineType({
  name: 'litter',
  title: 'Litter',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Litter Title',
      type: 'string',
      description: 'e.g. "Spring 2025 Litter" or "Freya × Thor"',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      options: { source: 'title' },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'status',
      title: 'Status',
      type: 'string',
      options: {
        list: [
          { title: 'Planned', value: 'planned' },
          { title: 'Expecting', value: 'expecting' },
          { title: 'Born – Kittens Available', value: 'current' },
          { title: 'All Placed', value: 'complete' },
        ],
      },
      initialValue: 'planned',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'dam',
      title: 'Dam (Mother)',
      type: 'reference',
      to: [{ type: 'cat' }],
    }),
    defineField({
      name: 'sire',
      title: 'Sire (Father)',
      type: 'reference',
      to: [{ type: 'cat' }],
    }),
    defineField({
      name: 'expectedDate',
      title: 'Expected / Due Date',
      type: 'date',
    }),
    defineField({
      name: 'bornDate',
      title: 'Date Born',
      type: 'date',
    }),
    defineField({
      name: 'goHomeDate',
      title: 'Estimated Go-Home Date',
      type: 'date',
      description: 'Maine Coon kittens typically go home at 12–16 weeks',
    }),
    defineField({
      name: 'depositAmount',
      title: 'Deposit Amount (USD)',
      type: 'number',
      initialValue: 300,
    }),
    defineField({
      name: 'featuredImage',
      title: 'Featured Image',
      type: 'image',
      options: { hotspot: true },
    }),
    defineField({
      name: 'description',
      title: 'Description',
      type: 'array',
      of: [{ type: 'block' }],
      description: 'Notes about this litter — expected colors, temperament, etc.',
    }),
    defineField({
      name: 'waitlistOpen',
      title: 'Waitlist Open',
      type: 'boolean',
      initialValue: true,
    }),
  ],
  preview: {
    select: {
      title: 'title',
      subtitle: 'status',
      media: 'featuredImage',
    },
    prepare({ title, subtitle, media }) {
      const statusLabels: Record<string, string> = {
        planned: 'Planned',
        expecting: 'Expecting',
        current: 'Born – Available',
        complete: 'All Placed',
      }
      return { title, subtitle: statusLabels[subtitle] ?? subtitle, media }
    },
  },
})
