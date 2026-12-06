'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Check,
  ChevronDown,
  Command,
  FileText,
  Github,
  Search,
  X,
} from 'lucide-react';
import { DEVELOPER_DOCS, DOC_NAV_SECTIONS } from './developer-docs';
import styles from './Pro.module.css';

type DocRecord = {
  title: string;
  href: string;
  description: string;
  group: string;
  searchText?: string;
};

const categoryDescriptions: Record<string, string> = {
  'Start here': 'Get oriented in the AfuChat ecosystem.',
  Products: 'Explore products and their capabilities.',
  APIs: 'Find API families by product and capability.',
  SDKs: 'Language-specific SDK planning notes.',
  Technologies: 'Protocols, patterns, and technical references.',
  Infrastructure: 'Shared services across the ecosystem.',
  Integrations: 'Connections between products and services.',
  Guides: 'Practical concepts for planning an integration.',
  Architecture: 'How product and platform pieces fit together.',
  Updates: 'Announcements from the developer team.',
};

function emphasizeMatch(label: string, query: string) {
  const needle = query.trim();
  if (!needle) return label;
  const index = label.toLowerCase().indexOf(needle.toLowerCase());
  if (index < 0) return label;
  return <>
    {label.slice(0, index)}
    <mark className={styles.match}>{label.slice(index, index + needle.length)}</mark>
    {label.slice(index + needle.length)}
  </>;
}

