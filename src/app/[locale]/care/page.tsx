import type { Metadata } from 'next';
import Link from 'next/link';
import { Kicker } from '@/components/ui/Kicker';
import { t, type Locale } from '@/i18n/config';
import { getDictionary } from '@/i18n/dictionary';
import { cms } from '@/lib/cms';
import { pageMetadata } from '@/lib/seo';

export async function generateMetadata({ params }: { params: Promise<{ locale: Locale }> }): Promise<Metadata> {
  const { locale } = await params;
  return pageMetadata({ locale, path: '/care', title: getDictionary(locale).nav.care, description: 'Care guides for CROW & GRAIN objects.' });
}

export default async function CarePage({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  const dict = getDictionary(locale);
  const guides = cms.careGuides();
  return (
    <div className="container-cg pb-32 pt-16 sm:pt-24">
      <div className="grid-editorial gap-y-8">
        <div className="col-span-4 md:col-span-8 lg:col-span-7">
          <Kicker>{dict.nav.care}</Kicker>
          <h1 className="serif mt-6 text-hero font-light">Objects that last are objects that are looked after.</h1>
        </div>
        <p className="col-span-4 self-end text-muted md:col-span-6 lg:col-span-4 lg:col-start-9">
          Each guide is written for a specific material and finish, and published only once it has been tested and approved for that product. Generic advice can damage wood or create food-safety risks, so we do not offer it.
        </p>
      </div>
      <ol className="mt-20 border-t border-espresso/15">
        {guides.map((g, i) => (
          <li key={g.slug} className="border-b border-espresso/15">
            <Link href={`/${locale}/care/${g.slug}`} className="group grid grid-cols-[3rem_1fr] items-baseline gap-4 py-8 sm:grid-cols-[4rem_1fr_1fr_auto]">
              <span className="num label text-muted">{String(i + 1).padStart(2, '0')}</span>
              <span className="serif text-h3 transition-transform duration-300 group-hover:translate-x-1">{t(g.title, locale)}</span>
              <span className="col-start-2 text-ui text-muted sm:col-start-3">{t(g.appliesTo, locale)}</span>
              <span className="label col-start-2 text-clay-ink sm:col-start-4">{g.approved ? '' : 'Awaiting approval'}</span>
            </Link>
          </li>
        ))}
      </ol>
    </div>
  );
}
