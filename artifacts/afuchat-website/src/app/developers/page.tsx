import DevelopersView from '@/views/Developers';
import { createSeoMetadata } from '@/lib/seo';

const BASE_URL = 'https://afuchat.com';

export const metadata = createSeoMetadata({
  title: 'Developer APIs, SDKs and Integrations',
  description: 'Explore the ATL Uganda developer platform, including APIs, SDKs, webhooks and real-time integrations for teams building with AfuChat products and services.',
  path: '/developers',
  keywords: ['AfuChat API', 'developer platform', 'REST API', 'GraphQL', 'SDKs', 'webhooks'],
  imageAlt: 'AfuChat developer APIs and SDKs',
});

const apiJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'WebAPI',
  name: 'AfuChat Developer API',
  description:
    'REST and GraphQL APIs, real time WebSocket events, and open source SDKs for every major platform.',
  url: 'https://developers.afuchat.com',
  provider: { '@type': 'Organization', name: 'AfuChat Technologies Limited', url: BASE_URL },
  documentation: 'https://developers.afuchat.com',
};

export default function DevelopersPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(apiJsonLd) }} />
      <DevelopersView />
    </>
  );
}
