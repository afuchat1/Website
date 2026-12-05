import GenericPageView from '@/views/GenericPage';
import { createSeoMetadata } from '@/lib/seo';

export const metadata = createSeoMetadata({
  title: 'AfuChat Privacy Policy and Data Practices',
  description: 'Read the AfuChat privacy policy to learn how personal information is collected, used, stored and protected across its products, website and support services.',
  path: '/legal/privacy',
  keywords: ['AfuChat privacy policy', 'data protection', 'personal information'],
  imageAlt: 'AfuChat privacy policy and data practices',
});

export default function PrivacyPage() {
  return <GenericPageView title="Privacy Policy" type="privacy" />;
}
