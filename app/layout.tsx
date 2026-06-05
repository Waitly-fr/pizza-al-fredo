import type { Metadata } from 'next'
import { Playfair_Display, Inter } from 'next/font/google'
import './globals.css'

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
  display: 'swap',
})

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Pizza Al Fredo — Pizza artisanale à Pouvourville, Toulouse',
  description:
    'Pizza Al Fredo prépare des pizzas artisanales à Pouvourville, Toulouse. Découvrez la carte base tomate et base crème, et commandez directement par téléphone.',
  keywords: [
    'pizza Pouvourville',
    'pizzeria Pouvourville',
    'pizza Toulouse',
    'pizza artisanale Toulouse',
    'Pizza Al Fredo',
    'pizzas traditionnelles Toulouse',
  ],
  openGraph: {
    title: 'Pizza Al Fredo — Pizza artisanale à Pouvourville, Toulouse',
    description:
      'Depuis 2014, Pizza Al Fredo régale Pouvourville avec des pizzas artisanales généreuses. Base tomate & base crème. Commande par téléphone.',
    type: 'website',
    locale: 'fr_FR',
  },
  robots: { index: true, follow: true },
}

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Restaurant',
  name: 'Pizza Al Fredo',
  address: {
    '@type': 'PostalAddress',
    streetAddress: '1 chemin des Clotasses',
    addressLocality: 'Toulouse',
    postalCode: '31400',
    addressCountry: 'FR',
  },
  telephone: '+33628946651',
  servesCuisine: ['Pizza', 'Italian'],
  areaServed: ['Toulouse', 'Pouvourville'],
  priceRange: '€',
  foundingDate: '2014',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" className={`${playfair.variable} ${inter.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="bg-charcoal text-off-white font-body antialiased">
        {children}
      </body>
    </html>
  )
}
