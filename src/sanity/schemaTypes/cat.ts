import { defineField, defineType } from 'sanity'

export const catType = defineType({
  name: 'cat',
  title: 'Cat',
  type: 'document',
  fields: [
    defineField({
      name: 'name',
      title: 'Name',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      options: { source: 'name' },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'role',
      title: 'Role',
      type: 'string',
      options: {
        list: [
          { title: 'Queen (Female)', value: 'queen' },
          { title: 'Sire (Male)', value: 'sire' },
        ],
        layout: 'radio',
      },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'mainImage',
      title: 'Main Photo',
      type: 'image',
      options: { hotspot: true },
    }),
    defineField({
      name: 'gallery',
      title: 'Photo Gallery',
      type: 'array',
      of: [{ type: 'image', options: { hotspot: true } }],
    }),
    defineField({
      name: 'color',
      title: 'Color / Pattern',
      type: 'string',
      description: 'e.g. Brown Classic Tabby, Black Smoke, Blue Solid',
    }),
    defineField({
      name: 'birthDate',
      title: 'Date of Birth',
      type: 'date',
    }),
    defineField({
      name: 'registrations',
      title: 'Registrations',
      type: 'array',
      of: [{ type: 'string' }],
      description: 'e.g. TICA, CFA registration numbers',
    }),
    defineField({
      name: 'bio',
      title: 'Bio',
      type: 'array',
      of: [{ type: 'block' }],
    }),
    defineField({
      name: 'personality',
      title: 'Personality',
      type: 'string',
      description: 'Short personality summary shown on cards',
    }),
    defineField({
      name: 'healthClearances',
      title: 'Health Clearances',
      type: 'array',
      of: [
        {
          type: 'object',
          name: 'healthClearance',
          title: 'Health Clearance',
          fields: [
            defineField({
              name: 'test',
              title: 'Test',
              type: 'string',
              options: {
                list: [
                  { title: 'HCM Echo (Cardiac Ultrasound)', value: 'hcm_echo' },
                  { title: 'HCM DNA (MyBPC3 Mutation)', value: 'hcm_dna' },
                  { title: 'SMA DNA (Spinal Muscular Atrophy)', value: 'sma_dna' },
                  { title: 'PRA-b DNA (Progressive Retinal Atrophy)', value: 'pra_dna' },
                  { title: 'PKD DNA (Polycystic Kidney Disease)', value: 'pkd_dna' },
                  { title: 'FIV/FeLV', value: 'fiv_felv' },
                ],
              },
              validation: (Rule) => Rule.required(),
            }),
            defineField({
              name: 'result',
              title: 'Result',
              type: 'string',
              options: {
                list: [
                  { title: 'Clear / Negative', value: 'clear' },
                  { title: 'Carrier', value: 'carrier' },
                  { title: 'Affected', value: 'affected' },
                  { title: 'Normal (Echo)', value: 'normal' },
                  { title: 'Equivocal (Echo)', value: 'equivocal' },
                ],
              },
              validation: (Rule) => Rule.required(),
            }),
            defineField({
              name: 'date',
              title: 'Date Tested',
              type: 'date',
            }),
            defineField({
              name: 'lab',
              title: 'Lab / Certifying Body',
              type: 'string',
              description: 'e.g. UC Davis, Langford Vets, Board-certified cardiologist',
            }),
            defineField({
              name: 'certificate',
              title: 'Certificate / Document',
              type: 'file',
            }),
          ],
        },
      ],
    }),
    defineField({
      name: 'retired',
      title: 'Retired',
      type: 'boolean',
      initialValue: false,
    }),
  ],
  preview: {
    select: {
      title: 'name',
      subtitle: 'role',
      media: 'mainImage',
    },
    prepare({ title, subtitle, media }) {
      return {
        title,
        subtitle: subtitle === 'queen' ? 'Queen' : subtitle === 'sire' ? 'Sire' : '',
        media,
      }
    },
  },
})
