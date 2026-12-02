import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { t, type Locale } from '@/i18n/config';
import { cms } from '@/lib/cms';
import { pageMetadata } from '@/lib/seo';

type Params = { params: Promise<{ locale: Locale; slug: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { locale, slug } = await params;
  const doc = cms.policy(slug);
  if (!doc) return {};
  return pageMetadata({ locale, path: `/legal/${slug}`, title: t(doc.title, locale), description: t(doc.title, locale) });
}

export default async function LegalPage({ params }: Params) {
  const { locale, slug } = await params;
  const doc = cms.policy(slug);
  if (!doc) notFound();
  return (
    <div className="container-cg pb-32 pt-16 sm:pt-24">
      <div className="mx-auto max-w-[44rem]">
        <h1 className="serif text-hero font-light">{t(doc.title, locale)}</h1>
        {!doc.legalReviewed && <p className="label mt-6 text-clay-ink">Placeholder · awaiting legal review</p>}
        <div className="mt-10 space-y-5">
          {t(doc.body, locale).map((p, i) => <p key={i} className={i === 0 ? '' : 'text-muted'}>{p}</p>)}
        </div>
      </div>
    </div>
  );
}
