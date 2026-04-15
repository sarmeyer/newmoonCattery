import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { client } from '@/sanity/lib/client'
import { allLittersQuery } from '@/sanity/lib/queries'
import { urlFor } from '@/sanity/lib/image'

export const metadata: Metadata = { title: 'Litters' }
export const revalidate = 60

type Litter = {
  _id: string
  title: string
  slug: { current: string }
  status: string
  expectedDate?: string
  bornDate?: string
  goHomeDate?: string
  depositAmount?: number
  waitlistOpen?: boolean
  featuredImage?: unknown
  availableCount?: number
  kittenCount?: number
  dam?: { name: string; mainImage?: unknown }
  sire?: { name: string; mainImage?: unknown }
}

const STATUS_LABELS: Record<string, { label: string; color: string }> = {
  planned: { label: 'Planned', color: 'bg-stone-100 text-stone-700' },
  expecting: { label: 'Expecting', color: 'bg-blue-100 text-blue-700' },
  current: { label: 'Available Now', color: 'bg-emerald-100 text-emerald-700' },
  complete: { label: 'All Placed', color: 'bg-stone-100 text-stone-400' },
}

export default async function LittersPage() {
  const litters: Litter[] = await client.fetch(allLittersQuery).catch(() => [])

  const active = litters.filter((l) => l.status !== 'complete')
  const past = litters.filter((l) => l.status === 'complete')

  return (
    <div className="max-w-6xl mx-auto px-4 py-12">
      <h1 className="font-serif text-4xl font-semibold text-stone-900 mb-2">Litters</h1>
      <p className="text-stone-500 text-lg mb-12">
        All kittens go home at 12–16 weeks with age-appropriate vaccines, vet exam, microchip, and written health guarantee.
        A ${active[0]?.depositAmount ?? 300} deposit secures your spot.
      </p>

      {active.length > 0 && (
        <section className="mb-16">
          <h2 className="font-serif text-2xl font-semibold text-stone-800 mb-6">Current &amp; Upcoming</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {active.map((litter) => <LitterCard key={litter._id} litter={litter} />)}
          </div>
        </section>
      )}

      {past.length > 0 && (
        <section>
          <h2 className="font-serif text-2xl font-semibold text-stone-800 mb-6 text-stone-400">Past Litters</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 opacity-60">
            {past.map((litter) => <LitterCard key={litter._id} litter={litter} />)}
          </div>
        </section>
      )}

      {litters.length === 0 && (
        <div className="text-center py-24">
          <div className="text-5xl mb-4">🐱</div>
          <h2 className="font-serif text-2xl font-semibold text-stone-900 mb-2">No litters listed yet</h2>
          <p className="text-stone-500 mb-6">We&apos;re planning our next litter. Contact us to join the waitlist!</p>
          <Link href="/about" className="bg-amber-700 text-white px-6 py-3 rounded-full font-medium hover:bg-amber-800 transition-colors">
            Contact Us
          </Link>
        </div>
      )}
    </div>
  )
}

function LitterCard({ litter }: { litter: Litter }) {
  const status = STATUS_LABELS[litter.status] ?? STATUS_LABELS.planned
  const dateLabel = litter.bornDate
    ? `Born ${new Date(litter.bornDate).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}`
    : litter.expectedDate
    ? `Expected ${new Date(litter.expectedDate).toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}`
    : null

  return (
    <Link
      href={`/litters/${litter.slug.current}`}
      className="group bg-white rounded-2xl border border-stone-200 overflow-hidden hover:shadow-md transition-shadow flex flex-col"
    >
      <div className="aspect-video bg-stone-100 relative">
        {litter.featuredImage ? (
          <Image
            src={urlFor(litter.featuredImage as never).width(800).height(450).fit('crop').url()}
            alt={litter.title}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-300"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-6xl text-stone-200">🐱</div>
        )}
        <span className={`absolute top-3 left-3 text-xs font-semibold px-3 py-1 rounded-full ${status.color}`}>
          {status.label}
        </span>
      </div>

      <div className="p-6 flex-1 flex flex-col">
        <h3 className="font-serif text-xl font-semibold text-stone-900 group-hover:text-amber-700 transition-colors mb-1">
          {litter.title}
        </h3>
        {litter.dam && litter.sire && (
          <p className="text-sm text-stone-500 mb-3">{litter.dam.name} × {litter.sire.name}</p>
        )}

        <div className="space-y-1 text-sm text-stone-600 mb-4">
          {dateLabel && <div>{dateLabel}</div>}
          {litter.goHomeDate && (
            <div className="text-stone-400">
              Go-home: {new Date(litter.goHomeDate).toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
            </div>
          )}
        </div>

        <div className="mt-auto flex items-center justify-between pt-4 border-t border-stone-100">
          <span className="text-sm text-stone-500">
            {litter.status === 'current'
              ? `${litter.availableCount ?? 0} of ${litter.kittenCount ?? 0} kittens available`
              : litter.status === 'complete'
              ? `${litter.kittenCount ?? 0} kittens placed`
              : litter.waitlistOpen
              ? 'Join waitlist'
              : 'Waitlist closed'}
          </span>
          {litter.depositAmount && litter.status !== 'complete' && (
            <span className="font-semibold text-stone-800">${litter.depositAmount} deposit</span>
          )}
        </div>
      </div>
    </Link>
  )
}
