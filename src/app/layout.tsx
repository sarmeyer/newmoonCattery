import type { Metadata } from 'next'
import { Playfair_Display, Inter } from 'next/font/google'
import './globals.css'

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
})

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
})

export const metadata: Metadata = {
  title: {
    default: 'Maine Coon Cattery',
    template: '%s | Maine Coon Cattery',
  },
  description: 'TICA-registered Maine Coon kittens raised with love. Health-tested parents, exceptional temperaments.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${playfair.variable} ${inter.variable}`}>
      <body className="font-sans bg-stone-50 text-stone-900 min-h-screen flex flex-col antialiased">
        {children}
      </body>
    </html>
  )
}
