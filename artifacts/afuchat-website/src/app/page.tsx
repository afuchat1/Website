import HomeView from '@/views/Home';
import { createSeoMetadata } from '@/lib/seo';

export const metadata = createSeoMetadata({
  title: 'Independent Digital Products for Everyday Use',
  description: 'Discover ATL Uganda’s independent products for messaging, AI, cloud storage, email, entertainment, shopping, news and publishing, built for people and teams.',
  path: '/',
  keywords: ['ATL Uganda', 'independent digital products', 'AfuChat Technologies'],
  imageAlt: 'ATL Uganda independent digital products and technology',
});

export default function HomePage() {
  return <HomeView />;
}
