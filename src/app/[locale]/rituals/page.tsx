import type { Metadata } from 'next';
import Link from 'next/link';
import { Kicker } from '@/components/ui/Kicker';
import { Media } from '@/components/ui/Media';
import { getModeFlags } from '@/config/site';
import { t, type Locale } from '@/i18n/config';
import { getDictionary } from '@/i18n/dictionary';
import { cms } from '@/lib/cms';
import { getCommerce } from '@/lib/commerce';
import { pageMetadata } from '@/lib/seo';

export async function generateMetadata({ params }: { params: Promise<{ locale: Locale }> }): Promise<Metadata> {
  const { locale } = await params;
  return pageMetadata({ locale, path: '/rituals', title: 'Shop the Ritual', description: 'Curated everyday scenes and the objects that belong in them.' });
}

/**
 * Shop the Ritual (brief §18). Hotspots render only for real product
 * relationships stored on each Ritual; none exist yet, so scenes are editorial.
 */
export default async function RitualsPage({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  const dict = getDictionary(locale);
  const notes = getModeFlags().showConceptImageryNotes;
  const products = await getCommerce().listProducts();
  const rituals = cms.rituals();
  return (
    <>
      <section className="container-cg pb-16 pt-16 sm:pt-24">
        <div className="grid-editorial gap-y-6">
          <div className="col-span-4 md:col-span-8 lg:col-span-8">
            <Kicker>{dict.nav.rituals}</Kicker>
            <h1 className="serif mt-6 text-display font-light">Made for the moments in between.</h1>
          </div>
          <p className="col-span-4 self-end text-muted md:col-span-6 lg:col-span-3 lg:col-start-10">Five everyday scenes. As objects become available, each scene will show exactly which ones it holds.</p>
        </div>
        <nav aria-label="Scenes" className="mt-12 flex flex-wrap gap-x-8 gap-y-3 border-y border-espresso/12 py-4">
          {rituals.map((r) => <a key={r.slug} href={`#${r.slug}`} className="link-quiet text-ui">{t(r.title, locale)}</a>)}
        </nav>
      </section>
      {rituals.map((r, i) => {
        const spots = r.hotspots.map((h) => ({ ...h, product: products.find((p) => p.id === h.productId && !p.fixture) })).filter((h) => h.product);
        return (
          <section key={r.slug} id={r.slug} className={`scroll-mt-28 py-16 sm:py-24 ${i % 2 ? 'bg-linen' : ''}`}>
            <div className="container-cg grid-editorial gap-y-10">
              <div className={`relative col-span-4 md:col-span-5 lg:col-span-7 ${i % 2 ? 'lg:order-2 lg:col-start-6' : ''}`}>
                <Media media={{ ...r.media, aspect: '3/2' }} locale={locale} notes={notes} sizes="(min-width: 1024px) 58vw, 100vw" />
                {spots.map((s) => (
                  <Link key={s.productId} href={`/${locale}/products/${s.product!.slug}`} className="absolute z-[3] flex h-8 w-8 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-paper/90 text-espresso ring-1 ring-espresso/20" style={{ left: `${s.x}%`, top: `${s.y}%` }} aria-label={t(s.product!.title, locale)}>
                    <span className="h-1.5 w-1.5 rounded-full bg-espresso" />
                  </Link>
                ))}
              </div>
              <div className={`col-span-4 self-center md:col-span-3 lg:col-span-4 ${i % 2 ? 'lg:order-1 lg:col-start-1' : 'lg:col-start-9'}`}>
                <p className="num label text-muted">{t(r.moment, locale)}</p>
                <h2 className="serif mt-4 text-h2 font-light">{t(r.title, locale)}</h2>
                <p className="mt-5 text-muted">{t(r.description, locale)}</p>
                <div className="mt-8 border-t border-espresso/12 pt-5 text-ui text-muted">
                  {spots.length > 0 ? `${spots.length} objects in this scene` : 'Objects for this scene will appear here once they are available.'}
                </div>
              </div>
            </div>
          </section>
        );
      })}
    </>
  );
}
