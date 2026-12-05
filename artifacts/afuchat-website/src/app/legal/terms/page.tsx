import GenericPageView from '@/views/GenericPage';
import { createSeoMetadata } from '@/lib/seo';

export const metadata = createSeoMetadata({
  title: 'AfuChat Terms of Service and User Guidelines',
  description: 'Review the terms for using AfuChat products, including account responsibilities, acceptable use, service availability and the rules that apply to your use.',
  path: '/legal/terms',
  keywords: ['AfuChat terms of service', 'product terms', 'user responsibilities'],
  imageAlt: 'AfuChat terms of service',
});

export default function TermsPage() {
  return <GenericPageView title="Terms of Service" type="terms" />;
}
