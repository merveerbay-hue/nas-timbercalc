import type { Metadata } from 'next';
import { getModeFlags, siteUrl } from '@/config/site';
import { DEFAULT_LOCALE, LOCALES, type Locale } from '@/i18n/config';

/** Localized metadata with canonical + hreflang alternates for a locale-less path. */
export const pageMetadata = ({ locale, path, title, description, image }: { locale: Locale; path: string; title: string; description: string; image?: string }): Metadata => {
  const base = siteUrl();
  const flags = getModeFlags();
  const languages = Object.fromEntries(LOCALES.map((l) => [l, `${base}/${l}${path}`]));
  return {
    title,
    description,
    alternates: { canonical: `${base}/${locale}${path}`, languages: { ...languages, 'x-default': `${base}/${DEFAULT_LOCALE}${path}` } },
    openGraph: { title, description, url: `${base}/${locale}${path}`, siteName: 'CROW & GRAIN', locale, type: 'website', images: [image ?? '/brand/og-default.png'] },
    twitter: { card: 'summary_large_image', title, description },
    robots: flags.allowIndexing ? { index: true, follow: true } : { index: false, follow: false, nocache: true, googleBot: { index: false, follow: false } },
  };
};
