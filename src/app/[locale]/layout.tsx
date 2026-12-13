import '../globals.css';
import { fontVariables } from '../fonts';
import type { Metadata, Viewport } from 'next';
import { notFound } from 'next/navigation';
import type { ReactNode } from 'react';
import { BagDrawer } from '@/components/layout/BagDrawer';
import { Footer } from '@/components/layout/Footer';
import { Header } from '@/components/layout/Header';
import { I18nProvider } from '@/components/layout/i18n-context';
import { SearchOverlay } from '@/components/layout/SearchOverlay';
import { StoreProvider, type ProductSummary } from '@/components/layout/store';
import { Scenes } from '@/components/motion/Scenes';
import { MediaOverridesProvider } from '@/components/ui/MediaOverrides';
import { Reveal } from '@/components/ui/Reveal';
import { mediaOverrides } from '@/lib/admin/store';
import { getModeFlags, siteUrl } from '@/config/site';
import { PREVIEW_MARKET, markets } from '@/content/markets';
import { isLocale, LOCALES, t, type Locale } from '@/i18n/config';
import { getDictionary } from '@/i18n/dictionary';
import { cms } from '@/lib/cms';
import { getCommerce } from '@/lib/commerce';
import { canAddToTestBag } from '@/lib/lifecycle';
import type { SearchEntry } from '@/lib/search';
import { pageMetadata } from '@/lib/seo';

export const generateStaticParams = () => LOCALES.map((locale) => ({ locale }));

export const viewport: Viewport = { themeColor: '#352516', width: 'device-width', initialScale: 1 };

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  return {
    metadataBase: new URL(siteUrl()),
    title: { default: 'CROW & GRAIN — clever by nature.', template: '%s — CROW & GRAIN' },
    ...pageMetadata({
      locale,
      path: '',
      title: 'CROW & GRAIN — clever by nature.',
      description: t(cms.brand().positioning, locale) + ' Premium kitchen & living objects in natural materials.',
    }),
  };
}

export default async function LocaleLayout({ children, params }: { children: ReactNode; params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const locale: Locale = raw;
  const dict = getDictionary(locale);
  const flags = getModeFlags();
  const commerce = getCommerce();
  const [products, collections] = await Promise.all([commerce.listProducts(), commerce.listCollections()]);
  const previewCurrency = markets.find((m) => m.code === PREVIEW_MARKET)?.currency ?? 'EUR';

  const summaries: ProductSummary[] = products.map((p) => {
    const variant = p.variants[0];
    const primary = p.media.find((m) => m.role === 'primary')?.media;
    return {
      id: p.id,
      slug: p.slug,
      title: t(p.title, locale),
      subtitle: t(p.subtitle, locale),
      family: p.family,
      materials: p.materials,
      functions: t(p.functions, locale),
      variantId: variant?.id,
      variantTitle: variant ? t(variant.title, locale) : undefined,
      price: variant?.prices[previewCurrency],
      currency: previewCurrency,
      tone: primary?.kind === 'placeholder' ? primary.tone : 'paper',
      fixture: Boolean(p.fixture),
      testBag: canAddToTestBag(p, flags),
    };
  });

  const search: SearchEntry[] = [
    ...summaries.map((p) => ({ type: 'product' as const, title: p.title, href: `/${locale}/products/${p.slug}`, meta: p.subtitle, keywords: [p.family, ...p.materials, ...p.functions].join(' ') })),
    ...collections.map((c) => ({ type: 'collection' as const, title: t(c.title, locale), href: `/${locale}/collections/${c.slug}`, meta: t(c.statement, locale), keywords: 'collection roots walnut oak ash stoneware linen' })),
    ...cms.families().map((f) => ({ type: 'collection' as const, title: f.name, href: `/${locale}/shop?family=${f.key}`, meta: t(f.description, locale), keywords: f.key })),
    ...cms.materials().map((m) => ({ type: 'material' as const, title: t(m.name, locale), href: `/${locale}/materials/${m.slug}`, meta: t(m.kicker, locale), keywords: `${m.slug} material ${t(m.characteristics, locale).join(' ')}` })),
    ...cms.journal().map((a) => ({ type: 'journal' as const, title: t(a.title, locale), href: `/${locale}/journal/${a.slug}`, meta: t(a.dek, locale), keywords: a.category })),
    ...cms.careGuides().map((g) => ({ type: 'journal' as const, title: t(g.title, locale), href: `/${locale}/care/${g.slug}`, meta: dict.nav.care, keywords: 'care cleaning maintenance' })),
  ];

  const navFamilies = cms.families().map((f) => ({ key: f.key, name: f.name, description: t(f.description, locale), planned: f.status === 'planned' }));

  const orgJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'CROW & GRAIN',
    slogan: 'clever by nature.',
    url: siteUrl(),
    logo: `${siteUrl()}/brand/cg-monogram-espresso-transparent.png`,
  };

  return (
    <html lang={locale} className={fontVariables}>
      <body className="min-h-dvh">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }} />
        <I18nProvider locale={locale} dict={dict}>
          <MediaOverridesProvider value={mediaOverrides()}>
          <StoreProvider products={summaries} search={search} checkoutEnabled={flags.checkoutEnabled}>
            <Header families={navFamilies} modeBanner={flags.mode === 'A'} />
            <main id="main" tabIndex={-1} className="focus:outline-none">
              {children}
            </main>
            <Footer locale={locale} dict={dict} brand={cms.brand()} />
            <BagDrawer />
            <SearchOverlay />
            <Reveal />
            <Scenes />
          </StoreProvider>
          </MediaOverridesProvider>
        </I18nProvider>
      </body>
    </html>
  );
}
