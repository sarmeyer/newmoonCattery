import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { client } from '@/sanity/lib/client'
import { kittenByIdQuery } from '@/sanity/lib/queries'
import { urlFor } from '@/sanity/lib/image'
import ReservationForm from './ReservationForm'

export const metadata: Metadata = { title: 'Reserve a Kitten' }

type KittenWithLitter = {
  _id: string
  name: string
  sex?: string
  color?: string
  status: string
  price?: number
  petOrBreeder?: string
  photos?: unknown[]
  litter?: {
    title: string
    slug: { current: string }
    goHomeDate?: string
    depositAmount?: number
  }
}

export default async function ReservePage({ params }: { params: Promise<{ kittenId: string }> }) {
  const { kittenId } = await params
  const kitten: KittenWithLitter | null = await client.fetch(kittenByIdQuery, { id: kittenId }).catch(() => null)

  if (!kitten) notFound()
  if (kitten.status !== 'available') {
    return (
      <div className="max-w-2xl mx-auto px-4 py-24 text-center">
        <div className="text-5xl mb-4">😿</div>
        <h1 className="font-serif text-2xl font-semibold text-stone-900 mb-2">This kitten is no longer available</h1>
        <p className="text-stone-500 mb-8">They may have been reserved since you last checked.</p>
        <Link href="/litters" className="bg-amber-700 text-white px-6 py-3 rounded-full font-medium hover:bg-amber-800 transition-colors">
          See Other Kittens
        </Link>
      </div>
    )
  }

  const depositAmount = kitten.litter?.depositAmount ?? 300

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      {/* Breadcrumb */}
      <nav className="text-sm text-stone-500 mb-8">
        <Link href="/litters" className="hover:text-amber-700">Litters</Link>
        {kitten.litter && (
          <>
            <span className="mx-2">›</span>
            <Link href={`/litters/${kitten.litter.slug.current}`} className="hover:text-amber-700">
              {kitten.litter.title}
            </Link>
          </>
        )}
        <span className="mx-2">›</span>
        <span className="text-stone-800">Reserve {kitten.name}</span>
      </nav>

      <h1 className="font-serif text-3xl font-semibold text-stone-900 mb-8">Reserve Your Kitten</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
        {/* Kitten summary */}
        <div>
          <div className="bg-white border border-stone-200 rounded-2xl overflow-hidden mb-6">
            <div className="aspect-square bg-stone-100 relative">
              {kitten.photos && kitten.photos.length > 0 ? (
                <Image
                  src={urlFor(kitten.photos[0] as never).width(600).height(600).fit('crop').url()}
                  alt={kitten.name}
                  fill
                  className="object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-6xl text-stone-200">🐱</div>
              )}
            </div>
            <div className="p-5">
              <h2 className="font-serif text-xl font-semibold text-stone-900 mb-1">{kitten.name}</h2>
              <div className="text-sm text-stone-500 space-y-0.5">
                {kitten.sex && <div className="capitalize">{kitten.sex}</div>}
                {kitten.color && <div>{kitten.color}</div>}
                {kitten.litter && <div>From: {kitten.litter.title}</div>}
                {kitten.litter?.goHomeDate && (
                  <div>
                    Go-home: {new Date(kitten.litter.goHomeDate).toLocaleDateString('en-US', {
                      month: 'long', day: 'numeric', year: 'numeric',
                    })}
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Price breakdown */}
          <div className="bg-amber-50 border border-amber-200 rounded-xl p-5 text-sm space-y-2">
            <h3 className="font-semibold text-stone-900 mb-3">Payment Summary</h3>
            <div className="flex justify-between text-stone-700">
              <span>Deposit (due today)</span>
              <span className="font-semibold">${depositAmount}</span>
            </div>
            {kitten.price && (
              <div className="flex justify-between text-stone-500">
                <span>Remaining balance (at pickup)</span>
                <span>${(kitten.price - depositAmount).toLocaleString()}</span>
              </div>
            )}
            {kitten.price && (
              <div className="flex justify-between text-stone-900 font-semibold border-t border-amber-200 pt-2 mt-2">
                <span>Total</span>
                <span>${kitten.price.toLocaleString()}</span>
              </div>
            )}
            <p className="text-xs text-stone-400 pt-1">
              Deposits are non-refundable but transferable to another available kitten at our discretion.
            </p>
          </div>
        </div>

        {/* Form */}
        <div>
          <ReservationForm kittenName={kitten.name} depositAmount={depositAmount} kittenId={kitten._id} />
        </div>
      </div>
    </div>
  )
}
