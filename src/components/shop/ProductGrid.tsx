'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useMemo, useRef, useState } from 'react';
import { useI18n } from '@/components/layout/i18n-context';
import { useStore } from '@/components/layout/store';
import { Icon } from '@/components/ui/Icon';
import { Media } from '@/components/ui/Media';
import { formatMoney } from '@/lib/format';
import type { MediaPlaceholder } from '@/lib/types';

export type CardData = {
  id: string;
  slug: string;
  reference: string;
  title: string;
  subtitle: string;
  family: string;
  familyName: string;
  materials: { slug: string; name: string }[];
  price?: number;
  currency: string;
  statusKey: string;
  statusLabel: string;
  availabilityKey: 'in-stock' | 'preorder' | 'out-of-stock' | 'unavailable';
  fixture: boolean;
  primary: MediaPlaceholder;
  secondary?: MediaPlaceholder;
  swatches: { color: string; label: string }[];
  testBag: boolean;
  variantId?: string;
  createdAt: string;
  summary: string;
};

type Sort = 'featured' | 'newest' | 'price-asc' | 'price-desc';
const PRICE_BANDS = [
  { key: 'u50', test: (p: number) => p < 50, label: '< 50' },
  { key: '50-100', test: (p: number) => p >= 50 && p <= 100, label: '50 – 100' },
  { key: 'o100', test: (p: number) => p > 100, label: '> 100' },
] as const;

const toggle = (list: string[], v: string) => (list.includes(v) ? list.filter((x) => x !== v) : [...list, v]);

