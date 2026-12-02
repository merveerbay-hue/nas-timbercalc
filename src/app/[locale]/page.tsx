import Link from 'next/link';
import { MaterialLibrary } from '@/components/home/MaterialLibrary';
import { ArticleCard } from '@/components/shop/ArticleCard';
import { FoldViewer } from '@/components/shop/FoldViewer';
import { NewsletterForm } from '@/components/shop/NewsletterForm';
import { Icon } from '@/components/ui/Icon';
import { Kicker } from '@/components/ui/Kicker';
import { Monogram } from '@/components/ui/Logo';
import { Media } from '@/components/ui/Media';
import { getModeFlags } from '@/config/site';
import { home } from '@/content/home';
import { t, type Locale, type Localized } from '@/i18n/config';
import { getDictionary } from '@/i18n/dictionary';
import { cms } from '@/lib/cms';

export default async function HomePage({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  const dict = getDictionary(locale);
  const notes = getModeFlags().showConceptImageryNotes;
  const L = <T,>(f: Localized<T>) => t(f, locale);
  const href = (p: string) => `/${locale}${p}`;
  const materials = home.materials.slugs
    .map((slug) => cms.material(slug))
    .filter((m) => m !== undefined)
    .map((m) => ({ slug: m.slug, name: L(m.name), kicker: L(m.kicker), appearance: L(m.appearance), variation: L(m.variation), characteristics: L(m.characteristics), tone: m.tone }));
  const rituals = cms.rituals();
  const [lead, ...rest] = cms.journal();

  return (
    <>
      {/* ── 01 Cinematic opening ─────────────────────────────── */}
      <section aria-label="Introduction" className="relative flex min-h-[92svh] flex-col justify-end overflow-hidden bg-espresso text-linen">
        <div className="absolute inset-0">
          <Media media={home.hero.media} locale={locale} fill reveal={false} priority className="h-full" caption={false} />
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgb(41_37_31/0.35)_0%,rgb(41_37_31/0)_30%,rgb(41_37_31/0.55)_100%)]" />
        </div>
        <div className="container-cg relative z-[3] grid-editorial pb-12 pt-40 sm:pb-16">
          <div className="col-span-4 md:col-span-7 lg:col-span-8">
            <h1 className="serif text-hero font-light">{L(home.hero.headline)}</h1>
            <p className="mt-6 max-w-[42ch] text-body text-linen/85">{L(home.hero.support)}</p>
            <div className="mt-10 flex flex-wrap gap-3">
              <Link href={href('/collections/roots')} className="btn btn-light">{L(home.hero.primary)}</Link>
              <Link href={href('/philosophy')} className="btn btn-ghost-light">{L(home.hero.secondary)}</Link>
            </div>
          </div>
          <div className="col-span-4 mt-12 flex items-end justify-between gap-6 md:col-span-8 lg:col-span-4 lg:mt-0 lg:flex-col lg:items-end lg:justify-end">
            <p className="label text-linen/70">{L(home.hero.caption)}</p>
            {notes && <p className="hidden max-w-[36ch] text-right text-[12px] leading-snug text-linen/60 sm:block">{home.hero.media.shotId} — {home.hero.media.brief}</p>}
          </div>
        </div>
      </section>

      {/* ── 02 Brand statement ───────────────────────────────── */}
      <section aria-labelledby="statement" className="container-cg py-28 sm:py-40">
        <div className="grid-editorial gap-y-14">
          <div className="col-span-4 md:col-span-2 lg:col-span-2">
            <Kicker index="01">{L(home.statement.kicker)}</Kicker>
          </div>
          <div className="col-span-4 md:col-span-6 lg:col-span-7">
            <p id="statement" className="serif text-h2 font-light" data-reveal>
              {L(home.statement.text)}
            </p>
            <div className="mt-14 flex items-center gap-5" data-reveal>
              <Monogram width={34} decorative />
              <span className="label text-muted">crow &amp; grain · clever by nature.</span>
            </div>
          </div>
          <div className="col-span-3 col-start-2 md:col-span-3 md:col-start-6 lg:col-span-3 lg:col-start-10 lg:mt-48">
            <Media media={home.statement.media} locale={locale} notes={notes} sizes="(min-width: 1024px) 22vw, 70vw" />
          </div>
        </div>
      </section>

      {/* ── 03 ROOTS collection ──────────────────────────────── */}
      <section aria-labelledby="roots-title" className="bg-linen py-24 sm:py-36">
        <div className="container-cg grid-editorial gap-y-12">
          <div className="col-span-4 md:col-span-8 lg:col-span-7">
            <Media media={home.roots.oversized} locale={locale} notes={notes} sizes="(min-width: 1024px) 58vw, 100vw" />
          </div>
          <div className="col-span-4 flex flex-col md:col-span-8 lg:col-span-4 lg:col-start-9">
            <Kicker index="02">{L(home.roots.kicker)}</Kicker>
            <h2 id="roots-title" className="serif mt-6 text-display tracking-[0.04em]" data-reveal>ROOTS</h2>
            <p className="serif mt-4 text-h3 italic text-espresso/80" data-reveal>{L(home.roots.statement)}</p>
            <p className="mt-6 max-w-[40ch] text-muted" data-reveal>{L(home.roots.body)}</p>
            <div className="mt-12 grid grid-cols-2 gap-[var(--gutter)] lg:mt-auto">
              {home.roots.supporting.map((m, i) => (
                <Media key={m.shotId} media={m} locale={locale} notes={notes} className={i === 1 ? 'mt-16' : ''} sizes="(min-width: 1024px) 16vw, 45vw" />
              ))}
            </div>
            <Link href={href('/products/roots-fold')} className="group mt-12 flex items-center justify-between border-t border-espresso/15 pt-5">
              <span>
                <span className="label block">ROOTS — FOLD</span>
                <span className="text-ui text-muted">{dict.status.prototype} · {dict.status.notForSale}</span>
              </span>
              <Icon name="arrow" className="transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
            <Link href={href('/collections/roots')} className="label link-cg mt-8 w-fit">{dict.common.explore} ROOTS</Link>
          </div>
        </div>
      </section>

      {/* ── 04 Signature object ──────────────────────────────── */}
      <section aria-labelledby="signature-title" className="grain bg-espresso text-linen">
        <div className="relative z-[2]">
          <Media media={home.signature.hero} locale={locale} notes={notes} className="max-h-[78vh]" sizes="100vw" />
        </div>
        <div className="container-cg relative z-[2] py-24 sm:py-32">
          <div className="grid-editorial gap-y-14">
            <div className="col-span-4 md:col-span-8 lg:col-span-5">
              <Kicker index="03" className="text-linen/70">{L(home.signature.kicker)}</Kicker>
              <h2 id="signature-title" className="serif mt-6 text-h2 font-light" data-reveal>{L(home.signature.headline)}</h2>
              {L(home.signature.body).map((p, i) => (
                <p key={i} className={`mt-6 max-w-[46ch] ${i === 0 ? 'text-linen/85' : 'text-[13px] text-linen/60'}`} data-reveal>{p}</p>
              ))}
              <Link href={href('/products/roots-fold')} className="btn btn-ghost-light mt-10">{dict.common.discover} ROOTS — FOLD</Link>
            </div>
            <div className="col-span-4 md:col-span-8 lg:col-span-6 lg:col-start-7" data-reveal>
              <FoldViewer />
            </div>
          </div>
          <div className="mt-24 grid grid-cols-1 gap-[var(--gutter)] sm:grid-cols-3">
            {home.signature.details.map((d) => (
              <figure key={d.media.shotId}>
                <Media media={d.media} locale={locale} notes={notes} sizes="(min-width: 640px) 33vw, 100vw" />
                <figcaption className="label mt-4 text-linen/70">{L(d.caption)}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* ── 05 Material library ──────────────────────────────── */}
      <section aria-labelledby="materials-title" className="container-cg py-28 sm:py-40">
        <div className="grid-editorial mb-16 gap-y-6">
          <div className="col-span-4 md:col-span-8 lg:col-span-6">
            <Kicker index="04">{L(home.materials.kicker)}</Kicker>
            <h2 id="materials-title" className="serif mt-6 text-h2" data-reveal>{L(home.materials.headline)}</h2>
          </div>
          <p className="col-span-4 self-end text-muted md:col-span-5 lg:col-span-3 lg:col-start-10" data-reveal>{L(home.materials.body)}</p>
        </div>
        <MaterialLibrary items={materials} notes={notes} />
      </section>

      {/* ── 06 Everyday rituals ──────────────────────────────── */}
      <section aria-labelledby="rituals-title" className="border-t border-espresso/10 py-28 sm:py-36">
        <div className="container-cg grid-editorial gap-y-6">
          <div className="col-span-4 md:col-span-6 lg:col-span-7">
            <Kicker index="05">{L(home.rituals.kicker)}</Kicker>
            <h2 id="rituals-title" className="serif mt-6 text-display font-light" data-reveal>{L(home.rituals.headline)}</h2>
          </div>
          <div className="col-span-4 flex flex-col justify-end gap-6 md:col-span-2 lg:col-span-3 lg:col-start-10">
            <p className="text-muted" data-reveal>{L(home.rituals.body)}</p>
            <Link href={href('/rituals')} className="label link-cg w-fit">{dict.nav.rituals}</Link>
          </div>
        </div>
        <ul className="mt-16 flex snap-x snap-mandatory gap-[var(--gutter)] overflow-x-auto px-[var(--gutter)] pb-6 [scrollbar-width:thin] xl:px-[max(var(--gutter),calc((100vw_-_105rem)/2_+_var(--gutter)))]" aria-label={L(home.rituals.kicker)}>
          {rituals.map((r, i) => (
            <li key={r.slug} className={`w-[78vw] shrink-0 snap-start sm:w-[44vw] lg:w-[30vw] xl:w-[26rem] ${i % 2 === 1 ? 'lg:mt-20' : ''}`}>
              <Link href={href(`/rituals#${r.slug}`)} className="group block">
                <Media media={{ ...r.media, aspect: i % 2 ? '3/4' : '4/5' }} locale={locale} notes={notes} sizes="(min-width: 1024px) 30vw, 78vw" />
                <div className="mt-5 flex items-baseline gap-4">
                  <span className="num label text-muted">{L(r.moment)}</span>
                  <h3 className="serif text-[1.625rem] leading-tight">{L(r.title)}</h3>
                </div>
                <p className="mt-2 max-w-[38ch] text-ui text-muted">{L(r.description)}</p>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {/* ── 07 Design philosophy ─────────────────────────────── */}
      <section aria-labelledby="philosophy-title" className="bg-linen py-28 sm:py-40">
        <div className="container-cg grid-editorial gap-y-16">
          <div className="col-span-4 md:col-span-4 lg:col-span-5">
            <Media media={home.philosophy.media} locale={locale} notes={notes} className="lg:sticky lg:top-28" sizes="(min-width: 1024px) 40vw, 100vw" />
          </div>
          <div className="col-span-4 md:col-span-4 lg:col-span-6 lg:col-start-7">
            <Kicker index="06">{L(home.philosophy.kicker)}</Kicker>
            <h2 id="philosophy-title" className="serif mt-6 text-display font-light" data-reveal>{L(home.philosophy.headline)}</h2>
            <div className="mt-10 space-y-5 text-espresso/80">
              {L(home.philosophy.body).map((p, i) => <p key={i} className="max-w-[52ch]" data-reveal>{p}</p>)}
            </div>
            <ol className="mt-16 border-t border-espresso/15">
              {home.philosophy.principles.map((pr, i) => (
                <li key={i} className="grid grid-cols-[3rem_1fr] gap-4 border-b border-espresso/15 py-7 sm:grid-cols-[4rem_1fr_1fr]" data-reveal style={{ ['--reveal-delay' as string]: `${i * 80}ms` }}>
                  <span className="num label pt-2 text-oak-ink">{String(i + 1).padStart(2, '0')}</span>
                  <h3 className="serif text-[1.875rem] leading-tight">{L(pr.title)}</h3>
                  <p className="col-start-2 text-ui text-muted sm:col-start-3 sm:pt-2">{L(pr.text)}</p>
                </li>
              ))}
            </ol>
            <Link href={href('/philosophy')} className="label link-cg mt-10 inline-block">{dict.common.readStory}</Link>
          </div>
        </div>
      </section>

      {/* ── 08 The Journal ───────────────────────────────────── */}
      <section aria-labelledby="journal-title" className="container-cg py-28 sm:py-40">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <Kicker index="07">{L(home.journal.kicker)}</Kicker>
            <h2 id="journal-title" className="serif mt-6 text-h2" data-reveal>{L(home.journal.headline)}</h2>
          </div>
          <Link href={href('/journal')} className="label link-cg">{dict.common.viewAll}</Link>
        </div>
        <div className="grid-editorial mt-16 gap-y-16">
          {lead && (
            <div className="col-span-4 md:col-span-8 lg:col-span-6">
              <ArticleCard article={lead} locale={locale} dict={dict} size="lg" notes={notes} />
            </div>
          )}
          <div className="col-span-4 grid gap-16 md:col-span-8 md:grid-cols-2 lg:col-span-5 lg:col-start-8 lg:grid-cols-1">
            {rest.slice(0, 2).map((a) => <ArticleCard key={a.slug} article={a} locale={locale} dict={dict} notes={notes} />)}
          </div>
        </div>
      </section>

      {/* ── 09 Newsletter / waiting list ─────────────────────── */}
      <section aria-labelledby="newsletter-title" className="border-t border-espresso/10 bg-chalk py-28 sm:py-36">
        <div className="container-cg grid-editorial gap-y-10">
          <div className="col-span-4 md:col-span-8 lg:col-span-6">
            <Kicker index="08">{L(home.newsletter.kicker)}</Kicker>
            <h2 id="newsletter-title" className="serif mt-6 text-h2 font-light" data-reveal>{dict.newsletter.title}</h2>
            <p className="mt-6 max-w-[44ch] text-muted" data-reveal>{dict.newsletter.body}</p>
          </div>
          <div className="col-span-4 self-end md:col-span-6 lg:col-span-5 lg:col-start-8">
            <p className="mb-6 text-ui">{dict.newsletter.waitlist}</p>
            <NewsletterForm source="waitlist" />
          </div>
        </div>
      </section>
    </>
  );
}
