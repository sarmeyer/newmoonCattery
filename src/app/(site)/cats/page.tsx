import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { client } from '@/sanity/lib/client'
import { allCatsQuery } from '@/sanity/lib/queries'
import { urlFor } from '@/sanity/lib/image'
import HealthClearanceBadge from '@/components/HealthClearanceBadge'

export const metadata: Metadata = { title: 'Our Cats' }
export const revalidate = 60

type ClearanceSummary = { test: string; result: string }
type Cat = {
  _id: string
  name: string
  slug: { current: string }
  role: string
  color?: string
  personality?: string
  mainImage?: unknown
  clearanceSummary?: ClearanceSummary[]
}

export default async function CatsPage() {
  const cats: Cat[] = await client.fetch(allCatsQuery).catch(() => [])
  const queens = cats.filter((c) => c.role === 'queen')
  const sires = cats.filter((c) => c.role === 'sire')

  return (
    <div className="max-w-6xl mx-auto px-4 py-12">
      <h1 className="font-serif text-4xl font-semibold text-stone-900 mb-2">Our Breeding Cats</h1>
      <p className="text-stone-500 mb-12 text-lg">
        Every cat in our program is health-tested, TICA-registered, and chosen for outstanding type and temperament.
      </p>

      {queens.length > 0 && (
        <section className="mb-16">
          <h2 className="font-serif text-2xl font-semibold text-stone-800 mb-6 pb-2 border-b border-stone-200">Queens</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {queens.map((cat) => <CatCard key={cat._id} cat={cat} />)}
          </div>
        </section>
      )}

      {sires.length > 0 && (
        <section>
          <h2 className="font-serif text-2xl font-semibold text-stone-800 mb-6 pb-2 border-b border-stone-200">Sires</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {sires.map((cat) => <CatCard key={cat._id} cat={cat} />)}
          </div>
        </section>
      )}

      {cats.length === 0 && (
        <div className="text-center py-24 text-stone-400">
          <div className="text-5xl mb-4">🐱</div>
          <p className="text-lg">No cats added yet. Check back soon!</p>
        </div>
      )}
    </div>
  )
}

function CatCard({ cat }: { cat: Cat }) {
  return (
    <Link
      href={`/cats/${cat.slug.current}`}
      className="group bg-white rounded-2xl border border-stone-200 overflow-hidden hover:shadow-md transition-shadow"
    >
      <div className="aspect-square bg-stone-100 relative">
        {cat.mainImage ? (
          <Image
            src={urlFor(cat.mainImage as never).width(600).height(600).fit('crop').url()}
            alt={cat.name}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-300"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-5xl text-stone-200">🐱</div>
        )}
      </div>
      <div className="p-5">
        <div className="flex items-start justify-between mb-1">
          <h3 className="font-serif text-xl font-semibold text-stone-900 group-hover:text-amber-700 transition-colors">
            {cat.name}
          </h3>
          <span className="text-xs bg-stone-100 text-stone-600 px-2 py-0.5 rounded-full capitalize ml-2 mt-0.5">
            {cat.role === 'queen' ? 'Queen' : 'Sire'}
          </span>
        </div>
        {cat.color && <p className="text-sm text-stone-500 mb-3">{cat.color}</p>}
        {cat.personality && <p className="text-sm text-stone-600 mb-3 line-clamp-2">{cat.personality}</p>}
        {cat.clearanceSummary && cat.clearanceSummary.length > 0 && (
          <div className="flex flex-wrap gap-1.5 mt-3">
            {cat.clearanceSummary.slice(0, 4).map((c) => (
              <HealthClearanceBadge key={c.test} test={c.test} result={c.result} compact />
            ))}
          </div>
        )}
      </div>
    </Link>
  )
}
