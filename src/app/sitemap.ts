import type { MetadataRoute } from 'next';
import { getModeFlags, siteUrl } from '@/config/site';
import { collections, products } from '@/content/catalog';
import { careGuides, journal, materials } from '@/content/editorial';
import { DEFAULT_LOCALE, LOCALES } from '@/i18n/config';
import { isVisible } from '@/lib/lifecycle';

/** Locale-aware sitemap with hreflang alternates. Empty until launch mode C. */
export default function sitemap(): MetadataRoute.Sitemap {
  const flags = getModeFlags();
  if (!flags.allowIndexing) return [];
  const base = siteUrl();
  const paths = [
    '', '/shop', '/philosophy', '/materials', '/journal', '/care', '/trade', '/rituals', '/contact',
    ...collections.filter((c) => isVisible(c, flags)).map((c) => `/collections/${c.slug}`),
    ...products.filter((p) => isVisible(p, flags)).map((p) => `/products/${p.slug}`),
    ...materials.filter((m) => isVisible(m, flags)).map((m) => `/materials/${m.slug}`),
    ...journal.filter((a) => isVisible(a, flags)).map((a) => `/journal/${a.slug}`),
    ...careGuides.filter((g) => isVisible(g, flags)).map((g) => `/care/${g.slug}`),
  ];
  return paths.map((path) => ({
    url: `${base}/${DEFAULT_LOCALE}${path}`,
    alternates: { languages: Object.fromEntries(LOCALES.map((l) => [l, `${base}/${l}${path}`])) },
  }));
}
