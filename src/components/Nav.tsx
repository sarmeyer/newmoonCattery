'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState } from 'react'

const links = [
  { href: '/cats', label: 'Our Cats' },
  { href: '/litters', label: 'Litters' },
  { href: '/preparing', label: 'Kitten Prep' },
  { href: '/about', label: 'About' },
]

export default function Nav() {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-stone-200 shadow-sm">
      <div className="max-w-6xl mx-auto px-4 flex items-center justify-between h-16">
        <Link href="/" className="flex items-center gap-2 font-serif text-xl font-semibold text-stone-800 hover:text-amber-700 transition-colors">
          <span>🐾</span>
          <span>Maine Coon Cattery</span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-6">
          {links.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              className={`text-sm font-medium transition-colors ${
                pathname.startsWith(href)
                  ? 'text-amber-700 border-b-2 border-amber-700 pb-0.5'
                  : 'text-stone-600 hover:text-stone-900'
              }`}
            >
              {label}
            </Link>
          ))}
          <Link
            href="/litters"
            className="ml-2 bg-amber-700 text-white text-sm font-medium px-4 py-2 rounded-full hover:bg-amber-800 transition-colors"
          >
            Reserve a Kitten
          </Link>
        </nav>

        {/* Mobile hamburger */}
        <button
          className="md:hidden p-2 text-stone-600"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {open ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <nav className="md:hidden border-t border-stone-100 bg-white">
          {links.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              onClick={() => setOpen(false)}
              className={`block px-4 py-3 text-sm font-medium border-b border-stone-50 ${
                pathname.startsWith(href) ? 'text-amber-700 bg-amber-50' : 'text-stone-700'
              }`}
            >
              {label}
            </Link>
          ))}
          <Link
            href="/litters"
            onClick={() => setOpen(false)}
            className="block px-4 py-3 text-sm font-medium text-amber-700"
          >
            Reserve a Kitten →
          </Link>
        </nav>
      )}
    </header>
  )
}
