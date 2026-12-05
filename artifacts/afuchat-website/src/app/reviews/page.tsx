import ReviewsView from '@/views/Reviews';
import { TRUSTPILOT_SUMMARY, TRUSTPILOT_DISPLAY_REVIEWS } from '@/data/trustpilot';
import { createSeoMetadata } from '@/lib/seo';

const BASE_URL = 'https://afuchat.com';

export const metadata = createSeoMetadata({
  title: 'AfuChat Product Reviews and Trustpilot Ratings',
  description: `Read ${TRUSTPILOT_SUMMARY.reviewCount} public Trustpilot reviews for AfuChat Technologies, with a ${TRUSTPILOT_SUMMARY.rating.toFixed(1)} star score. Explore customer feedback on AfuMail, AfuChat, Engagera and AfuCloud products.`,
  path: '/reviews',
  keywords: ['AfuChat reviews', 'AfuChat Trustpilot', 'AfuChat rating', 'customer reviews'],
  imageAlt: 'ATL Uganda product reviews and ratings',
});

const reviewsJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Product',
  name: 'ATL Uganda',
  description: 'Independent digital products from ATL Uganda and AfuChat Technologies Limited.',
  url: BASE_URL,
  image: `${BASE_URL}/assets/atl-uganda-og.png`,
  brand: { '@type': 'Brand', name: 'AfuChat Technologies Limited' },
  aggregateRating: {
    '@type': 'AggregateRating',
    ratingValue: TRUSTPILOT_SUMMARY.rating.toString(),
    bestRating: '5',
    worstRating: '1',
    reviewCount: TRUSTPILOT_SUMMARY.reviewCount.toString(),
  },
  review: TRUSTPILOT_DISPLAY_REVIEWS.map(r => ({
    '@type': 'Review',
    ...(r.author ? { author: { '@type': 'Person', name: r.author } } : {}),
    datePublished: r.date,
    reviewBody: r.quote,
    reviewRating: {
      '@type': 'Rating',
      ratingValue: r.rating.toString(),
      bestRating: '5',
    },
    url: r.url,
  })),
};

export default function ReviewsPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(reviewsJsonLd) }} />
      <ReviewsView />
    </>
  );
}
