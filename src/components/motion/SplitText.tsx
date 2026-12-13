import { Fragment } from 'react';

/**
 * Word-by-word masked rise. `mode="load"` plays on page load (hero);
 * `mode="reveal"` plays when the element scrolls into view (uses data-reveal).
 * The full sentence stays a single text node for assistive tech.
 */
export function SplitText({ text, mode = 'reveal', delay = 0 }: { text: string; mode?: 'load' | 'reveal'; delay?: number }) {
  const words = text.split(' ');
  return (
    <span className={`split split-${mode}`} data-reveal={mode === 'reveal' ? 'split' : undefined}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {words.map((w, i) => (
          <Fragment key={i}>
            <span className="split-w">
              <span style={{ ['--i' as string]: i, ['--d' as string]: `${delay}ms` }}>{w}</span>
            </span>
            {i < words.length - 1 ? ' ' : null}
          </Fragment>
        ))}
      </span>
    </span>
  );
}
