/**
 * Seeds sample cats, litters, and kittens into the configured Sanity dataset.
 *
 * Run from the project root (requires Sanity CLI login for write access):
 *
 *   npx sanity exec scripts/seed-sample-data.mjs --with-user-token
 *
 * Ensure NEXT_PUBLIC_SANITY_PROJECT_ID and NEXT_PUBLIC_SANITY_DATASET are set
 * (e.g. via .env.local) so sanity.cli.ts resolves the correct project.
 */
import { getCliClient } from 'sanity/cli'

const client = getCliClient({ apiVersion: '2024-01-01' })

const cats = [
  {
    _id: 'seed-cat-freya',
    _type: 'cat',
    name: 'Freya',
    slug: { _type: 'slug', current: 'freya' },
    role: 'queen',
    color: 'Brown Classic Tabby',
    birthDate: '2021-04-12',
    personality: 'Confident, affectionate, and very people-oriented.',
    retired: false,
  },
  {
    _id: 'seed-cat-luna',
    _type: 'cat',
    name: 'Luna',
    slug: { _type: 'slug', current: 'luna' },
    role: 'queen',
    color: 'Black Smoke',
    birthDate: '2022-01-08',
    personality: 'Gentle and observant; loves calm households.',
    retired: false,
  },
  {
    _id: 'seed-cat-thor',
    _type: 'cat',
    name: 'Thor',
    slug: { _type: 'slug', current: 'thor' },
    role: 'sire',
    color: 'Blue Classic Tabby',
    birthDate: '2020-11-03',
    personality: 'Playful goofball with a big voice and a soft heart.',
    retired: false,
  },
]

const litters = [
  {
    _id: 'seed-litter-spring-meadow',
    _type: 'litter',
    title: 'Spring Meadow Litter',
    slug: { _type: 'slug', current: 'spring-meadow' },
    status: 'current',
    dam: { _type: 'reference', _ref: 'seed-cat-freya' },
    sire: { _type: 'reference', _ref: 'seed-cat-thor' },
    bornDate: '2026-02-14',
    goHomeDate: '2026-06-01',
    depositAmount: 300,
    waitlistOpen: true,
  },
  {
    _id: 'seed-litter-harvest-moon',
    _type: 'litter',
    title: 'Harvest Moon Litter',
    slug: { _type: 'slug', current: 'harvest-moon' },
    status: 'current',
    dam: { _type: 'reference', _ref: 'seed-cat-luna' },
    sire: { _type: 'reference', _ref: 'seed-cat-thor' },
    bornDate: '2026-03-02',
    goHomeDate: '2026-06-15',
    depositAmount: 300,
    waitlistOpen: true,
  },
]

const kittens = [
  {
    _id: 'seed-kitten-spring-ash',
    _type: 'kitten',
    name: 'Ash',
    litter: { _type: 'reference', _ref: 'seed-litter-spring-meadow' },
    sex: 'male',
    color: 'Blue Smoke',
    status: 'available',
    price: 2400,
    petOrBreeder: 'pet',
    notes: 'Sample kitten for layout and reserve flow testing.',
  },
  {
    _id: 'seed-kitten-spring-clover',
    _type: 'kitten',
    name: 'Clover',
    litter: { _type: 'reference', _ref: 'seed-litter-spring-meadow' },
    sex: 'female',
    color: 'Brown Classic Tabby',
    status: 'reserved',
    price: 2400,
    petOrBreeder: 'pet',
  },
  {
    _id: 'seed-kitten-spring-bear',
    _type: 'kitten',
    name: 'Bear',
    litter: { _type: 'reference', _ref: 'seed-litter-spring-meadow' },
    sex: 'male',
    color: 'Black Smoke',
    status: 'available',
    price: 2400,
    petOrBreeder: 'pet',
  },
  {
    _id: 'seed-kitten-spring-willow',
    _type: 'kitten',
    name: 'Willow',
    litter: { _type: 'reference', _ref: 'seed-litter-spring-meadow' },
    sex: 'female',
    color: 'Tortie Smoke',
    status: 'available',
    price: 2600,
    petOrBreeder: 'pet',
  },
  {
    _id: 'seed-kitten-harvest-hazel',
    _type: 'kitten',
    name: 'Hazel',
    litter: { _type: 'reference', _ref: 'seed-litter-harvest-moon' },
    sex: 'female',
    color: 'Blue Tortie',
    status: 'available',
    price: 2400,
    petOrBreeder: 'pet',
  },
  {
    _id: 'seed-kitten-harvest-oak',
    _type: 'kitten',
    name: 'Oak',
    litter: { _type: 'reference', _ref: 'seed-litter-harvest-moon' },
    sex: 'male',
    color: 'Black Classic Tabby',
    status: 'placed',
    price: 2400,
    petOrBreeder: 'pet',
  },
  {
    _id: 'seed-kitten-harvest-ivy',
    _type: 'kitten',
    name: 'Ivy',
    litter: { _type: 'reference', _ref: 'seed-litter-harvest-moon' },
    sex: 'female',
    color: 'Silver Patched Tabby',
    status: 'available',
    price: 2500,
    petOrBreeder: 'pet',
  },
  {
    _id: 'seed-kitten-harvest-rowan',
    _type: 'kitten',
    name: 'Rowan',
    litter: { _type: 'reference', _ref: 'seed-litter-harvest-moon' },
    sex: 'male',
    color: 'Blue Classic Tabby',
    status: 'held',
    price: 0,
    petOrBreeder: 'breeder',
    notes: 'Held back as a potential sire; not offered as a pet.',
  },
]

async function main() {
  const tx = client.transaction()
  for (const doc of cats) {
    tx.createOrReplace(doc)
  }
  for (const doc of litters) {
    tx.createOrReplace(doc)
  }
  for (const doc of kittens) {
    tx.createOrReplace(doc)
  }
  await tx.commit()
  console.log(
    `Seeded ${cats.length} cats, ${litters.length} litters, ${kittens.length} kittens (fixed _id prefix: seed-).`,
  )
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
