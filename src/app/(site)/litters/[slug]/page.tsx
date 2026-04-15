import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { client } from '@/sanity/lib/client'
import { litterBySlugQuery, allLittersQuery } from '@/sanity/lib/queries'
import { urlFor } from '@/sanity/lib/image'
import PortableText from '@/components/PortableText'
import HealthClearanceBadge from '@/components/HealthClearanceBadge'

export const revalidate = 60

type HealthClearance = { test: string; result: string }
type ParentCat = {
  _id: string
  name: string
  slug: { current: string }
  mainImage?: unknown
  color?: string
  healthClearances?: HealthClearance[]
}

type Kitten = {
  _id: string
  name: string
  sex?: string
  color?: string
  status: string
  price?: number
  petOrBreeder?: string
  notes?: string
  photos?: unknown[]
}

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
  description?: unknown[]
  dam?: ParentCat
  sire?: ParentCat
  kittens?: Kitten[]
}

const KITTEN_STATUS_STYLES: Record<string, string> = {
  available: 'bg-emerald-100 text-emerald-700 border-emerald-200',
  reserved: 'bg-amber-100 text-amber-700 border-amber-200',
  placed: 'bg-stone-100 text-stone-500 border-stone-200',
  held: 'bg-purple-100 text-purple-700 border-purple-200',
}

const KITTEN_STATUS_LABELS: Record<string, string> = {
  available: 'Available',
  reserved: 'Reserved',
  placed: 'Placed',
  held: 'Held Back',
}

