import Link from 'next/link'
import Image from 'next/image'
import { client } from '@/sanity/lib/client'
import { activeLittersQuery, allCatsQuery } from '@/sanity/lib/queries'
import { urlFor } from '@/sanity/lib/image'

export const revalidate = 60

type LitterCardData = {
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
  dam?: { name: string }
  sire?: { name: string }
}

type CatPreviewData = {
  _id: string
  name: string
  slug: { current: string }
  role: string
  color?: string
  mainImage?: unknown
}

const STATUS_LABELS: Record<string, { label: string; color: string }> = {
  planned: { label: 'Planned', color: 'bg-stone-100 text-stone-700' },
  expecting: { label: 'Expecting', color: 'bg-blue-100 text-blue-700' },
  current: { label: 'Available', color: 'bg-emerald-100 text-emerald-700' },
  complete: { label: 'All Placed', color: 'bg-stone-100 text-stone-500' },
}

function LitterCard({ litter }: { litter: LitterCardData }) {
  const status = STATUS_LABELS[litter.status] ?? STATUS_LABELS.planned
  const dateLabel = litter.bornDate
    ? `Born ${new Date(litter.bornDate).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}`
    : litter.expectedDate
    ? `Expected ${new Date(litter.expectedDate).toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}`
    : null

  return (
    <Link
      href={`/litters/${litter.slug.current}`}
      className="group bg-white rounded-2xl border border-stone-200 overflow-hidden hover:shadow-md transition-shadow"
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
          <div className="w-full h-full flex items-center justify-center text-5xl text-stone-200">🐱</div>
        )}
        <span className={`absolute top-3 left-3 text-xs font-semibold px-3 py-1 rounded-full ${status.color}`}>
          {status.label}
        </span>
      </div>
      <div className="p-5">
        <h3 className="font-serif text-xl font-semibold text-stone-900 group-hover:text-amber-700 transition-colors mb-1">
          {litter.title}
        </h3>
        {litter.dam && litter.sire && (
          <p className="text-xs text-stone-500 mb-2">{litter.dam.name} × {litter.sire.name}</p>
        )}
        {dateLabel && <p className="text-sm text-stone-600 mb-3">{dateLabel}</p>}
        <div className="flex items-center justify-between text-sm">
          <span className="text-stone-500">
            {litter.status === 'current'
              ? `${litter.availableCount ?? 0} of ${litter.kittenCount ?? 0} available`
              : litter.waitlistOpen
              ? 'Waitlist open'
              : 'Waitlist closed'}
          </span>
          {litter.depositAmount && (
            <span className="font-medium text-stone-700">${litter.depositAmount} deposit</span>
          )}
        </div>
      </div>
    </Link>
  )
}

