import { defineField, defineType } from 'sanity'

export const preparationPageType = defineType({
  name: 'preparationPage',
  title: 'Preparation Guide',
  type: 'document',
  fields: [
    defineField({
      name: 'heading',
      title: 'Heading',
      type: 'string',
      initialValue: 'Preparing for Your Maine Coon',
    }),
    defineField({
      name: 'intro',
      title: 'Introduction',
      type: 'array',
      of: [{ type: 'block' }],
    }),
    defineField({
      name: 'sections',
      title: 'Sections',
      type: 'array',
      of: [
        {
          type: 'object',
          name: 'section',
          fields: [
            defineField({
              name: 'title',
              title: 'Section Title',
              type: 'string',
              validation: (Rule) => Rule.required(),
            }),
            defineField({
              name: 'icon',
              title: 'Icon (emoji)',
              type: 'string',
              description: 'Optional emoji icon, e.g. 🏠 🩺 🍗',
            }),
            defineField({
              name: 'body',
              title: 'Body',
              type: 'array',
              of: [{ type: 'block' }],
            }),
            defineField({
              name: 'checklist',
              title: 'Checklist Items',
              type: 'array',
              of: [{ type: 'string' }],
              description: 'Optional quick-reference list',
            }),
          ],
          preview: {
            select: { title: 'title', subtitle: 'icon' },
          },
        },
      ],
    }),
    defineField({
      name: 'recommendedProducts',
      title: 'Recommended Products',
      type: 'array',
      of: [
        {
          type: 'object',
          name: 'product',
          fields: [
            defineField({ name: 'name', title: 'Product Name', type: 'string' }),
            defineField({ name: 'description', title: 'Description', type: 'text', rows: 2 }),
            defineField({ name: 'url', title: 'Link (optional)', type: 'url' }),
          ],
        },
      ],
    }),
    defineField({
      name: 'vetTips',
      title: 'Finding a Vet',
      type: 'array',
      of: [{ type: 'block' }],
    }),
  ],
})
