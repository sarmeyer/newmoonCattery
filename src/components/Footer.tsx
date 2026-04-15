import Link from 'next/link'

export default function Footer() {
  return (
    <footer className="bg-stone-900 text-stone-300 mt-16">
      <div className="max-w-6xl mx-auto px-4 py-12 grid grid-cols-1 md:grid-cols-3 gap-8">
        <div>
          <div className="font-serif text-lg text-white mb-2">🐾 Maine Coon Cattery</div>
          <p className="text-sm leading-relaxed">
            TICA-registered Maine Coon kittens raised with love in a home environment.
            Health-tested parents, socialized kittens.
          </p>
        </div>

        <div>
          <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-3">Navigate</h3>
          <ul className="space-y-2 text-sm">
            <li><Link href="/cats" className="hover:text-white transition-colors">Our Cats</Link></li>
            <li><Link href="/litters" className="hover:text-white transition-colors">Litters</Link></li>
            <li><Link href="/preparing" className="hover:text-white transition-colors">Kitten Preparation</Link></li>
            <li><Link href="/about" className="hover:text-white transition-colors">About Us</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-3">Contact</h3>
          <ul className="space-y-2 text-sm">
            <li>Email: <a href="mailto:info@example.com" className="hover:text-white transition-colors">info@example.com</a></li>
          </ul>
          <p className="mt-4 text-xs text-stone-500">
            All kittens sold under written contract. Health guarantee included.
          </p>
        </div>
      </div>
      <div className="border-t border-stone-800 py-4 text-center text-xs text-stone-600">
        © {new Date().getFullYear()} Maine Coon Cattery. All rights reserved.
      </div>
    </footer>
  )
}
