'use client';

import Link from 'next/link';
import {
  ArrowLeft,
  ArrowRight,
  ChevronDown,
  Command,
  Search,
  X,
} from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import Footer from '@/components/layout/Footer';
import { AFUCHAT_GUIDE_GROUPS } from '@/data/afuchat-guide-plans';
import { illSecDeveloper } from '@/data/illustrations';
import { AFUCHAT_ORIGIN_LOGO } from '@/data/products';
import ConceptDiagram from './ConceptDiagram';
import AfuChatBrandSymbol from '../products/AfuChatBrandSymbol';
import { HostingTechnologyList, SDKLogoDirectory, TechStackMark } from './TechStackMark';
import styles from './DocsExperience.module.css';

export type DocsNavItem = {
  title: string;
  href: string;
  status?: string;
  description?: string;
  searchText?: string;
};
export type DocsSectionGroup = { title: string; items: DocsNavItem[] };
export type DocsArticle = {
  title: string;
  pageTitle?: string;
  tagline?: string;
  href: string;
  description: string;
  breadcrumbs: string[];
  sections: Array<{
    id: string;
    title: string;
    body: string;
    paragraphs?: string[];
    bullets?: string[];
    steps?: string[];
    afterBullets?: string[];
    links?: { label: string; href: string }[];
  }>;
  illustration?: string;
  illustrationAlt?: string;
  status?: string;
};
export type DocsFeaturedItem = {
  title: string;
  href: string;
  description: string;
  status?: string;
};

export type DocsExperienceProps = {
  sections: DocsSectionGroup[];
  current?: DocsArticle;
  featured: DocsFeaturedItem[];
  homeHref: string;
};

type SearchRecord = {
  title: string;
  href: string;
  description: string;
  status?: string;
  searchText?: string;
  group: string;
};

type DocsNavigationCategory = {
  title: string;
  sectionTitles: string[];
  sections: DocsSectionGroup[];
};

const DOCS_NAVIGATION_CATEGORIES: Omit<DocsNavigationCategory, 'sections'>[] = [
  { title: 'Start here', sectionTitles: ['Start here'] },
  { title: 'Products', sectionTitles: ['Products', ...AFUCHAT_GUIDE_GROUPS.map((group) => group.navTitle)] },
  { title: 'Build', sectionTitles: ['APIs', 'SDKs', 'Integrations', 'Guides'] },
  { title: 'Platform', sectionTitles: ['Architecture', 'Infrastructure', 'Technologies'] },
  { title: 'Updates', sectionTitles: ['Updates'] },
];

function createExpandedNavigation(
  categories: DocsNavigationCategory[],
  currentHref?: string,
): Record<string, boolean> {
  const activeCategory = categories.find((category) =>
    category.sections.some((section) => section.items.some((item) => item.href === currentHref)),
  );
  const activeSection = activeCategory?.sections.find((section) =>
    section.items.some((item) => item.href === currentHref),
  );
  return {
    ...(activeCategory ? { [`category:${activeCategory.title}`]: true } : {}),
    ...(activeSection ? { [`section:${activeSection.title}`]: true } : {}),
  };
}

function ImageWithFallback({ src, alt, className }: { src: string; alt: string; className?: string }) {
  const [available, setAvailable] = useState(true);
  if (!available) return null;
  return (
    <img
      className={`${styles.illustration}${className ? ` ${className}` : ''}`}
      src={src}
      alt={alt}
      onError={() => setAvailable(false)}
    />
  );
}