export async function generateStaticParams() {
  const litters: Litter[] = await client.fetch(allLittersQuery).catch(() => [])
  return litters.map((l) => ({ slug: l.slug.current }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const litter: Litter | null = await client.fetch(litterBySlugQuery, { slug }).catch(() => null)
  if (!litter) return { title: 'Litter Not Found' }
  return { title: litter.title }
}

export default async function LitterPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const litter: Litter | null = await client.fetch(litterBySlugQuery, { slug }).catch(() => null)
  if (!litter) notFound()

  const availableKittens = litter.kittens?.filter((k) => k.status === 'available') ?? []

  return (
    <div className="max-w-6xl mx-auto px-4 py-12">
      {/* Breadcrumb */}
      <nav className="text-sm text-stone-500 mb-8">
        <Link href="/litters" className="hover:text-amber-700">Litters</Link>
        <span className="mx-2">›</span>
        <span className="text-stone-800">{litter.title}</span>
      </nav>

      {/* Header */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
        <div className="aspect-video rounded-2xl overflow-hidden bg-stone-100 relative">
          {litter.featuredImage ? (
            <Image
              src={urlFor(litter.featuredImage as never).width(900).height(506).fit('crop').url()}
              alt={litter.title}
              fill
              className="object-cover"
              priority
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-7xl text-stone-200">🐱</div>
          )}
        </div>

        <div>
          <div className="flex items-center gap-3 mb-3">
            <h1 className="font-serif text-3xl font-semibold text-stone-900">{litter.title}</h1>
          </div>

          {litter.dam && litter.sire && (
            <p className="text-stone-500 mb-4">{litter.dam.name} × {litter.sire.name}</p>
          )}

          <dl className="grid grid-cols-2 gap-x-4 gap-y-3 text-sm mb-6">
            {litter.bornDate && (
              <>
                <dt className="text-stone-400 font-medium">Born</dt>
                <dd className="text-stone-700">{new Date(litter.bornDate).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</dd>
              </>
            )}
            {litter.expectedDate && !litter.bornDate && (
              <>
                <dt className="text-stone-400 font-medium">Expected</dt>
                <dd className="text-stone-700">{new Date(litter.expectedDate).toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}</dd>
              </>
            )}
            {litter.goHomeDate && (
              <>
                <dt className="text-stone-400 font-medium">Go-Home</dt>
                <dd className="text-stone-700">{new Date(litter.goHomeDate).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</dd>
              </>
            )}
            {litter.depositAmount && (
              <>
                <dt className="text-stone-400 font-medium">Deposit</dt>
                <dd className="text-stone-700 font-semibold">${litter.depositAmount}</dd>
              </>
            )}
            <dt className="text-stone-400 font-medium">Waitlist</dt>
            <dd className={litter.waitlistOpen ? 'text-emerald-600 font-medium' : 'text-stone-500'}>
              {litter.waitlistOpen ? 'Open' : 'Closed'}
            </dd>
          </dl>

          {litter.description && litter.description.length > 0 && (
            <PortableText value={litter.description as never[]} />
          )}

          {availableKittens.length > 0 && (
            <div className="mt-6 p-4 bg-emerald-50 border border-emerald-200 rounded-xl">
              <p className="text-emerald-800 font-medium text-sm">
                🎉 {availableKittens.length} kitten{availableKittens.length !== 1 ? 's' : ''} currently available
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Parents */}
      {(litter.dam || litter.sire) && (
        <section className="mb-16">
          <h2 className="font-serif text-2xl font-semibold text-stone-900 mb-6">Parents</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[litter.dam, litter.sire].filter(Boolean).map((parent) => (
              <Link
                key={parent!._id}
                href={`/cats/${parent!.slug.current}`}
                className="group flex gap-4 bg-white border border-stone-200 rounded-2xl p-4 hover:shadow-md transition-shadow"
              >
                <div className="w-20 h-20 rounded-xl overflow-hidden bg-stone-100 flex-shrink-0">
                  {parent!.mainImage ? (
                    <Image
                      src={urlFor(parent!.mainImage as never).width(160).height(160).fit('crop').url()}
                      alt={parent!.name}
                      width={160}
                      height={160}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-2xl text-stone-200">🐱</div>
                  )}
                </div>
                <div>
                  <p className="text-xs text-stone-400 mb-0.5">{parent === litter.dam ? 'Dam (Mother)' : 'Sire (Father)'}</p>
                  <h3 className="font-serif text-lg font-semibold text-stone-900 group-hover:text-amber-700 transition-colors mb-1">
                    {parent!.name}
                  </h3>
                  {parent!.color && <p className="text-xs text-stone-500 mb-2">{parent!.color}</p>}
                  {parent!.healthClearances && parent!.healthClearances.length > 0 && (
                    <div className="flex flex-wrap gap-1">
                      {parent!.healthClearances.slice(0, 3).map((hc, i) => (
                        <HealthClearanceBadge key={i} test={hc.test} result={hc.result} compact />
                      ))}
                    </div>
                  )}
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* Kittens */}
      {litter.kittens && litter.kittens.length > 0 && (
        <section>
          <h2 className="font-serif text-2xl font-semibold text-stone-900 mb-6">Kittens</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {litter.kittens.map((kitten) => (
              <KittenCard key={kitten._id} kitten={kitten} depositAmount={litter.depositAmount} />
            ))}
          </div>
        </section>
      )}

      {(!litter.kittens || litter.kittens.length === 0) && litter.status !== 'complete' && (
        <section className="text-center py-16 bg-stone-50 rounded-2xl border border-stone-200">
          <div className="text-4xl mb-3">🐱</div>
          <p className="text-stone-500">Individual kitten photos will be posted as they become available.</p>
          {litter.waitlistOpen && (
            <p className="text-stone-400 text-sm mt-2">Join the waitlist to be notified first.</p>
          )}
        </section>
      )}
    </div>
  )
}

function KittenCard({ kitten, depositAmount }: { kitten: Kitten; depositAmount?: number }) {
  const statusStyle = KITTEN_STATUS_STYLES[kitten.status] ?? KITTEN_STATUS_STYLES.available
  const statusLabel = KITTEN_STATUS_LABELS[kitten.status] ?? kitten.status
  const isAvailable = kitten.status === 'available'

  return (
    <div className="bg-white border border-stone-200 rounded-2xl overflow-hidden">
      <div className="aspect-square bg-stone-100 relative">
        {kitten.photos && kitten.photos.length > 0 ? (
          <Image
            src={urlFor(kitten.photos[0] as never).width(500).height(500).fit('crop').url()}
            alt={kitten.name}
            fill
            className="object-cover"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-5xl text-stone-200">🐱</div>
        )}
        <span className={`absolute top-3 left-3 text-xs font-semibold px-3 py-1 rounded-full border ${statusStyle}`}>
          {statusLabel}
        </span>
      </div>

      <div className="p-4">
        <h3 className="font-serif text-lg font-semibold text-stone-900 mb-1">{kitten.name}</h3>
        <div className="text-sm text-stone-500 space-y-0.5 mb-3">
          {kitten.sex && <div className="capitalize">{kitten.sex}</div>}
          {kitten.color && <div>{kitten.color}</div>}
          {kitten.petOrBreeder && (
            <div>{kitten.petOrBreeder === 'pet' ? 'Pet (spay/neuter required)' : 'Breeder / Show'}</div>
          )}
        </div>

        {kitten.notes && <p className="text-xs text-stone-400 mb-3 line-clamp-2">{kitten.notes}</p>}

        <div className="flex items-center justify-between pt-3 border-t border-stone-100">
          <span className="font-semibold text-stone-800">
            {kitten.price ? `$${kitten.price.toLocaleString()}` : 'Contact for pricing'}
          </span>
          {isAvailable && (
            <Link
              href={`/reserve/${kitten._id}`}
              className="bg-amber-700 text-white text-sm font-medium px-4 py-1.5 rounded-full hover:bg-amber-800 transition-colors"
            >
              Reserve · ${depositAmount ?? 300}
            </Link>
          )}
        </div>
      </div>
    </div>
  )
}