export function ProductGrid({ cards, notes, families, initialFamily, initialMaterial }: { cards: CardData[]; notes: boolean; families: { key: string; name: string }[]; initialFamily?: string[]; initialMaterial?: string[] }) {
  const { dict, locale } = useI18n();
  const pathname = usePathname();
  // Filters render server-side unfiltered (no CSR bail-out), then pick up URL
  // parameters after mount; only filtered deep links re-render.
  const fromServer = initialFamily !== undefined || initialMaterial !== undefined;
  const [family, setFamily] = useState<string[]>(initialFamily ?? []);
  const [material, setMaterial] = useState<string[]>(initialMaterial ?? []);
  const [urlReady, setUrlReady] = useState(fromServer);
  const [price, setPrice] = useState<string[]>([]);
  const [availability, setAvailability] = useState<string[]>([]);
  const [sort, setSort] = useState<Sort>('featured');
  const [view, setView] = useState<'grid' | 'editorial'>('grid');
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [quick, setQuick] = useState<CardData | null>(null);

  useEffect(() => {
    if (fromServer) return;
    const params = new URLSearchParams(window.location.search);
    const split = (key: string) => params.get(key)?.split(',').filter(Boolean) ?? [];
    setFamily(split('family'));
    setMaterial(split('material'));
    setUrlReady(true);
  }, [fromServer]);

  useEffect(() => {
    if (!urlReady) return;
    const next = new URLSearchParams();
    if (family.length) next.set('family', family.join(','));
    if (material.length) next.set('material', material.join(','));
    const qs = next.toString();
    if (`?${qs}` === window.location.search || (!qs && !window.location.search)) return;
    // Native history update: no server round trip, integrates with the App Router.
    window.history.replaceState(null, '', qs ? `${pathname}?${qs}` : pathname);
  }, [family, material, pathname, urlReady]);

  const materials = useMemo(() => {
    const map = new Map<string, string>();
    cards.forEach((c) => c.materials.forEach((m) => map.set(m.slug, m.name)));
    return [...map.entries()];
  }, [cards]);
  const statuses = useMemo(() => [...new Map(cards.map((c) => [c.availabilityKey, c.availabilityKey])).keys()], [cards]);
  const availabilityLabel: Record<CardData['availabilityKey'], string> = {
    'in-stock': dict.status.available,
    preorder: dict.status['coming-soon'],
    'out-of-stock': 'Out of stock',
    unavailable: dict.status.notForSale,
  };

  const filtered = useMemo(() => {
    const list = cards.filter(
      (c) =>
        (!family.length || family.includes(c.family)) &&
        (!material.length || c.materials.some((m) => material.includes(m.slug))) &&
        (!price.length || (c.price !== undefined && PRICE_BANDS.some((b) => price.includes(b.key) && b.test(c.price!)))) &&
        (!availability.length || availability.includes(c.availabilityKey)),
    );
    const byPrice = (a: CardData, b: CardData) => (a.price ?? Infinity) - (b.price ?? Infinity);
    if (sort === 'newest') return [...list].sort((a, b) => b.createdAt.localeCompare(a.createdAt));
    if (sort === 'price-asc') return [...list].sort(byPrice);
    if (sort === 'price-desc') return [...list].sort((a, b) => (b.price ?? -1) - (a.price ?? -1));
    return list;
  }, [cards, family, material, price, availability, sort]);

  const anyPriced = cards.some((c) => c.price !== undefined);
  const active = family.length + material.length + price.length + availability.length;
  const clear = () => {
    setFamily([]);
    setMaterial([]);
    setPrice([]);
    setAvailability([]);
  };

  const Group = ({ title, options, value, onToggle }: { title: string; options: [string, string][]; value: string[]; onToggle: (v: string) => void }) => (
    <fieldset className="border-t border-espresso/12 py-5">
      <legend className="label float-left mb-3 w-full">{title}</legend>
      <div className="clear-both space-y-1">
        {options.map(([key, label]) => (
          <label key={key} className="flex min-h-10 cursor-pointer items-center gap-3 text-ui">
            <input type="checkbox" checked={value.includes(key)} onChange={() => onToggle(key)} className="h-4 w-4 accent-espresso" />
            <span>{label}</span>
          </label>
        ))}
      </div>
    </fieldset>
  );

  const filterPanel = (
    <div>
      <Group title={dict.shop.family} options={families.map((f) => [f.key, f.name])} value={family} onToggle={(v) => setFamily((x) => toggle(x, v))} />
      <Group title={dict.shop.material} options={materials} value={material} onToggle={(v) => setMaterial((x) => toggle(x, v))} />
      {anyPriced && <Group title={`${dict.shop.price} (EUR)`} options={PRICE_BANDS.map((b) => [b.key, b.label])} value={price} onToggle={(v) => setPrice((x) => toggle(x, v))} />}
      <Group title={dict.shop.availability} options={statuses.map((s) => [s, availabilityLabel[s]])} value={availability} onToggle={(v) => setAvailability((x) => toggle(x, v))} />
      {active > 0 && (
        <button type="button" onClick={clear} className="label link-cg mt-4">{dict.shop.clear}</button>
      )}
    </div>
  );

  return (
    <div>
      {/* Toolbar */}
      <div className="sticky top-[var(--header-h)] z-20 -mx-[var(--gutter)] flex items-center justify-between gap-4 border-y border-espresso/10 bg-paper/95 px-[var(--gutter)] py-3">
        <div className="flex items-center gap-6">
          <button type="button" className="label flex min-h-11 items-center gap-2 lg:hidden" onClick={() => setFiltersOpen(true)} aria-haspopup="dialog">
            <Icon name="filter" size={18} /> {dict.shop.filters}{active > 0 && <span className="num">({active})</span>}
          </button>
          <p className="num text-ui text-muted" aria-live="polite">
            {filtered.length} {filtered.length === 1 ? dict.shop.object : dict.shop.objects}
          </p>
        </div>
        <div className="flex items-center gap-5">
          <div className="hidden items-center gap-1 sm:flex" role="group" aria-label="View">
            {(['grid', 'editorial'] as const).map((v) => (
              <button key={v} type="button" aria-pressed={view === v} onClick={() => setView(v)} className="label min-h-11 px-2 text-muted aria-pressed:text-espresso aria-pressed:underline aria-pressed:underline-offset-4">
                {v === 'grid' ? dict.shop.gridView : dict.shop.editorialView}
              </button>
            ))}
          </div>
          <label className="flex items-center gap-2 text-ui">
            <span className="label text-muted">{dict.shop.sort}</span>
            <select value={sort} onChange={(e) => setSort(e.target.value as Sort)} className="min-h-11 cursor-pointer bg-transparent pr-1 text-ui focus-visible:outline-2">
              <option value="featured">{dict.shop.sortFeatured}</option>
              <option value="newest">{dict.shop.sortNewest}</option>
              {anyPriced && <option value="price-asc">{dict.shop.sortPriceAsc}</option>}
              {anyPriced && <option value="price-desc">{dict.shop.sortPriceDesc}</option>}
            </select>
          </label>
        </div>
      </div>

      <h2 className="sr-only">{dict.nav.allObjects}</h2>
      <div className="mt-10 grid gap-[var(--gutter)] lg:grid-cols-[14rem_1fr] xl:grid-cols-[16rem_1fr]">
        <aside aria-label={dict.shop.filters} className="hidden lg:block">
          <div className="sticky top-[calc(var(--header-h)+5rem)]">{filterPanel}</div>
        </aside>

        {filtered.length === 0 ? (
          <div className="py-16">
            <p className="serif text-h3">{dict.shop.empty}</p>
            <p className="mt-3 text-muted">{dict.shop.emptyHint}</p>
            <button type="button" onClick={clear} className="btn btn-ghost mt-8">{dict.shop.clear}</button>
          </div>
        ) : (
          <ul className={view === 'grid' ? 'grid grid-cols-2 gap-x-[var(--gutter)] gap-y-14 md:grid-cols-3' : 'grid grid-cols-1 gap-y-20 md:grid-cols-6 md:gap-x-[var(--gutter)]'}>
            {filtered.map((c, i) => (
              <li key={c.id} className={view === 'editorial' ? (i % 3 === 0 ? 'md:col-span-4' : i % 3 === 1 ? 'md:col-span-2 md:mt-40' : 'md:col-span-3 md:col-start-2') : ''}>
                <ProductCard card={c} notes={notes} onQuick={() => setQuick(c)} large={view === 'editorial' && i % 3 === 0} />
              </li>
            ))}
          </ul>
        )}
      </div>

      <FilterDrawer open={filtersOpen} onClose={() => setFiltersOpen(false)} title={dict.shop.filters} count={filtered.length} countLabel={dict.shop.objects}>
        {filterPanel}
      </FilterDrawer>
      <QuickView card={quick} onClose={() => setQuick(null)} notes={notes} locale={locale} />
    </div>
  );
}

