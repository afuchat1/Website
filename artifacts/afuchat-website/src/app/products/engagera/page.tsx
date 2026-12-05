import type { Metadata } from 'next';
import AfuAIView from '@/views/AfuAIPage';

const BASE_URL = 'https://afuchat.com';
const ENGAGERA_URL = `${BASE_URL}/products/engagera`;
const ENGAGERA_LOGO = `${BASE_URL}/assets/engagera-favicon.png`;

export const metadata: Metadata = {
  title: 'Engagera: Intelligence Built In',
  description:
    'Engagera is your personal smart assistant, aware of context, deeply integrated, and powered by live web search. Automated workflows, voice recognition, and real time AI are at your fingertips.',
  keywords: ['Engagera', 'AfuAI', 'AI assistant', 'artificial intelligence', 'AfuChat AI', 'smart assistant', 'voice recognition'],
  alternates: { canonical: ENGAGERA_URL },
  openGraph: {
    title: 'Engagera: Intelligence Built In | ATL Uganda',
    description:
      'Your personal smart assistant. Aware of context, deeply integrated, and powered by live web search.',
    url: ENGAGERA_URL,
    images: [
      {
        url: ENGAGERA_LOGO,
        width: 1024,
        height: 1024,
        alt: 'Official Engagera logo',
      },
    ],
  },
};

const productJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: 'Engagera',
  applicationCategory: 'UtilitiesApplication',
  operatingSystem: 'Web, Android, iOS',
  description:
    'Your personal smart assistant, aware of context and deeply integrated with live web search, automated workflows, and voice recognition.',
  url: ENGAGERA_URL,
  image: ENGAGERA_LOGO,
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
  provider: { '@type': 'Organization', name: 'AfuChat Technologies Limited', url: BASE_URL },
  featureList: ['Contextual Help', 'Automated Workflows', 'Voice Recognition', 'Live Web Search'],
};

export default function EngageraPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productJsonLd) }}
      />
      <AfuAIView />
    </>
  );
}
