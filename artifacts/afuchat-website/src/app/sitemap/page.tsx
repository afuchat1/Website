import GenericPageView from '@/views/GenericPage';
import { createSeoMetadata } from '@/lib/seo';

export const metadata = createSeoMetadata({
  title: 'Explore Products and Key Website Pages',
  description: 'Browse the ATL Uganda website directory to find product pages, company information, developer resources, support, contact details and legal information.',
  path: '/sitemap',
  keywords: ['ATL Uganda site map', 'AfuChat pages', 'product directory'],
  imageAlt: 'ATL Uganda website and product directory',
});

export default function SitemapPage() {
  return <GenericPageView title="Sitemap" type="sitemap" />;
}
