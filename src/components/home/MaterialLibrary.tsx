'use client';

import Link from 'next/link';
import { useRef, useState, type KeyboardEvent } from 'react';
import { useI18n } from '@/components/layout/i18n-context';
import { Media } from '@/components/ui/Media';
import type { MediaPlaceholder } from '@/lib/types';

export type MaterialItem = {
  slug: string;
  name: string;
  kicker: string;
  appearance: string;
  variation: string;
  characteristics: string[];
  tone: MediaPlaceholder['tone'];
};

export function MaterialLibrary({ items, notes }: { items: MaterialItem[]; notes: boolean }) {
  const { locale, dict } = useI18n();
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const current = items[active];
  if (!current) return null;

  const onKey = (e: KeyboardEvent<HTMLDivElement>) => {
    const dir = e.key === 'ArrowDown' || e.key === 'ArrowRight' ? 1 : e.key === 'ArrowUp' || e.key === 'ArrowLeft' ? -1 : 0;
    if (!dir) return;
    e.preventDefault();
    const next = (active + dir + items.length) % items.length;
    setActive(next);
    tabs.current[next]?.focus();
  };

  return (
    <div className="grid-editorial gap-y-10">
      <div role="tablist" aria-label="Materials" aria-orientation="vertical" onKeyDown={onKey} className="col-span-4 md:col-span-3 lg:col-span-4">
        {items.map((m, i) => (
          <button
            key={m.slug}
            ref={(el) => {
              tabs.current[i] = el;
            }}
            role="tab"
            id={`mat-tab-${m.slug}`}
            aria-selected={i === active}
            aria-controls={`mat-panel-${m.slug}`}
            tabIndex={i === active ? 0 : -1}
            onClick={() => setActive(i)}
            className="group flex w-full items-baseline justify-between gap-4 border-b border-espresso/12 py-4 text-left first:border-t"
          >
            <span className={`serif text-[1.75rem] leading-none transition-[color,transform] duration-300 sm:text-[2.25rem] ${i === active ? 'translate-x-2 text-espresso' : 'text-muted group-hover:text-espresso'}`}>
              {m.name}
            </span>
            <span className="num label text-muted">{String(i + 1).padStart(2, '0')}</span>
          </button>
        ))}
      </div>
      <div
        role="tabpanel"
        id={`mat-panel-${current.slug}`}
        aria-labelledby={`mat-tab-${current.slug}`}
        className="col-span-4 md:col-span-5 lg:col-span-7 lg:col-start-6"
      >
        <div className="grid gap-8 lg:grid-cols-[1.25fr_1fr]">
          <Media key={current.slug} media={{ kind: 'placeholder', shotId: `MAT-${current.slug.toUpperCase()}`, tone: current.tone, aspect: '4/5', brief: `Macro of ${current.name.toLowerCase()} — tactile surface in raking light.` }} locale={locale} notes={notes} reveal={false} sizes="(min-width: 1024px) 35vw, 100vw" />
          <div className="flex flex-col justify-end">
            <p className="label text-oak-ink">{current.kicker}</p>
            <p className="serif mt-4 text-[1.625rem] leading-snug">{current.appearance}</p>
            <ul className="mt-6 space-y-2 border-t border-espresso/12 pt-5 text-ui text-muted">
              {current.characteristics.map((c) => <li key={c}>{c}</li>)}
            </ul>
            <p className="mt-5 text-ui text-muted">{current.variation}</p>
            <Link href={`/${locale}/materials/${current.slug}`} className="label link-cg mt-8 w-fit">{dict.common.discover} {current.name}</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
