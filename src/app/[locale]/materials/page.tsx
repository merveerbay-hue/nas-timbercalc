import type { Metadata } from 'next';
import Link from 'next/link';
import { Kicker } from '@/components/ui/Kicker';
import { Media } from '@/components/ui/Media';
import { getModeFlags } from '@/config/site';
import { t, type Locale } from '@/i18n/config';
import { getDictionary } from '@/i18n/dictionary';
import { cms } from '@/lib/cms';
import { pageMetadata } from '@/lib/seo';

export async function generateMetadata({ params }: { params: Promise<{ locale: Locale }> }): Promise<Metadata> {
  const { locale } = await params;
  return pageMetadata({ locale, path: '/materials', title: getDictionary(locale).nav.materials, description: 'Walnut, oak, ash, stoneware, stainless steel and linen — the CROW & GRAIN material library.' });
}

export default async function MaterialsPage({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  const dict = getDictionary(locale);
  const notes = getModeFlags().showConceptImageryNotes;
  const items = cms.materials();
  return (
    <div className="container-cg pb-32 pt-16 sm:pt-24">
      <Kicker>{dict.nav.materials}</Kicker>
      <h1 className="serif mt-6 max-w-[16ch] text-hero font-light">Nature, in every detail.</h1>
      <ul className="mt-20 grid grid-cols-1 gap-x-[var(--gutter)] gap-y-20 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((m, i) => (
          <li key={m.slug} className={i % 3 === 1 ? 'lg:mt-24' : ''}>
            <Link href={`/${locale}/materials/${m.slug}`} className="group block">
              <Media media={{ kind: 'placeholder', shotId: `MAT-${m.slug.toUpperCase()}`, tone: m.tone, aspect: '4/5', brief: `Macro of ${m.slug}, raking light.` }} locale={locale} notes={notes} sizes="(min-width: 1024px) 30vw, 100vw" />
              <div className="mt-5 flex items-baseline justify-between gap-4">
                <h2 className="serif text-h3">{t(m.name, locale)}</h2>
                <span className="num label text-muted">{String(i + 1).padStart(2, '0')}</span>
              </div>
              <p className="mt-1 text-ui text-muted">{t(m.kicker, locale)}</p>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
