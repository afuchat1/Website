import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import DocsExperience, {
  type DocsArticle,
  type DocsFeaturedItem,
  type DocsSectionGroup,
} from '@/components/developer-docs/DocsExperience';
import {
  DEVELOPER_DOCS,
  DEVELOPER_DOCS_HOME,
  DOC_NAV_SECTIONS,
  getDeveloperDoc,
  getDeveloperDocStaticParams,
} from '@/data/developer-docs';

const DOCS_ORIGIN = 'https://afuchat.com';

type PageProps = {
  params: Promise<{ slug?: string[] }>;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return getDeveloperDocStaticParams();
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug = [] } = await params;
  const doc = getDeveloperDoc(slug);
  const path = doc?.href ?? DEVELOPER_DOCS_HOME;
  const title = doc?.pageTitle ?? doc?.title ?? 'AfuChat Developer Documentation';
  const description =
    doc?.description ??
    'Product documentation, API references, SDK plans, and practical integration guides for developers exploring AfuChat.';

  return {
    title,
    description,
    alternates: { canonical: `${DOCS_ORIGIN}${path}` },
    openGraph: {
      type: 'article',
      url: `${DOCS_ORIGIN}${path}`,
      siteName: 'AfuChat Developers',
      title: `${title} | AfuChat Developers`,
      description,
      images: [
        {
          url: '/assets/atl-uganda-og.png',
          width: 1200,
          height: 630,
          alt: 'AfuChat Developers documentation',
        },
      ],
    },
    robots: { index: true, follow: true },
  };
}

const navSections: DocsSectionGroup[] = DOC_NAV_SECTIONS.map((group) => ({
  title: group.title,
  items: group.items.map((doc) => ({
    title: doc.title,
    href: doc.href,
    status: doc.status,
    description: doc.description,
    searchText: doc.sections.map((section) =>
      `${section.title} ${section.body} ${(section.bullets ?? []).join(' ')} ${(section.steps ?? []).join(' ')}`,
    ).join(' '),
  })),
}));

const featured: DocsFeaturedItem[] = [
  'overview',
  'products/afuchat',
  'products/afuchat/getting-started',
  'products/afuchat/messaging',
  'products/payments',
  'updates',
].flatMap((slug) => {
  const doc = DEVELOPER_DOCS.find((entry) => entry.href === `${DEVELOPER_DOCS_HOME}/${slug}`);
  return doc
    ? [{ title: doc.title, href: doc.href, description: doc.description, status: doc.status }]
    : [];
});

export default async function DeveloperDocsPage({ params }: PageProps) {
  const { slug = [] } = await params;
  const doc = getDeveloperDoc(slug);

  if (slug.length > 0 && !doc) notFound();

  const current: DocsArticle | undefined = doc
    ? {
        title: doc.title,
        pageTitle: doc.pageTitle,
        tagline: doc.tagline,
        href: doc.href,
        description: doc.description,
        breadcrumbs: doc.breadcrumbs,
        sections: doc.sections,
        illustration: doc.illustration,
        illustrationAlt: doc.illustrationAlt,
        status: doc.status,
      }
    : undefined;

  const structuredData = doc
    ? {
        '@context': 'https://schema.org',
        '@type': 'TechArticle',
        headline: doc.pageTitle ?? doc.title,
        description: doc.description,
        url: `${DOCS_ORIGIN}${doc.href}`,
        publisher: {
          '@type': 'Organization',
          name: 'AfuChat Technologies Limited',
          url: DOCS_ORIGIN,
        },
        articleSection: doc.group,
      }
    : {
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        name: 'AfuChat Developer Documentation',
        description: 'Technical knowledge and future integration platform for the AfuChat ecosystem.',
        url: `${DOCS_ORIGIN}${DEVELOPER_DOCS_HOME}`,
      };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <DocsExperience
        sections={navSections}
        current={current}
        featured={featured}
        homeHref={DEVELOPER_DOCS_HOME}
      />
    </>
  );
}
