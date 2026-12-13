import Link from 'next/link';
import { MaterialLibrary } from '@/components/home/MaterialLibrary';
import { Accordion } from '@/components/motion/Accordion';
import { Carousel } from '@/components/motion/Carousel';
import { SplitText } from '@/components/motion/SplitText';
import { Schematic } from '@/components/shop/FoldViewer';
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

/**
 * Homepage as a sequence of scroll scenes. Motion is driven by CSS variables
 * written by components/motion/Scenes (see DESIGN_SYSTEM.md → Motion).
 */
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
  const articles = cms.journal();
  const principles = home.philosophy.principles;

  return (
    <>
      {/* ── 01 Opening: sticky film, the next scene slides over it ───────── */}
      <div className="relative h-[200svh]" data-scene>
        <section aria-label="Introduction" className="hero sticky top-0 h-svh overflow-hidden bg-espresso text-linen">
          <div className="hero-media absolute inset-0">
            <Media media={home.hero.media} locale={locale} fill reveal={false} priority className="h-full" caption={false} />
            <div className="absolute inset-0 bg-[linear-gradient(180deg,rgb(41_37_31/0.3)_0%,rgb(41_37_31/0)_35%,rgb(41_37_31/0.6)_100%)]" />
          </div>
          <div className="hero-copy container-cg relative z-[3] flex h-full flex-col justify-end pb-12 sm:pb-16">
            <div className="grid-editorial items-end gap-y-10">
              <div className="col-span-4 md:col-span-7 lg:col-span-8">
                <h1 className="serif text-hero font-light">
                  <SplitText text={L(home.hero.headline)} mode="load" delay={200} />
                </h1>
                <p className="fade-load mt-6 max-w-[42ch] text-body text-linen/85" style={{ ['--d' as string]: '700ms' }}>{L(home.hero.support)}</p>
                <div className="fade-load mt-10 flex flex-wrap gap-3" style={{ ['--d' as string]: '850ms' }}>
                  <Link href={href('/collections/roots')} className="btn btn-light">{L(home.hero.primary)}</Link>
                  <Link href={href('/philosophy')} className="btn btn-ghost-light">{L(home.hero.secondary)}</Link>
                </div>
              </div>
              <div className="fade-load col-span-4 flex items-end justify-between gap-6 md:col-span-8 lg:col-span-4 lg:flex-col lg:items-end" style={{ ['--d' as string]: '1000ms' }}>
                <p className="label text-linen/75">{L(home.hero.caption)}</p>
                {notes && <p className="hidden max-w-[36ch] text-right text-[12px] leading-snug text-linen/60 sm:block">{home.hero.media.shotId} — {home.hero.media.brief}</p>}
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* ── 02 Hairline grid: one object, three moments ───────────────────── */}
      <section aria-labelledby="scene-title" className="gscene relative z-10 -mt-[100svh] bg-paper" data-scene data-steps={home.scenes.length} data-step="0">
        <div className="gscene-stage">
          <div className="gscene-grid" aria-hidden="true">
            {Array.from({ length: 12 }, (_, i) => <i key={i} />)}
          </div>
          <h2 id="scene-title" className="sr-only">ROOTS — FOLD</h2>
          <div className="gscene-copy">
            {home.scenes.map((s, i) => (
              <div key={i} data-s={i} className="gscene-state">
                <p className="label text-muted">{String(i + 1).padStart(2, '0')} · {L(s.kicker)}</p>
                <p className="serif mt-5 text-h2 font-light">{L(s.headline)}</p>
              </div>
            ))}
          </div>
          {home.scenes.map((s, i) => (
            <figure key={i} className={`gcard gcard-${i}`} style={{ ['--c' as string]: (i + 0.5) / home.scenes.length }}>
              <Media media={s.media} locale={locale} reveal={false} caption={false} sizes="(min-width: 1024px) 22vw, 45vw" />
              <figcaption className="gcard-cap">
                <span className="block text-ui font-medium">{L(s.card)}</span>
                <span className="mt-1 block text-[12px] leading-snug text-muted">{L(s.text)}</span>
              </figcaption>
            </figure>
          ))}
          <div className="gscene-progress" aria-hidden="true"><span /></div>
        </div>
      </section>

      {/* ── 03 Signature: film with headline, step cards stack over it ───── */}
      <section aria-labelledby="signature-title" className="relative bg-espresso text-linen">
        <div className="sig-bg sticky top-0 h-svh overflow-hidden">
          <div className="absolute inset-0" data-inview>
            <div className="sig-media h-full">
              <Media media={home.signature.hero} locale={locale} fill reveal={false} caption={false} className="h-full" />
            </div>
            <div className="absolute inset-0 bg-[rgb(41_37_31/0.45)]" />
          </div>
          <div className="container-cg relative z-[2] flex h-full flex-col items-center justify-center text-center">
            <p className="label text-linen/80">{L(home.signature.kicker)}</p>
            <h2 id="signature-title" className="serif mt-6 max-w-[16ch] text-display font-light">
              <SplitText text={L(home.signature.headline)} />
            </h2>
            <p className="mt-8 max-w-[52ch] text-linen/85" data-reveal>{L(home.signature.body)[0]}</p>
            <Link href={href('/products/roots-fold')} className="btn btn-light mt-10" data-reveal>{dict.common.discover} ROOTS — FOLD</Link>
          </div>
        </div>
        <ol className="stack relative z-[3] pb-[12svh]" data-stack aria-label="ROOTS — FOLD">
          {home.steps.map((s, i) => (
            <li key={i} className="stack-card">
              <article className="grid h-full grid-cols-1 gap-8 bg-linen p-6 text-espresso sm:p-10 lg:grid-cols-12 lg:p-14">
                <div className="flex flex-col justify-end lg:col-span-5">
                  <p className="label text-muted">{L(s.step)}</p>
                  <h3 className="serif mt-4 text-h2 font-light">{L(s.title)}</h3>
                  <p className="label mt-6 text-oak-ink">{L(s.meta)}</p>
                  <p className="mt-4 max-w-[40ch] text-muted">{L(s.body)}</p>
                  {i === home.steps.length - 1 && (
                    <Link href={href('/products/roots-fold')} className="btn btn-solid mt-8 w-fit">{dict.common.discover} ROOTS — FOLD</Link>
                  )}
                  <p className="mt-6 text-[12px] text-muted">{dict.status.provisional}</p>
                </div>
                <div className="flex min-h-0 items-center justify-center lg:col-span-6 lg:col-start-7">
                  {s.visual === 'folded' || s.visual === 'elevated' ? (
                    <div className="w-full max-w-[36rem] text-espresso"><Schematic state={s.visual} /></div>
                  ) : (
                    <div className="h-full max-h-[60svh] w-full max-w-[24rem] overflow-hidden">
                      <Media media={s.visual} locale={locale} notes={notes} reveal={false} sizes="(min-width: 1024px) 30vw, 80vw" />
                    </div>
                  )}
                </div>
              </article>
            </li>
          ))}
        </ol>
      </section>

      {/* ── 04 ROOTS statement: the picture grows as you scroll ──────────── */}
      <section aria-labelledby="roots-title" className="relative h-[220svh] bg-paper" data-scene>
        <div className="sticky top-0 h-svh p-1.5">
          <div className="roots-card grid h-full grid-cols-1 items-center gap-8 bg-olive-ink px-6 py-10 text-linen sm:px-10 lg:grid-cols-12 lg:px-14">
            <div className="lg:col-span-4">
              <p className="label text-linen">{L(home.roots.kicker)}</p>
              <p className="serif mt-5 text-h3 leading-snug">“{L(home.roots.statement)}”</p>
            </div>
            <div className="roots-img mx-auto w-full max-w-[22rem] lg:col-span-4">
              <Media media={home.roots.oversized} locale={locale} notes={notes} reveal={false} sizes="(min-width: 1024px) 30vw, 80vw" />
            </div>
            <div className="lg:col-span-3 lg:col-start-10 lg:text-right">
              <h2 id="roots-title" className="serif text-h2 tracking-[0.06em]">ROOTS</h2>
              <p className="mt-3 text-ui text-linen">{L(home.roots.body)}</p>
              <Link href={href('/collections/roots')} className="label link-cg mt-6 inline-block">{dict.common.explore} ROOTS</Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── 05 Material library ──────────────────────────────────────────── */}
      <section aria-labelledby="materials-title" className="container-cg py-28 sm:py-40">
        <div className="grid-editorial mb-16 gap-y-6">
          <div className="col-span-4 md:col-span-8 lg:col-span-6">
            <Kicker>{L(home.materials.kicker)}</Kicker>
            <h2 id="materials-title" className="serif mt-6 text-h2"><SplitText text={L(home.materials.headline)} /></h2>
          </div>
          <p className="col-span-4 self-end text-muted md:col-span-5 lg:col-span-3 lg:col-start-10" data-reveal>{L(home.materials.body)}</p>
        </div>
        <MaterialLibrary items={materials} notes={notes} />
      </section>

      {/* ── 06 Philosophy: headline, then principles line by line ────────── */}
      <section aria-labelledby="philosophy-title" className="pscene relative h-[380svh] bg-soil text-linen" data-scene>
        <div className="sticky top-0 h-svh overflow-hidden">
          <div className="absolute inset-0 opacity-60">
            <Media media={home.philosophy.media} locale={locale} fill reveal={false} caption={false} className="h-full" />
          </div>
          <div className="absolute inset-0 bg-[rgb(41_37_31/0.55)]" />
          <div className="pscene-head container-cg absolute inset-0 z-[2] flex flex-col items-center justify-center text-center">
            <p className="label text-linen/80">{L(home.philosophy.kicker)}</p>
            <h2 id="philosophy-title" className="serif mt-6 max-w-[14ch] text-display font-light">{L(home.philosophy.headline)}</h2>
            <p className="mt-8 max-w-[52ch] text-linen/85">{L(home.philosophy.body)[0]}</p>
          </div>
          <ol className="pscene-lines container-cg absolute inset-0 z-[2] flex flex-col justify-center gap-6 sm:gap-8">
            {principles.map((pr, k) => (
              <li key={k} className={`pscene-line ${k % 3 === 0 ? 'text-left' : k % 3 === 1 ? 'text-right' : 'text-center'}`} style={{ ['--k' as string]: k }}>
                <span className="serif text-h3 leading-tight">{L(pr.title)}</span>
                <span className="mt-1 block text-ui text-linen/80">{L(pr.text)}</span>
              </li>
            ))}
          </ol>
          <Link href={href('/philosophy')} className="pscene-link label link-cg absolute bottom-10 left-1/2 z-[2] -translate-x-1/2 text-linen">{dict.common.readStory}</Link>
        </div>
      </section>

      {/* ── 07 Everyday rituals ──────────────────────────────────────────── */}
      <section aria-labelledby="rituals-title" className="py-28 sm:py-36">
        <div className="container-cg grid-editorial gap-y-6">
          <div className="col-span-4 md:col-span-6 lg:col-span-7">
            <Kicker>{L(home.rituals.kicker)}</Kicker>
            <h2 id="rituals-title" className="serif mt-6 text-display font-light"><SplitText text={L(home.rituals.headline)} /></h2>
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

      {/* ── 08 Journal: colour field with a card carousel ────────────────── */}
      <section aria-labelledby="journal-title" className="bg-oak py-24 text-chalk sm:py-32">
        <div className="container-cg flex flex-wrap items-end justify-between gap-8">
          <h2 id="journal-title" className="serif text-display font-light"><SplitText text={L(home.journal.headline)} /></h2>
          <Link href={href('/journal')} className="serif text-h3 underline decoration-1 underline-offset-[6px]">{dict.common.viewAll}</Link>
        </div>
        <div className="mt-14">
          <Carousel label={L(home.journal.kicker)} prev="Previous" next="Next">
            {articles.map((a) => (
              <li key={a.slug} className="w-[17.5rem] shrink-0 snap-start sm:w-[20rem]">
                <Link href={href(`/journal/${a.slug}`)} className="jcard group flex h-full flex-col bg-espresso p-3 text-linen">
                  <span className="flex items-center justify-between">
                    <span className="label px-1 text-linen/80">{a.category.charAt(0).toUpperCase() + a.category.slice(1)}</span>
                    <span className="flex h-7 w-7 items-center justify-center border border-linen/30 transition-colors duration-300 group-hover:bg-linen group-hover:text-espresso"><Icon name="arrow" size={14} /></span>
                  </span>
                  <span className="mt-3 block overflow-hidden">
                    <Media media={{ ...a.hero, aspect: '1/1' }} locale={locale} notes={false} reveal={false} caption={false} sizes="20rem" />
                  </span>
                  <span className="serif mt-4 block px-1 text-[1.5rem] leading-tight">{L(a.title)}</span>
                  <span className="mt-2 block px-1 pb-2 text-[13px] leading-snug text-linen/75">{L(a.dek)}</span>
                </Link>
              </li>
            ))}
          </Carousel>
        </div>
      </section>

      {/* ── 09 Questions, answered ───────────────────────────────────────── */}
      <section aria-labelledby="faq-title" className="grid grid-cols-1 bg-paper lg:grid-cols-2">
        <div className="relative h-[60svh] lg:sticky lg:top-0 lg:h-svh">
          <Media media={home.faq.media} locale={locale} notes={notes} fill reveal={false} className="h-full" sizes="50vw" />
        </div>
        <div className="flex flex-col justify-center px-[var(--gutter)] py-24 sm:px-12 lg:min-h-svh lg:px-20">
          <Monogram width={34} decorative />
          <h2 id="faq-title" className="serif mt-8 text-h2 font-light"><SplitText text={L(home.faq.headline)} /></h2>
          <div className="mt-12">
            <Accordion
              items={home.faq.items.map((f) => ({
                q: L(f.q),
                a: (
                  <>
                    <p>{L(f.a)}</p>
                    {f.link && <Link href={href(f.link.href)} className="label link-cg mt-4 inline-block text-espresso">{L(f.link.label)}</Link>}
                  </>
                ),
              }))}
            />
          </div>
        </div>
      </section>

      {/* ── 10 Waiting list: colour panel + picture ──────────────────────── */}
      <section aria-labelledby="newsletter-title" className="grid grid-cols-1 lg:min-h-svh lg:grid-cols-2">
        <div className="flex flex-col justify-between gap-16 bg-olive-ink px-[var(--gutter)] py-20 text-linen sm:px-12 lg:px-20">
          <h2 id="newsletter-title" className="serif text-display font-light"><SplitText text={dict.newsletter.title} /></h2>
          <div>
            <Monogram width={30} tone="linen" decorative />
            <p className="label mt-6 text-linen">{L(home.newsletter.kicker)}</p>
            <p className="mt-4 max-w-[44ch] text-linen">{dict.newsletter.body}</p>
            <div className="mt-8 max-w-[34rem]"><NewsletterForm source="waitlist" tone="dark" /></div>
          </div>
        </div>
        <div className="relative h-[70svh] overflow-hidden lg:h-auto" data-inview>
          <div className="cta-media absolute inset-0">
            <Media media={home.roots.supporting[1] ?? home.roots.oversized} locale={locale} notes={notes} fill reveal={false} className="h-full" sizes="50vw" />
          </div>
        </div>
      </section>
    </>
  );
}
