import Careers from '@/views/Careers';
import { createSeoMetadata } from '@/lib/seo';

export const metadata = createSeoMetadata({
  title: 'Careers in Technology and Product Development',
  description: 'Explore contributor opportunities across engineering, design, product and growth at ATL Uganda. Share your experience and help shape digital products.',
  path: '/about/careers',
  keywords: ['ATL Uganda careers', 'technology careers', 'product development', 'engineering roles'],
  imageAlt: 'Careers at ATL Uganda',
});

export default function CareersPage() {
  return <Careers />;
}
