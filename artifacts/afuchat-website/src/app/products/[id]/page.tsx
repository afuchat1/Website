import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { AFUCHAT_ORIGIN_LOGO, PRODUCT_DATA } from '@/data/products';
import ProductPageView from '@/views/ProductPage';

const BASE_URL = 'https://afuchat.com';

export function generateStaticParams() {
  return PRODUCT_DATA
    .filter(p => p.id !== 'engagera') // Engagera has its own dedicated page
    .map(p => ({ id: p.id }));
}

type Props = { params: Promise<{ id: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const product = PRODUCT_DATA.find(p => p.id === id);
  if (!product) return { title: 'Product Not Found' };
  const socialImage = product.id === 'afuchat' ? AFUCHAT_ORIGIN_LOGO : product.illustration;

  return {
    title: `${product.name}: ${product.tagline}`,
    description: `${product.description} Features: ${product.features.join(', ')}.`,
    keywords: [product.name, product.category, 'AfuChat', ...product.features],
    alternates: { canonical: `${BASE_URL}${product.path}` },
    openGraph: {
      title: `${product.name}: ${product.tagline} | ATL Uganda`,
      description: product.description,
      url: `${BASE_URL}${product.path}`,
      images: [
        {
          url: socialImage,
          width: product.id === 'afuchat' ? 1305 : 1200,
          height: product.id === 'afuchat' ? 1205 : 630,
          alt: product.id === 'afuchat' ? 'Official AfuChat product logo' : `${product.name} by AfuChat, ${product.tagline}`,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: `${product.name}: ${product.tagline}`,
      description: product.description,
      images: [socialImage],
    },
  };
}

export default async function ProductPage({ params }: Props) {
  const { id } = await params;
  const product = PRODUCT_DATA.find(p => p.id === id);
  if (!product) notFound();

  const productJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: product.name,
    applicationCategory: getCategorySchema(product.category),
    operatingSystem: 'Web, Android, iOS',
    description: product.description,
    url: `${BASE_URL}${product.path}`,
    image: `${BASE_URL}${product.id === 'afuchat' ? AFUCHAT_ORIGIN_LOGO : product.icon3d}`,
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
    provider: { '@type': 'Organization', name: 'AfuChat Technologies Limited', url: BASE_URL },
    featureList: product.features,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productJsonLd) }}
      />
      <ProductPageView id={id} />
    </>
  );
}

function getCategorySchema(category: string): string {
  const map: Record<string, string> = {
    'Mail': 'CommunicationApplication',
    'Social': 'SocialNetworkingApplication',
    'AI': 'UtilitiesApplication',
    'Cloud': 'UtilitiesApplication',
    'Movies & discovery': 'EntertainmentApplication',
    'Shopping': 'ShoppingApplication',
    'News': 'NewsApplication',
    'Blogging & writing': 'UtilitiesApplication',
  };
  return map[category] ?? 'WebApplication';
}
