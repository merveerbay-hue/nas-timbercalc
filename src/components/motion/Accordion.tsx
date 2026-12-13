'use client';

import { useId, useState, type ReactNode } from 'react';

export type AccordionItem = { q: string; a: ReactNode };

/** Numbered FAQ list; panels open with an animated grid-row height. */
export function Accordion({ items }: { items: AccordionItem[] }) {
  const [open, setOpen] = useState<number | null>(0);
  const id = useId();
  return (
    <ol className="border-t border-espresso/15">
      {items.map((item, i) => {
        const isOpen = open === i;
        return (
          <li key={i} className="border-b border-espresso/15">
            <h3>
              <button
                type="button"
                id={`${id}-q${i}`}
                aria-expanded={isOpen}
                aria-controls={`${id}-a${i}`}
                onClick={() => setOpen(isOpen ? null : i)}
                className="group grid w-full grid-cols-[3rem_1fr_1.5rem] items-baseline gap-2 py-6 text-left"
              >
                <span className="num label text-muted">{String(i + 1).padStart(2, '0')}</span>
                <span className="text-[1.125rem] leading-snug sm:text-[1.25rem]">{item.q}</span>
                <span aria-hidden="true" className={`acc-icon relative h-3 w-3 self-center justify-self-end ${isOpen ? 'is-open' : ''}`} />
              </button>
            </h3>
            <div id={`${id}-a${i}`} role="region" aria-labelledby={`${id}-q${i}`} className={`acc-panel ${isOpen ? 'is-open' : ''}`} inert={!isOpen}>
              <div className="overflow-hidden">
                <div className="pb-7 pl-[3.5rem] pr-8 text-muted">{item.a}</div>
              </div>
            </div>
          </li>
        );
      })}
    </ol>
  );
}
