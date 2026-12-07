import AfuAIView from '@/views/AfuAIPage';
import { createSeoMetadata } from '@/lib/seo';

const BASE_URL = 'https://afuchat.com';
const ENGAGERA_URL = `${BASE_URL}/products/engagera`;
const ENGAGERA_LOGO = `${BASE_URL}/assets/engagera-favicon.png`;

export const metadata = createSeoMetadata({
  title: 'Engagera: AI Assistant with Live Web Search',
  description: 'Engagera brings AI chat, live web search, image generation, and code execution together. Its published TypeScript SDK supports chat completions, streaming, and optional live web crawling.',
  path: '/products/engagera',
  keywords: ['Engagera', 'AI assistant', 'live web search', 'TypeScript SDK', 'image generation', 'code execution'],
  imageAlt: 'Engagera AI assistant by ATL Uganda',
});

const productJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: 'Engagera',
  applicationCategory: 'UtilitiesApplication',
  operatingSystem: 'Web, Android',
  description:
    'Engagera brings AI chat, live web search, image generation, and code execution together. Its official TypeScript SDK supports AI chat, streaming, and optional AfuBot web crawling.',
  url: ENGAGERA_URL,
  image: ENGAGERA_LOGO,
  provider: { '@type': 'Organization', name: 'AfuChat Technologies Limited', url: BASE_URL },
  featureList: ['AI Chat', 'Live Web Search', 'Image Generation', 'Code Execution', 'TypeScript SDK'],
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
