import type { Metadata } from 'next';

const BASE_URL = 'https://afuchat.com';
const SITE_NAME = 'ATL Uganda';
const SOCIAL_HANDLE = '@afuchat';
const SHARE_IMAGE = `${BASE_URL}/assets/atl-uganda-og.png`;

type SeoPageOptions = {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
  imageAlt: string;
};

export function createSeoMetadata({
  title,
  description,
  path,
  keywords,
  imageAlt,
}: SeoPageOptions): Metadata {
  const canonicalUrl = new URL(path, BASE_URL).toString();
  const pageTitle = `${title} | ${SITE_NAME}`;

  return {
    title: { absolute: pageTitle },
    description,
    ...(keywords ? { keywords } : {}),
    alternates: { canonical: canonicalUrl },
    openGraph: {
      type: 'website',
      locale: 'en_UG',
      siteName: SITE_NAME,
      title: pageTitle,
      description,
      url: canonicalUrl,
      images: [
        {
          url: SHARE_IMAGE,
          width: 1200,
          height: 630,
          alt: imageAlt,
          type: 'image/png',
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      site: SOCIAL_HANDLE,
      creator: SOCIAL_HANDLE,
      title: pageTitle,
      description,
      images: [SHARE_IMAGE],
    },
  };
}
