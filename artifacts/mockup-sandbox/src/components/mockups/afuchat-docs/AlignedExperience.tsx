'use client';

import {
  ArrowDownLeft,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  ChevronDown,
  Command,
  FileText,
  Github,
  Menu,
  Search,
  X,
} from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import ConceptDiagram from './ConceptDiagram';
import styles from './AlignedExperience.module.css';

function Link(props: React.ComponentProps<'a'>) {
  return <a {...props} />;
}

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
  href: string;
  description: string;
  breadcrumbs: string[];
  sections: Array<{ id: string; title: string; body: string; bullets?: string[] }>;
  illustration?: string;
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

function ImageWithFallback({ src, alt }: { src: string; alt: string }) {
  const [available, setAvailable] = useState(true);
  if (!available) return null;
  return (
    <img
      className={styles.illustration}
      src={src}
      alt={alt}
      onError={() => setAvailable(false)}
    />
  );
}

function SearchBox({
  records,
  open,
  setOpen,
  renderDialog = true,
}: {
  records: SearchRecord[];
  open: boolean;
  setOpen: (open: boolean) => void;
  renderDialog?: boolean;
}) {
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const listId = 'docs-search-results';
  const results = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    if (!normalized) return records.slice(0, 6);
    return records
      .map((record) => ({
        record,
        score: `${record.title} ${record.description} ${record.group} ${record.status ?? ''} ${record.searchText ?? ''}`
          .toLowerCase()
          .indexOf(normalized),
      }))
      .filter((entry) => entry.score >= 0)
      .sort((a, b) => a.score - b.score)
      .slice(0, 8)
      .map((entry) => entry.record);
  }, [query, records]);
  const safeActiveIndex = Math.min(activeIndex, Math.max(results.length - 1, 0));

  useEffect(() => {
    if (open) {
      setQuery('');
      setActiveIndex(0);
      requestAnimationFrame(() => inputRef.current?.focus());
    }
  }, [open]);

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
    } else if (event.key === 'Home' && results.length) {
      event.preventDefault();
      nextIndex = 0;
      setActiveIndex(nextIndex);
    } else if (event.key === 'End' && results.length) {
      event.preventDefault();
      nextIndex = results.length - 1;
      setActiveIndex(nextIndex);
    } else if (event.key === 'Escape') {
      setOpen(false);
    } else if (event.key === 'Enter' && results[nextIndex]) {
      event.preventDefault();
      window.location.assign(results[nextIndex].href);
    }
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp' || event.key === 'Home' || event.key === 'End') {
      requestAnimationFrame(() => {
        document.getElementById(`docs-result-${nextIndex}`)?.scrollIntoView({ block: 'nearest' });
      });
    }
  }

  return (
    <div className={styles.searchWrap}>
      <button
        type="button"
        className={styles.searchTrigger}
        onClick={() => setOpen(true)}
        aria-haspopup="dialog"
        aria-expanded={open}
      >
        <Search size={17} aria-hidden="true" />
        <span>Search documentation</span>
        <kbd className={styles.shortcut}><Command size={12} /> K</kbd>
      </button>
      {open && renderDialog && (
        <div className={styles.searchBackdrop} onMouseDown={(event) => {
          if (event.target === event.currentTarget) setOpen(false);
        }}>
          <section className={styles.searchDialog} role="dialog" aria-modal="true" aria-label="Search documentation">
            <div className={styles.searchInputRow}>
              <Search size={18} aria-hidden="true" />
              <input
                ref={inputRef}
                type="search"
                value={query}
                onChange={(event) => {
                  setQuery(event.target.value);
                  setActiveIndex(0);
                }}
                onKeyDown={handleKeyDown}
                placeholder="Search guides, products, and APIs…"
                aria-label="Search guides, products, and APIs"
                aria-controls={listId}
                aria-activedescendant={results[safeActiveIndex] ? `docs-result-${safeActiveIndex}` : undefined}
              />
              <button type="button" className={styles.closeSearch} onClick={() => setOpen(false)} aria-label="Close search">
                <X size={18} />
              </button>
            </div>
            <div className={styles.resultMeta}>
              <span>{query.trim() ? 'Matching documentation' : 'Suggested documentation'}</span>
              <span><kbd>↑</kbd><kbd>↓</kbd> to navigate <kbd>↵</kbd> to open</span>
            </div>
            <ul className={styles.searchResults} id={listId} role="listbox" aria-label="Search results">
              {results.map((result, index) => (
                <li key={`${result.href}-${result.group}`} role="presentation">
                  <Link
                    href={result.href}
                    className={`${styles.searchResult} ${index === safeActiveIndex ? styles.searchResultActive : ''}`}
                    role="option"
                    aria-selected={index === safeActiveIndex}
                    id={`docs-result-${index}`}
                    onClick={() => setOpen(false)}
                  >
                    <span className={styles.resultIcon}><FileText size={16} /></span>
                    <span className={styles.resultCopy}>
                      <span className={styles.resultTitle}>{highlightMatch(result.title, query)}</span>
                      <span className={styles.resultDescription}>{highlightMatch(result.description, query)}</span>
                    </span>
                    <span className={styles.resultGroup}>{result.group}</span>
                    <ArrowDownLeft size={15} className={styles.resultArrow} />
                  </Link>
                </li>
              ))}
              {results.length === 0 && (
                <li className={styles.noResults}>
                  <Search size={19} />
                  <strong>No matching pages</strong>
                  <span>Try a product name, guide title, or a broader search term.</span>
                </li>
              )}
            </ul>
            <div className={styles.searchFooter}>Searches the documentation provided here</div>
          </section>
        </div>
      )}
    </div>
  );
}

