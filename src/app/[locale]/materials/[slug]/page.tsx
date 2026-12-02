import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Kicker } from '@/components/ui/Kicker';
import { Media } from '@/components/ui/Media';
import { getModeFlags } from '@/config/site';
import { t, type Locale } from '@/i18n/config';
import { getDictionary } from '@/i18n/dictionary';
import { cms } from '@/lib/cms';
import { getCommerce } from '@/lib/commerce';
import { pageMetadata } from '@/lib/seo';

type Params = { params: Promise<{ locale: Locale; slug: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { locale, slug } = await params;
  const m = cms.material(slug);
  if (!m) return {};
  return pageMetadata({ locale, path: `/materials/${slug}`, title: t(m.name, locale), description: t(m.appearance, locale) });
}

export default async function MaterialPage({ params }: Params) {
  const { locale, slug } = await params;
  const m = cms.material(slug);
  if (!m) notFound();
  const dict = getDictionary(locale);
  const notes = getModeFlags().showConceptImageryNotes;
  const products = (await getCommerce().listProducts()).filter((p) => p.materials.includes(slug) && !p.fixture);
  const verifiedCerts = (m.certifications ?? []).filter((c) => c.verified);
  const sections = [
    ['Appearance', t(m.appearance, locale)],
    ['Variation', t(m.variation, locale)],
    ['Maintenance', t(m.maintenance, locale)],
  ];
  return (
    <>
      <section className="container-cg pt-12 sm:pt-20">
        <Link href={`/${locale}/materials`} className="label link-quiet text-muted">← {dict.nav.materials}</Link>
        <div className="grid-editorial mt-10 gap-y-8">
          <h1 className="serif col-span-4 text-display font-light md:col-span-6 lg:col-span-7">{t(m.name, locale)}</h1>
          <p className="serif col-span-4 self-end text-h3 italic text-muted md:col-span-6 lg:col-span-4 lg:col-start-9">{t(m.kicker, locale)}</p>
        </div>
      </section>
      <div className="container-cg mt-12 grid gap-[var(--gutter)] md:grid-cols-[2fr_1fr]">
        <Media media={{ kind: 'placeholder', shotId: `MAT-${slug.toUpperCase()}-A`, tone: m.tone, aspect: '3/2', brief: `Tactile macro of ${slug}, raking side light, shallow depth of field.` }} locale={locale} notes={notes} priority sizes="66vw" />
        <Media media={{ kind: 'placeholder', shotId: `MAT-${slug.toUpperCase()}-B`, tone: m.tone, aspect: '3/4', brief: `${slug} in context — edge, joint or weave detail on a finished object.` }} locale={locale} notes={notes} sizes="33vw" />
      </div>
      <section className="container-cg py-24">
        <div className="grid-editorial gap-y-12">
          <div className="col-span-4 md:col-span-3 lg:col-span-4">
            <Kicker>Characteristics</Kicker>
            <ul className="mt-6 space-y-3 border-t border-espresso/12 pt-6">
              {t(m.characteristics, locale).map((c) => <li key={c} className="text-ui">{c}</li>)}
            </ul>
          </div>
          <div className="col-span-4 space-y-12 md:col-span-5 lg:col-span-6 lg:col-start-6">
            {sections.map(([title, body]) => (
              <div key={title}>
                <h2 className="label text-muted">{title}</h2>
                <p className="serif mt-3 text-[1.625rem] leading-snug">{body}</p>
              </div>
            ))}
            {/* Sourcing & certification render only once verified (brief §23). */}
            {m.sourcing?.verified && (
              <div><h2 className="label text-muted">Sourcing</h2><p className="mt-3">{t(m.sourcing.text, locale)}</p></div>
            )}
            {verifiedCerts.length > 0 && (
              <div><h2 className="label text-muted">Certifications</h2><p className="mt-3">{verifiedCerts.map((c) => c.name).join(', ')}</p></div>
            )}
            {getModeFlags().mode === 'A' && !m.sourcing?.verified && (
              <p className="border border-dashed border-espresso/25 p-4 text-[12px] text-muted">Private note: sourcing region and certifications are hidden until verified documentation is supplied.</p>
            )}
          </div>
        </div>
      </section>
      {products.length > 0 && (
        <section className="container-cg border-t border-espresso/10 py-20">
          <h2 className="label">{dict.common.relatedObjects}</h2>
          <ul className="mt-6 space-y-2">
            {products.map((p) => <li key={p.id}><Link href={`/${locale}/products/${p.slug}`} className="serif link-cg text-h3">{t(p.title, locale)}</Link></li>)}
          </ul>
        </section>
      )}
    </>
  );
}
