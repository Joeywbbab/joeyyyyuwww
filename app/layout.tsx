import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Joey - AI Architect & Developer',
  description: 'AI architect | build what I care about, think what I observe',
  keywords: ['AI', 'Architect', 'Developer', 'Personal Website', 'Blog'],
  authors: [{ name: 'Joey', email: 'joeybab5207@gmail.com' }],
  creator: 'Joey',
  publisher: 'Joey',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://joeywbbab.github.io/joeyyyyuwww',
    title: 'Joey - AI Architect & Developer',
    description: 'AI architect | build what I care about, think what I observe',
    siteName: 'Joey Personal Site',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Joey - AI Architect & Developer',
    description: 'AI architect | build what I care about, think what I observe',
    creator: '@JoeyWan83658250',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="canonical" href="https://joeywbbab.github.io/joeyyyyuwww" />
        <link rel="alternate" type="application/rss+xml" title="Joey RSS Feed" href="/rss.xml" />
      </head>
      <body className="antialiased">
        {children}
      </body>
    </html>
  )
}