export function ProductCard({ card, notes, onQuick, large = false }: { card: CardData; notes: boolean; onQuick?: () => void; large?: boolean }) {
  const { dict, locale } = useI18n();
  const { wishlist, toggleWishlist } = useStore();
  const saved = wishlist.includes(card.id);
  return (
    <article className="group">
      <div className="relative">
        <Link href={`/${locale}/products/${card.slug}`} className="block" aria-label={card.title}>
          <Media media={card.primary} locale={locale} notes={notes} captionHidden sizes={large ? '(min-width: 768px) 55vw, 100vw' : '(min-width: 768px) 25vw, 50vw'} />
          {card.secondary && (
            <div className="absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100" aria-hidden="true">
              <Media media={{ ...card.secondary, aspect: card.primary.aspect }} locale={locale} reveal={false} notes={notes} captionHidden />
            </div>
          )}
        </Link>
        <button type="button" onClick={() => toggleWishlist(card.id)} aria-pressed={saved} aria-label={saved ? dict.shop.removeFromWishlist : dict.shop.addToWishlist} className="absolute right-2 top-2 z-[3] flex h-10 w-10 items-center justify-center bg-paper/85 text-espresso">
          <Icon name="heart" size={18} fill={saved ? 'currentColor' : 'none'} />
        </button>
        {onQuick && (
          <button type="button" onClick={onQuick} className="label absolute inset-x-2 bottom-2 z-[3] hidden min-h-10 bg-paper/90 opacity-0 transition-opacity duration-300 focus-visible:opacity-100 group-hover:opacity-100 md:block">
            {dict.shop.quickView}
          </button>
        )}
      </div>
      <div className="mt-4 flex items-start justify-between gap-4">
        <div className="min-w-0">
          <h3 className={`serif leading-tight ${large ? 'text-h3' : 'text-[1.375rem]'}`}>
            <Link href={`/${locale}/products/${card.slug}`}>{card.title}</Link>
          </h3>
          <p className="mt-0.5 truncate text-ui text-muted">{card.materials.map((m) => m.name).join(', ') || card.subtitle}</p>
        </div>
        <p className="num shrink-0 text-ui">{card.price !== undefined ? formatMoney(card.price, card.currency, locale) : ''}</p>
      </div>
      <div className="mt-2 flex items-center gap-3">
        {card.swatches.map((s) => (
          <span key={s.label} title={s.label} className="h-3 w-3 rounded-full ring-1 ring-espresso/20" style={{ background: s.color }}>
            <span className="sr-only">{s.label}</span>
          </span>
        ))}
        <span className={`label ${card.availabilityKey === 'in-stock' ? 'text-olive-ink' : 'text-muted'}`}>{card.statusLabel}</span>
      </div>
      {card.fixture && <p className="label mt-1 text-clay-ink">{dict.status.fixture}</p>}
    </article>
  );
}

