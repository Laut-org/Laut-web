
import type { Metadata } from 'next'
import { GeistSans } from 'geist/font/sans'
import { GeistMono } from 'geist/font/mono'
import './globals.css'

export const metadata: Metadata = {
  title: 'Laüt',
  description: 'Laüt is a space for designers, developers, artists, thinkers and anyone curious enough to build stuff, break stuff, and figure it out together.',
  keywords: ['Laut', 'community', 'collaboration', 'learning', 'platform'],
  authors: [{ name: 'Laut Team' }],
  icons: [{ rel: 'icon', url: '/favicon.svg', type: 'image/svg+xml' }],
  metadataBase: new URL('https://laut.community/'),
  openGraph: {
    title: 'Laut Community',
    description: 'Laüt is a space for designers, developers, artists, thinkers and anyone curious enough to build stuff, break stuff, and figure it out together.',
    url: 'https://laut.community/',
    type: 'website',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Laut Community',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Laut Community',
    description: 'Laüt is a space for designers, developers, artists, thinkers and anyone curious enough to build stuff, break stuff, and figure it out together.',
    images: ['/og-image.png'],
  },
  alternates: {
    canonical: 'https://laut.community/',
  },
  themeColor: '#ffffff',
  other: {
    'Content-Security-Policy': "default-src 'self'; img-src 'self' data:; script-src 'self'; style-src 'self' 'unsafe-inline'; font-src 'self' https://fonts.gstatic.com;",
    'preconnect': 'https://fonts.gstatic.com',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body style={{
        fontFamily: GeistSans.style.fontFamily,
        ['--font-sans' as any]: GeistSans.variable,
        ['--font-mono' as any]: GeistMono.variable,
      }}>{children}</body>
    </html>
  )
}
