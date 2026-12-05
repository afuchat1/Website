import ProductsView from '@/views/Products';
import { PRODUCT_DATA } from '@/data/products';
import { createSeoMetadata } from '@/lib/seo';

const BASE_URL = 'https://afuchat.com';

export const metadata = createSeoMetadata({
  title: 'Explore Independent Digital Tools and Services',
  description: 'Compare AfuMail, AfuChat, Engagera, AfuCloud and more. Explore tools for communication, AI, storage, entertainment and everyday tasks from ATL Uganda.',
  path: '/products',
  keywords: ['AfuMail', 'AfuChat', 'Engagera', 'AfuCloud', 'AfuMovies', 'AfuMall', 'AfuNews', 'AfuBlog'],
  imageAlt: 'ATL Uganda product suite with independent digital tools',
});

const itemListJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'ItemList',
  name: 'ATL Uganda Products',
  description: 'Eight independent digital products from ATL Uganda and AfuChat Technologies Limited.',
  numberOfItems: PRODUCT_DATA.length,
  itemListElement: PRODUCT_DATA.map((p, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name: p.name,
    description: p.description,
    url: `${BASE_URL}${p.path}`,
    image: `${BASE_URL}${p.icon3d}`,
  })),
};

export default function ProductsPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListJsonLd) }}
      />
      <ProductsView />
    </>
  );
}
