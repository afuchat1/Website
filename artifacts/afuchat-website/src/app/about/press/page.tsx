import GenericPageView from '@/views/GenericPage';
import { createSeoMetadata } from '@/lib/seo';

export const metadata = createSeoMetadata({
  title: 'Press Kit, Media Resources and Company News',
  description: 'Find ATL Uganda brand assets, product information and media resources. Contact the communications team for interviews, press questions or background details.',
  path: '/about/press',
  keywords: ['ATL Uganda press kit', 'AfuChat Technologies media', 'brand assets', 'press contact'],
  imageAlt: 'ATL Uganda press and media resources',
});

export default function PressPage() {
  return <GenericPageView title="Press" type="press" />;
}
