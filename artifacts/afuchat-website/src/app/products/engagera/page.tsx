import AfuAIView from '@/views/AfuAIPage';
import { createSeoMetadata } from '@/lib/seo';

const BASE_URL = 'https://afuchat.com';
const ENGAGERA_URL = `${BASE_URL}/products/engagera`;
const ENGAGERA_LOGO = `${BASE_URL}/assets/engagera-favicon.png`;

export const metadata = createSeoMetadata({
  title: 'Engagera: AI Assistant with Live Web Search',
  description: 'Engagera combines AI chat, live web search, image generation and code execution for research, writing and everyday tasks in one platform for people and teams.',
  path: '/products/engagera',
  keywords: ['Engagera', 'AfuAI', 'AI assistant', 'live web search', 'image generation', 'code execution'],
  imageAlt: 'Engagera AI assistant by ATL Uganda',
});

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
