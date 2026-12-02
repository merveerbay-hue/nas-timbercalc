import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Suspense } from 'react';
import { ProductGrid } from '@/components/shop/ProductGrid';
import { Kicker } from '@/components/ui/Kicker';
import { Media } from '@/components/ui/Media';
import { getModeFlags } from '@/config/site';
import { t, type Locale } from '@/i18n/config';
import { getDictionary } from '@/i18n/dictionary';
import { toCard } from '@/lib/cards';
import { cms } from '@/lib/cms';
import { getCommerce } from '@/lib/commerce';
import { pageMetadata } from '@/lib/seo';

type Params = { params: Promise<{ locale: Locale; slug: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { locale, slug } = await params;
  const c = await getCommerce().getCollection(slug);
  if (!c) return {};
  return pageMetadata({ locale, path: `/collections/${slug}`, title: `${t(c.title, locale)} collection`, description: t(c.statement, locale) });
}

export default async function CollectionPage({ params }: Params) {
  const { locale, slug } = await params;
  const commerce = getCommerce();
  const collection = await commerce.getCollection(slug);
  if (!collection) notFound();
  const dict = getDictionary(locale);
  const notes = getModeFlags().showConceptImageryNotes;
  const products = (await commerce.listProducts()).filter((p) => p.collection === slug);
  const cards = products.map((p) => toCard(p, locale, dict));
  const families = cms.families();
  const realCount = products.filter((p) => !p.fixture).length;

  return (
    <>
      <section className="container-cg pt-12 sm:pt-20">
        <div className="grid-editorial gap-y-8">
          <div className="col-span-4 md:col-span-8 lg:col-span-8">
            <Kicker index="01">Collection</Kicker>
            <h1 className="serif mt-6 text-[clamp(4.5rem,2rem+12vw,13rem)] font-light leading-[0.85] tracking-[0.03em]">{t(collection.title, locale)}</h1>
          </div>
          <div className="col-span-4 self-end md:col-span-6 lg:col-span-4">
            <p className="serif text-h3 italic">{t(collection.statement, locale)}</p>
          </div>
        </div>
      </section>
      <div className="container-cg mt-12 sm:mt-16">
        <Media media={collection.hero} locale={locale} notes={notes} priority sizes="100vw" />
      </div>

      <section className="container-cg py-20 sm:py-28">
        <div className="grid-editorial gap-y-10">
          <div className="col-span-4 md:col-span-3 lg:col-span-3">
            <p className="num label text-muted">{realCount} {realCount === 1 ? dict.shop.object : dict.shop.objects} · {dict.status.prototype}</p>
          </div>
          <div className="col-span-4 space-y-5 md:col-span-5 lg:col-span-6 lg:col-start-5">
            {t(collection.intro, locale).map((p, i) => (
              <p key={i} className={i === 0 ? 'serif text-[1.75rem] leading-snug' : 'text-muted'} data-reveal>{p}</p>
            ))}
          </div>
        </div>

        <div className="mt-20 border-t border-espresso/12 pt-10">
          <p className="label text-muted">{dict.nav.families}</p>
          <ul className="mt-6 grid grid-cols-2 gap-x-[var(--gutter)] gap-y-8 md:grid-cols-4 lg:grid-cols-7">
            {families.map((f) => (
              <li key={f.key}>
                <Link href={`/${locale}/shop?family=${f.key}`} className="group block">
                  <span className={`block h-px w-8 ${f.accent === 'oak' ? 'bg-oak' : f.accent === 'olive' ? 'bg-olive' : 'bg-clay'}`} aria-hidden="true" />
                  <span className="label mt-4 block tracking-[0.24em]">{f.name}</span>
                  <span className="mt-2 block text-[13px] leading-snug text-muted">{t(f.description, locale)}</span>
                  {f.status === 'planned' && <span className="label mt-2 block text-muted">{dict.status.planned}</span>}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="container-cg pb-32" aria-label={dict.nav.allObjects}>
        <Suspense>
          <ProductGrid cards={cards} notes={notes} families={families.map((f) => ({ key: f.key, name: f.name }))} />
        </Suspense>
      </section>
    </>
  );
}
