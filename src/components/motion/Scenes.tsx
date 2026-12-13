'use client';

import { usePathname } from 'next/navigation';
import { useEffect } from 'react';

/**
 * Scroll-linked scene runtime (no library). Writes CSS variables that the
 * stylesheet turns into motion, so layout stays server-rendered:
 *
 * - [data-scene]          --p    0→1 while a tall container scrolls past its sticky child
 *                         data-step = floor(p × data-steps) when data-steps is set
 * - [data-inview]         --p    0→1 from the element entering to leaving the viewport
 * - [data-stack] > *      --cover 0→1 as the next card slides over this one
 *
 * Without JavaScript every scene shows its first, complete state. Under
 * prefers-reduced-motion the stylesheet removes the transforms; steps still
 * change so no content is lost.
 */
const clamp = (v: number) => (v < 0 ? 0 : v > 1 ? 1 : v);

export function Scenes() {
  const pathname = usePathname();

  useEffect(() => {
    document.documentElement.classList.add('scenes-ready');
    const scenes = Array.from(document.querySelectorAll<HTMLElement>('[data-scene]'));
    const inview = Array.from(document.querySelectorAll<HTMLElement>('[data-inview]'));
    const stacks = Array.from(document.querySelectorAll<HTMLElement>('[data-stack]'));
    if (!scenes.length && !inview.length && !stacks.length) return;

    let frame = 0;
    const update = () => {
      frame = 0;
      const vh = window.innerHeight;
      for (const el of scenes) {
        const r = el.getBoundingClientRect();
        const travel = Math.max(1, r.height - vh);
        const p = clamp(-r.top / travel);
        el.style.setProperty('--p', p.toFixed(4));
        const steps = Number(el.dataset.steps);
        if (steps > 0) {
          const step = String(Math.min(steps - 1, Math.floor(p * steps)));
          if (el.dataset.step !== step) el.dataset.step = step;
        }
      }
      for (const el of inview) {
        const r = el.getBoundingClientRect();
        el.style.setProperty('--p', clamp((vh - r.top) / (vh + r.height)).toFixed(4));
      }
      for (const stack of stacks) {
        const cards = Array.from(stack.children) as HTMLElement[];
        cards.forEach((card, i) => {
          const next = cards[i + 1];
          if (!next) return card.style.setProperty('--cover', '0');
          const top = parseFloat(getComputedStyle(next).top) || 0;
          const r = next.getBoundingClientRect();
          card.style.setProperty('--cover', clamp(1 - (r.top - top) / Math.max(1, vh - top)).toFixed(4));
        });
      }
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
    };
  }, [pathname]);

  return null;
}
