import GenericPageView from '@/views/GenericPage';
import { createSeoMetadata } from '@/lib/seo';

const BASE_URL = 'https://afuchat.com';

export const metadata = createSeoMetadata({
  title: 'AfuChat Product Help, Guides and FAQs',
  description: 'Find setup guidance, answers to common questions and support information for AfuChat products, including accounts, billing, security and troubleshooting.',
  path: '/help',
  keywords: ['AfuChat help', 'product support', 'documentation', 'FAQs', 'account help'],
  imageAlt: 'AfuChat product help and support resources',
});

const faqJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  name: 'ATL Uganda Help Center',
  url: `${BASE_URL}/help`,
  mainEntity: [
    {
      '@type': 'Question',
      name: 'How do I get started with AfuChat?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Explore the AfuChat product showcase to learn about all eight independent products.',
      },
    },
    {
      '@type': 'Question',
      name: 'Can I use AfuChat products independently?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Yes. Every AfuChat product, including AfuMail, AfuChat, Engagera, AfuCloud, AfuMovies, AfuMall, AfuNews, and AfuBlog, is designed to work perfectly on its own.',
      },
    },
    {
      '@type': 'Question',
      name: 'Is AfuChat free?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'AfuChat presents eight independent products, each designed to work on its own.',
      },
    },
  ],
};

export default function HelpPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <GenericPageView title="Help" type="help" />
    </>
  );
}