export function Pro() {
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const [searchFocused, setSearchFocused] = useState(false);
  const [categoriesOpen, setCategoriesOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const categoryRef = useRef<HTMLDivElement>(null);
  const suggestionsId = 'afu-doc-search-suggestions';

  const records = useMemo<DocRecord[]>(
    () => DEVELOPER_DOCS.map((doc) => ({
      title: doc.title,
      href: doc.href,
      description: doc.description,
      group: doc.group,
      searchText: `${doc.breadcrumbs.join(' ')} ${doc.sections.map((section) => `${section.title} ${section.body}`).join(' ')}`,
    })),
    [],
  );
  const results = useMemo(() => {
    const value = query.trim().toLowerCase();
    if (!value) {
      const seen = new Set<string>();
      return records.filter((record) =>
        ['Understanding the ecosystem', 'AfuChat architecture', 'Payments integration concepts', 'Authentication concepts'].includes(record.title),
      ).filter((record) => {
        const key = record.title.toLowerCase();
        if (seen.has(key)) return false;
        seen.add(key);
        return true;
      }).slice(0, 4);
    }
    return records
      .map((record) => {
        const title = record.title.toLowerCase();
        const group = record.group.toLowerCase();
        const text = `${record.description} ${record.searchText ?? ''}`.toLowerCase();
        const score = title.startsWith(value) ? 0 : title.includes(value) ? 1 : group.includes(value) ? 2 : text.includes(value) ? 3 : 99;
        return { record, score };
      })
      .filter((item) => item.score < 99)
      .sort((a, b) => a.score - b.score || a.record.title.localeCompare(b.record.title))
      .slice(0, 7)
      .map((item) => item.record);
  }, [query, records]);
  const active = results[Math.min(activeIndex, Math.max(results.length - 1, 0))];

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  useEffect(() => {
    function onDocumentPointerDown(event: PointerEvent) {
      if (categoryRef.current && !categoryRef.current.contains(event.target as Node)) setCategoriesOpen(false);
    }
    function onKeyDown(event: KeyboardEvent) {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        inputRef.current?.focus();
      }
      if (event.key === 'Escape') {
        setCategoriesOpen(false);
        setMobileMenuOpen(false);
      }
    }
    document.addEventListener('pointerdown', onDocumentPointerDown);
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('pointerdown', onDocumentPointerDown);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, []);

  function onSearchKeyDown(event: React.KeyboardEvent<HTMLInputElement>) {
    if (event.key === 'ArrowDown' && results.length) {
      event.preventDefault();
      setActiveIndex((current) => (current + 1) % results.length);
    } else if (event.key === 'ArrowUp' && results.length) {
      event.preventDefault();
      setActiveIndex((current) => (current - 1 + results.length) % results.length);
    } else if (event.key === 'Enter' && active) {
      window.location.assign(active.href);
    }
  }

  const starts = [
    records.find((doc) => doc.title === 'Understanding the ecosystem'),
    records.find((doc) => doc.title === 'AfuChat architecture'),
    records.find((doc) => doc.title === 'Payments integration concepts'),
  ].filter((doc): doc is DocRecord => Boolean(doc));
  const categories = DOC_NAV_SECTIONS.filter((group) => group.title !== 'Start here');

  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <a href="/" className={styles.brand} aria-label="ATL Uganda home">
          <img src="/__mockup/images/atl-uganda-logo.svg" alt="" aria-hidden="true" />
          <span>ATL Uganda</span>
        </a>
        <nav className={`${styles.nav} ${mobileMenuOpen ? styles.navOpen : ''}`} aria-label="Main navigation">
          <a href="/products">Products</a>
          <a href="/partners">Partners</a>
          <div className={styles.developerMenu} ref={categoryRef}>
            <button
              type="button"
              className={styles.navActive}
              aria-haspopup="true"
              aria-expanded={categoriesOpen}
              aria-controls="developer-categories"
              onClick={() => setCategoriesOpen((open) => !open)}
              onKeyDown={(event) => {
                if (event.key === 'ArrowDown') {
                  event.preventDefault();
                  setCategoriesOpen(true);
                }
              }}
            >
              Developers <ChevronDown size={14} aria-hidden="true" className={categoriesOpen ? styles.chevronOpen : ''} />
            </button>
            {categoriesOpen && (
              <div className={styles.categoryMenu} id="developer-categories" role="region" aria-label="Developer documentation categories">
                <div className={styles.categoryIntro}>
                  <span>Developer docs</span>
                  <a href="/developers/docs">Browse all <ArrowRight size={14} /></a>
                </div>
                <div className={styles.categoryGrid}>
                  {categories.map((group) => (
                    <a
                      href={group.items[0]?.href ?? '/developers/docs'}
                      className={styles.categoryItem}
                      key={group.title}
                      onClick={() => setCategoriesOpen(false)}
                    >
                      <span>{group.title}</span>
                      <small>{categoryDescriptions[group.title] ?? `Browse ${group.title.toLowerCase()} documentation.`}</small>
                      <ArrowUpRight size={14} aria-hidden="true" />
                    </a>
                  ))}
                </div>
              </div>
            )}
          </div>
          <a href="/about">Company</a>
        </nav>
        <div className={styles.headerActions}>
          <a className={styles.github} href="https://github.com/afuchat1/Website" target="_blank" rel="noreferrer" aria-label="AfuChat on GitHub">
            <Github size={17} />
          </a>
          <button
            type="button"
            className={styles.mobileToggle}
            aria-label={mobileMenuOpen ? 'Close navigation' : 'Open navigation'}
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((open) => !open)}
          >
            {mobileMenuOpen ? <X size={20} /> : <ChevronDown size={20} />}
          </button>
        </div>
      </header>

      <main>
        <section className={styles.hero} aria-labelledby="hero-title">
          <div className={styles.heroText}>
            <h1 id="hero-title">Build with<br /><span>AfuChat.</span></h1>
            <p className={styles.heroDescription}>
              A clear place to understand the products, APIs, and ideas shaping the AfuChat ecosystem.
            </p>
            <div className={styles.searchArea}>
                <div className={styles.searchBox}>
                <Search size={19} aria-hidden="true" />
                <input
                  id="docs-search"
                  ref={inputRef}
                  type="search"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  onKeyDown={onSearchKeyDown}
                    onFocus={() => setSearchFocused(true)}
                    onBlur={() => setSearchFocused(false)}
                  placeholder="Search products, APIs, guides…"
                    aria-label="Search products, APIs, and guides"
                  role="combobox"
                  aria-autocomplete="list"
                    aria-expanded={Boolean(query || searchFocused)}
                  aria-controls={suggestionsId}
                  aria-activedescendant={active ? `afu-doc-result-${Math.min(activeIndex, results.length - 1)}` : undefined}
                  autoComplete="off"
                />
                {query ? (
                  <button type="button" className={styles.clearSearch} onClick={() => { setQuery(''); inputRef.current?.focus(); }} aria-label="Clear search">
                    <X size={16} />
                  </button>
                ) : <kbd><Command size={12} /> K</kbd>}
                </div>
              {query || searchFocused ? results.length > 0 ? (
                <div className={styles.suggestions} id={suggestionsId} role="listbox" aria-label="Documentation suggestions">
                  <div className={styles.suggestionHeading}>
                    <span>{query ? 'Suggested pages' : 'Popular starting points'}</span>
                    <span className={styles.keyHelp}><ArrowUpRight size={12} /> to open</span>
                  </div>
                  {results.map((record, index) => (
                    <a
                      href={record.href}
                      key={record.href}
                      id={`afu-doc-result-${index}`}
                      role="option"
                      aria-selected={index === activeIndex}
                      className={`${styles.suggestion} ${index === activeIndex ? styles.suggestionActive : ''}`}
                      onMouseEnter={() => setActiveIndex(index)}
                    >
                      <FileText size={16} aria-hidden="true" />
                      <span className={styles.suggestionCopy}>
                        <strong>{emphasizeMatch(record.title, query)}</strong>
                        <small>{record.description}</small>
                      </span>
                      <span className={styles.suggestionGroup}>{record.group}</span>
                      <ArrowRight size={15} className={styles.suggestionArrow} aria-hidden="true" />
                    </a>
                  ))}
                </div>
              ) : (
                <div className={styles.emptySearch} role="status">
                  <strong>No documentation found for “{query}”</strong>
                  <span>Try a product name, API, or a broader topic.</span>
                </div>
              ) : null}
            </div>
            <p className={styles.shortcutHint}>Search the full documentation <span>·</span> Press <kbd>⌘ K</kbd></p>
          </div>
          <div className={styles.heroArtwork}>
            <img src="/__mockup/images/ill-sec-developer.webp" alt="Developer exploring connected AfuChat product concepts" />
          </div>
        </section>

        <section className={styles.startSection} aria-labelledby="start-title">
          <div className={styles.sectionLead}>
            <div>
              <h2 id="start-title">A good place to start</h2>
              <p>Begin with the big picture, then follow the thread that matters to your work.</p>
            </div>
            <a href="/developers/docs/guides/understand-the-ecosystem" className={styles.textLink}>Explore the ecosystem <ArrowRight size={16} /></a>
          </div>
          <div className={styles.startList}>
            {starts.map((doc, index) => (
              <a href={doc.href} className={styles.startItem} key={doc.href}>
                <span className={styles.startIcon} aria-hidden="true">
                  {index === 0 ? <BookOpen size={19} /> : index === 1 ? <ArrowUpRight size={19} /> : <Check size={19} />}
                </span>
                <span className={styles.startCopy}>
                  <strong>{doc.title}</strong>
                  <small>{doc.description}</small>
                </span>
                <span className={styles.startType}>{doc.group}</span>
                <ArrowRight size={17} className={styles.startArrow} aria-hidden="true" />
              </a>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
