import GenericPageView from '@/views/GenericPage';
import { createSeoMetadata } from '@/lib/seo';

export const metadata = createSeoMetadata({
  title: 'Leadership Team at AfuChat Technologies',
  description: 'Meet the people guiding AfuChat Technologies Limited. Learn about their roles, experience and approach to building useful digital products for people and teams.',
  path: '/about/leadership',
  keywords: ['AfuChat Technologies leadership', 'ATL Uganda team', 'technology company leadership'],
  imageAlt: 'AfuChat Technologies leadership team',
});

export default function LeadershipPage() {
  return <GenericPageView title="Leadership" type="leadership" />;
}
