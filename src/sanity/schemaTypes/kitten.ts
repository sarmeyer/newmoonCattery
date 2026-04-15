import { defineField, defineType } from 'sanity'

export const kittenType = defineType({
  name: 'kitten',
  title: 'Kitten',
  type: 'document',
  fields: [
    defineField({
      name: 'name',
      title: 'Name / Identifier',
      type: 'string',
      description: 'Call name or litter identifier (e.g. "Blue Boy" or "Freya")',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'litter',
      title: 'Litter',
      type: 'reference',
      to: [{ type: 'litter' }],
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'sex',
      title: 'Sex',
      type: 'string',
      options: {
        list: [
          { title: 'Male', value: 'male' },
          { title: 'Female', value: 'female' },
        ],
        layout: 'radio',
      },
    }),
    defineField({
      name: 'color',
      title: 'Color / Pattern',
      type: 'string',
    }),
    defineField({
      name: 'photos',
      title: 'Photos',
      type: 'array',
      of: [{ type: 'image', options: { hotspot: true } }],
    }),
    defineField({
      name: 'status',
      title: 'Status',
      type: 'string',
      options: {
        list: [
          { title: 'Available', value: 'available' },
          { title: 'Reserved', value: 'reserved' },
          { title: 'Placed', value: 'placed' },
          { title: 'Held Back (Breeder)', value: 'held' },
        ],
      },
      initialValue: 'available',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'price',
      title: 'Price (USD)',
      type: 'number',
    }),
    defineField({
      name: 'petOrBreeder',
      title: 'Pet or Breeder/Show',
      type: 'string',
      options: {
        list: [
          { title: 'Pet (spay/neuter)', value: 'pet' },
          { title: 'Breeder / Show', value: 'breeder' },
        ],
        layout: 'radio',
      },
      initialValue: 'pet',
    }),
    defineField({
      name: 'notes',
      title: 'Notes',
      type: 'text',
      rows: 3,
    }),
  ],
  preview: {
    select: {
      title: 'name',
      subtitle: 'status',
      media: 'photos.0',
    },
  },
})
