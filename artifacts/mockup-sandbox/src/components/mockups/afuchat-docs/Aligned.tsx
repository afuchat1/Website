import './_group.css';
import DocsExperience, {
  type DocsFeaturedItem,
  type DocsSectionGroup,
} from './AlignedExperience';
import {
  DEVELOPER_DOCS,
  DEVELOPER_DOCS_HOME,
  DOC_NAV_SECTIONS,
} from './developer-docs';

const sections: DocsSectionGroup[] = DOC_NAV_SECTIONS.map((group) => ({
  title: group.title,
  items: group.items.map((doc) => ({
    title: doc.title,
    href: doc.href,
    status: doc.status,
    description: doc.description,
    searchText: doc.sections.map((section) =>
      `${section.title} ${section.body} ${(section.bullets ?? []).join(' ')}`,
    ).join(' '),
  })),
}));

const featured: DocsFeaturedItem[] = [
  'overview',
  'products/payments',
  'apis/payments',
  'guides/travel-booking',
  'architecture/travel-booking-payments',
  'updates',
].flatMap((slug) => {
  const doc = DEVELOPER_DOCS.find(
    (entry) => entry.href === `${DEVELOPER_DOCS_HOME}/${slug}`,
  );
  return doc
    ? [{ title: doc.title, href: doc.href, description: doc.description, status: doc.status }]
    : [];
});

export function Aligned() {
  return (
    <DocsExperience
      sections={sections}
      featured={featured}
      homeHref={DEVELOPER_DOCS_HOME}
    />
  );
}
