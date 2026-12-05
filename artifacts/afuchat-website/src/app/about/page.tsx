import GenericPageView from '@/views/GenericPage';
import { createSeoMetadata } from '@/lib/seo';

const BASE_URL = 'https://afuchat.com';

export const metadata = createSeoMetadata({
  title: 'About Our Digital Products and Company',
  description: 'Learn about AfuChat Technologies Limited, the team behind ATL Uganda, and the principles shaping its independent messaging, AI and productivity products.',
  path: '/about',
  keywords: ['AfuChat Technologies', 'ATL Uganda', 'digital products', 'technology company'],
  imageAlt: 'AfuChat Technologies and ATL Uganda digital products',
});

const aboutJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'AboutPage',
  name: 'About AfuChat Technologies',
  url: `${BASE_URL}/about`,
  description: 'AfuChat Technologies Limited builds eight independent digital products.',
  mainEntity: {
    '@type': 'Organization',
    name: 'AfuChat Technologies Limited',
    url: BASE_URL,
    description:
      'A technology company founded with a single belief: powerful tools should be accessible to everyone.',
  },
};

export default function AboutPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(aboutJsonLd) }} />
      <GenericPageView title="About" type="about" />
    </>
  );
}