function SearchBox({ records, compact = false }: { records: SearchRecord[]; compact?: boolean }) {
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const [expanded, setExpanded] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const rootRef = useRef<HTMLDivElement>(null);
  const listId = 'docs-search-results';
  const results = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    if (!normalized) return records.slice(0, 4);
    const tokens = normalized.split(/\s+/).filter(Boolean);
    return records
      .map((record) => {
        const title = record.title.toLowerCase();
        const group = record.group.toLowerCase();
        const description = record.description.toLowerCase();
        const body = (record.searchText ?? '').toLowerCase();
        let score = 0;

        for (const token of tokens) {
          if (title === token) score += 0;
          else if (title.startsWith(token)) score += 1;
          else if (title.includes(token)) score += 2;
          else if (group.includes(token)) score += 3;
          else if (description.includes(token)) score += 4;
          else if (body.includes(token)) score += 5;
          else return null;
        }

        return { record, score };
      })
      .filter((entry): entry is { record: SearchRecord; score: number } => entry !== null)
      .sort((a, b) => a.score - b.score)
      .slice(0, 7)
      .map((entry) => entry.record);
  }, [query, records]);
  const safeActiveIndex = Math.min(activeIndex, Math.max(results.length - 1, 0));

  useEffect(() => {
    const onPointerDown = (event: PointerEvent) => {
      if (rootRef.current && !rootRef.current.contains(event.target as Node)) setExpanded(false);
    };
    const onGlobalKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      const typing = target?.matches('input, textarea, select') || target?.isContentEditable;
      const isSearchShortcut =
        ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') ||
        (event.key === '/' && !typing);
      if (!isSearchShortcut) return;
      event.preventDefault();
      setExpanded(true);
      inputRef.current?.focus();
    };
    document.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('keydown', onGlobalKeyDown);
    return () => {
      document.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('keydown', onGlobalKeyDown);
    };
  }, []);

  function handleKeyDown(event: React.KeyboardEvent<HTMLInputElement>) {
    let nextIndex = safeActiveIndex;
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      nextIndex = results.length ? (safeActiveIndex + 1) % results.length : 0;
      setActiveIndex(nextIndex);
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      nextIndex = results.length ? (safeActiveIndex - 1 + results.length) % results.length : 0;
      setActiveIndex(nextIndex);
    } else if (event.key === 'Escape') {
      event.preventDefault();
      setExpanded(false);
      inputRef.current?.blur();
    } else if (event.key === 'Enter' && query.trim() && results[nextIndex]) {
      event.preventDefault();
      window.location.assign(results[nextIndex].href);
    }
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      requestAnimationFrame(() => {
        document.getElementById(`docs-result-${nextIndex}`)?.scrollIntoView({ block: 'nearest' });
      });
    }
  }

  return (
    <div ref={rootRef} className={`${styles.searchWrap} ${compact ? styles.searchCompact : ''}`}>
      <div className={styles.searchField}>
        <Search size={17} aria-hidden="true" />
        <input
          ref={inputRef}
          type="search"
          value={query}
          onChange={(event) => {
            setQuery(event.target.value);
            setActiveIndex(0);
            setExpanded(true);
          }}
          onFocus={() => setExpanded(true)}
          onKeyDown={handleKeyDown}
          placeholder={compact ? 'Search docs' : 'Search products, APIs, and guides'}
          aria-label="Search developer documentation"
          aria-controls={listId}
          aria-expanded={expanded}
          aria-autocomplete="list"
          aria-activedescendant={expanded && results[safeActiveIndex] ? `docs-result-${safeActiveIndex}` : undefined}
        />
        {query ? (
          <button
            type="button"
            className={styles.clearSearch}
            onClick={() => {
              setQuery('');
              setActiveIndex(0);
              inputRef.current?.focus();
            }}
            aria-label="Clear search"
          >
            <X size={16} />
          </button>
        ) : (
          <kbd className={styles.searchShortcut}><Command size={12} /> K</kbd>
        )}
      </div>
      {expanded && (
        <div className={styles.searchSuggestions}>
          <p className={styles.suggestionHeading}>{query.trim() ? 'Results' : 'Popular pages'}</p>
          <ul id={listId} role="listbox" aria-label="Documentation suggestions">
            {results.map((result, index) => (
              <li key={`${result.href}-${result.group}`}>
                <Link
                  href={result.href}
                  role="option"
                  aria-selected={index === safeActiveIndex}
                  id={`docs-result-${index}`}
                  className={`${styles.searchResult} ${index === safeActiveIndex ? styles.searchResultActive : ''}`}
                  onClick={() => setExpanded(false)}
                >
                  <span className={styles.searchResultCopy}>
                    <strong>{highlightMatch(result.title, query)}</strong>
                    <span>{highlightMatch(result.description, query)}</span>
                  </span>
                  <span className={styles.searchResultGroup}>{result.group}</span>
                  <ArrowRight size={16} aria-hidden="true" />
                </Link>
              </li>
            ))}
            {results.length === 0 && (
              <li className={styles.noResults}>No matches. Try a product, API, or guide name.</li>
            )}
          </ul>
        </div>
      )}
    </div>
  );
}

