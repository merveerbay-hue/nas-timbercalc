import type { Metadata } from 'next';
import { ArticleCard } from '@/components/shop/ArticleCard';
import { Kicker } from '@/components/ui/Kicker';
import { getModeFlags } from '@/config/site';
import type { Locale } from '@/i18n/config';
import { getDictionary } from '@/i18n/dictionary';
import { cms } from '@/lib/cms';
import { pageMetadata } from '@/lib/seo';

export async function generateMetadata({ params }: { params: Promise<{ locale: Locale }> }): Promise<Metadata> {
  const { locale } = await params;
  return pageMetadata({ locale, path: '/journal', title: 'Journal', description: 'Notes on design, materials and everyday rituals from the CROW & GRAIN studio.' });
}

export default async function JournalPage({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  const dict = getDictionary(locale);
  const notes = getModeFlags().showConceptImageryNotes;
  const [lead, ...rest] = cms.journal();
  return (
    <div className="container-cg pb-32 pt-16 sm:pt-24">
      <div className="flex flex-wrap items-end justify-between gap-6 border-b border-espresso/15 pb-8">
        <h1 className="serif text-display font-light">The Journal</h1>
        <p className="label text-muted">Design · Materials · Rituals · Care</p>
      </div>
      {lead && (
        <div className="mt-16 grid-editorial">
          <div className="col-span-4 md:col-span-8 lg:col-span-7">
            <ArticleCard article={lead} locale={locale} dict={dict} size="lg" notes={notes} />
          </div>
          <div className="col-span-4 mt-12 md:col-span-8 lg:col-span-4 lg:col-start-9 lg:mt-0">
            <Kicker>In this issue</Kicker>
            <ol className="mt-6 divide-y divide-espresso/10 border-y border-espresso/10">
              {rest.map((a, i) => (
                <li key={a.slug} className="py-4">
                  <a href={`#${a.slug}`} className="grid grid-cols-[2.5rem_1fr] gap-2">
                    <span className="num label pt-1 text-muted">{String(i + 2).padStart(2, '0')}</span>
                    <span className="serif text-[1.25rem] leading-snug">{a.title[locale] ?? a.title.en}</span>
                  </a>
                </li>
              ))}
            </ol>
          </div>
        </div>
      )}
      <ul className="mt-28 grid gap-x-[var(--gutter)] gap-y-20 md:grid-cols-2 lg:grid-cols-3">
        {rest.map((a, i) => (
          <li key={a.slug} id={a.slug} className={i % 3 === 1 ? 'lg:mt-20' : ''}>
            <ArticleCard article={a} locale={locale} dict={dict} notes={notes} />
          </li>
        ))}
      </ul>
    </div>
  );
}
