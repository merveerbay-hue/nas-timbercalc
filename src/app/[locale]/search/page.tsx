import type { Metadata } from 'next';
import Link from 'next/link';
import { cms } from '@/lib/cms';
import { getCommerce } from '@/lib/commerce';
import { t, type Locale } from '@/i18n/config';
import { getDictionary } from '@/i18n/dictionary';
import { searchEntries, type SearchEntry } from '@/lib/search';

export const dynamic = 'force-dynamic';
export const metadata: Metadata = { title: 'Search', robots: { index: false, follow: true } };

export default async function SearchPage({ params, searchParams }: { params: Promise<{ locale: Locale }>; searchParams: Promise<{ q?: string }> }) {
  const { locale } = await params;
  const { q = '' } = await searchParams;
  const dict = getDictionary(locale);
  const products = await getCommerce().listProducts();
  const entries: SearchEntry[] = [
    ...products.map((p) => ({ type: 'product' as const, title: t(p.title, locale), href: `/${locale}/products/${p.slug}`, meta: t(p.subtitle, locale), keywords: [p.family, ...p.materials, ...t(p.functions, locale)].join(' ') })),
    ...cms.materials().map((m) => ({ type: 'material' as const, title: t(m.name, locale), href: `/${locale}/materials/${m.slug}`, meta: t(m.kicker, locale), keywords: m.slug })),
    ...cms.journal().map((a) => ({ type: 'journal' as const, title: t(a.title, locale), href: `/${locale}/journal/${a.slug}`, meta: t(a.dek, locale), keywords: a.category })),
    ...cms.families().map((f) => ({ type: 'collection' as const, title: f.name, href: `/${locale}/shop?family=${f.key}`, meta: t(f.description, locale), keywords: f.key })),
  ];
  const results = searchEntries(entries, q.slice(0, 100));
  return (
    <div className="container-cg pb-32 pt-16 sm:pt-24">
      <form role="search" action={`/${locale}/search`} className="flex items-center gap-4 border-b border-espresso/20 pb-3">
        <label htmlFor="q" className="sr-only">{dict.search.label}</label>
        <input id="q" name="q" type="search" defaultValue={q} placeholder={dict.search.placeholder} className="serif min-w-0 flex-1 bg-transparent text-h3 focus:outline-none" />
        <button type="submit" className="btn btn-ghost">{dict.nav.search}</button>
      </form>
      {q && (
        <p className="num mt-8 text-muted" aria-live="polite">{results.length} results for “{q}”</p>
      )}
      {q && results.length === 0 && <p className="mt-4 max-w-[48ch]">{dict.search.noResultsHint}</p>}
      <ul className="mt-10 divide-y divide-espresso/10">
        {results.map((r) => (
          <li key={r.href} className="py-5">
            <Link href={r.href} className="group grid gap-1 sm:grid-cols-[10rem_1fr]">
              <span className="label text-muted">{r.type}</span>
              <span><span className="serif text-[1.5rem] group-hover:underline group-hover:underline-offset-4">{r.title}</span><span className="block text-ui text-muted">{r.meta}</span></span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
