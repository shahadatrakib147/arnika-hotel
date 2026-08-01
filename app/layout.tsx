import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Cormorant_Garamond, Geist } from 'next/font/google'
import './globals.css'

const geistSans = Geist({
  subsets: ['latin'],
  variable: '--font-geist-sans',
  display: 'swap',
})

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-cormorant',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Arnika Dolomiti MoveHotel — Premium Alpine Retreat',
  description:
    'A premium alpine hotel in the heart of the Dolomites. Book direct for the best rate, mountain-view suites, guided trails and spa access.',
  generator: 'v0.app',
  keywords: [
    'Dolomites hotel',
    'alpine hotel',
    'MoveHotel',
    'Arnika',
    'direct booking',
    'mountain retreat',
  ],
  openGraph: {
    title: 'Arnika Dolomiti MoveHotel — Premium Alpine Retreat',
    description:
      'Mountain-view suites, alpine spa and guided trails in the Dolomites. Book direct for the best available rate.',
    type: 'website',
  },
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
}

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: '#f5f5f4',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      className={`bg-background ${geistSans.variable} ${cormorant.variable}`}
    >
      <body className="font-sans antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
