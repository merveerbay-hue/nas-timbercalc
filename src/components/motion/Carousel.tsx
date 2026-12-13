'use client';

import { useRef, type ReactNode } from 'react';
import { Icon } from '@/components/ui/Icon';

/** Native horizontal scroller with snap, previous/next buttons and arrow keys. */
export function Carousel({ label, children, prev, next }: { label: string; children: ReactNode; prev: string; next: string }) {
  const ref = useRef<HTMLUListElement>(null);
  const move = (dir: 1 | -1) => {
    const el = ref.current;
    if (!el) return;
    const card = el.firstElementChild as HTMLElement | null;
    el.scrollBy({ left: dir * ((card?.offsetWidth ?? 320) + 16), behavior: 'smooth' });
  };
  return (
    <div>
      <ul
        ref={ref}
        aria-label={label}
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'ArrowRight') { e.preventDefault(); move(1); }
          if (e.key === 'ArrowLeft') { e.preventDefault(); move(-1); }
        }}
        className="carousel flex snap-x snap-mandatory gap-4 overflow-x-auto px-[var(--gutter)] pb-2 focus-visible:outline-offset-[-4px]"
      >
        {children}
      </ul>
      <div className="container-cg mt-8 flex justify-end gap-2">
        <button type="button" onClick={() => move(-1)} aria-label={prev} className="flex h-11 w-11 rotate-180 items-center justify-center border border-current/30 transition-colors duration-300 hover:bg-espresso hover:text-linen">
          <Icon name="arrow" />
        </button>
        <button type="button" onClick={() => move(1)} aria-label={next} className="flex h-11 w-11 items-center justify-center border border-current/30 transition-colors duration-300 hover:bg-espresso hover:text-linen">
          <Icon name="arrow" />
        </button>
      </div>
    </div>
  );
}