function FilterDrawer({ open, onClose, title, children, count, countLabel }: { open: boolean; onClose: () => void; title: string; children: React.ReactNode; count: number; countLabel: string }) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);
  return (
    <dialog ref={ref} onClose={onClose} aria-label={title} className="mb-0 mt-auto max-h-[85dvh] w-full max-w-none bg-paper p-0 text-espresso">
      <div className="flex max-h-[85dvh] flex-col">
        <div className="flex items-center justify-between border-b border-espresso/10 px-[var(--gutter)] py-3">
          <h2 className="label">{title}</h2>
          <button type="button" onClick={onClose} className="flex h-11 w-11 items-center justify-center" aria-label="Close"><Icon name="close" /></button>
        </div>
        <div className="overflow-y-auto px-[var(--gutter)] pb-4">{children}</div>
        <div className="border-t border-espresso/10 p-[var(--gutter)]">
          <button type="button" onClick={onClose} className="btn btn-solid w-full">{count} {countLabel}</button>
        </div>
      </div>
    </dialog>
  );
}

function QuickView({ card, onClose, notes, locale }: { card: CardData | null; onClose: () => void; notes: boolean; locale: string }) {
  const { dict } = useI18n();
  const { addToBag } = useStore();
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (card && !d.open) d.showModal();
    if (!card && d.open) d.close();
  }, [card]);
  return (
    <dialog ref={ref} onClose={onClose} onClick={(e) => e.target === ref.current && onClose()} aria-labelledby="qv-title" className="m-auto w-[min(60rem,calc(100vw-2rem))] max-w-none bg-paper p-0 text-espresso">
      {card && (
        <div className="grid md:grid-cols-2">
          <Media media={card.primary} locale={locale as 'en'} notes={notes} reveal={false} sizes="30rem" />
          <div className="relative flex flex-col p-8">
            <button type="button" onClick={onClose} className="absolute right-3 top-3 flex h-11 w-11 items-center justify-center" aria-label={dict.nav.close}><Icon name="close" /></button>
            <p className="label text-muted">{card.familyName}</p>
            <h2 id="qv-title" className="serif mt-3 text-product">{card.title}</h2>
            <p className="mt-1 text-muted">{card.subtitle}</p>
            <p className="num mt-6 text-body">{card.price !== undefined ? formatMoney(card.price, card.currency, locale as 'en') : dict.status.priceTbc}</p>
            <p className="mt-6 text-ui text-muted">{card.summary}</p>
            <p className="label mt-6">{card.statusLabel}</p>
            {card.fixture && <p className="label mt-1 text-clay-ink">{dict.status.fixture}</p>}
            <div className="mt-auto flex flex-col gap-3 pt-8">
              {card.testBag && card.variantId ? (
                <button type="button" className="btn btn-solid" onClick={() => { addToBag(card.id, card.variantId!); onClose(); }}>{dict.shop.addToBag} · test</button>
              ) : (
                <p className="text-ui text-muted">{dict.status.notForSale}</p>
              )}
              <Link href={`/${locale}/products/${card.slug}`} className="label link-cg w-fit" onClick={onClose}>{dict.common.learnMore}</Link>
            </div>
          </div>
        </div>
      )}
    </dialog>
  );
}
