'use client';

import { useEffect, useRef, useState } from 'react';
import { useI18n } from '@/components/layout/i18n-context';
import { Icon } from '@/components/ui/Icon';
import { Media } from '@/components/ui/Media';
import type { MediaPlaceholder } from '@/lib/types';

/**
 * Product media gallery: stacked editorial column on desktop, swipeable on
 * mobile, with a keyboard-accessible fullscreen viewer and click-to-zoom.
 */
export function Gallery({ items, notes }: { items: MediaPlaceholder[]; notes: boolean }) {
  const { locale, dict } = useI18n();
  const [index, setIndex] = useState<number | null>(null);
  const [zoom, setZoom] = useState(false);
  const [mobileIndex, setMobileIndex] = useState(0);
  const ref = useRef<HTMLDialogElement>(null);
  const track = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (index !== null && !d.open) d.showModal();
    if (index === null && d.open) d.close();
    setZoom(false);
  }, [index]);

  useEffect(() => {
    if (index === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') setIndex((i) => (i === null ? i : (i + 1) % items.length));
      if (e.key === 'ArrowLeft') setIndex((i) => (i === null ? i : (i - 1 + items.length) % items.length));
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [index, items.length]);

  const current = index !== null ? items[index] : undefined;

  return (
    <>
      {/* Mobile: swipe */}
      <div className="lg:hidden">
        <ul
          ref={track}
          className="-mx-[var(--gutter)] flex snap-x snap-mandatory overflow-x-auto [scrollbar-width:none]"
          onScroll={(e) => setMobileIndex(Math.round(e.currentTarget.scrollLeft / e.currentTarget.clientWidth))}
          aria-label="Product images"
        >
          {items.map((m, i) => (
            <li key={m.shotId} className="w-full shrink-0 snap-center">
              <button type="button" className="block w-full" onClick={() => setIndex(i)} aria-label={`${dict.product.fullscreen} ${i + 1}/${items.length}`}>
                <Media media={{ ...m, aspect: '4/5' }} locale={locale} notes={notes} captionHidden reveal={false} priority={i === 0} sizes="100vw" />
              </button>
            </li>
          ))}
        </ul>
        <p className="num label mt-3 text-center text-muted" aria-live="polite">{mobileIndex + 1} / {items.length}</p>
      </div>

      {/* Desktop: editorial stack */}
      <ul className="hidden grid-cols-2 gap-[var(--gutter)] lg:grid" aria-label="Product images">
        {items.map((m, i) => (
          <li key={m.shotId} className={i === 0 || m.aspect === '3/2' || m.aspect === '16/9' ? 'col-span-2' : ''}>
            <button type="button" className="group relative block w-full cursor-zoom-in" onClick={() => setIndex(i)} aria-label={`${dict.product.fullscreen} ${i + 1}/${items.length}`}>
              <Media media={m} locale={locale} notes={notes} captionHidden priority={i === 0} sizes={i === 0 ? '60vw' : '30vw'} />
              <span className="absolute right-3 top-3 z-[3] flex h-10 w-10 items-center justify-center bg-paper/85 opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
                <Icon name="expand" size={18} />
              </span>
            </button>
          </li>
        ))}
      </ul>

      <dialog ref={ref} onClose={() => setIndex(null)} aria-label={dict.product.fullscreen} className="m-0 h-dvh max-h-none w-full max-w-none bg-soil p-0 text-linen">
        {current && (
          <div className="relative flex h-full flex-col">
            <div className="flex items-center justify-between px-[var(--gutter)] py-3">
              <p className="num label text-linen/70">{(index ?? 0) + 1} / {items.length}</p>
              <button type="button" onClick={() => setIndex(null)} className="flex h-11 w-11 items-center justify-center" aria-label={dict.nav.close}><Icon name="close" size={22} /></button>
            </div>
            <div className="relative flex min-h-0 flex-1 items-center justify-center overflow-hidden px-[var(--gutter)] pb-6">
              <button
                type="button"
                onClick={() => setZoom((z) => !z)}
                aria-pressed={zoom}
                aria-label={zoom ? 'Zoom out' : 'Zoom in'}
                className={`h-full max-h-full transition-transform duration-500 ${zoom ? 'scale-[1.8] cursor-zoom-out' : 'cursor-zoom-in'}`}
                style={{ aspectRatio: current.aspect }}
              >
                <Media media={{ ...current }} locale={locale} notes={notes} reveal={false} fill sizes="100vw" />
              </button>
              {items.length > 1 && (
                <>
                  <button type="button" className="absolute left-2 top-1/2 flex h-12 w-12 -translate-y-1/2 rotate-180 items-center justify-center bg-soil/60" aria-label="Previous image" onClick={() => setIndex((i) => ((i ?? 0) - 1 + items.length) % items.length)}><Icon name="arrow" /></button>
                  <button type="button" className="absolute right-2 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center bg-soil/60" aria-label="Next image" onClick={() => setIndex((i) => ((i ?? 0) + 1) % items.length)}><Icon name="arrow" /></button>
                </>
              )}
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}
