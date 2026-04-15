import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { client } from '@/sanity/lib/client'
import { catBySlugQuery, allCatsQuery } from '@/sanity/lib/queries'
import { urlFor } from '@/sanity/lib/image'
import HealthClearanceBadge from '@/components/HealthClearanceBadge'
import PortableText from '@/components/PortableText'

export const revalidate = 60

type HealthClearance = {
  test: string
  result: string
  date?: string
  lab?: string
}

type Cat = {
  _id: string
  name: string
  slug: { current: string }
  role: string
  color?: string
  birthDate?: string
  registrations?: string[]
  bio?: unknown[]
  personality?: string
  mainImage?: unknown
  gallery?: unknown[]
  healthClearances?: HealthClearance[]
  retired?: boolean
}

export async function generateStaticParams() {
  const cats: Cat[] = await client.fetch(allCatsQuery).catch(() => [])
  return cats.map((cat) => ({ slug: cat.slug.current }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const cat: Cat | null = await client.fetch(catBySlugQuery, { slug }).catch(() => null)
  if (!cat) return { title: 'Cat Not Found' }
  return {
    title: cat.name,
    description: cat.personality ?? `Meet ${cat.name}, a ${cat.color ?? 'Maine Coon'} in our breeding program.`,
  }
}

export default async function CatPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const cat: Cat | null = await client.fetch(catBySlugQuery, { slug }).catch(() => null)
  if (!cat) notFound()

  return (
    <div className="max-w-6xl mx-auto px-4 py-12">
      {/* Breadcrumb */}
      <nav className="text-sm text-stone-500 mb-8">
        <Link href="/cats" className="hover:text-amber-700">Our Cats</Link>
        <span className="mx-2">›</span>
        <span className="text-stone-800">{cat.name}</span>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Photo */}
        <div>
          <div className="aspect-square rounded-2xl overflow-hidden bg-stone-100 mb-4">
            {cat.mainImage ? (
              <Image
                src={urlFor(cat.mainImage as never).width(800).height(800).fit('crop').url()}
                alt={cat.name}
                width={800}
                height={800}
                className="w-full h-full object-cover"
                priority
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-7xl text-stone-200">🐱</div>
            )}
          </div>

          {/* Gallery */}
          {cat.gallery && cat.gallery.length > 0 && (
            <div className="grid grid-cols-4 gap-2">
              {cat.gallery.slice(0, 8).map((img, i) => (
                <div key={i} className="aspect-square rounded-lg overflow-hidden bg-stone-100">
                  <Image
                    src={urlFor(img as never).width(200).height(200).fit('crop').url()}
                    alt={`${cat.name} photo ${i + 2}`}
                    width={200}
                    height={200}
                    className="w-full h-full object-cover"
                  />
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Info */}
        <div>
          <div className="flex items-center gap-3 mb-2">
            <h1 className="font-serif text-4xl font-semibold text-stone-900">{cat.name}</h1>
            <span className="bg-amber-100 text-amber-800 text-sm font-medium px-3 py-1 rounded-full">
              {cat.role === 'queen' ? 'Queen' : 'Sire'}
            </span>
          </div>

          {cat.color && <p className="text-stone-500 text-lg mb-1">{cat.color}</p>}

          <div className="flex flex-wrap gap-4 text-sm text-stone-500 mb-6">
            {cat.birthDate && (
              <span>
                Born {new Date(cat.birthDate).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
              </span>
            )}
            {cat.registrations?.map((reg) => (
              <span key={reg} className="font-mono text-xs bg-stone-100 px-2 py-0.5 rounded">{reg}</span>
            ))}
          </div>

          {cat.personality && (
            <p className="text-stone-700 italic text-lg mb-6 border-l-4 border-amber-300 pl-4">
              {cat.personality}
            </p>
          )}

          {cat.bio && cat.bio.length > 0 && (
            <div className="mb-8 prose-sm">
              <PortableText value={cat.bio as never[]} />
            </div>
          )}

          {/* Health clearances */}
          {cat.healthClearances && cat.healthClearances.length > 0 && (
            <div>
              <h2 className="font-serif text-xl font-semibold text-stone-900 mb-4">Health Clearances</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {cat.healthClearances.map((hc, i) => (
                  <HealthClearanceBadge
                    key={i}
                    test={hc.test}
                    result={hc.result}
                    date={hc.date}
                    lab={hc.lab}
                  />
                ))}
              </div>
              <p className="text-xs text-stone-400 mt-3">
                Health results are updated after each test cycle. HCM echoes are repeated annually.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
