import Image from 'next/image';

/**
 * The approved CROW & GRAIN identity, rendered only from the approved artwork
 * (brand/logo). Never typeset the wordmark in a font as a substitute.
 */
export function Wordmark({ tone = 'espresso', width = 168, priority = false }: { tone?: 'espresso' | 'linen'; width?: number; priority?: boolean }) {
  return (
    <Image
      src={`/brand/cg-wordmark-${tone}-transparent.png`}
      alt="crow & grain"
      width={991}
      height={205}
      priority={priority}
      sizes={`${width}px`}
      style={{ width, height: 'auto' }}
    />
  );
}

export function Monogram({ tone = 'espresso', width = 40, decorative = false }: { tone?: 'espresso' | 'linen'; width?: number; decorative?: boolean }) {
  return (
    <Image
      src={`/brand/cg-monogram-${tone}-transparent.png`}
      alt={decorative ? '' : 'CROW & GRAIN monogram'}
      width={418}
      height={517}
      sizes={`${width}px`}
      style={{ width, height: 'auto' }}
    />
  );
}

export function PrimaryLogo({ width = 320 }: { width?: number }) {
  return (
    <Image
      src="/brand/cg-primary-linen-transparent.png"
      alt="crow & grain — clever by nature."
      width={1039}
      height={786}
      sizes={`${width}px`}
      style={{ width, height: 'auto' }}
    />
  );
}
