import GenericPageView from '@/views/GenericPage';
import { createSeoMetadata } from '@/lib/seo';

const BASE_URL = 'https://afuchat.com';

export const metadata = createSeoMetadata({
  title: 'Contact Us for Product and Partner Support',
  description: 'Contact ATL Uganda about product questions, technical support, partnerships, press and enterprise services. Choose the right team and send a clear inquiry.',
  path: '/contact',
  keywords: ['contact ATL Uganda', 'AfuChat support', 'product support', 'partnership inquiries'],
  imageAlt: 'Contact ATL Uganda',
});

const contactJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'ContactPage',
  name: 'Contact AfuChat',
  url: `${BASE_URL}/contact`,
  mainEntity: {
    '@type': 'Organization',
    name: 'AfuChat Technologies Limited',
    url: BASE_URL,
    contactPoint: [
      { '@type': 'ContactPoint', contactType: 'customer support', url: `${BASE_URL}/contact` },
      { '@type': 'ContactPoint', contactType: 'sales', url: `${BASE_URL}/enterprise` },
      { '@type': 'ContactPoint', contactType: 'press', url: `${BASE_URL}/about/press` },
    ],
  },
};

export default function ContactPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(contactJsonLd) }} />
      <GenericPageView title="Contact" type="contact" />
    </>
  );
}
