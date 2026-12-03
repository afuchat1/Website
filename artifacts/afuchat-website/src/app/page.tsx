import type { Metadata } from 'next';
import HomeView from '@/views/Home';

export const metadata: Metadata = {
  title: 'ATL Uganda — Independent Digital Products & Technology',
  description:
    'Explore ATL Uganda’s technology platform, with independent products for AI, messaging, cloud storage, email, streaming, shopping, news, and publishing.',
  alternates: { canonical: 'https://afuchat.com/' },
  openGraph: {
    title: 'ATL Uganda — Independent Digital Products & Technology',
    description:
      'Explore independent digital products from ATL Uganda.',
    url: 'https://afuchat.com/',
    images: [
      {
        url: '/assets/atl-uganda-og.png',
        width: 1200,
        height: 630,
        alt: 'ATL Uganda — independent digital products',
      },
    ],
  },
};

export default function HomePage() {
  return <HomeView />;
}
