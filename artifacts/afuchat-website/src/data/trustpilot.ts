// Real reviews for AfuChat Technologies Limited, sourced from Trustpilot.
// https://uk.trustpilot.com/review/afuchat.com
// Do not fabricate additional entries here — only add reviews that actually
// exist on the Trustpilot profile above.

export const TRUSTPILOT_PROFILE_URL = 'https://uk.trustpilot.com/review/afuchat.com';

export const TRUSTPILOT_SUMMARY = {
  rating: 4.0,
  reviewCount: 5,
};

export interface TrustpilotReview {
  author?: string;
  country?: string;
  rating: number;
  date: string;
  title: string;
  quote?: string;
  url: string;
}

export const TRUSTPILOT_REVIEWS: TrustpilotReview[] = [
  {
    rating: 5,
    date: '29 August 2026',
    title: 'Great platform',
    url: 'https://uk.trustpilot.com/reviews/6a92d13ce328f0a6b9650d30',
  },
  {
    rating: 5,
    date: '21 August 2026',
    title: 'most times a few application can meet…',
    quote: 'most times a few application can meet the joint experience for a user but afuchat is really a nice application and offers some nice experience, i like the user interface, its fast and easier to navigate in short terms it is user friendly, it works well on all my mobile applictaion',
    url: 'https://uk.trustpilot.com/reviews/6a888e1d7d8d759e9df3f790',
  },
  {
    author: 'John Bulungu',
    country: 'UG',
    rating: 5,
    date: '10 May 2026',
    title: 'This is the most useful app I have ever…',
    quote: 'This is the most useful app I have ever used',
    url: 'https://uk.trustpilot.com/reviews/6a00b1f880bdf16257a3b684',
  },
  {
    author: 'Zakooza Adrian',
    country: 'UG',
    rating: 4,
    date: '1 June 2026',
    title: 'Its really an amazing application and…',
    quote: "Its really an amazing application and it has almost all the features someone would need it had everything so afuchat is the way to go",
    url: 'https://uk.trustpilot.com/reviews/6a3a79e10759303c9aa0f702',
  },
  {
    author: 'Jjunju Acram',
    country: 'UG',
    rating: 4,
    date: '16 June 2026',
    title: "This app is efficient since it's caters…",
    quote: "This app is efficient since it's caters for all people. It's good and I recommend you all to use this app.",
    url: 'https://uk.trustpilot.com/reviews/6a3133f58bf63a8a64df5df2',
  },
];

// Keep only substantive review text in the UI. Trustpilot still reports all
// five reviews in TRUSTPILOT_SUMMARY; short headline-only comments stay out of
// the review cards and structured review list.
const MIN_REVIEW_WORDS = 15;
export const TRUSTPILOT_DISPLAY_REVIEWS = TRUSTPILOT_REVIEWS.filter((review) => {
  const quote = review.quote?.trim();
  if (!quote) return false;
  return quote.split(/\s+/).length >= MIN_REVIEW_WORDS;
});
