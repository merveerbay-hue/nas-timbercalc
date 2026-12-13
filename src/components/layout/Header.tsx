'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { Icon } from '@/components/ui/Icon';
import { Wordmark } from '@/components/ui/Logo';
import { LOCALES, type Locale } from '@/i18n/config';
import { useI18n } from './i18n-context';
import { useStore } from './store';

export type NavFamily = { key: string; name: string; description: string; planned: boolean };

type Panel = 'shop' | 'collections';
type NavLink = { label: string; path: string };
type NavItem = { label: string; path: string; panel?: Panel };

const swapLocale = (pathname: string, next: Locale) => pathname.replace(/^\/(en|tr|de)(?=\/|$)/, `/${next}`);

/** Six-dot menu mark: a 3 × 2 grid of 2 px squares. */
function MenuDots() {
  return (
    <span className="grid h-2 w-3.5 grid-cols-3 gap-1" aria-hidden="true">
      {Array.from({ length: 6 }, (_, i) => (
        <span key={i} className="h-0.5 w-0.5 bg-current" />
      ))}
    </span>
  );
}

function Chevron({ back = false }: { back?: boolean }) {
  return (
    <svg width="6" height="10" viewBox="0 0 6 10" fill="none" stroke="currentColor" strokeWidth="1" aria-hidden="true" className={back ? 'rotate-180' : undefined}>
      <path d="M1 1l4 4-4 4" />
    </svg>
  );
}

function Languages({ className = '' }: { className?: string }) {
  const { locale } = useI18n();
  const pathname = usePathname();
  return (
    <ul className={`flex items-center ${className}`}>
      {LOCALES.map((l, i) => (
        <li key={l} className="flex items-center">
          {i > 0 && <span className="px-1.5 text-muted" aria-hidden="true">|</span>}
          <Link
            href={swapLocale(pathname, l)}
            hrefLang={l}
            lang={l}
            aria-current={l === locale ? 'true' : undefined}
            className={`nav-fade ${l === locale ? 'text-espresso' : 'text-muted hover:text-espresso'}`}
          >
            {l.charAt(0).toUpperCase() + l.slice(1)}
          </Link>
        </li>
      ))}
    </ul>
  );
}

