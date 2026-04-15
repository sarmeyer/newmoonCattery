import { defineField, defineType } from 'sanity'

export const aboutPageType = defineType({
  name: 'aboutPage',
  title: 'About Page',
  type: 'document',
  fields: [
    defineField({
      name: 'heading',
      title: 'Heading',
      type: 'string',
      initialValue: 'About Our Cattery',
    }),
    defineField({
      name: 'photo',
      title: 'Photo',
      type: 'image',
      options: { hotspot: true },
    }),
    defineField({
      name: 'body',
      title: 'Body',
      type: 'array',
      of: [{ type: 'block' }],
    }),
    defineField({
      name: 'breedingPhilosophy',
      title: 'Breeding Philosophy',
      type: 'array',
      of: [{ type: 'block' }],
    }),
    defineField({
      name: 'memberships',
      title: 'Memberships & Affiliations',
      type: 'array',
      of: [{ type: 'string' }],
      description: 'e.g. TICA, CFA, Maine Coon Breeders and Fanciers Association',
    }),
    defineField({
      name: 'contactEmail',
      title: 'Contact Email',
      type: 'string',
    }),
    defineField({
      name: 'contactPhone',
      title: 'Contact Phone',
      type: 'string',
    }),
    defineField({
      name: 'location',
      title: 'Location (City, State)',
      type: 'string',
    }),
    defineField({
      name: 'waitlistInfo',
      title: 'Waitlist Information',
      type: 'array',
      of: [{ type: 'block' }],
      description: 'Explain how the waitlist and adoption process works',
    }),
    defineField({
      name: 'contractHighlights',
      title: 'Contract Highlights',
      type: 'array',
      of: [
        {
          type: 'object',
          name: 'contractItem',
          fields: [
            defineField({ name: 'title', type: 'string', title: 'Title' }),
            defineField({ name: 'description', type: 'text', title: 'Description' }),
          ],
        },
      ],
    }),
  ],
})
