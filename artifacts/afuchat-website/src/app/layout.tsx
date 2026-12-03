import type { Metadata } from 'next';
import Navbar from '@/components/layout/Navbar';
import ClearSharedAuthCookies from '@/components/layout/ClearSharedAuthCookies';
import '@/app/globals.css';

const BASE_URL = 'https://afuchat.com';

export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL),
  title: {
    default: 'ATL Uganda — Independent Digital Products & Technology',
    template: '%s | ATL Uganda',
  },
  description:
    'ATL Uganda is a technology platform for independent AI, messaging, cloud, email, streaming, shopping, news, and publishing products for people and teams.',
  keywords: [
    'ATL Uganda', 'Uganda technology company', 'AfuChat Technologies Limited',
    'AfuChat', 'AfuMail', 'AfuAI', 'AfuCloud', 'AfuMovies', 'AfuMall', 'AfuNews', 'AfuBlog',
    'messaging', 'cloud storage', 'AI assistant', 'email', 'streaming', 'shopping',
  ],
  authors: [{ name: 'AfuChat Technologies Limited', url: BASE_URL }],
  creator: 'AfuChat Technologies Limited',
  publisher: 'AfuChat Technologies Limited',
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
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: BASE_URL,
    siteName: 'ATL Uganda',
    title: 'ATL Uganda — Independent Digital Products & Technology',
    description:
      'Explore independent messaging, AI, cloud, email, entertainment, shopping, news, and publishing products from ATL Uganda.',
    images: [
      {
        url: '/assets/atl-uganda-og.png',
        width: 1200,
        height: 630,
        alt: 'ATL Uganda — Independent digital products',
        type: 'image/png',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    site: '@afuchat',
    creator: '@afuchat',
    title: 'ATL Uganda — Independent Digital Products & Technology',
    description:
      'Explore independent digital products from ATL Uganda.',
    images: ['/assets/atl-uganda-og.png'],
  },
  icons: {
    icon: [
      { url: '/favicon.svg', type: 'image/svg+xml' },
      { url: '/favicon.png', type: 'image/png' },
    ],
    shortcut: '/favicon.svg',
    apple: '/favicon.png',
  },
  alternates: { canonical: BASE_URL },
  category: 'technology',
};

const orgJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'AfuChat Technologies Limited',
  alternateName: 'ATL Uganda',
  url: BASE_URL,
  logo: {
    '@type': 'ImageObject',
    url: `${BASE_URL}/assets/atl-uganda-logo.svg`,
    width: 512,
    height: 512,
    caption: 'ATL Uganda logo',
  },
  sameAs: [
    'https://github.com/afuchat1/Website',
    'https://uk.trustpilot.com/review/afuchat.com',
  ],
  contactPoint: {
    '@type': 'ContactPoint',
    contactType: 'customer support',
    url: `${BASE_URL}/contact`,
  },
};

const websiteJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: 'ATL Uganda',
  url: BASE_URL,
  description:
    'ATL Uganda is the digital product showcase for AfuChat Technologies Limited, with independent products for messaging, AI, cloud storage, email, entertainment, shopping, news, and publishing.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning style={{ background: '#040c1e' }}>
      <body suppressHydrationWarning>
        {/* JSON-LD structured data — intentionally in <body> so that
            Replit's devtools <script> injection into <head> cannot cause
            a hydration mismatch. JSON-LD is valid anywhere in the document. */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
        />
        <Navbar />
        <main className="pt-16">{children}</main>
        <ClearSharedAuthCookies />
      </body>
    </html>
  );
}