function highlightMatch(text: string, query: string) {
  const tokens = query.trim().split(/\s+/).filter(Boolean);
  if (!tokens.length) return text;
  const escaped = tokens.map((token) => token.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
  const matcher = new RegExp(`(${escaped.join('|')})`, 'ig');
  return text.split(matcher).map((part, index) =>
    tokens.some((token) => part.toLowerCase() === token.toLowerCase())
      ? <mark className={styles.searchMatch} key={`${part}-${index}`}>{part}</mark>
      : part,
  );
}

export default function DocsExperience({
  sections,
  current,
  featured,
  homeHref,
}: DocsExperienceProps) {
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const navigationCategories = useMemo(() => DOCS_NAVIGATION_CATEGORIES
    .map((category) => ({
      ...category,
      sections: category.sectionTitles.flatMap((title) => sections.filter((section) => section.title === title)),
    }))
    .filter((category) => category.sections.length > 0), [sections]);
  const [expandedNavigation, setExpandedNavigation] = useState<Record<string, boolean>>(() =>
    createExpandedNavigation(navigationCategories, current?.href),
  );
  const [activeTocId, setActiveTocId] = useState(current?.sections[0]?.id ?? '');

  const records = useMemo<SearchRecord[]>(() => {
    const navRecords = sections.flatMap((group) =>
      group.items.map((item) => ({
        ...item,
        description: item.description ?? `${item.title} in ${group.title}`,
        group: group.title,
      })),
    );
    const featuredRecords = featured.map((item) => ({
      ...item,
      group: sections.find((group) => group.items.some((entry) => entry.href === item.href))?.title ?? 'Documentation',
    }));
    const unique = new Map<string, SearchRecord>();
    [...featuredRecords, ...navRecords].forEach((record) => {
      if (!unique.has(record.href)) unique.set(record.href, record);
    });
    const featuredOrder = new Map(featured.map((item, index) => [item.href, index]));
    return Array.from(unique.values()).sort((a, b) => {
      const aIndex = featuredOrder.get(a.href);
      const bIndex = featuredOrder.get(b.href);
      if (aIndex === undefined) return bIndex === undefined ? 0 : 1;
      if (bIndex === undefined) return -1;
      return aIndex - bIndex;
    });
  }, [featured, sections]);

  const allNavItems = useMemo(() => sections.flatMap((group) => group.items), [sections]);
  const currentIndex = current ? allNavItems.findIndex((item) => item.href === current.href) : -1;
  const previous = currentIndex > 0 ? allNavItems[currentIndex - 1] : undefined;
  const next = currentIndex >= 0 ? allNavItems[currentIndex + 1] : undefined;
  const showProductAvailability =
    current?.href.startsWith(`${homeHref}/products/`) && current.status === 'Coming soon';
  const showProductionProductStatus =
    current?.href.startsWith(`${homeHref}/products/`) && current.status === 'Production';
  const isProductsIndex = current?.href === `${homeHref}/products`;
  const isCloudHosting = current?.href === `${homeHref}/products/cloud-hosting`;
  const productItems = sections.find((group) => group.title === 'Products')?.items
    .filter((item) => item.href !== current?.href) ?? [];
  const sdkSlug = current?.breadcrumbs[0] === 'SDKs' && current.breadcrumbs.length > 1
    ? current.href.split('/').at(-1)
    : undefined;

  useEffect(() => {
    setExpandedNavigation(createExpandedNavigation(navigationCategories, current?.href));
  }, [current?.href, navigationCategories]);

  useEffect(() => {
    if (!current) {
      setActiveTocId('');
      return;
    }
    setActiveTocId(current.sections[0]?.id ?? '');
    if (!current.sections.length) return;

    const targets = current.sections
      .map((section) => document.getElementById(section.id))
      .filter((element): element is HTMLElement => element instanceof HTMLElement);
    if (!targets.length) return;

    const Observer = window.IntersectionObserver;
    if (typeof Observer === 'function') {
      const observer = new Observer((entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => Math.abs(a.boundingClientRect.top - window.innerHeight * 0.22) -
            Math.abs(b.boundingClientRect.top - window.innerHeight * 0.22));
        if (visible[0]) setActiveTocId(visible[0].target.id);
      }, { rootMargin: '-12% 0px -68% 0px', threshold: 0 });
      targets.forEach((target) => observer.observe(target));
      return () => observer.disconnect();
    }

    let frame = 0;
    const updateActiveSection = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const position = window.innerHeight * 0.22;
        const passed = targets.filter((target) => target.getBoundingClientRect().top <= position);
        setActiveTocId((passed[passed.length - 1] ?? targets[0]).id);
      });
    };
    updateActiveSection();
    window.addEventListener('scroll', updateActiveSection, { passive: true });
    window.addEventListener('resize', updateActiveSection);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', updateActiveSection);
      window.removeEventListener('resize', updateActiveSection);
    };
  }, [current?.href, current?.sections]);

  function renderNavigation() {
    const renderLinks = (items: DocsNavItem[], listId: string, sectionTitle: string) => (
      <ul id={listId}>
        {items.map((item) => (
          <li key={item.href}>
            <Link
              href={item.href}
              aria-current={current?.href === item.href ? 'page' : undefined}
              className={`${styles.navLink} ${current?.href === item.href ? styles.navLinkActive : ''}`}
              onClick={() => setMobileNavOpen(false)}
            >
              <ArrowRight className={styles.navLinkArrow} size={13} aria-hidden="true" />
              {item.title === sectionTitle ? `Browse all ${sectionTitle}` : item.title}
            </Link>
          </li>
        ))}
      </ul>
    );

    return (
      <nav className={styles.sidebarNav} aria-label="Documentation navigation">
        {navigationCategories.map((category, categoryIndex) => {
          const categoryKey = `category:${category.title}`;
          const categoryId = `docs-nav-category-${categoryIndex}`;
          const categoryExpanded = expandedNavigation[categoryKey] === true;
          const categoryActive = category.sections.some((section) =>
            section.items.some((item) => item.href === current?.href),
          );
          return (
            <section className={styles.navCategory} key={category.title}>
              <button
                type="button"
                className={`${styles.navCategoryToggle} ${categoryExpanded ? styles.navCategoryToggleExpanded : ''} ${categoryActive ? styles.navCategoryToggleActive : ''}`}
                aria-expanded={categoryExpanded}
                aria-controls={categoryId}
                onClick={() => setExpandedNavigation((previousState) => ({
                  ...previousState,
                  [categoryKey]: !categoryExpanded,
                }))}
              >
                <span>{category.title}</span>
                <ChevronDown size={15} aria-hidden="true" />
              </button>
              <div id={categoryId} hidden={!categoryExpanded} className={styles.navCategoryContent}>
                {category.sections.length === 1
                  ? renderLinks(category.sections[0].items, `${categoryId}-links`, category.title)
                  : category.sections.map((section, sectionIndex) => {
                    const sectionKey = `section:${section.title}`;
                    const sectionId = `${categoryId}-section-${sectionIndex}`;
                    const sectionExpanded = expandedNavigation[sectionKey] === true;
                    const sectionActive = section.items.some((item) => item.href === current?.href);
                    return (
                      <div className={styles.navSubgroup} key={section.title}>
                        <button
                          type="button"
                          className={`${styles.navSubgroupToggle} ${sectionExpanded ? styles.navSubgroupToggleExpanded : ''} ${sectionActive ? styles.navSubgroupToggleActive : ''}`}
                          aria-expanded={sectionExpanded}
                          aria-controls={sectionId}
                          onClick={() => setExpandedNavigation((previousState) => ({
                            ...previousState,
                            [sectionKey]: !sectionExpanded,
                          }))}
                        >
                          {section.title}
                          <ChevronDown size={13} aria-hidden="true" />
                        </button>
                        <div id={sectionId} hidden={!sectionExpanded}>
                          {renderLinks(section.items, `${sectionId}-links`, section.title)}
                        </div>
                      </div>
                    );
                  })}
              </div>
            </section>
          );
        })}
      </nav>
    );
  }

  return (
    <div className={styles.docs}>
      {current ? (
        <div className={styles.reader}>
          <aside className={`${styles.sidebar} ${mobileNavOpen ? styles.sidebarMobileOpen : ''}`} id="docs-mobile-navigation">
            <div className={styles.sidebarIntro}>
              <Link href={homeHref} className={styles.backHome}><ArrowLeft size={15} /> Docs home</Link>
            </div>
            {renderNavigation()}
          </aside>
          {mobileNavOpen && <button type="button" className={styles.mobileScrim} onClick={() => setMobileNavOpen(false)} aria-label="Close navigation" />}
          <main className={styles.articleColumn}>
            <div className={styles.articleTools}>
              <div className={styles.breadcrumbs} aria-label="Breadcrumb">
                <Link href={homeHref}>Docs</Link>
                {current.breadcrumbs.map((crumb, index) => (
                  <span key={`${crumb}-${index}`}>
                    <span className={styles.crumbSlash}>/</span>{crumb}
                  </span>
                ))}
              </div>
              <SearchBox records={records} compact />
              <button
                type="button"
                className={styles.mobileNavToggle}
                aria-expanded={mobileNavOpen}
                aria-controls="docs-mobile-navigation"
                onClick={() => setMobileNavOpen((open) => !open)}
              >
                {mobileNavOpen ? <X size={17} /> : <ChevronDown size={17} />}
                <span>{mobileNavOpen ? 'Close sections' : 'Sections'}</span>
              </button>
            </div>
            <article className={styles.article}>
              <header className={styles.articleHeader}>
                {sdkSlug ? (
                  <div className={styles.articleTitleWithLogo}>
                    <TechStackMark slug={sdkSlug} size={38} />
                    <h1>{current.title}</h1>
                  </div>
                ) : <h1>{current.pageTitle ?? current.title}</h1>}
                {current.tagline && <p className={styles.productTagline}>{current.tagline}</p>}
                {showProductAvailability && (
                  <p className={styles.productStatus}>
                    <ArrowRight className={styles.productStatusArrow} size={16} aria-hidden="true" />
                    <span>Docs status: Coming soon</span>
                  </p>
                )}
                {showProductionProductStatus && (
                  <p className={styles.productStatus}>
                    <ArrowRight className={styles.productStatusArrow} size={16} aria-hidden="true" />
                    <span>Product status: Production</span>
                  </p>
                )}
                {!isCloudHosting && <p className={styles.articleDescription}>{current.description}</p>}
              </header>
              {current.illustration && (
                current.illustration === AFUCHAT_ORIGIN_LOGO ? (
                  <AfuChatBrandSymbol
                    className={styles.afuchatSymbolIllustration}
                    label={current.illustrationAlt ?? 'AfuChat unified brand symbol'}
                  />
                ) : (
                  <ImageWithFallback
                    src={current.illustration}
                    alt={current.illustrationAlt ?? ''}
                    className={current.illustration.startsWith('/illustrations/docs/') ? styles.productIllustration : undefined}
                  />
                )
              )}
              <div className={styles.articleBody}>
                {current.sections.map((section) => (
                  <section key={section.id} id={section.id} className={styles.articleSection}>
                    <h2>{section.title}</h2>
                    {isProductsIndex && section.id === 'availability' ? (
                      <p>
                        <strong className={styles.articleLead}>
                          {section.body.slice(0, section.body.indexOf('. ') + 1)}
                        </strong>
                        {section.body.slice(section.body.indexOf('. ') + 1)}
                      </p>
                    ) : (section.paragraphs ?? [section.body]).map((paragraph, index) => (
                      <p key={`${section.id}-paragraph-${index}`}>{paragraph}</p>
                    ))}
                    {section.id === 'diagram' && section.bullets && (
                      <ConceptDiagram title={current.title} steps={section.bullets} />
                    )}
                    {section.steps && section.steps.length > 0 && (
                      <ol className={styles.articleSteps}>
                        {section.steps.map((step, index) => (
                          <li key={`${section.id}-step-${index}`}>{step}</li>
                        ))}
                      </ol>
                    )}
                    {isProductsIndex && section.id === 'directory' ? (
                      <div className={styles.productDirectory} aria-label="AfuChat products">
                        {productItems.map((item) => (
                          <Link key={item.href} href={item.href} className={styles.productDirectoryLink}>
                            <ArrowRight className={styles.productDirectoryArrow} size={17} aria-hidden="true" />
                            <span className={styles.productDirectoryCopy}>
                              <span className={styles.productDirectoryMeta}>
                                <strong className={styles.productDirectoryTitle}>{item.title}</strong>
                                {item.status && (
                                  <span className={styles.productDirectoryStatus}>
                                    <ArrowRight size={13} aria-hidden="true" />
                                    {item.status === 'Production' ? 'Product status' : 'Docs status'}: {item.status}
                                  </span>
                                )}
                              </span>
                              <span className={styles.productDirectoryDescription}>
                                {item.description ?? `Explore ${item.title} and its place in the AfuChat product family.`}
                              </span>
                            </span>
                          </Link>
                        ))}
                      </div>
                    ) : current.href === `${homeHref}/sdks` && section.id === 'directory' ? (
                      <SDKLogoDirectory
                        items={sections.find((group) => group.title === 'SDKs')?.items
                          .filter((item) => item.href !== current.href) ?? []}
                      />
                    ) : isCloudHosting && section.id === 'supported-project-types' && section.bullets ? (
                      <HostingTechnologyList items={section.bullets} />
                    ) : section.bullets && section.bullets.length > 0 && (
                      <ul className={styles.articleBullets}>
                        {section.bullets.map((bullet, index) => (
                          <li
                            key={`${section.id}-${index}`}
                            className={/^(Owner|Owning product|Status):/i.test(bullet)
                              ? styles.articleMetadataBullet
                              : undefined}
                          >
                            {/^(Owner|Owning product|Status):/i.test(bullet) ? (
                              <>
                                <ArrowRight className={styles.articleMetadataArrow} size={15} aria-hidden="true" />
                                <span>
                                  <strong className={styles.articleMetadataLabel}>
                                    {bullet.slice(0, bullet.indexOf(':'))}
                                  </strong>
                                  {' '}
                                  <span className={/^Status:/i.test(bullet) ? styles.articleMetadataStatusValue : undefined}>
                                    {bullet.slice(bullet.indexOf(':') + 1).trim()}
                                  </span>
                                </span>
                              </>
                            ) : isProductsIndex && section.id === 'availability'
                              ? <strong className={styles.productAvailabilityBullet}>{bullet}</strong>
                              : bullet}
                          </li>
                        ))}
                      </ul>
                    )}
                    {section.afterBullets?.map((paragraph, index) => (
                      <p key={`${section.id}-after-bullets-${index}`}>{paragraph}</p>
                    ))}
                    {section.links && section.links.length > 0 && (
                      <div className={styles.articleActions}>
                        {section.links.map((link) => (
                          link.href.startsWith('mailto:') ? (
                            <a key={link.href} href={link.href} className={styles.articleAction}>
                              {link.label}
                              <ArrowRight size={15} aria-hidden="true" />
                            </a>
                          ) : (
                            <Link key={link.href} href={link.href} className={styles.articleAction}>
                              {link.label}
                              <ArrowRight size={15} aria-hidden="true" />
                            </Link>
                          )
                        ))}
                      </div>
                    )}
                  </section>
                ))}
              </div>
              <nav className={styles.pageNav} aria-label="Previous and next documentation">
                {previous ? (
                  <Link href={previous.href} className={styles.pageNavLink}>
                    <ArrowLeft size={15} aria-hidden="true" />
                    <span>Previous</span>
                    <strong>{previous.title}</strong>
                  </Link>
                ) : <span />}
                {next && (
                  <Link href={next.href} className={`${styles.pageNavLink} ${styles.pageNavNext}`}>
                    <span>Next</span>
                    <strong>{next.title}</strong>
                    <ArrowRight size={15} aria-hidden="true" />
                  </Link>
                )}
              </nav>
            </article>
          </main>
          <aside className={styles.toc} aria-label="On this page">
            <p>On this page</p>
            <nav>
              {current.sections.map((section) => (
                <a
                  href={`#${section.id}`}
                  key={section.id}
                  aria-current={activeTocId === section.id ? 'location' : undefined}
                  className={activeTocId === section.id ? styles.tocLinkActive : undefined}
                  onClick={() => setActiveTocId(section.id)}
                >
                  {section.title}
                </a>
              ))}
            </nav>
          </aside>
        </div>
      ) : (
        <main className={styles.home}>
          <section className={styles.homeIntro}>
            <div className={styles.homeCopy}>
              <h1>Build with AfuChat.</h1>
              <p className={styles.homeDescription}>
                Find product guides, API references, and integration concepts for the AfuChat ecosystem.
              </p>
              <SearchBox records={records} />
              <p className={styles.searchHint}>Search all developer docs · Press <kbd><Command size={12} /> K</kbd></p>
            </div>
            <div className={styles.homeVisual}>
              <ImageWithFallback src={illSecDeveloper} alt="AfuChat developer platform" />
            </div>
          </section>
          <div className={styles.homeContent}>
            <section className={styles.entryPoints} aria-labelledby="entry-points-title">
              <h2 id="entry-points-title">Start here</h2>
              <div className={styles.entryPointList}>
                <Link href={`${homeHref}/overview`}>
                  <strong>Overview</strong>
                  <span>Understand the AfuChat developer ecosystem.</span>
                  <ArrowRight size={17} aria-hidden="true" />
                </Link>
                <Link href={`${homeHref}/products`}>
                  <strong>Products</strong>
                  <span>Find the product documentation you need.</span>
                  <ArrowRight size={17} aria-hidden="true" />
                </Link>
                <Link href={`${homeHref}/apis`}>
                  <strong>APIs</strong>
                  <span>Explore API families and integration concepts.</span>
                  <ArrowRight size={17} aria-hidden="true" />
                </Link>
              </div>
            </section>
            {featured.length > 0 && (
              <section className={styles.featured} aria-labelledby="popular-docs-title">
                <h2 id="popular-docs-title">Popular documentation</h2>
                <div className={styles.featuredList}>
                  {featured
                    .filter((item) => item.href !== `${homeHref}/overview` && item.href !== `${homeHref}/updates`)
                    .slice(0, 3)
                    .map((item) => (
                      <Link href={item.href} className={styles.featuredItem} key={item.href}>
                        <span className={styles.featuredText}>
                          <strong>{item.title}</strong>
                          <span>{item.description}</span>
                        </span>
                        <ArrowRight size={17} className={styles.featuredArrow} aria-hidden="true" />
                      </Link>
                    ))}
                </div>
              </section>
            )}
          </div>
        </main>
      )}
      <Footer />
    </div>
  );
}
