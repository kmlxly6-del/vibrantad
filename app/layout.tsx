import type { Metadata } from 'next'
import './globals.css'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import CustomCursor from '@/components/CustomCursor'
import WhatsAppFloat from '@/components/WhatsAppFloat'
import { SITE_URL } from '@/lib/site'

export const metadata: Metadata = {
  title: 'VibrantAd — Creative Digital Agency Malaysia',
  description:
    'VibrantAd is a creative digital marketing agency in Kota Damansara, PJ. Social media, AI automation, web development & more.',
  metadataBase: new URL(SITE_URL),
  openGraph: {
    title: 'VibrantAd — Creative Digital Agency Malaysia',
    description:
      'Creative digital marketing agency in Kota Damansara, PJ. Social media, AI automation, web development and more.',
    url: SITE_URL,
    siteName: 'VibrantAd',
    images: ['/opengraph-image'],
    locale: 'en_MY',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'VibrantAd — Creative Digital Agency Malaysia',
    description:
      'Creative digital marketing agency in Kota Damansara, PJ. Social media, AI automation, web development and more.',
    images: ['/opengraph-image'],
  },
}

const localBusinessSchema = {
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  name: 'VibrantAd',
  legalName: 'Vibrant Tactic Sdn Bhd',
  image: `${SITE_URL}/stock/home-hero-team.jpg`,
  description:
    'Creative digital marketing agency in Kota Damansara, Petaling Jaya offering social media, AI automation, web development, SEO, and digital marketing services.',
  telephone: ['+60 3-6143 3313', '+60 13-925 4088'],
  email: 'hello@vibrantad.com',
  url: 'https://vibrantad.com',
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'No 37, Level 2 & 3, Jalan PJU 5/20E, Kota Damansara',
    addressLocality: 'Petaling Jaya',
    addressRegion: 'Selangor',
    postalCode: '47810',
    addressCountry: 'MY',
  },
  areaServed: 'Malaysia',
  sameAs: [
    'https://facebook.com/vibrantad',
    'https://instagram.com/vibrantad',
    'https://tiktok.com/@vibrantad',
    'https://linkedin.com/company/vibrantad',
  ],
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
        />
        <CustomCursor />
        <Navbar />
        <main>{children}</main>
        <WhatsAppFloat />
        <Footer />
      </body>
    </html>
  )
}
