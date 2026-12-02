import type { Metadata } from 'next';
import Link from 'next/link';
import { Kicker } from '@/components/ui/Kicker';
import { Monogram } from '@/components/ui/Logo';
import { Media } from '@/components/ui/Media';
import { getModeFlags } from '@/config/site';
import type { Locale } from '@/i18n/config';
import { pageMetadata } from '@/lib/seo';
import type { MediaPlaceholder } from '@/lib/types';

export async function generateMetadata({ params }: { params: Promise<{ locale: Locale }> }): Promise<Metadata> {
  const { locale } = await params;
  return pageMetadata({ locale, path: '/philosophy', title: 'Our Philosophy', description: 'Nature does not overdesign. Neither should we.' });
}

const ph = (shotId: string, tone: MediaPlaceholder['tone'], aspect: MediaPlaceholder['aspect'], brief: string): MediaPlaceholder => ({ kind: 'placeholder', shotId, tone, aspect, brief });

/**
 * Long-form brand story. Copy is English-first; TR/DE translations are pending
 * the translation workflow (see LOCALIZATION_GUIDE.md). No founders, dates,
 * factories or awards are stated — none have been provided or verified.
 */
const CHAPTERS = [
  {
    kicker: 'Everyday intelligence',
    title: 'The cleverest objects are often the most ordinary.',
    body: [
      'A spoon carved to fit the curve of a pot. A table that folds away when the room is needed for something else. A jar shaped so the last of the oil runs back down. Everyday objects carry generations of small improvements, made by people who used them.',
      'We start there — not with what is new, but with what already works, and why.',
    ],
    media: ph('PHI-01', 'stone', '4/5', 'Still life of worn everyday tools — a wooden spoon, a ceramic jar — on a plain surface. Documentary, not nostalgic.'),
  },
  {
    kicker: 'The crow',
    title: 'Curious, resourceful, quietly inventive.',
    body: [
      'Crows are among the most intelligent animals we share the world with. They observe, adapt and solve — often by finding a better use for what is already within reach.',
      'That is the spirit we want in every object: not cleverness for its own sake, but an attentive kind of intelligence that makes daily life a little easier.',
    ],
    media: ph('PHI-02', 'espresso', '3/4', 'Abstract: a single dark silhouette against pale morning sky through a window frame. Restrained — no illustration, no mascot.'),
  },
  {
    kicker: 'The grain',
    title: 'A surface that remembers where it came from.',
    body: [
      'Grain is the record of growth: seasons, light, weather, time. It is also texture you can feel, food you can share, a material that does not pretend to be anything else.',
      'We choose natural materials for their honesty, and we design so their individuality stays visible.',
    ],
    media: ph('PHI-03', 'oak', '4/5', 'Macro of oak grain, raking light, a fingertip entering frame.'),
  },
  {
    kicker: 'Anatolian living',
    title: 'Everyday wisdom, carried forward.',
    body: [
      'Across Anatolia and the Mediterranean, homes have long been organised around shared tables, flexible rooms and objects that do more than one thing.',
      'We do not reproduce those objects. We study the reasoning behind them and translate it for contemporary homes — anywhere in the world.',
    ],
    media: ph('PHI-04', 'linen', '3/2', 'A contemporary interior with Mediterranean light: limewash, linen, a long low table. No souvenir objects.'),
  },
];

export default async function PhilosophyPage({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  const notes = getModeFlags().showConceptImageryNotes;
  return (
    <>
      <section className="container-cg pb-24 pt-20 sm:pb-36 sm:pt-32">
        <Kicker>Our Philosophy</Kicker>
        <h1 className="serif mt-8 max-w-[14ch] text-display font-light">Nature does not overdesign. Neither should we.</h1>
        {locale !== 'en' && <p className="mt-6 text-[13px] text-muted">Translation in progress — shown in English.</p>}
      </section>

      {CHAPTERS.map((c, i) => (
        <section key={c.kicker} className={i % 2 === 1 ? 'bg-linen' : ''}>
          <div className="container-cg grid-editorial gap-y-12 py-24 sm:py-32">
            <div className={`col-span-4 md:col-span-4 lg:col-span-5 ${i % 2 === 1 ? 'lg:order-2 lg:col-start-8' : ''}`}>
              <Media media={c.media} locale={locale} notes={notes} sizes="(min-width: 1024px) 40vw, 100vw" />
            </div>
            <div className={`col-span-4 self-center md:col-span-4 lg:col-span-5 ${i % 2 === 1 ? 'lg:order-1 lg:col-start-1' : 'lg:col-start-8'}`}>
              <Kicker index={String(i + 1).padStart(2, '0')}>{c.kicker}</Kicker>
              <h2 className="serif mt-6 text-h2 font-light" data-reveal>{c.title}</h2>
              {c.body.map((p, j) => <p key={j} className="mt-6 max-w-[52ch] text-espresso/80" data-reveal>{p}</p>)}
            </div>
          </div>
        </section>
      ))}

      <section className="grain bg-espresso text-linen">
        <div className="container-cg relative z-[2] py-28 sm:py-40">
          <div className="grid-editorial gap-y-16">
            <div className="col-span-4 md:col-span-8 lg:col-span-5">
              <Kicker index="05" className="text-linen/70">Practical simplicity</Kicker>
              <h2 className="serif mt-6 text-h2 font-light">Thoughtful design belongs in the rooms we use most.</h2>
            </div>
            <ol className="col-span-4 border-t border-linen/20 md:col-span-8 lg:col-span-6 lg:col-start-7">
              {[
                ['Considered form', 'Nothing added that the object does not need.'],
                ['Honest materials', 'Wood that looks like wood. Stone that feels like stone.'],
                ['Intelligent function', 'One object, used in more than one way.'],
                ['Everyday relevance', 'Made to be reached for, not kept for best.'],
              ].map(([title, text], i) => (
                <li key={title} className="grid grid-cols-[3rem_1fr] gap-4 border-b border-linen/20 py-6 sm:grid-cols-[4rem_1fr_1fr]">
                  <span className="num label pt-2 text-linen/60">{String(i + 1).padStart(2, '0')}</span>
                  <h3 className="serif text-[1.75rem] leading-tight">{title}</h3>
                  <p className="col-start-2 text-ui text-linen/70 sm:col-start-3 sm:pt-2">{text}</p>
                </li>
              ))}
            </ol>
          </div>
          <div className="mt-24 flex flex-col items-start gap-6 sm:flex-row sm:items-center sm:justify-between">
            <Monogram tone="linen" width={44} decorative />
            <Link href={`/${locale}/collections/roots`} className="btn btn-light">Explore ROOTS</Link>
          </div>
        </div>
      </section>
    </>
  );
}
