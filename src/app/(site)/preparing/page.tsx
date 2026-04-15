import type { Metadata } from 'next'
import { client } from '@/sanity/lib/client'
import { preparationPageQuery } from '@/sanity/lib/queries'
import PortableText from '@/components/PortableText'

export const metadata: Metadata = { title: 'Preparing for Your Maine Coon' }
export const revalidate = 60

type Section = {
  title: string
  icon?: string
  body?: unknown[]
  checklist?: string[]
}
type Product = { name?: string; description?: string; url?: string }
type PrepPage = {
  heading?: string
  intro?: unknown[]
  sections?: Section[]
  recommendedProducts?: Product[]
  vetTips?: unknown[]
}

const DEFAULT_SECTIONS: Section[] = [
  {
    title: 'Setting Up Your Space',
    icon: '🏠',
    checklist: [
      'Tall cat tree (Maine Coons love to climb — bigger is better)',
      'Large litter box — at least 1.5× the length of your cat',
      'Scratching posts: both horizontal and vertical',
      'Cozy bed or hammock near a window',
      'Baby-proof small spaces a curious kitten could get stuck in',
      'Secure any loose cords or wires',
    ],
  },
  {
    title: 'Food & Water',
    icon: '🍗',
    checklist: [
      'High-quality protein-forward wet food (primary diet)',
      'Premium dry food as supplement (not sole diet)',
      'Stainless steel or ceramic bowls — no plastic',
      'Fresh water always available; consider a pet fountain',
      'Ask us which food your kitten has been eating before pickup',
    ],
  },
  {
    title: 'Vet & Health',
    icon: '🩺',
    checklist: [
      'Book a vet appointment within 72 hours of bringing kitten home',
      'Choose a vet familiar with Maine Coons or large breeds',
      'Keep all vaccine and deworming records from us',
      'Annual HCM echo screening recommended even with DNA-clear parents',
      'Set up a pet insurance policy before first vet visit',
    ],
  },
  {
    title: 'Bringing Kitten Home',
    icon: '🚗',
    checklist: [
      'Have a secure carrier with a familiar-smelling blanket inside',
      'Keep the car quiet — no loud music',
      'Confine kitten to one room for the first 1–2 days',
      'Let kitten explore on their own terms; don\'t overwhelm them',
      'Keep existing pets separated initially and introduce slowly',
    ],
  },
  {
    title: 'Grooming',
    icon: '✂️',
    checklist: [
      'Start brushing from day one — Maine Coons have semi-long coats',
      'Brush 2–3× per week to prevent matting',
      'Trim nails every 2–3 weeks',
      'Check and clean ears monthly',
      'Dental care: introduce toothbrushing early',
    ],
  },
  {
    title: 'Enrichment & Play',
    icon: '🎾',
    checklist: [
      'Interactive wand toys — Maine Coons are highly playful well into adulthood',
      'Puzzle feeders to stimulate their intelligence',
      'Window perches or catios for safe outdoor exposure',
      'Maine Coons are social — consider getting two if you work long hours',
      'Daily interactive play sessions (15–20 min minimum)',
    ],
  },
]

export default async function PreparingPage() {
  const data: PrepPage | null = await client.fetch(preparationPageQuery).catch(() => null)

  const sections = data?.sections && data.sections.length > 0 ? data.sections : DEFAULT_SECTIONS

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <h1 className="font-serif text-4xl font-semibold text-stone-900 mb-4">
        {data?.heading ?? 'Preparing for Your Maine Coon'}
      </h1>

      {data?.intro && data.intro.length > 0 ? (
        <div className="mb-12 text-lg">
          <PortableText value={data.intro as never[]} />
        </div>
      ) : (
        <p className="text-stone-500 text-lg mb-12 leading-relaxed">
          Bringing home a Maine Coon is an exciting milestone! These gentle giants thrive with the right environment,
          nutrition, and enrichment. Use this guide to make sure you&apos;re ready for pickup day.
        </p>
      )}

      {/* Sections */}
      <div className="space-y-10">
        {sections.map((section, i) => (
          <section key={i} className="bg-white border border-stone-200 rounded-2xl p-6 md:p-8">
            <h2 className="font-serif text-2xl font-semibold text-stone-900 mb-4 flex items-center gap-3">
              {section.icon && <span className="text-2xl">{section.icon}</span>}
              {section.title}
            </h2>

            {section.body && section.body.length > 0 && (
              <div className="mb-4">
                <PortableText value={section.body as never[]} />
              </div>
            )}

            {section.checklist && section.checklist.length > 0 && (
              <ul className="space-y-2">
                {section.checklist.map((item, j) => (
                  <li key={j} className="flex items-start gap-3 text-stone-700 text-sm">
                    <span className="text-amber-500 mt-0.5 flex-shrink-0">✓</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            )}
          </section>
        ))}
      </div>

      {/* Vet tips */}
      {data?.vetTips && data.vetTips.length > 0 && (
        <section className="mt-10 bg-blue-50 border border-blue-200 rounded-2xl p-6 md:p-8">
          <h2 className="font-serif text-2xl font-semibold text-stone-900 mb-4 flex items-center gap-2">
            <span>🩺</span> Finding the Right Vet
          </h2>
          <PortableText value={data.vetTips as never[]} />
        </section>
      )}

      {/* Recommended products */}
      {data?.recommendedProducts && data.recommendedProducts.length > 0 && (
        <section className="mt-10">
          <h2 className="font-serif text-2xl font-semibold text-stone-900 mb-6">Recommended Products</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {data.recommendedProducts.map((product, i) => (
              <div key={i} className="bg-white border border-stone-200 rounded-xl p-4">
                {product.name && <h3 className="font-semibold text-stone-900 mb-1">{product.name}</h3>}
                {product.description && <p className="text-sm text-stone-600 mb-2">{product.description}</p>}
                {product.url && (
                  <a href={product.url} target="_blank" rel="noopener noreferrer" className="text-xs text-amber-700 hover:underline">
                    View product →
                  </a>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* CTA */}
      <div className="mt-12 bg-amber-50 border border-amber-200 rounded-2xl p-8 text-center">
        <h2 className="font-serif text-2xl font-semibold text-stone-900 mb-2">Ready to Reserve Your Kitten?</h2>
        <p className="text-stone-600 mb-6">Browse our current and upcoming litters and secure your spot with a deposit.</p>
        <a
          href="/litters"
          className="inline-block bg-amber-700 text-white font-semibold px-8 py-3 rounded-full hover:bg-amber-800 transition-colors"
        >
          See Available Kittens
        </a>
      </div>
    </div>
  )
}
