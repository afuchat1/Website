import GenericPageView from '@/views/GenericPage';
import { createSeoMetadata } from '@/lib/seo';

export const metadata = createSeoMetadata({
  title: 'Enterprise Software for Teams and Organizations',
  description: 'Explore enterprise plans with administrative controls, single sign-on, audit logging and dedicated infrastructure for organizations using AfuChat products.',
  path: '/enterprise',
  keywords: ['AfuChat enterprise', 'enterprise software', 'single sign-on', 'audit logging', 'B2B'],
  imageAlt: 'Enterprise products and services from ATL Uganda',
});

export default function EnterprisePage() {
  return <GenericPageView title="Enterprise" type="enterprise" />;
}