export default async function HomePage() {
  const [litters, cats] = await Promise.all([
    client.fetch(activeLittersQuery).catch(() => []),
    client.fetch(allCatsQuery).catch(() => []),
  ])

  const currentLitters = (litters as LitterCardData[]).filter((l) => l.status === 'current' || l.status === 'expecting')
  const upcomingLitters = (litters as LitterCardData[]).filter((l) => l.status === 'planned')

  return (
    <>
      {/* Hero */}
      <section className="relative bg-stone-900 text-white overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-stone-800 to-stone-950 opacity-90" />
        <div className="relative max-w-6xl mx-auto px-4 py-24 md:py-36 text-center">
          <p className="text-amber-400 text-sm font-medium tracking-widest uppercase mb-4">TICA Registered</p>
          <h1 className="font-serif text-4xl md:text-6xl font-semibold leading-tight mb-6">
            Maine Coon Kittens<br />Raised With Love
          </h1>
          <p className="text-stone-300 text-lg md:text-xl max-w-2xl mx-auto mb-10">
            Health-tested parents. Outstanding temperaments. Each kitten raised underfoot in our home,
            ready to be your next giant best friend.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/litters"
              className="bg-amber-600 hover:bg-amber-700 text-white font-semibold px-8 py-3 rounded-full transition-colors"
            >
              See Available Kittens
            </Link>
            <Link
              href="/cats"
              className="bg-white/10 hover:bg-white/20 text-white font-semibold px-8 py-3 rounded-full transition-colors border border-white/20"
            >
              Meet Our Cats
            </Link>
          </div>
        </div>
      </section>

      {/* Trust badges */}
      <section className="bg-amber-50 border-y border-amber-100">
        <div className="max-w-6xl mx-auto px-4 py-6 grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
          {[
            { icon: '🏆', label: 'TICA Registered' },
            { icon: '🩺', label: 'Health Tested Parents' },
            { icon: '🏠', label: 'Home Raised' },
            { icon: '📋', label: 'Written Contract' },
          ].map(({ icon, label }) => (
            <div key={label} className="flex flex-col items-center gap-1">
              <span className="text-2xl">{icon}</span>
              <span className="text-xs font-medium text-stone-700 uppercase tracking-wide">{label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Current / expecting litters */}
      {currentLitters.length > 0 && (
        <section className="max-w-6xl mx-auto px-4 py-16">
          <h2 className="font-serif text-3xl font-semibold text-stone-900 mb-2">Current Litters</h2>
          <p className="text-stone-500 mb-8">Kittens available now or arriving soon.</p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {currentLitters.map((litter) => (
              <LitterCard key={litter._id} litter={litter} />
            ))}
          </div>
        </section>
      )}

      {/* Upcoming litters */}
      {upcomingLitters.length > 0 && (
        <section className="max-w-6xl mx-auto px-4 pb-16">
          <h2 className="font-serif text-3xl font-semibold text-stone-900 mb-2">Upcoming Litters</h2>
          <p className="text-stone-500 mb-8">Planning ahead? Join the waitlist.</p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {upcomingLitters.map((litter) => (
              <LitterCard key={litter._id} litter={litter} />
            ))}
          </div>
        </section>
      )}

      {/* No litters placeholder */}
      {litters.length === 0 && (
        <section className="max-w-6xl mx-auto px-4 py-16 text-center">
          <div className="bg-white rounded-2xl border border-stone-200 p-12">
            <div className="text-5xl mb-4">🐱</div>
            <h2 className="font-serif text-2xl font-semibold text-stone-900 mb-2">No litters listed yet</h2>
            <p className="text-stone-500 mb-6">Check back soon or contact us to join our waitlist.</p>
            <Link href="/about" className="text-amber-700 font-medium hover:underline">Contact Us →</Link>
          </div>
        </section>
      )}

      {/* Our cats preview */}
      {(cats as CatPreviewData[]).length > 0 && (
        <section className="bg-white border-t border-stone-100 py-16">
          <div className="max-w-6xl mx-auto px-4">
            <div className="flex items-end justify-between mb-8">
              <div>
                <h2 className="font-serif text-3xl font-semibold text-stone-900 mb-1">Our Breeding Cats</h2>
                <p className="text-stone-500">Health-tested, TICA-registered Maine Coons.</p>
              </div>
              <Link href="/cats" className="text-amber-700 font-medium hover:underline text-sm hidden sm:block">
                View all →
              </Link>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {(cats as CatPreviewData[]).slice(0, 4).map((cat) => (
                <Link key={cat._id} href={`/cats/${cat.slug.current}`} className="group">
                  <div className="aspect-square rounded-2xl overflow-hidden bg-stone-100 mb-2">
                    {cat.mainImage ? (
                      <Image
                        src={urlFor(cat.mainImage as never).width(400).height(400).fit('crop').url()}
                        alt={cat.name}
                        width={400}
                        height={400}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-4xl text-stone-300">🐱</div>
                    )}
                  </div>
                  <div className="font-serif font-semibold text-stone-900 group-hover:text-amber-700 transition-colors">{cat.name}</div>
                  <div className="text-xs text-stone-500 capitalize">{cat.role === 'queen' ? 'Queen' : 'Sire'}{cat.color ? ` · ${cat.color}` : ''}</div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Why us */}
      <section className="max-w-6xl mx-auto px-4 py-16">
        <h2 className="font-serif text-3xl font-semibold text-center text-stone-900 mb-12">Why Our Cattery?</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              icon: '🧬',
              title: 'Rigorous Health Testing',
              body: "Every breeding cat is tested for HCM (echo + DNA), SMA, PRA-b, and FIV/FeLV. Results are shared openly on each cat's page.",
            },
            {
              icon: '🏡',
              title: 'Home Raised',
              body: 'Our kittens grow up in our living room — surrounded by kids, dogs, and everyday household sounds. They arrive ready for family life.',
            },
            {
              icon: '💌',
              title: 'Lifelong Support',
              body: "We're here for every question, long after your kitten goes home. Our families are part of our community forever.",
            },
          ].map(({ icon, title, body }) => (
            <div key={title} className="text-center">
              <div className="text-4xl mb-4">{icon}</div>
              <h3 className="font-serif text-xl font-semibold text-stone-900 mb-2">{title}</h3>
              <p className="text-stone-600 text-sm leading-relaxed">{body}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  )
}
