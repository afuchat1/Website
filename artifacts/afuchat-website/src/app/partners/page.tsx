import PartnersView from '@/views/Partners';
import { createSeoMetadata } from '@/lib/seo';
import { PARTNER_LIST_STRUCTURED_DATA } from '@/data/partners';

const BASE_URL = 'https://afuchat.com';

export const metadata = createSeoMetadata({
  title: 'Our Partners and Partnership Opportunities',
  description: 'Meet the organizations partnering with AfuChat Technologies Limited across technology, community services, media, and retail, and explore how your organization can work with us.',
  path: '/partners',
  keywords: ['AfuChat Technologies Limited partners', 'AfuChat partners', 'technology partnerships', 'community partners'],
  imageAlt: 'AfuChat Technologies Limited partners and partnership opportunities',
});

export default function PartnersPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(PARTNER_LIST_STRUCTURED_DATA).replace(/</g, '\\u003c') }}
      />
      <PartnersView />
    </>
  );
}
