'use client'

import { defineConfig } from 'sanity'
import { structureTool } from 'sanity/structure'
import { visionTool } from '@sanity/vision'
import { schemaTypes } from '@/sanity/schemaTypes'

export default defineConfig({
  basePath: '/studio',
  name: 'maine-coon-cattery',
  title: 'Maine Coon Cattery',
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID!,
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET ?? 'production',
  plugins: [
    structureTool({
      structure: (S) =>
        S.list()
          .title('Content')
          .items([
            S.listItem()
              .title('About Page')
              .id('aboutPage')
              .child(S.document().schemaType('aboutPage').documentId('aboutPage')),
            S.listItem()
              .title('Preparation Guide')
              .id('preparationPage')
              .child(S.document().schemaType('preparationPage').documentId('preparationPage')),
            S.divider(),
            S.documentTypeListItem('cat').title('Cats'),
            S.documentTypeListItem('litter').title('Litters'),
            S.documentTypeListItem('kitten').title('Kittens'),
          ]),
    }),
    visionTool(),
  ],
  schema: {
    types: schemaTypes,
  },
})
