import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArticleCard } from '@/components/shop/ArticleCard';
import { Media } from '@/components/ui/Media';
import { getModeFlags, siteUrl } from '@/config/site';
import { isTranslated, t, type Locale } from '@/i18n/config';
import { getDictionary } from '@/i18n/dictionary';
import { cms } from '@/lib/cms';
import { getCommerce } from '@/lib/commerce';
import { formatDate } from '@/lib/format';
import { pageMetadata } from '@/lib/seo';

type Params = { params: Promise<{ locale: Locale; slug: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { locale, slug } = await params;
  const a = cms.article(slug);
  if (!a) return {};
  return pageMetadata({ locale, path: `/journal/${slug}`, title: t(a.seo?.title ?? a.title, locale), description: t(a.seo?.description ?? a.dek, locale) });
}

export default async function ArticlePage({ params }: Params) {
  const { locale, slug } = await params;
  const article = cms.article(slug);
  if (!article) notFound();
  const dict = getDictionary(locale);
  const notes = getModeFlags().showConceptImageryNotes;
  const body = t(article.body, locale);
  const related = article.related.map((s) => cms.article(s)).filter((a) => a !== undefined);
  const products = (await getCommerce().listProducts()).filter((p) => article.productRefs.includes(p.id));
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: t(article.title, locale),
    description: t(article.dek, locale),
    inLanguage: locale,
    publisher: { '@type': 'Organization', name: 'CROW & GRAIN' },
    mainEntityOfPage: `${siteUrl()}/${locale}/journal/${slug}`,
    ...(article.publishedAt ? { datePublished: article.publishedAt } : {}),
    ...(article.author?.verified ? { author: { '@type': 'Person', name: article.author.name } } : {}),
  };

  return (
    <article>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <header className="container-cg pt-12 sm:pt-20">
        <Link href={`/${locale}/journal`} className="label link-quiet text-muted">← Journal</Link>
        <div className="mx-auto mt-12 max-w-[56rem] text-center">
          <p className="label text-muted">
            {article.category.charAt(0).toUpperCase() + article.category.slice(1)} · <span className="num">{article.readingMinutes} {dict.common.minutes}</span>
            {article.publishedAt && <> · {formatDate(article.publishedAt, locale)}</>}
          </p>
          <h1 className="serif mt-6 text-hero font-light">{t(article.title, locale)}</h1>
          <p className="serif mx-auto mt-6 max-w-[40ch] text-h3 italic text-muted">{t(article.dek, locale)}</p>
          {article.author?.verified && <p className="label mt-8">{article.author.name}</p>}
          {!isTranslated(article.body, locale) && <p className="mt-6 text-[13px] text-muted">Translation in progress — shown in English.</p>}
        </div>
      </header>
      <div className="container-cg mt-16">
        <Media media={{ ...article.hero, aspect: '21/9' }} locale={locale} notes={notes} priority sizes="100vw" />
      </div>
      <div className="container-cg py-20 sm:py-28">
        <div className="mx-auto max-w-[40rem]">
          {body.map((b, i) => {
            if (b.type === 'p') return <p key={i} className={`mt-6 text-[1.125rem] leading-[1.75] text-espresso/90 ${i === 0 ? 'first-letter:serif first-letter:float-left first-letter:mr-3 first-letter:text-[4.5rem] first-letter:leading-[0.8]' : ''}`}>{b.text}</p>;
            if (b.type === 'h2') return <h2 key={i} className="serif mt-16 text-h3">{b.text}</h2>;
            if (b.type === 'quote') return (
              <blockquote key={i} className="serif my-16 border-y border-espresso/15 py-10 text-center text-h3 italic lg:-mx-24">“{b.text}”</blockquote>
            );
            return (
              <figure key={i} className="my-16 lg:-mx-40">
                <Media media={b.media} locale={locale} notes={notes} sizes="60rem" />
                {b.caption && <figcaption className="mt-3 text-[13px] text-muted">{b.caption}</figcaption>}
              </figure>
            );
          })}
          {products.length > 0 && (
            <aside className="mt-20 border-t border-espresso/15 pt-8">
              <p className="label text-muted">Objects in this story</p>
              {products.map((p) => (
                <Link key={p.id} href={`/${locale}/products/${p.slug}`} className="serif link-cg mt-4 inline-block text-h3">{t(p.title, locale)}</Link>
              ))}
            </aside>
          )}
        </div>
      </div>
      {related.length > 0 && (
        <section className="container-cg border-t border-espresso/10 py-20">
          <h2 className="label">{dict.common.relatedStories}</h2>
          <ul className="mt-10 grid gap-[var(--gutter)] gap-y-16 md:grid-cols-2 lg:grid-cols-3">
            {related.map((a) => <li key={a.slug}><ArticleCard article={a} locale={locale} dict={dict} notes={notes} /></li>)}
          </ul>
        </section>
      )}
    </article>
  );
}
