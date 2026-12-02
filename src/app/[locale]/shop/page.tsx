import type { Metadata } from 'next';
import { ProductGrid } from '@/components/shop/ProductGrid';
import { Kicker } from '@/components/ui/Kicker';
import { getModeFlags } from '@/config/site';
import type { Locale } from '@/i18n/config';
import { getDictionary } from '@/i18n/dictionary';
import { toCard } from '@/lib/cards';
import { cms } from '@/lib/cms';
import { getCommerce } from '@/lib/commerce';
import { pageMetadata } from '@/lib/seo';

export async function generateMetadata({ params }: { params: Promise<{ locale: Locale }> }): Promise<Metadata> {
  const { locale } = await params;
  const dict = getDictionary(locale);
  return pageMetadata({ locale, path: '/shop', title: dict.nav.allObjects, description: 'Kitchen and living objects in walnut, oak, ash, stoneware, steel and linen.' });
}

export default async function ShopPage({ params, searchParams }: { params: Promise<{ locale: Locale }>; searchParams: Promise<{ family?: string; material?: string }> }) {
  const { locale } = await params;
  const query = await searchParams;
  const split = (v?: string) => (v ?? '').split(',').filter(Boolean).slice(0, 10);
  const dict = getDictionary(locale);
  const products = await getCommerce().listProducts();
  const cards = products.map((p) => toCard(p, locale, dict));
  const families = cms.families().map((f) => ({ key: f.key, name: f.name }));
  return (
    <div className="container-cg pb-32 pt-16 sm:pt-24">
      <div className="grid-editorial mb-14 gap-y-6">
        <div className="col-span-4 md:col-span-6 lg:col-span-7">
          <Kicker>{dict.nav.shop}</Kicker>
          <h1 className="serif mt-6 text-hero font-light">{dict.nav.allObjects}</h1>
        </div>
        <p className="col-span-4 self-end text-muted md:col-span-5 lg:col-span-4 lg:col-start-9">
          The first CROW & GRAIN objects are still being designed and prototyped. Nothing is available to purchase yet — join the waiting list to hear first.
        </p>
      </div>
      <ProductGrid
        key={`${query.family ?? ''}|${query.material ?? ''}`}
        cards={cards}
        notes={getModeFlags().showConceptImageryNotes}
        families={families}
        initialFamily={split(query.family)}
        initialMaterial={split(query.material)}
      />
    </div>
  );
}
