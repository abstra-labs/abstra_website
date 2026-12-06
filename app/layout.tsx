import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import './globals.css'

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://abstra.in'

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  applicationName: 'ABSTRA',
  title: {
    default: 'ABSTRA® — Independent Creative House',
    template: '%s | ABSTRA®',
  },
  description: 'ABSTRA is an independent creative house connecting ideas, imagery, and technology—turning concepts into identities and digital experiences.',
  keywords: ['ABSTRA', 'creative house', 'creative direction', 'identity', 'digital experiences', 'art direction', 'interactive design'],
  authors: [{ name: 'ABSTRA', url: siteUrl }],
  creator: 'ABSTRA',
  publisher: 'ABSTRA',
  category: 'design',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  alternates: {
    canonical: '/',
  },
  icons: {
    icon: '/images/abstra-logo.jpg',
    apple: '/images/abstra-logo.jpg',
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: '/',
    siteName: 'ABSTRA®',
    title: 'ABSTRA® — Independent Creative House',
    description: 'ABSTRA is an independent creative house connecting ideas, imagery, and technology—turning concepts into identities and digital experiences.',
    images: [{ url: '/images/abstra-hero.png', width: 1200, height: 630, alt: 'ABSTRA® — Independent Creative House' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'ABSTRA® — Independent Creative House',
    description: 'ABSTRA is an independent creative house connecting ideas, imagery, and technology.',
    images: ['/images/abstra-hero.png'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  },
}
export const viewport: Viewport = { themeColor: '#111210', colorScheme: 'dark' }
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}{process.env.NODE_ENV === 'production' && <Analytics />}</body></html>
}
