'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { Icon } from '@/components/ui/Icon';
import { Wordmark } from '@/components/ui/Logo';
import { Media } from '@/components/ui/Media';
import type { MediaPlaceholder } from '@/lib/types';
import { useI18n } from './i18n-context';
import { LocaleSwitcher } from './LocaleSwitcher';
import { useStore } from './store';

export type NavFamily = { key: string; name: string; description: string; planned: boolean };

type Panel = 'shop' | 'collections' | null;

const FEATURE: MediaPlaceholder = {
  kind: 'placeholder',
  shotId: 'NAV-FOLD',
  tone: 'walnut',
  aspect: '4/5',
  brief: 'ROOTS — FOLD elevated, three-quarter view, soft window light.',
};

export function Header({ families, modeBanner }: { families: NavFamily[]; modeBanner: boolean }) {
  const { locale, dict } = useI18n();
  const pathname = usePathname();
  const { bag, wishlist, setBagOpen, setSearchOpen } = useStore();
  const [panel, setPanel] = useState<Panel>(null);
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const isHome = pathname === `/${locale}`;
  const overlay = isHome && !scrolled && panel === null;
  const bagCount = bag.reduce((sum, l) => sum + l.quantity, 0);
  const href = (path: string) => `/${locale}${path}`;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setPanel(null);
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (menuOpen && !dialog.open) dialog.showModal();
    if (!menuOpen && dialog.open) dialog.close();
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

  const ink = overlay ? 'text-linen' : 'text-espresso';
  const primary = [
    { key: 'shop' as const, label: dict.nav.shop, path: '/shop' },
    { key: 'collections' as const, label: dict.nav.collections, path: '/collections/roots' },
    { key: null, label: dict.nav.philosophy, path: '/philosophy' },
    { key: null, label: dict.nav.journal, path: '/journal' },
    { key: null, label: dict.nav.trade, path: '/trade' },
  ];

  return (
    <>
      <a href="#main" className="label fixed left-4 top-4 z-[100] -translate-y-24 bg-espresso px-4 py-3 text-linen focus:translate-y-0">
        {dict.nav.skip}
      </a>
      {modeBanner && (
        <div className="label relative z-50 bg-soil px-4 py-2 text-center text-linen/80">{dict.mode.banner}</div>
      )}
      <header
        className={`sticky top-0 z-40 transition-colors duration-300 ${ink} ${overlay ? 'bg-transparent' : 'border-b border-espresso/10 bg-paper/95 backdrop-blur-[2px]'}`}
        style={isHome ? { marginBottom: 'calc(var(--header-h) * -1)' } : undefined}
        onMouseLeave={scheduleClose}
      >
        <div className="container-cg grid h-[var(--header-h)] grid-cols-[1fr_auto_1fr] items-center">
          {/* Left: primary nav (desktop) / menu button (mobile) */}
          <nav aria-label="Primary" className="flex items-center">
            <button type="button" className="-ml-2 flex h-11 w-11 items-center justify-center lg:hidden" aria-label={dict.nav.menu} aria-expanded={menuOpen} onClick={() => setMenuOpen(true)}>
              <Icon name="menu" size={22} />
            </button>
            <ul className="hidden items-center gap-7 lg:flex">
              {primary.map((item) => (
                <li key={item.path} onMouseEnter={() => (item.key ? open(item.key) : scheduleClose())}>
                  {item.key ? (
                    <button
                      type="button"
                      className={`label link-quiet flex min-h-11 items-center ${panel === item.key ? '!bg-[length:100%_1px]' : ''}`}
                      aria-expanded={panel === item.key}
                      aria-controls={`panel-${item.key}`}
                      onClick={() => setPanel(panel === item.key ? null : item.key)}
                      onFocus={() => open(item.key)}
                    >
                      {item.label}
                    </button>
                  ) : (
                    <Link href={href(item.path)} className="label link-quiet flex min-h-11 items-center" aria-current={pathname.startsWith(href(item.path)) ? 'page' : undefined}>
                      {item.label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </nav>

          <Link href={href('')} aria-label="crow & grain — home" className="block px-4">
            <span className="hidden sm:block">
              <Wordmark tone={overlay ? 'linen' : 'espresso'} width={176} priority />
            </span>
            <span className="block sm:hidden">
              <Wordmark tone={overlay ? 'linen' : 'espresso'} width={132} priority />
            </span>
          </Link>

          <div className="flex items-center justify-end gap-1 sm:gap-2">
            <button type="button" className="flex h-11 w-11 items-center justify-center" aria-label={dict.nav.search} onClick={() => setSearchOpen(true)}>
              <Icon name="search" />
            </button>
            <div className="hidden lg:block">
              <LocaleSwitcher compact />
            </div>
            <Link href={href('/account')} className="hidden h-11 w-11 items-center justify-center sm:flex" aria-label={dict.nav.account}>
              <Icon name="account" />
            </Link>
            <Link href={href('/account#wishlist')} className="relative hidden h-11 w-11 items-center justify-center sm:flex" aria-label={`${dict.nav.wishlist} (${wishlist.length})`}>
              <Icon name="heart" />
              {wishlist.length > 0 && <span className="num absolute right-1.5 top-2">{wishlist.length}</span>}
            </Link>
            <button type="button" className="relative -mr-2 flex h-11 w-11 items-center justify-center" aria-label={`${dict.nav.bag} (${bagCount})`} onClick={() => setBagOpen(true)}>
              <Icon name="bag" />
              {bagCount > 0 && <span className="num absolute right-1.5 top-2">{bagCount}</span>}
            </button>
          </div>
        </div>

        {/* Mega menu panels */}
        <div
          id="panel-shop"
          hidden={panel !== 'shop'}
          onMouseEnter={() => open('shop')}
          className="absolute inset-x-0 top-full border-b border-espresso/10 bg-paper text-espresso"
        >
          <div className="container-cg grid-editorial py-12">
            <div className="col-span-3">
              <p className="label text-muted">{dict.nav.shop}</p>
              <Link href={href('/shop')} className="serif mt-4 block text-h3 link-quiet w-fit">{dict.nav.allObjects}</Link>
              <Link href={href('/rituals')} className="mt-3 block text-ui link-quiet w-fit">{dict.nav.rituals}</Link>
              <Link href={href('/materials')} className="mt-2 block text-ui link-quiet w-fit">{dict.nav.materials}</Link>
            </div>
            <div className="col-span-6">
              <p className="label text-muted">{dict.nav.families}</p>
              <ul className="mt-4 grid grid-cols-2 gap-x-8 gap-y-5">
                {families.map((f) => (
                  <li key={f.key}>
                    <Link href={href(`/shop?family=${f.key}`)} className="group block">
                      <span className="label tracking-[0.24em]">{f.name}</span>
                      {f.planned && <span className="label ml-2 text-muted">· {dict.status.planned}</span>}
                      <span className="mt-1 block text-ui text-muted group-hover:text-espresso">{f.description}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <Link href={href('/products/roots-fold')} className="group col-span-3 block">
              <Media media={FEATURE} locale={locale} reveal={false} sizes="20vw" />
              <p className="label mt-3">ROOTS — FOLD</p>
              <p className="text-ui text-muted">{dict.status.prototype}</p>
            </Link>
          </div>
        </div>
        <div
          id="panel-collections"
          hidden={panel !== 'collections'}
          onMouseEnter={() => open('collections')}
          className="absolute inset-x-0 top-full border-b border-espresso/10 bg-paper text-espresso"
        >
          <div className="container-cg grid-editorial py-12">
            <Link href={href('/collections/roots')} className="group col-span-5 block">
              <Media media={{ kind: 'placeholder', shotId: 'NAV-ROOTS', tone: 'oak', aspect: '16/9', brief: 'ROOTS collection still life.' }} locale={locale} reveal={false} sizes="40vw" />
            </Link>
            <div className="col-span-4 col-start-7 self-center">
              <p className="label text-muted">Collection 01</p>
              <Link href={href('/collections/roots')} className="serif mt-3 block text-h2 tracking-[0.06em]">ROOTS</Link>
              <p className="serif mt-2 text-h3 italic text-muted">Rooted in nature. Refined for everyday life.</p>
              <Link href={href('/collections/roots')} className="label link-cg mt-8 inline-block">{dict.common.explore}</Link>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile navigation */}
      <dialog
        ref={dialogRef}
        aria-label={dict.nav.menu}
        onClose={() => setMenuOpen(false)}
        className="m-0 h-dvh max-h-none w-full max-w-none bg-paper p-0 text-espresso"
      >
        <div className="flex h-full flex-col">
          <div className="container-cg flex h-[var(--header-h)] items-center justify-between border-b border-espresso/10">
            <Wordmark width={132} />
            <button type="button" className="-mr-2 flex h-11 w-11 items-center justify-center" aria-label={dict.nav.close} onClick={() => setMenuOpen(false)}>
              <Icon name="close" size={22} />
            </button>
          </div>
          <nav aria-label="Mobile" className="container-cg flex-1 overflow-y-auto py-8">
            <ul className="space-y-1">
              {primary.map((item) => (
                <li key={item.path}>
                  <Link href={href(item.path)} className="serif block py-2 text-[2.25rem] leading-tight">{item.label}</Link>
                </li>
              ))}
              <li>
                <Link href={href('/rituals')} className="serif block py-2 text-[2.25rem] leading-tight">{dict.nav.rituals}</Link>
              </li>
            </ul>
            <p className="label mt-10 text-muted">{dict.nav.families}</p>
            <ul className="mt-4 grid grid-cols-2 gap-3">
              {families.map((f) => (
                <li key={f.key}>
                  <Link href={href(`/shop?family=${f.key}`)} className="label flex min-h-11 items-center tracking-[0.22em]">{f.name}</Link>
                </li>
              ))}
            </ul>
            <div className="mt-10 grid grid-cols-2 gap-3 border-t border-espresso/10 pt-6 text-ui">
              <Link href={href('/account')} className="flex min-h-11 items-center gap-3"><Icon name="account" />{dict.nav.account}</Link>
              <Link href={href('/account#wishlist')} className="flex min-h-11 items-center gap-3"><Icon name="heart" />{dict.nav.wishlist}</Link>
              <Link href={href('/materials')} className="flex min-h-11 items-center">{dict.nav.materials}</Link>
              <Link href={href('/care')} className="flex min-h-11 items-center">{dict.nav.care}</Link>
            </div>
            <div className="mt-8">
              <LocaleSwitcher />
            </div>
          </nav>
        </div>
      </dialog>
    </>
  );
}
