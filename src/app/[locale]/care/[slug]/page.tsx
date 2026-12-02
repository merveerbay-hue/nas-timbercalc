import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { t, type Locale } from '@/i18n/config';
import { getDictionary } from '@/i18n/dictionary';
import { cms } from '@/lib/cms';
import { pageMetadata } from '@/lib/seo';

type Params = { params: Promise<{ locale: Locale; slug: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { locale, slug } = await params;
  const g = cms.careGuide(slug);
  if (!g) return {};
  return pageMetadata({ locale, path: `/care/${slug}`, title: t(g.title, locale), description: t(g.appliesTo, locale) });
}

export default async function CareGuidePage({ params }: Params) {
  const { locale, slug } = await params;
  const guide = cms.careGuide(slug);
  if (!guide) notFound();
  const dict = getDictionary(locale);
  const steps = t(guide.steps, locale);
  const avoid = t(guide.avoid, locale);
  return (
    <div className="container-cg pb-32 pt-12 sm:pt-20">
      <Link href={`/${locale}/care`} className="label link-quiet text-muted">← {dict.nav.care}</Link>
      <div className="mx-auto mt-12 max-w-[44rem]">
        <p className="label text-muted">{t(guide.appliesTo, locale)}</p>
        <h1 className="serif mt-4 text-hero font-light">{t(guide.title, locale)}</h1>
        {guide.approved && steps.length > 0 ? (
          <>
            <ol className="mt-12 space-y-6">
              {steps.map((s, i) => (
                <li key={i} className="grid grid-cols-[2.5rem_1fr] gap-3"><span className="num label pt-1 text-muted">{String(i + 1).padStart(2, '0')}</span><p>{s}</p></li>
              ))}
            </ol>
            {avoid.length > 0 && (
              <div className="mt-12 border-t border-espresso/15 pt-6">
                <h2 className="label">Avoid</h2>
                <ul className="mt-4 list-disc space-y-2 pl-5 text-muted">{avoid.map((a) => <li key={a}>{a}</li>)}</ul>
              </div>
            )}
          </>
        ) : (
          <div className="mt-12 border border-espresso/15 bg-chalk p-8">
            <p className="serif text-h3">Instructions in preparation.</p>
            <p className="mt-4 text-muted">
              This guide will be published once the finish and materials of the relevant products have been tested and the instructions approved. Until then, please do not rely on general advice for these objects.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
