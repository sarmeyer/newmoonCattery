import type { Metadata } from 'next'
import Image from 'next/image'
import { client } from '@/sanity/lib/client'
import { aboutPageQuery } from '@/sanity/lib/queries'
import { urlFor } from '@/sanity/lib/image'
import PortableText from '@/components/PortableText'

export const metadata: Metadata = { title: 'About' }
export const revalidate = 60

type ContractItem = { title?: string; description?: string }
type AboutPage = {
  heading?: string
  photo?: unknown
  body?: unknown[]
  breedingPhilosophy?: unknown[]
  memberships?: string[]
  contactEmail?: string
  contactPhone?: string
  location?: string
  waitlistInfo?: unknown[]
  contractHighlights?: ContractItem[]
}

export default async function AboutPage() {
  const data: AboutPage | null = await client.fetch(aboutPageQuery).catch(() => null)

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <h1 className="font-serif text-4xl font-semibold text-stone-900 mb-10">
        {data?.heading ?? 'About Our Cattery'}
      </h1>

      {/* Photo + intro */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mb-16">
        <div className="aspect-square rounded-2xl overflow-hidden bg-stone-100">
          {data?.photo ? (
            <Image
              src={urlFor(data.photo as never).width(800).height(800).fit('crop').url()}
              alt="About our cattery"
              width={800}
              height={800}
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-6xl text-stone-200">🐾</div>
          )}
        </div>
        <div>
          {data?.body && data.body.length > 0 ? (
            <PortableText value={data.body as never[]} />
          ) : (
            <div className="space-y-4 text-stone-600">
              <p className="leading-relaxed">
                Welcome! We&apos;re a small, TICA-registered cattery dedicated to breeding healthy, well-socialized Maine Coon kittens.
              </p>
              <p className="leading-relaxed">
                Our cats live in our home as beloved family members. Every kitten is handled daily from birth, exposed to normal household activity, and raised with the love and attention needed to become a confident, affectionate companion.
              </p>
              <p className="leading-relaxed">
                We health-test all our breeding cats for HCM (echo and DNA), SMA, PRA-b, and FIV/FeLV. All results are posted openly on each cat&apos;s page.
              </p>
            </div>
          )}

          {/* Contact */}
          {(data?.contactEmail || data?.contactPhone || data?.location) && (
            <div className="mt-6 p-4 bg-amber-50 border border-amber-200 rounded-xl space-y-1 text-sm">
              {data.location && <div className="text-stone-600">📍 {data.location}</div>}
              {data.contactEmail && (
                <div>
                  <a href={`mailto:${data.contactEmail}`} className="text-amber-700 hover:underline">
                    ✉️ {data.contactEmail}
                  </a>
                </div>
              )}
              {data.contactPhone && <div className="text-stone-600">📞 {data.contactPhone}</div>}
            </div>
          )}
        </div>
      </div>

      {/* Breeding philosophy */}
      {data?.breedingPhilosophy && data.breedingPhilosophy.length > 0 && (
        <section className="mb-16">
          <h2 className="font-serif text-2xl font-semibold text-stone-900 mb-6">Our Breeding Philosophy</h2>
          <PortableText value={data.breedingPhilosophy as never[]} />
        </section>
      )}

      {/* Memberships */}
      {data?.memberships && data.memberships.length > 0 && (
        <section className="mb-16">
          <h2 className="font-serif text-2xl font-semibold text-stone-900 mb-4">Memberships &amp; Affiliations</h2>
          <ul className="flex flex-wrap gap-3">
            {data.memberships.map((m) => (
              <li key={m} className="bg-stone-100 text-stone-700 text-sm font-medium px-4 py-2 rounded-full">
                {m}
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* Waitlist */}
      {data?.waitlistInfo && data.waitlistInfo.length > 0 && (
        <section className="mb-16">
          <h2 className="font-serif text-2xl font-semibold text-stone-900 mb-6">Waitlist &amp; Adoption Process</h2>
          <PortableText value={data.waitlistInfo as never[]} />
        </section>
      )}

      {/* Contract highlights */}
      {data?.contractHighlights && data.contractHighlights.length > 0 && (
        <section>
          <h2 className="font-serif text-2xl font-semibold text-stone-900 mb-6">Our Contract — Key Points</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {data.contractHighlights.map((item, i) => (
              <div key={i} className="bg-white border border-stone-200 rounded-xl p-5">
                {item.title && <h3 className="font-semibold text-stone-900 mb-1">{item.title}</h3>}
                {item.description && <p className="text-sm text-stone-600 leading-relaxed">{item.description}</p>}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Fallback contract */}
      {!data?.contractHighlights && (
        <section>
          <h2 className="font-serif text-2xl font-semibold text-stone-900 mb-6">Our Contract — Key Points</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[
              { title: 'Spay / Neuter', description: 'All pet kittens must be spayed or neutered by 12 months and proof provided.' },
              { title: 'Health Guarantee', description: '2-year genetic health guarantee against life-limiting hereditary conditions.' },
              { title: 'Indoor Only', description: 'All kittens are placed as indoor-only cats.' },
              { title: 'Return Policy', description: 'If you can no longer keep your cat, they must be returned to us — not rehomed or surrendered to a shelter.' },
            ].map((item) => (
              <div key={item.title} className="bg-white border border-stone-200 rounded-xl p-5">
                <h3 className="font-semibold text-stone-900 mb-1">{item.title}</h3>
                <p className="text-sm text-stone-600 leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  )
}
