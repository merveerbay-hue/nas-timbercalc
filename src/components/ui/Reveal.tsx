'use client';

import { usePathname } from 'next/navigation';
import { useEffect } from 'react';

/**
 * Opts the document into gentle scroll reveals. Content is fully visible when
 * JavaScript is unavailable or the user prefers reduced motion.
 */
export function Reveal() {
  const pathname = usePathname();
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const root = document.documentElement;
    root.classList.add('reveal-ready');
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-revealed');
            observer.unobserve(entry.target);
          }
        }
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.08 },
    );
    const nodes = document.querySelectorAll('[data-reveal]:not(.is-revealed)');
    nodes.forEach((node) => {
      const rect = node.getBoundingClientRect();
      if (rect.top < window.innerHeight) node.classList.add('is-revealed');
      else observer.observe(node);
    });
    return () => observer.disconnect();
  }, [pathname]);
  return null;
}
