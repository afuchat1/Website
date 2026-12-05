import GenericPageView from '@/views/GenericPage';
import { createSeoMetadata } from '@/lib/seo';

const BASE_URL = 'https://afuchat.com';

export const metadata = createSeoMetadata({
  title: 'Security and Privacy Across AfuChat Products',
  description: 'Learn how AfuChat Technologies approaches product security, data protection, encryption and responsible vulnerability disclosure across its digital services.',
  path: '/security',
  keywords: ['AfuChat security', 'data protection', 'encryption', 'responsible disclosure'],
  imageAlt: 'AfuChat product security and privacy',
});

export default function SecurityPage() {
  return <GenericPageView title="Security" type="security" />;
}