export function Header({ families, modeBanner }: { families: NavFamily[]; modeBanner: boolean }) {
  const { locale, dict } = useI18n();
  const pathname = usePathname();
  const { bag, wishlist, setBagOpen, setSearchOpen } = useStore();
  const [panel, setPanel] = useState<Panel | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [subPanel, setSubPanel] = useState<Panel | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const isHome = pathname === `/${locale}`;
  const bagCount = bag.reduce((sum, l) => sum + l.quantity, 0);
  const href = (path: string) => `/${locale}${path}`;

  const primary: NavItem[] = [
    { label: dict.nav.shop, path: '/shop', panel: 'shop' },
    { label: dict.nav.collections, path: '/collections/roots', panel: 'collections' },
    { label: dict.nav.philosophy, path: '/philosophy' },
    { label: dict.nav.journal, path: '/journal' },
    { label: dict.nav.trade, path: '/trade' },
  ];

  const panels: Record<Panel, { title: string; columns: NavLink[][] }> = {
    shop: {
      title: dict.nav.shop,
      columns: [
        [
          { label: dict.nav.allObjects, path: '/shop' },
          { label: dict.nav.rituals, path: '/rituals' },
          { label: dict.nav.materials, path: '/materials' },
        ],
        families.map((f) => ({ label: f.name.charAt(0) + f.name.slice(1).toLowerCase(), path: `/shop?family=${f.key}` })),
      ],
    },
    collections: {
      title: dict.nav.collections,
      columns: [[{ label: 'ROOTS', path: '/collections/roots' }, { label: 'ROOTS — FOLD', path: '/products/roots-fold' }]],
    },
  };

  useEffect(() => {
    setPanel(null);
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (menuOpen && !dialog.open) dialog.showModal();
    if (!menuOpen && dialog.open) dialog.close();
    if (!menuOpen) setSubPanel(null);
  }, [menuOpen]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setPanel(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const open = (p: Panel) => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setPanel(p);
  };
  const scheduleClose = () => {
    closeTimer.current = setTimeout(() => setPanel(null), 140);
  };

  const iconBtn = 'relative flex h-11 w-11 items-center justify-center';
  const bagButton = (
    <button type="button" className={`${iconBtn} -mr-3 lg:-mr-3`} aria-label={`${dict.nav.bag} (${bagCount})`} onClick={() => setBagOpen(true)}>
      <Icon name="bag" size={18} />
      {bagCount > 0 && <span className="num absolute right-1 top-1.5 text-[12px]">{bagCount}</span>}
    </button>
  );

  return (
    <>
      <a href="#main" className="fixed left-4 top-4 z-[100] -translate-y-24 bg-espresso px-4 py-3 text-chalk focus:translate-y-0">
        {dict.nav.skip}
      </a>
      {modeBanner && <div className="relative z-50 bg-espresso px-4 py-2 text-center text-[13px] text-chalk">{dict.mode.banner}</div>}

      <header
        className="sticky top-0 z-40 bg-paper text-[16px] leading-[22px] text-espresso"
        style={isHome ? { marginBottom: 'calc(var(--header-h) * -1)' } : undefined}
        onMouseLeave={scheduleClose}
      >
        {/* Row 1: search · logo · languages and account */}
        <div className="nav-x grid h-[3.75rem] grid-cols-[1fr_auto_1fr] items-center">
          <div className="flex items-center">
            <button type="button" className="flex h-11 w-11 items-center justify-start lg:hidden" aria-label={dict.nav.menu} aria-expanded={menuOpen} onClick={() => setMenuOpen(true)}>
              <MenuDots />
            </button>
            <button type="button" className="nav-fade hidden min-h-11 items-center gap-2.5 hover:text-muted lg:flex" onClick={() => setSearchOpen(true)}>
              <Icon name="search" size={15} />
              {dict.nav.search}
            </button>
          </div>

          <Link href={href('')} aria-label="crow & grain — home" className="block">
            <Wordmark tone="espresso" width={140} priority />
          </Link>

          <div className="flex items-center justify-end">
            <Languages className="mr-4 hidden lg:flex" />
            <Link href={href('/account')} className={`${iconBtn} hidden lg:flex`} aria-label={dict.nav.account}>
              <Icon name="account" size={18} />
            </Link>
            <Link href={href('/account#wishlist')} className={`${iconBtn} hidden lg:flex`} aria-label={`${dict.nav.wishlist} (${wishlist.length})`}>
              <Icon name="heart" size={18} />
              {wishlist.length > 0 && <span className="num absolute right-1 top-1.5 text-[12px]">{wishlist.length}</span>}
            </Link>
            <button type="button" className={`${iconBtn} lg:hidden`} aria-label={dict.nav.search} onClick={() => setSearchOpen(true)}>
              <Icon name="search" size={15} />
            </button>
            {bagButton}
          </div>
        </div>

        {/* Row 2: primary navigation (desktop) */}
        <nav aria-label="Primary" className="hidden h-[3.75rem] justify-center lg:flex">
          <ul className="flex">
            {primary.map((item) => {
              const current = pathname.startsWith(href(item.path.split('/').slice(0, 2).join('/')));
              const active = item.panel ? panel === item.panel : false;
              const cls = `nav-link nav-fade ${active || current ? 'is-active' : ''}`;
              return (
                <li key={item.path} className="flex" onMouseEnter={() => (item.panel ? open(item.panel) : scheduleClose())}>
                  {item.panel ? (
                    <button
                      type="button"
                      className={cls}
                      aria-expanded={active}
                      aria-controls={`panel-${item.panel}`}
                      onClick={() => setPanel(active ? null : (item.panel ?? null))}
                      onFocus={() => item.panel && open(item.panel)}
                    >
                      {item.label}
                    </button>
                  ) : (
                    <Link href={href(item.path)} className={cls} aria-current={current ? 'page' : undefined}>
                      {item.label}
                    </Link>
                  )}
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Drop-down panels (desktop) */}
        {(Object.keys(panels) as Panel[]).map((key) => (
          <div
            key={key}
            id={`panel-${key}`}
            hidden={panel !== key}
            onMouseEnter={() => open(key)}
            className="nav-drop absolute inset-x-0 top-full hidden bg-chalk lg:block"
          >
            <div className="nav-x flex gap-0 pb-24 pt-10">
              <p className="w-[12.5rem] shrink-0 text-muted">{panels[key].title}</p>
              {panels[key].columns.map((col, ci) => (
                <ul key={ci} className="w-[15rem] space-y-5 leading-[22px]">
                  {col.map((l) => (
                    <li key={l.path}>
                      <Link href={href(l.path)} className="nav-fade hover:text-muted">{l.label}</Link>
                    </li>
                  ))}
                </ul>
              ))}
            </div>
          </div>
        ))}
      </header>

      {/* Dimmed page behind an open drop-down */}
      <div
        aria-hidden="true"
        className={`nav-dim fixed inset-0 z-30 hidden bg-espresso/35 lg:block ${panel ? 'is-on' : ''}`}
        onMouseEnter={() => setPanel(null)}
      />

      {/* Mobile navigation */}
      <dialog
        ref={dialogRef}
        aria-label={dict.nav.menu}
        onClose={() => setMenuOpen(false)}
        className="m-0 h-dvh max-h-none w-full max-w-none bg-chalk p-0 text-[15px] leading-5 text-espresso backdrop:bg-transparent"
      >
        <div className="flex h-full flex-col">
          <div className="nav-x grid h-[3.75rem] shrink-0 grid-cols-[1fr_auto_1fr] items-center bg-paper">
            <button type="button" className="flex h-11 w-11 items-center justify-start" aria-label={dict.nav.close} onClick={() => setMenuOpen(false)}>
              <svg width="10" height="10" viewBox="0 0 10 10" stroke="currentColor" strokeWidth="1" aria-hidden="true">
                <path d="M.5.5l9 9M9.5.5l-9 9" />
              </svg>
            </button>
            <Link href={href('')} aria-label="crow & grain — home" className="block">
              <Wordmark width={140} />
            </Link>
            <div className="flex justify-end">
              <button
                type="button"
                className="flex h-11 w-11 items-center justify-end"
                aria-label={dict.nav.search}
                onClick={() => {
                  setMenuOpen(false);
                  setSearchOpen(true);
                }}
              >
                <Icon name="search" size={15} />
              </button>
            </div>
          </div>

          <div className="relative flex-1 overflow-hidden">
            <div className={`nav-slide flex h-full w-[200%] ${subPanel ? '-translate-x-1/2' : ''}`}>
              {/* Level 1 */}
              <nav aria-label="Mobile" className="nav-x h-full w-1/2 overflow-y-auto overscroll-contain pt-8" inert={subPanel !== null}>
                <ul>
                  {primary.map((item) => (
                    <li key={item.path}>
                      {item.panel ? (
                        <button type="button" className="flex min-h-11 w-full items-center justify-between text-[15px]" onClick={() => setSubPanel(item.panel ?? null)}>
                          {item.label}
                          <Chevron />
                        </button>
                      ) : (
                        <Link href={href(item.path)} className="flex min-h-11 items-center text-[15px]">
                          {item.label}
                        </Link>
                      )}
                    </li>
                  ))}
                </ul>
                <Languages className="mt-3 min-h-11 text-[15px]" />
                <div className="mt-1 flex items-center gap-6 text-[15px]">
                  <Link href={href('/account')} className="flex min-h-11 items-center gap-2.5">
                    <Icon name="account" size={16} />
                    {dict.nav.account}
                  </Link>
                  <Link href={href('/account#wishlist')} className="flex min-h-11 items-center gap-2.5">
                    <Icon name="heart" size={16} />
                    {dict.nav.wishlist}
                  </Link>
                </div>
              </nav>

              {/* Level 2 */}
              <div className="nav-x h-full w-1/2 overflow-y-auto overscroll-contain pt-8" inert={subPanel === null}>
                {subPanel && (
                  <>
                    <button type="button" className="flex min-h-11 items-center gap-3 text-[15px] text-muted" onClick={() => setSubPanel(null)}>
                      <Chevron back />
                      {panels[subPanel].title}
                    </button>
                    <ul className="mt-2">
                      {panels[subPanel].columns.flat().map((l) => (
                        <li key={l.path}>
                          <Link href={href(l.path)} className="flex min-h-11 items-center text-[15px]">
                            {l.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </dialog>
    </>
  );
}
