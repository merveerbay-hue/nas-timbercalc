'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect, useMemo, useRef, useState } from 'react';
import { Icon } from '@/components/ui/Icon';
import { useI18n } from './i18n-context';
import { searchEntries } from '@/lib/search';
import { useStore } from './store';

const SUGGESTIONS = ['Walnut', 'Linen', 'Serving', 'Coffee', 'ROOTS — FOLD', 'Care'];

export function SearchOverlay() {
  const { dict, locale } = useI18n();
  const { search, searchOpen, setSearchOpen } = useStore();
  const router = useRouter();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState('');
  const [recent, setRecent] = useState<string[]>([]);

  useEffect(() => {
    try {
      setRecent(JSON.parse(window.localStorage.getItem('cg-recent-search') ?? '[]') as string[]);
    } catch {
      /* ignore */
    }
  }, []);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (searchOpen && !dialog.open) {
      dialog.showModal();
      requestAnimationFrame(() => inputRef.current?.focus());
    }
    if (!searchOpen && dialog.open) dialog.close();
  }, [searchOpen]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen(true);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [setSearchOpen]);

  const results = useMemo(() => searchEntries(search, query), [search, query]);
  const groups = (['product', 'collection', 'material', 'journal'] as const)
    .map((type) => ({ type, items: results.filter((r) => r.type === type).slice(0, 6) }))
    .filter((g) => g.items.length > 0);
  const groupLabel = { product: dict.search.products, collection: dict.search.collections, material: dict.search.materials, journal: dict.search.journal };

  const remember = (q: string) => {
    const next = [q, ...recent.filter((r) => r !== q)].slice(0, 5);
    setRecent(next);
    try {
      window.localStorage.setItem('cg-recent-search', JSON.stringify(next));
    } catch {
      /* ignore */
    }
  };

  const close = () => setSearchOpen(false);

  return (
    <dialog
      ref={dialogRef}
      onClose={close}
      aria-label={dict.search.label}
      className="m-0 mt-0 max-h-dvh w-full max-w-none bg-paper p-0 text-espresso backdrop:bg-soil/50"
    >
      <div className="container-cg py-6 sm:py-10">
        <form
          role="search"
          onSubmit={(e) => {
            e.preventDefault();
            if (!query.trim()) return;
            remember(query.trim());
            close();
            router.push(`/${locale}/search?q=${encodeURIComponent(query.trim())}`);
          }}
          className="flex items-center gap-4 border-b border-espresso/20 pb-3"
        >
          <Icon name="search" size={24} />
          <label htmlFor="cg-search" className="sr-only">{dict.search.label}</label>
          <input
            ref={inputRef}
            id="cg-search"
            type="search"
            autoComplete="off"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={dict.search.placeholder}
            className="serif min-w-0 flex-1 bg-transparent text-[1.75rem] placeholder:text-muted/70 focus:outline-none sm:text-h3"
          />
          <button type="button" onClick={close} className="flex h-11 w-11 items-center justify-center" aria-label={dict.nav.close}>
            <Icon name="close" size={22} />
          </button>
        </form>

        <div className="mt-8 max-h-[70dvh] overflow-y-auto pb-6" aria-live="polite">
          {!query.trim() && (
            <div className="grid gap-10 sm:grid-cols-2">
              <div>
                <p className="label text-muted">{dict.search.suggestions}</p>
                <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-3">
                  {SUGGESTIONS.map((s) => (
                    <li key={s}><button type="button" className="link-quiet text-body" onClick={() => setQuery(s)}>{s}</button></li>
                  ))}
                </ul>
              </div>
              {recent.length > 0 && (
                <div>
                  <p className="label flex items-center justify-between text-muted">
                    {dict.search.recent}
                    <button type="button" className="link-quiet normal-case tracking-normal" onClick={() => { setRecent([]); try { window.localStorage.removeItem('cg-recent-search'); } catch { /* ignore */ } }}>{dict.search.clearRecent}</button>
                  </p>
                  <ul className="mt-4 space-y-2">
                    {recent.map((r) => (
                      <li key={r}><button type="button" className="link-quiet" onClick={() => setQuery(r)}>{r}</button></li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          )}

          {query.trim() && groups.length === 0 && (
            <div className="py-6">
              <p className="serif text-h3">{dict.search.noResults} “{query}”</p>
              <p className="mt-3 max-w-[48ch] text-muted">{dict.search.noResultsHint}</p>
            </div>
          )}

          {groups.length > 0 && (
            <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
              {groups.map((g) => (
                <section key={g.type} aria-label={groupLabel[g.type]}>
                  <h2 className="label text-muted">{groupLabel[g.type]}</h2>
                  <ul className="mt-4 space-y-4">
                    {g.items.map((item) => (
                      <li key={item.href}>
                        <Link href={item.href} onClick={() => { remember(query.trim()); close(); }} className="group block">
                          <span className="serif block text-[1.375rem] leading-tight group-hover:underline group-hover:decoration-1 group-hover:underline-offset-4">{item.title}</span>
                          <span className="text-ui text-muted">{item.meta}</span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </section>
              ))}
            </div>
          )}
        </div>
      </div>
    </dialog>
  );
}
