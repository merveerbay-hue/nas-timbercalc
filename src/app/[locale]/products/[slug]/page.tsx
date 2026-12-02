import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { FoldViewer } from '@/components/shop/FoldViewer';
import { Gallery } from '@/components/shop/Gallery';
import { NewsletterForm } from '@/components/shop/NewsletterForm';
import { PurchasePanel } from '@/components/shop/PurchasePanel';
import { Kicker } from '@/components/ui/Kicker';
import { Media } from '@/components/ui/Media';
import { getModeFlags, siteUrl } from '@/config/site';
import { PREVIEW_MARKET, markets } from '@/content/markets';
import { t, type Locale, type Localized } from '@/i18n/config';
import { getDictionary, type Dictionary } from '@/i18n/dictionary';
import { cms } from '@/lib/cms';
import { getCommerce } from '@/lib/commerce';
import { canAddToTestBag } from '@/lib/lifecycle';
import { pageMetadata } from '@/lib/seo';
import type { MediaPlaceholder, Product } from '@/lib/types';

type Params = { params: Promise<{ locale: Locale; slug: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { locale, slug } = await params;
  const p = await getCommerce().getProduct(slug);
  if (!p) return {};
  return pageMetadata({ locale, path: `/products/${slug}`, title: t(p.title, locale), description: t(p.summary, locale) });
}

function Specs({ product, locale, dict }: { product: Product; locale: Locale; dict: Dictionary }) {
  if (product.specifications.length === 0) return <p className="text-ui text-muted">—</p>;
  return (
    <dl className="divide-y divide-espresso/10 border-y border-espresso/10">
      {product.specifications.map((s, i) => (
        <div key={i} className="grid grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)] gap-4 py-3 text-ui">
          <dt className="text-muted">{t(s.label, locale)}</dt>
          <dd className="num">
            {t(s.value, locale)}
            {!s.verified && <span className="label ml-2 text-clay-ink" title={dict.status.provisional}>{dict.status.provisionalShort}</span>}
          </dd>
        </div>
      ))}
    </dl>
  );
}

export default async function ProductPage({ params }: Params) {
  const { locale, slug } = await params;
  const product = await getCommerce().getProduct(slug);
  if (!product) notFound();
  const dict = getDictionary(locale);
  const flags = getModeFlags();
  const notes = flags.showConceptImageryNotes;
  const currency = markets.find((m) => m.code === PREVIEW_MARKET)?.currency ?? 'EUR';
  const L = <T,>(f: Localized<T>) => t(f, locale);
  const gallery = product.media.map((m) => m.media).filter((m): m is MediaPlaceholder => m.kind === 'placeholder');
  const care = product.careGuide ? cms.careGuide(product.careGuide) : undefined;
  const materials = product.materials.map((s) => cms.material(s)).filter((m) => m !== undefined);
  const family = cms.families().find((f) => f.key === product.family);
  const provisional = product.specifications.some((s) => !s.verified);
  const statusLabel = product.fixture ? dict.status.fixture : `${dict.status[product.lifecycle]} · ${dict.status.notForSale}`;
  const isFold = product.signatureTemplate === 'fold';
  const related = (await getCommerce().listProducts()).filter((p) => p.id !== product.id && (product.related.includes(p.id) || p.family === product.family)).slice(0, 3);

  const breadcrumb = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: dict.nav.shop, item: `${siteUrl()}/${locale}/shop` },
      { '@type': 'ListItem', position: 2, name: t(product.title, locale), item: `${siteUrl()}/${locale}/products/${product.slug}` },
    ],
  };
  // Product schema with offers is emitted only for purchasable products with a
  // real price (brief §42). No product qualifies during pre-launch.

  const accordion = [
    { title: dict.product.dimensions, body: <Specs product={product} locale={locale} dict={dict} />, open: true },
    {
      title: dict.product.material,
      body: (
        <div className="space-y-3 text-ui text-muted">
          {materials.map((m) => (
            <p key={m.slug}>
              <Link href={`/${locale}/materials/${m.slug}`} className="link-cg text-espresso">{L(m.name)}</Link> — {L(m.appearance)}
            </p>
          ))}
        </div>
      ),
    },
    {
      title: dict.product.care,
      body: (
        <p className="text-ui text-muted">
          {care ? (
            <>
              {care.approved ? '' : 'Product-specific care instructions will be published once approved. '}
              <Link href={`/${locale}/care/${care.slug}`} className="link-cg text-espresso">{L(care.title)}</Link>
            </>
          ) : (
            '—'
          )}
        </p>
      ),
    },
    { title: dict.product.delivery, body: <p className="text-ui text-muted">{dict.product.deliveryTbc}</p> },
    { title: dict.product.packaging, body: <p className="text-ui text-muted">{dict.product.packagingTbc}</p> },
  ];

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} />
      <nav aria-label="Breadcrumb" className="container-cg pt-6">
        <ol className="flex flex-wrap gap-2 text-[12px] text-muted">
          <li><Link href={`/${locale}/shop`} className="link-quiet">{dict.nav.shop}</Link> /</li>
          {family && <li><Link href={`/${locale}/shop?family=${family.key}`} className="link-quiet">{family.name}</Link> /</li>}
          <li aria-current="page" className="text-espresso">{L(product.title)}</li>
        </ol>
      </nav>

      {/* Purchase section */}
      <section className="container-cg pb-24 pt-6 sm:pt-10">
        <div className="grid-editorial gap-y-10">
          <div className="col-span-4 md:col-span-8 lg:col-span-7">
            <Gallery items={gallery} notes={notes} />
          </div>
          <div className="col-span-4 md:col-span-8 lg:col-span-4 lg:col-start-9">
            <PurchasePanel
              productId={product.id}
              reference={product.reference}
              title={L(product.title)}
              subtitle={L(product.subtitle)}
              statusLabel={statusLabel}
              provisional={provisional}
              currency={currency}
              testBag={canAddToTestBag(product, flags)}
              fixture={Boolean(product.fixture)}
              variants={product.variants.map((v) => ({ id: v.id, title: L(v.title), swatch: v.swatch, price: product.fixture ? v.prices[currency] : undefined }))}
            />
            <p className="mt-10 text-body leading-relaxed">{L(product.summary)}</p>
            <div className="mt-8 border-t border-espresso/12">
              {accordion.map((a) => (
                <details key={a.title} open={a.open} className="group border-b border-espresso/12">
                  <summary className="label flex min-h-14 cursor-pointer list-none items-center justify-between [&::-webkit-details-marker]:hidden">
                    {a.title}
                    <span aria-hidden="true" className="text-lg leading-none transition-transform duration-200 group-open:rotate-45">+</span>
                  </summary>
                  <div className="pb-6">{a.body}</div>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>

      {isFold ? <FoldStory product={product} locale={locale} dict={dict} notes={notes} careSlug={care?.slug} careTitle={care ? L(care.title) : undefined} /> : (
        product.story && (
          <section className="container-cg py-24">
            <h2 className="label">{dict.product.story}</h2>
            {L(product.story).map((p, i) => <p key={i} className="serif mt-6 max-w-[40ch] text-h3">{p}</p>)}
          </section>
        )
      )}

      {/* Reviews: only genuine data. */}
      <section className="container-cg border-t border-espresso/10 py-16">
        <div className="grid-editorial gap-y-4">
          <h2 className="label col-span-4 md:col-span-3">{dict.product.reviews}</h2>
          <p className="col-span-4 text-muted md:col-span-5">{dict.product.reviewsNone}</p>
        </div>
      </section>

      {related.length > 0 && (
        <section className="container-cg border-t border-espresso/10 py-20">
          <h2 className="label">{dict.common.relatedObjects}</h2>
          <ul className="mt-8 grid grid-cols-2 gap-[var(--gutter)] md:grid-cols-3">
            {related.map((r) => {
              const m = r.media.find((x) => x.role === 'primary')?.media;
              return (
                <li key={r.id}>
                  <Link href={`/${locale}/products/${r.slug}`} className="group block">
                    {m && <Media media={m} locale={locale} notes={notes} sizes="30vw" />}
                    <p className="serif mt-3 text-[1.375rem]">{L(r.title)}</p>
                    {r.fixture && <p className="label text-clay-ink">{dict.status.fixture}</p>}
                  </Link>
                </li>
              );
            })}
          </ul>
        </section>
      )}

      <section id="waitlist" className="bg-linen py-24 pb-36 lg:pb-24">
        <div className="container-cg grid-editorial gap-y-8">
          <div className="col-span-4 md:col-span-8 lg:col-span-5">
            <p className="label text-muted">{dict.shop.notifyMe}</p>
            <p className="serif mt-4 text-h3">{dict.newsletter.waitlist}</p>
          </div>
          <div className="col-span-4 md:col-span-6 lg:col-span-5 lg:col-start-8">
            <NewsletterForm source="waitlist" />
          </div>
        </div>
      </section>
    </>
  );
}

/** ROOTS — FOLD signature storytelling template (brief §17, ten chapters). */
function FoldStory({ product, locale, dict, notes, careSlug, careTitle }: { product: Product; locale: Locale; dict: Dictionary; notes: boolean; careSlug?: string; careTitle?: string }) {
  const ph = (shotId: string, tone: MediaPlaceholder['tone'], aspect: MediaPlaceholder['aspect'], brief: string): MediaPlaceholder => ({ kind: 'placeholder', shotId, tone, aspect, brief });
  const story = t(product.story ?? { en: [] }, locale);
  return (
    <div>
      {/* 1. Cinematic hero */}
      <section className="relative bg-espresso text-linen">
        <Media media={ph('FOLD-HERO', 'espresso', '21/9', 'Cinematic hero film: FOLD lifted from flat to elevated by real hands on the validated prototype, 8–12 s, silent loop, side light.')} locale={locale} caption={false} className="max-h-[82vh] min-h-[60vh] sm:min-h-0" sizes="100vw" />
        <div className="container-cg absolute inset-x-0 bottom-0 z-[3] flex flex-col gap-4 pb-10 lg:flex-row lg:items-end lg:justify-between">
          <p className="serif max-w-[18ch] text-hero font-light">One surface. Two configurations.</p>
          {notes && <p className="hidden max-w-[36ch] text-[12px] leading-snug text-linen/60 sm:block lg:text-right">FOLD-HERO — Cinematic hero film: FOLD lifted from flat to elevated by real hands on the validated prototype, 8–12 s, silent loop, side light.</p>}
        </div>
      </section>

      {/* 2. Cultural origin */}
      <section className="container-cg py-24 sm:py-36">
        <div className="grid-editorial gap-y-10">
          <div className="col-span-4 md:col-span-3 lg:col-span-3">
            <Kicker index="01">Origin</Kicker>
          </div>
          <div className="col-span-4 md:col-span-5 lg:col-span-6">
            {story.map((p, i) => (
              <p key={i} className={i === 0 ? 'serif text-h3 leading-snug' : 'mt-6 max-w-[56ch] text-espresso/80'} data-reveal>{p}</p>
            ))}
          </div>
          <div className="col-span-3 col-start-2 md:col-span-3 md:col-start-6 lg:col-span-3 lg:col-start-10 lg:mt-40">
            <Media media={ph('FOLD-ORIGIN', 'stone', '3/4', 'Reference: a traditional folding floor table in a contemporary Anatolian interior, documentary light. Archival or newly commissioned — never staged as a souvenir.')} locale={locale} notes={notes} sizes="25vw" />
          </div>
        </div>
      </section>

      {/* 3. Folded and elevated configurations */}
      <section className="bg-linen py-24 sm:py-32">
        <div className="container-cg">
          <Kicker index="02">Configurations</Kicker>
          <div className="mt-12 grid gap-[var(--gutter)] md:grid-cols-2">
            <figure>
              <Media media={ph('FOLD-CFG-F', 'walnut', '4/5', 'Folded: flat on the counter as a preparation board. Real prototype.')} locale={locale} notes={notes} sizes="50vw" />
              <figcaption className="mt-4 flex justify-between"><span className="label">{dict.product.folded}</span><span className="num text-ui text-muted">≈ 45 mm</span></figcaption>
            </figure>
            <figure className="md:mt-24">
              <Media media={ph('FOLD-CFG-E', 'oak', '4/5', 'Elevated: on its supports at the centre of a set table. Real prototype.')} locale={locale} notes={notes} sizes="50vw" />
              <figcaption className="mt-4 flex justify-between"><span className="label">{dict.product.elevated}</span><span className="num text-ui text-muted">≈ 155 mm</span></figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* 4. Functional transformation */}
      <section className="grain bg-espresso py-24 text-linen sm:py-32">
        <div className="container-cg relative z-[2] grid-editorial gap-y-12">
          <div className="col-span-4 md:col-span-8 lg:col-span-4">
            <Kicker index="03" className="text-linen/70">Transformation</Kicker>
            <h2 className="serif mt-6 text-h2 font-light">From preparation to serving, without moving to another board.</h2>
            <p className="mt-6 text-linen/75">The support frames fold flat beneath the surface. When the table fills, they open to lift the surface into an elevated serving piece.</p>
          </div>
          <div className="col-span-4 md:col-span-8 lg:col-span-7 lg:col-start-6">
            <FoldViewer />
            {notes && (
              <p className="mt-8 border border-dashed border-linen/30 p-4 text-[12px] text-linen/60">
                3D slot (private note): an interactive model will load here only from an approved GLB asset, progressively and optionally. The page remains complete without it.
              </p>
            )}
          </div>
        </div>
      </section>

      {/* 5. Material macro */}
      <section className="container-cg py-24 sm:py-32">
        <div className="grid-editorial gap-y-10">
          <div className="col-span-4 md:col-span-5 lg:col-span-7">
            <Media media={ph('FOLD-MACRO', 'walnut', '16/9', 'Walnut macro: end grain at the softened edge, raking light, real finish.')} locale={locale} notes={notes} sizes="60vw" />
          </div>
          <div className="col-span-4 self-end md:col-span-3 lg:col-span-4 lg:col-start-9">
            <Kicker index="04">Material</Kicker>
            <p className="serif mt-6 text-h3">Solid walnut, 35 mm thick, with a softened organic outline.</p>
            <p className="mt-4 text-ui text-muted">Surface finish will be confirmed after food-contact testing.</p>
            <Link href={`/${locale}/materials/walnut`} className="label link-cg mt-6 inline-block">{dict.common.discover} walnut</Link>
          </div>
        </div>
      </section>

      {/* 6. Mechanism detail */}
      <section className="border-y border-espresso/10 bg-chalk py-24">
        <div className="container-cg grid-editorial gap-y-10">
          <div className="col-span-4 md:col-span-3 lg:col-span-4">
            <Kicker index="05">Mechanism</Kicker>
            <p className="serif mt-6 text-h3">A concealed pivot connection.</p>
            <p className="mt-4 text-ui text-muted">The mechanism is still being engineered and validated. It will be shown here — in photographs and a demonstration film of the real product — only once approved.</p>
          </div>
          <div className="col-span-4 md:col-span-5 lg:col-span-7 lg:col-start-6">
            <Media media={ph('FOLD-MECH', 'stone', '3/2', 'Mechanism close-up and underside view. Shoot only on the validated prototype; do not render or illustrate.')} locale={locale} notes={notes} sizes="55vw" />
          </div>
        </div>
      </section>

      {/* 7. Dimensions */}
      <section className="container-cg py-24">
        <div className="grid-editorial gap-y-10">
          <div className="col-span-4 md:col-span-3 lg:col-span-4">
            <Kicker index="06">{dict.product.dimensions}</Kicker>
            <p className="mt-6 text-ui text-muted">{dict.status.provisional}.</p>
          </div>
          <div className="col-span-4 md:col-span-5 lg:col-span-6 lg:col-start-6">
            <Specs product={product} locale={locale} dict={dict} />
          </div>
        </div>
      </section>

      {/* 8. Scenarios */}
      <section className="bg-linen py-24 sm:py-32">
        <div className="container-cg">
          <Kicker index="07">In use</Kicker>
          <div className="mt-12 grid-editorial gap-y-12">
            <figure className="col-span-4 md:col-span-5 lg:col-span-7">
              <Media media={ph('FOLD-PREP', 'oak', '3/2', 'Preparation scenario: vegetables being cut on FOLD flat. Cutting use shown only after mechanical safety validation.')} locale={locale} notes={notes} sizes="60vw" />
              <figcaption className="label mt-4">Preparation</figcaption>
            </figure>
            <figure className="col-span-4 md:col-span-3 lg:col-span-4 lg:col-start-9 lg:mt-32">
              <Media media={ph('FOLD-SERVE', 'clay', '3/4', 'Gathering scenario: bread and shared plates on FOLD elevated, several hands.')} locale={locale} notes={notes} sizes="35vw" />
              <figcaption className="label mt-4">Serving & gathering</figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* 9. Maintenance + 10. Accessories */}
      <section className="container-cg py-24">
        <div className="grid gap-16 md:grid-cols-2">
          <div>
            <Kicker index="08">{dict.product.care}</Kicker>
            <p className="mt-6 max-w-[44ch] text-muted">Care instructions for the surface and the folding mechanism will be published with the approved product.</p>
            {careSlug && careTitle && <Link href={`/${locale}/care/${careSlug}`} className="label link-cg mt-6 inline-block">{careTitle}</Link>}
            <Link href={`/${locale}/care/folding-mechanisms`} className="label link-cg mt-4 block w-fit">Caring for folding mechanisms</Link>
          </div>
          <div>
            <Kicker index="09">{dict.product.accessories}</Kicker>
            <p className="mt-6 max-w-[44ch] text-muted">{dict.product.accessoriesTbc} FOLD has no integrated bowls; serving pieces will be independent objects.</p>
          </div>
        </div>
      </section>
    </div>
  );
}
