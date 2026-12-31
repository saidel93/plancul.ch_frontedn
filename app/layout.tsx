import type { Metadata } from 'next'
import './globals.css'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'

import { client, TRANSLATIONS_QUERY } from '@/lib/sanity'
import { buildDictionary } from '@/lib/i18n'

export const metadata: Metadata = {
  title: {
    default: 'Plancusuisse.com – Rencontres authentiques en Suisse romande',
    template: '%s | Plancusuisse.com',
  },
  description:
    'Des milliers de profils vérifiés à travers la Suisse romande. Trouvez votre partenaire idéal à Genève, Lausanne, Fribourg et partout en Suisse romande.',
  keywords: [
    'rencontres suisse romande',
    'célibataires suisse romande',
    'site de rencontre suisse romande',
    'rencontres genève',
  ],
  openGraph: {
    siteName: 'Plancusuisse.com',
    locale: 'fr_CH',
    type: 'website',
  },
}

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const siteSlug = process.env.NEXT_PUBLIC_SITE_SLUG || 'plancu'
  const locale = 'fr'

  let dict: Record<string, string> = {}

  try {
    const rows = await client.fetch(TRANSLATIONS_QUERY, {
      siteSlug,
      locale,
    })

    // rows must be an array
    dict = buildDictionary(Array.isArray(rows) ? rows : [])
  } catch (err) {
    console.error('❌ TRANSLATIONS FETCH ERROR:', err)
    dict = {}
  }

  return (
    <html lang="fr-CH">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,600;0,700;1,400&family=Figtree:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>

      <body>
        <Navbar dict={dict} />
        <main>{children}</main>
        <Footer dict={dict} />
      </body>
    </html>
  )
}
