import AboutPageView from '@/views/AboutPage';
import { createSeoMetadata } from '@/lib/seo';

const BASE_URL = 'https://afuchat.com';

export const metadata = createSeoMetadata({
  title: 'About ATL Uganda | AfuChat Technologies Limited',
  description: 'Learn the mission behind AfuChat Technologies Limited and how its eight independent products serve communication, productivity, information, entertainment, shopping, and publishing.',
  path: '/about',
  keywords: [
    'AfuChat Technologies Limited',
    'ATL Uganda',
    'independent digital products',
    'AfuChat product portfolio',
  ],
  imageAlt: 'ATL Uganda, the company and its digital product portfolio',
});

const aboutJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'AboutPage',
  name: 'About ATL Uganda and AfuChat Technologies Limited',
  url: `${BASE_URL}/about`,
  description:
    'AfuChat Technologies Limited, presented as ATL Uganda, builds eight focused digital products for communication, email, AI, cloud storage, entertainment, news, shopping, and publishing.',
  mainEntity: {
    '@type': 'Organization',
    name: 'AfuChat Technologies Limited',
    alternateName: 'ATL Uganda',
    url: BASE_URL,
    description:
      'A product company building independent digital tools with distinct purposes and optional connections where they are useful.',
  },
};

export default function AboutPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(aboutJsonLd) }} />
      <AboutPageView />
    </>
  );
}
