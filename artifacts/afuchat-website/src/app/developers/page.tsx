import DevelopersView from '@/views/Developers';
import { createSeoMetadata } from '@/lib/seo';

export const metadata = createSeoMetadata({
  title: 'Developer APIs, SDKs and Integrations',
  description: 'Explore the ATL Uganda developer platform, including APIs, SDKs, webhooks and real-time integrations for teams building with AfuChat products and services.',
  path: '/developers',
  keywords: ['AfuChat API', 'developer platform', 'REST API', 'GraphQL', 'SDKs', 'webhooks'],
  imageAlt: 'AfuChat developer APIs and SDKs',
});

export default function DevelopersPage() {
  return <DevelopersView />;
}
