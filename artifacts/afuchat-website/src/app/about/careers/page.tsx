import type { Metadata } from 'next';
import Careers from '@/views/Careers';

const BASE_URL = 'https://afuchat.com';

export const metadata: Metadata = {
  title: 'Careers — Join ATL Uganda',
  description:
    'Explore contribution paths across the ATL Uganda product teams. Introduce your skills, preferred department, availability, and the products you want to help build.',
  alternates: { canonical: `${BASE_URL}/about/careers` },
  openGraph: {
    title: 'Careers and Contributor Paths — ATL Uganda',
    description: 'Share your experience and find a department across the ATL Uganda product teams.',
    url: `${BASE_URL}/about/careers`,
    images: [{ url: '/assets/atl-uganda-og.png', width: 1200, height: 630, alt: 'ATL Uganda careers and contributor paths' }],
  },
};

export default function CareersPage() {
  return <Careers />;
}
