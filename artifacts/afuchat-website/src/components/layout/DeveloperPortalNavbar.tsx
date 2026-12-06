'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ArrowRight, ChevronDown, Menu, X } from 'lucide-react';
import { DEVELOPER_DOC_MENU_GROUPS } from '@/data/developer-doc-menu';

const overviewHref = '/developers';
const docsHref = '/developers/docs';
const updatesHref = '/developers/docs/updates';

function slug(value: string) {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, '-');
}

export default function DeveloperPortalNavbar() {
  const pathname = usePathname() ?? '';
  const [openGroup, setOpenGroup] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileGroup, setMobileGroup] = useState<string | null>(null);
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    setOpenGroup(null);
    setMobileOpen(false);
    setMobileGroup(null);
  }, [pathname]);

  useEffect(() => {
    const onPointerDown = (event: PointerEvent) => {
      if (headerRef.current && !headerRef.current.contains(event.target as Node)) {
        setOpenGroup(null);
      }
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpenGroup(null);
        setMobileOpen(false);
        setMobileGroup(null);
      }
    };
    document.addEventListener('pointerdown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('pointerdown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, []);

  const activeLinkClass = 'text-[#873F29] dark:text-[#1F95FF]';
  const inactiveLinkClass = 'text-[#6B5B4F] hover:text-[#30251F] dark:text-white/70 dark:hover:text-white';

  const linkClass = (href: string) => {
    const active = pathname === href || (href !== overviewHref && pathname.startsWith(href));
    return `text-sm font-medium transition-colors ${active ? activeLinkClass : inactiveLinkClass}`;
  };

  const closeMenus = () => {
    setOpenGroup(null);
    setMobileOpen(false);
    setMobileGroup(null);
  };

  return (
    <header
      ref={headerRef}
      className="fixed left-0 right-0 top-0 z-[60] bg-[#F4EBDD]/95 backdrop-blur-xl dark:bg-[#040c1e]/95"
    >
      <div className="max-container container-pad flex h-16 items-center justify-between gap-5">
        <Link
          href={overviewHref}
          aria-label="AfuChat Developers overview"
          onClick={closeMenus}
          className="flex shrink-0 items-center gap-2.5"
        >
          <img
            src="/assets/atl-uganda-logo.svg"
            alt=""
            aria-hidden="true"
            width={34}
            height={34}
            className="h-[34px] w-[34px] object-contain brightness-0 dark:invert"
          />
          <span className="text-sm font-bold tracking-tight text-[#30251F] sm:text-base dark:text-white">
            AfuChat <span className="font-medium text-[#6B5B4F] dark:text-white/55">Developers</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-6 lg:flex" aria-label="Developer navigation">
          <Link href={overviewHref} className={linkClass(overviewHref)} onClick={closeMenus}>
            Overview
          </Link>
          <Link href={docsHref} className={linkClass(docsHref)} onClick={closeMenus}>
            Documentation
          </Link>
          {DEVELOPER_DOC_MENU_GROUPS.map((group) => {
            const menuId = `developer-menu-${slug(group.title)}`;
            const active = pathname.startsWith(group.href) ||
              group.items.some((item) => pathname.startsWith(item.href));
            const expanded = openGroup === group.title;
            return (
              <div
                key={group.title}
                className="relative"
              >
                <button
                  type="button"
                  aria-haspopup="true"
                  aria-expanded={expanded}
                  aria-controls={menuId}
                  className={`flex items-center gap-1.5 py-5 text-sm font-medium transition-colors ${
                    active || expanded ? activeLinkClass : inactiveLinkClass
                  }`}
                  onClick={() => setOpenGroup((current) => current === group.title ? null : group.title)}
                  onKeyDown={(event) => {
                    if (event.key === 'ArrowDown') {
                      event.preventDefault();
                      setOpenGroup(group.title);
                      requestAnimationFrame(() => {
                        document.querySelector<HTMLElement>(`#${menuId} a`)?.focus();
                      });
                    }
                  }}
                >
                  {group.title}
                  <ChevronDown size={14} className={`transition-transform ${expanded ? 'rotate-180' : ''}`} />
                </button>
                {expanded && (
                  <div
                    id={menuId}
                    role="region"
                    aria-label={`${group.title} documentation`}
                    className={`absolute right-0 top-full max-h-[calc(100dvh-80px)] overflow-x-hidden overflow-y-auto overscroll-contain rounded-b-xl bg-[#FBF6EC] py-3 text-[#30251F] shadow-2xl shadow-black/20 dark:bg-[#071329] dark:text-white dark:shadow-black/50 ${
                      group.title === 'Products' ? 'w-[min(38rem,calc(100vw-2rem))]' : 'w-[min(25rem,calc(100vw-2rem))]'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-4 px-5 pb-3">
                      <span className="text-sm font-semibold text-[#30251F] dark:text-white">{group.title}</span>
                      <Link
                        href={group.href}
                        aria-current={pathname === group.href ? 'page' : undefined}
                        className={`inline-flex items-center gap-1 text-xs font-semibold transition-colors ${
                          pathname === group.href
                            ? 'text-[#873F29] dark:text-[#1F95FF]'
                            : 'text-[#A95032] hover:text-[#873F29] dark:text-[#1F95FF] dark:hover:text-[#6C63FF]'
                        }`}
                        onClick={closeMenus}
                      >
                        Browse all <ArrowRight size={13} aria-hidden="true" />
                      </Link>
                    </div>
                    <div className={`grid ${group.title === 'Products' ? 'grid-cols-2' : 'grid-cols-1'}`}>
                      {group.items.map((item) => {
                        const itemActive = pathname === item.href || pathname.startsWith(`${item.href}/`);
                        return (
                          <Link
                            key={item.href}
                            href={item.href}
                            aria-current={itemActive ? 'page' : undefined}
                            className={`flex items-center gap-2 px-5 py-2.5 text-sm transition-colors ${
                              itemActive
                                ? 'bg-[#EFE3D1] font-semibold text-[#873F29] dark:bg-white/10 dark:text-white'
                                : 'text-[#59483C] hover:bg-[#EFE3D1] hover:text-[#30251F] dark:text-white/70 dark:hover:bg-white/5 dark:hover:text-white'
                            }`}
                            onClick={closeMenus}
                          >
                            <ArrowRight size={14} className={itemActive ? 'text-[#A95032] dark:text-[#1F95FF]' : 'text-[#A18D78] dark:text-white/40'} aria-hidden="true" />
                            {item.title}
                          </Link>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
          <Link href={updatesHref} className={linkClass(updatesHref)} onClick={closeMenus}>
            Updates
          </Link>
        </nav>

        <button
          type="button"
          className="grid h-10 w-10 place-items-center text-[#59483C] transition-colors hover:text-[#A95032] lg:hidden dark:text-white/75 dark:hover:text-[#1F95FF]"
          aria-label={mobileOpen ? 'Close developer navigation' : 'Open developer navigation'}
          aria-expanded={mobileOpen}
          aria-controls="developer-mobile-navigation"
          onClick={() => setMobileOpen((open) => !open)}
        >
          {mobileOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {mobileOpen && (
        <nav
          id="developer-mobile-navigation"
          className="max-h-[calc(100dvh-64px)] touch-pan-y overflow-x-hidden overflow-y-auto overscroll-contain bg-[#F4EBDD] px-5 pb-6 pt-2 lg:hidden dark:bg-[#040c1e]"
          aria-label="Developer navigation"
        >
          <Link href={overviewHref} aria-current={pathname === overviewHref ? 'page' : undefined} className="flex items-center justify-between py-3.5 text-base font-medium text-[#59483C] hover:text-[#A95032] dark:text-white/80 dark:hover:text-[#1F95FF]" onClick={closeMenus}>
            Overview <ArrowRight size={16} className={pathname === overviewHref ? 'text-[#A95032] dark:text-[#1F95FF]' : 'text-[#A18D78] dark:text-white/40'} aria-hidden="true" />
          </Link>
          <Link href={docsHref} aria-current={pathname.startsWith(docsHref) ? 'page' : undefined} className={`flex items-center justify-between py-3.5 text-base font-medium transition-colors ${pathname.startsWith(docsHref) ? 'text-[#873F29] dark:text-[#1F95FF]' : 'text-[#59483C] hover:text-[#A95032] dark:text-white/80 dark:hover:text-[#1F95FF]'}`} onClick={closeMenus}>
            Documentation <ArrowRight size={16} className={pathname.startsWith(docsHref) ? 'text-[#A95032] dark:text-[#1F95FF]' : 'text-[#A18D78] dark:text-white/40'} aria-hidden="true" />
          </Link>
          {DEVELOPER_DOC_MENU_GROUPS.map((group) => {
            const menuId = `developer-mobile-${slug(group.title)}`;
            const expanded = mobileGroup === group.title;
            return (
              <section key={group.title}>
                  <button
                  type="button"
                    className={`flex w-full items-center justify-between py-3.5 text-base font-medium transition-colors ${
                      pathname.startsWith(group.href) || group.items.some((item) => pathname === item.href)
                        ? 'text-[#873F29] dark:text-[#1F95FF]'
                        : 'text-[#59483C] hover:text-[#A95032] dark:text-white/80 dark:hover:text-[#1F95FF]'
                    }`}
                  aria-expanded={expanded}
                  aria-controls={menuId}
                  onClick={() => setMobileGroup((current) => current === group.title ? null : group.title)}
                >
                  {group.title}
                  <ChevronDown size={18} className={`transition-transform ${expanded ? 'rotate-180' : ''}`} />
                </button>
                {expanded && (
                  <div id={menuId} className="grid grid-cols-2 gap-x-4 pb-2 pl-3">
                    <Link href={group.href} aria-current={pathname === group.href ? 'page' : undefined} className="col-span-2 flex items-center gap-2 py-2.5 text-sm font-semibold text-[#A95032] dark:text-[#1F95FF]" onClick={closeMenus}>
                      <ArrowRight size={14} aria-hidden="true" /> Browse all {group.title}
                    </Link>
                    {group.items.map((item) => {
                      const itemActive = pathname === item.href || pathname.startsWith(`${item.href}/`);
                      return (
                        <Link
                          key={item.href}
                          href={item.href}
                          aria-current={itemActive ? 'page' : undefined}
                          className={`flex items-center gap-2 py-2.5 text-sm transition-colors ${
                            itemActive
                              ? 'font-semibold text-[#873F29] dark:text-[#1F95FF]'
                              : 'text-[#59483C] hover:text-[#30251F] dark:text-white/65 dark:hover:text-white'
                          }`}
                          onClick={closeMenus}
                        >
                          <ArrowRight size={13} className={itemActive ? 'text-[#A95032] dark:text-[#1F95FF]' : 'text-[#A18D78] dark:text-white/40'} aria-hidden="true" />
                          {item.title}
                        </Link>
                      );
                    })}
                  </div>
                )}
              </section>
            );
          })}
          <Link href={updatesHref} aria-current={pathname === updatesHref ? 'page' : undefined} className={`flex items-center justify-between py-3.5 text-base font-medium transition-colors ${pathname === updatesHref ? 'text-[#873F29] dark:text-[#1F95FF]' : 'text-[#59483C] hover:text-[#A95032] dark:text-white/80 dark:hover:text-[#1F95FF]'}`} onClick={closeMenus}>
            Updates <ArrowRight size={16} className={pathname === updatesHref ? 'text-[#A95032] dark:text-[#1F95FF]' : 'text-[#A18D78] dark:text-white/40'} aria-hidden="true" />
          </Link>
        </nav>
      )}
    </header>
  );
}