function highlightMatch(text: string, query: string) {
  const needle = query.trim();
  if (!needle) return text;
  const escaped = needle.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const matcher = new RegExp(`(${escaped})`, 'ig');
  return text.split(matcher).map((part, index) =>
    part.toLowerCase() === needle.toLowerCase()
      ? <mark className={styles.searchMatch} key={`${part}-${index}`}>{part}</mark>
      : part,
  );
}

function Status({ children }: { children: string }) {
  return <span className={styles.status}>{children}</span>;
}

export default function DocsExperience({
  sections,
  current,
  featured,
  homeHref,
}: DocsExperienceProps) {
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [mobileSiteNavOpen, setMobileSiteNavOpen] = useState(false);
  const [collapsedGroups, setCollapsedGroups] = useState<Record<string, boolean>>({});
  const [activeTocId, setActiveTocId] = useState(current?.sections[0]?.id ?? '');

  const records = useMemo<SearchRecord[]>(() => {
    const navRecords = sections.flatMap((group) =>
      group.items.map((item) => ({
        ...item,
        description: item.description ?? `${item.title} in ${group.title}`,
        group: group.title,
      })),
    );
    const featuredRecords = featured.map((item) => ({ ...item, group: 'Featured' }));
    const unique = new Map<string, SearchRecord>();
    [...navRecords, ...featuredRecords].forEach((record) => {
      if (!unique.has(record.href)) unique.set(record.href, record);
    });
    return Array.from(unique.values());
  }, [featured, sections]);

  const allNavItems = useMemo(() => sections.flatMap((group) => group.items), [sections]);
  const currentIndex = current ? allNavItems.findIndex((item) => item.href === current.href) : -1;
  const previous = currentIndex > 0 ? allNavItems[currentIndex - 1] : undefined;
  const next = currentIndex >= 0 ? allNavItems[currentIndex + 1] : undefined;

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

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setSearchOpen(true);
      }
    }
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  function renderNavigation() {
    return (
      <nav className={styles.sidebarNav} aria-label="Documentation navigation">
        {sections.map((group, groupIndex) => {
          const groupId = `docs-nav-group-${groupIndex}`;
          const isExpanded = collapsedGroups[group.title] !== true;
          const activeItem = group.items.find((item) => item.href === current?.href);
          const visibleItems = isExpanded ? group.items : activeItem ? [activeItem] : [];
          return (
          <section className={styles.navGroup} key={group.title}>
            <button
              type="button"
              className={`${styles.navGroupToggle} ${isExpanded ? styles.navGroupToggleExpanded : ''}`}
              aria-expanded={isExpanded}
              aria-controls={groupId}
              onClick={() => setCollapsedGroups((previousState) => ({
                ...previousState,
                [group.title]: isExpanded,
              }))}
            >
              <span>{group.title}</span>
              <ChevronDown size={14} aria-hidden="true" />
            </button>
            <ul id={groupId} hidden={!isExpanded && !activeItem}>
              {visibleItems.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={current?.href === item.href ? 'page' : undefined}
                    className={`${styles.navLink} ${current?.href === item.href ? styles.navLinkActive : ''}`}
                    onClick={() => setMobileNavOpen(false)}
                  >
                    <span>{item.title}</span>
                    {item.status && <Status>{item.status}</Status>}
                  </Link>
                </li>
              ))}
            </ul>
          </section>
          );
        })}
      </nav>
    );
  }

  return (
    <div className={styles.docs}>
      <header className={styles.topbar}>
        <Link href="/" className={styles.brand} aria-label="ATL Uganda home">
          <img
            className={styles.brandMark}
            src="/__mockup/images/atl-uganda-logo.svg"
            alt=""
            aria-hidden="true"
            width={32}
            height={32}
          />
          <span>ATL Uganda</span>
        </Link>
        <nav id="afuchat-main-navigation" className={`${styles.topNav} ${mobileSiteNavOpen ? styles.topNavOpen : ''}`} aria-label="Main navigation">
          {[
            { label: 'Products', href: '/products' },
            { label: 'Partners', href: '/partners' },
            { label: 'Developers', href: '/developers' },
            { label: 'Company', href: '/about' },
          ].map((item) => (
            <Link href={item.href} key={item.label} onClick={() => setMobileSiteNavOpen(false)}>
              {item.label}
            </Link>
          ))}
        </nav>
        <div className={styles.topbarRight}>
          <a className={styles.githubLink} href="https://github.com/afuchat1/Website" target="_blank" rel="noopener noreferrer" aria-label="AfuChat on GitHub">
            <Github size={15} aria-hidden="true" />
          </a>
          <SearchBox records={records} open={searchOpen} setOpen={setSearchOpen} />
          <button
            type="button"
            className={styles.siteMenuToggle}
            aria-expanded={mobileSiteNavOpen}
            aria-controls="afuchat-main-navigation"
            aria-label={mobileSiteNavOpen ? 'Close main navigation' : 'Open main navigation'}
            onClick={() => setMobileSiteNavOpen((open) => !open)}
          >
            {mobileSiteNavOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
          {current && <button
            type="button"
            className={styles.mobileNavToggle}
            aria-expanded={mobileNavOpen}
            aria-controls="docs-mobile-navigation"
            onClick={() => setMobileNavOpen((open) => !open)}
          >
            {mobileNavOpen ? <X size={18} /> : <ChevronDown size={18} />}
            <span>{mobileNavOpen ? 'Close' : 'Browse'}</span>
          </button>}
        </div>
      </header>

      {current ? (
        <div className={styles.reader}>
          <aside className={`${styles.sidebar} ${mobileNavOpen ? styles.sidebarMobileOpen : ''}`} id="docs-mobile-navigation">
            <div className={styles.sidebarIntro}>
              <Link href={homeHref} className={styles.backHome}><ArrowLeft size={15} /> All documentation</Link>
              <p>Developer documentation</p>
            </div>
            {renderNavigation()}
          </aside>
          {mobileNavOpen && <button type="button" className={styles.mobileScrim} onClick={() => setMobileNavOpen(false)} aria-label="Close navigation" />}
          <main className={styles.articleColumn}>
            <div className={styles.breadcrumbs} aria-label="Breadcrumb">
              <Link href={homeHref}>Docs</Link>
              {current.breadcrumbs.map((crumb, index) => (
                <span key={`${crumb}-${index}`}>
                  <span className={styles.crumbSlash}>/</span>{crumb}
                </span>
              ))}
            </div>
            <article className={styles.article}>
              <header className={styles.articleHeader}>
                <p className={styles.eyebrow}>DEVELOPER DOCUMENTATION</p>
                <h1>{current.title}</h1>
                <Status>{current.status ?? 'Conceptual'}</Status>
                <p className={styles.articleDescription}>{current.description}</p>
              </header>
              {current.illustration && <ImageWithFallback src={current.illustration} alt="" />}
              <div className={styles.articleBody}>
                {current.sections.map((section) => (
                  <section key={section.id} id={section.id} className={styles.articleSection}>
                    <h2>{section.title}</h2>
                    <p>{section.body}</p>
                    {section.id === 'diagram' && section.bullets && (
                      <ConceptDiagram title={current.title} steps={section.bullets} />
                    )}
                    {section.bullets && section.bullets.length > 0 && (
                      <ul className={styles.articleBullets}>
                        {section.bullets.map((bullet, index) => <li key={`${section.id}-${index}`}>{bullet}</li>)}
                      </ul>
                    )}
                  </section>
                ))}
              </div>
              <nav className={styles.pageNav} aria-label="Previous and next documentation">
                {previous ? (
                  <Link href={previous.href} className={styles.pageNavLink}>
                    <span><ArrowLeft size={15} /> Previous</span>
                    <strong>{previous.title}</strong>
                  </Link>
                ) : <span />}
                {next && (
                  <Link href={next.href} className={`${styles.pageNavLink} ${styles.pageNavNext}`}>
                    <span>Next <ArrowRight size={15} /></span>
                    <strong>{next.title}</strong>
                  </Link>
                )}
              </nav>
            </article>
          </main>
          <aside className={styles.toc} aria-label="On this page">
            <p>ON THIS PAGE</p>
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
          <div className={styles.homeIntro}>
            <div className={styles.homeCopy}>
              <p className={styles.eyebrow}>AFUCHAT DEVELOPER DOCUMENTATION</p>
              <h1>Build What’s Next with AfuChat.</h1>
              <p className={styles.homeDescription}>
                The APIs, SDKs, and infrastructure to power your next application, business, or digital experience.
              </p>
              <p className={styles.homeAttribution}>Built by AfuChat Technologies Limited. Designed for developers.</p>
              <SearchBox records={records} open={searchOpen} setOpen={setSearchOpen} />
              <p className={styles.searchHint}>Press <kbd><Command size={11} /> K</kbd> to search anywhere</p>
            </div>
            <div className={styles.homeVisual} aria-label="AfuChat product and integration diagrams">
              <ImageWithFallback src="/__mockup/images/ill-sec-developer.webp" alt="AfuChat developer working with connected product concepts" />
            </div>
          </div>
          <div className={styles.homeContent}>
            <section className={styles.directory}>
              <div className={styles.sectionHeading}>
                <div>
                  <p className={styles.eyebrow}>REFERENCE LIBRARY</p>
                  <h2>Explore the documentation</h2>
                </div>
                <BookOpen size={21} aria-hidden="true" />
              </div>
              <div className={styles.directoryGrid}>
                {sections.slice(0, 4).map((group, index) => (
                  <section className={styles.directoryGroup} key={group.title}>
                    <div className={styles.directoryTitle}>
                      <span className={styles.groupIndex}>{String(index + 1).padStart(2, '0')}</span>
                      <h3>{group.title}</h3>
                    </div>
                    <ul>
                      {group.items.slice(0, 2).map((item) => (
                        <li key={item.href}>
                          <Link href={item.href} className={styles.directoryLink}>
                            <span>{item.title}</span>
                            {item.status && <Status>{item.status}</Status>}
                            <ArrowRight size={15} />
                          </Link>
                        </li>
                      ))}
                      {group.items.length === 0 && <li className={styles.emptyGroup}>More documentation will appear here.</li>}
                    </ul>
                  </section>
                ))}
              </div>
            </section>
            {featured.length > 0 && (
              <section className={styles.featured}>
                <div className={styles.sectionHeading}>
                  <div>
                    <p className={styles.eyebrow}>A GOOD PLACE TO START</p>
                    <h2>Featured documentation</h2>
                  </div>
                  <span className={styles.featuredCount}>{String(featured.length).padStart(2, '0')} PAGES</span>
                </div>
                <div className={styles.featuredList}>
                  {featured.slice(0, 3).map((item, index) => (
                    <Link href={item.href} className={styles.featuredItem} key={item.href}>
                      <span className={styles.featuredNumber}>{String(index + 1).padStart(2, '0')}</span>
                      <span className={styles.featuredText}>
                        <strong>{item.title}</strong>
                        <span>{item.description}</span>
                      </span>
                      {item.status && <Status>{item.status}</Status>}
                      <ArrowRight size={17} className={styles.featuredArrow} />
                    </Link>
                  ))}
                </div>
              </section>
            )}
          </div>
          <footer className={styles.homeFooter}>
            <span>AfuChat Developer Documentation</span>
            <span>Clear answers for building with AfuChat.</span>
          </footer>
        </main>
      )}
    </div>
  );
}
