import PartnersView from '@/views/Partners';
import { createSeoMetadata } from '@/lib/seo';

const BASE_URL = 'https://afuchat.com';

export const metadata = createSeoMetadata({
  title: 'Partnerships for Technology and Product Teams',
  description: 'Explore technology, reseller and media partnership opportunities with ATL Uganda. Review the partner program and share how your organization can work together.',
  path: '/partners',
  keywords: ['ATL Uganda partners', 'technology partnerships', 'reseller program', 'media partnerships'],
  imageAlt: 'ATL Uganda technology and reseller partnerships',
});

export default function PartnersPage() {
  return <PartnersView />;
}
