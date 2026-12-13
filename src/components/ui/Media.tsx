'use client';

import Image from 'next/image';
import type { Locale } from '@/i18n/config';
import { t } from '@/i18n/config';
import type { Media as MediaType, MediaPlaceholder } from '@/lib/types';
import { useMediaOverride } from './MediaOverrides';

const CONCEPT: Record<Locale, string> = { en: 'Concept image', tr: 'Konsept görsel', de: 'Konzeptbild' };

type Tone = MediaPlaceholder['tone'];

/** Base / texture colours for procedural material placeholders. */
const TONES: Record<Tone, { base: string; mark: string; light: boolean; texture: 'wood' | 'weave' | 'speckle' | 'brushed' | 'soft' }> = {
  walnut: { base: '#5a3b24', mark: '#24160b', light: false, texture: 'wood' },
  oak: { base: '#b38c63', mark: '#6e4f31', light: true, texture: 'wood' },
  ash: { base: '#dbcaab', mark: '#a38b66', light: true, texture: 'wood' },
  linen: { base: '#e7d9c4', mark: '#bba98d', light: true, texture: 'weave' },
  stone: { base: '#cdc5b8', mark: '#7f766a', light: true, texture: 'speckle' },
  steel: { base: '#a9a8a3', mark: '#ecebe6', light: true, texture: 'brushed' },
  espresso: { base: '#352516', mark: '#120c06', light: false, texture: 'soft' },
  olive: { base: '#6f765d', mark: '#3b4030', light: false, texture: 'soft' },
  clay: { base: '#a96d53', mark: '#5e3523', light: false, texture: 'soft' },
  paper: { base: '#ece4d6', mark: '#b9ad99', light: true, texture: 'soft' },
};

const FREQ: Record<(typeof TONES)[Tone]['texture'], string> = {
  wood: '0.005 0.16',
  weave: '0.6 0.035',
  speckle: '0.75',
  brushed: '0.0025 0.7',
  soft: '0.008',
};

const hexToRgb = (hex: string) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255);

export function MaterialTexture({ tone, id }: { tone: Tone; id: string }) {
  const spec = TONES[tone];
  const [r, g, b] = hexToRgb(spec.mark);
  const fid = `tx-${id.replace(/[^a-zA-Z0-9-]/g, '')}`;
  const alpha = spec.texture === 'soft' ? '0 0 0 -1.1 0.9' : spec.texture === 'brushed' ? '0 0 0 2.2 -1.0' : '0 0 0 -2.1 1.25';
  return (
    <svg className="absolute inset-0 h-full w-full" aria-hidden="true" preserveAspectRatio="none">
      <defs>
        <filter id={fid} x="0" y="0" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency={FREQ[spec.texture]} numOctaves={spec.texture === 'speckle' ? 2 : 4} seed={id.length} />
          <feColorMatrix type="matrix" values={`0 0 0 0 ${r}  0 0 0 0 ${g}  0 0 0 0 ${b}  ${alpha}`} />
        </filter>
        {spec.texture === 'weave' && (
          <filter id={`${fid}-w`} x="0" y="0" width="100%" height="100%">
            <feTurbulence type="fractalNoise" baseFrequency="0.035 0.6" numOctaves={3} seed={7} />
            <feColorMatrix type="matrix" values={`0 0 0 0 ${r}  0 0 0 0 ${g}  0 0 0 0 ${b}  ${alpha}`} />
          </filter>
        )}
      </defs>
      <rect width="100%" height="100%" fill={spec.base} />
      <rect width="100%" height="100%" filter={`url(#${fid})`} opacity={spec.texture === 'soft' ? 0.55 : 0.75} />
      {spec.texture === 'weave' && <rect width="100%" height="100%" filter={`url(#${fid}-w)`} opacity={0.55} />}
    </svg>
  );
}

type Props = {
  media: MediaType;
  locale: Locale;
  /** Show internal shot-list notes (mode A). */
  notes?: boolean;
  /** Hide the caption from assistive tech (e.g. when the media sits inside a labelled button). */
  captionHidden?: boolean;
  className?: string;
  sizes?: string;
  priority?: boolean;
  /** Override aspect, e.g. to fill a parent with absolute positioning. */
  fill?: boolean;
  reveal?: boolean;
  caption?: boolean;
};

export function Media({ media, locale, notes = false, className = '', sizes = '100vw', priority, fill, reveal = true, caption = true, captionHidden = false }: Props) {
  const aspect = media.kind === 'placeholder' && !fill ? { aspectRatio: media.aspect } : undefined;
  const uploaded = useMediaOverride(media.kind === 'placeholder' ? media.shotId : undefined);

  if (media.kind === 'placeholder' && uploaded) {
    return (
      <figure className={`group relative overflow-hidden ${fill ? 'h-full w-full' : ''} ${className}`} style={aspect} data-reveal={reveal ? 'image' : undefined}>
        <Image
          src={uploaded.src}
          alt={t(uploaded.alt, locale)}
          fill
          unoptimized
          sizes={sizes}
          priority={priority}
          className="media-zoom object-cover"
        />
        {uploaded.concept && (
          <figcaption className="absolute bottom-2 left-2 z-[2] bg-chalk/90 px-2 py-0.5 text-[12px] leading-5 text-espresso">
            {CONCEPT[locale]}
          </figcaption>
        )}
      </figure>
    );
  }

  if (media.kind === 'image') {
    return (
      <div className={`relative overflow-hidden ${className}`} data-reveal={reveal ? 'image' : undefined}>
        <Image src={media.src} alt={t(media.alt, locale)} width={media.width} height={media.height} sizes={sizes} priority={priority} className="media-zoom h-full w-full object-cover" />
      </div>
    );
  }

  if (media.kind === 'video') {
    return (
      <div className={`relative overflow-hidden ${className}`}>
        {/* Silent loop with poster; paused for reduced-motion users via CSS/JS in parent. */}
        <video src={media.src} poster={media.poster} muted playsInline loop autoPlay preload="none" aria-label={t(media.alt, locale)} className="h-full w-full object-cover" />
      </div>
    );
  }

  const spec = TONES[media.tone];
  const ink = spec.light ? 'text-espresso' : 'text-linen';
  return (
    <figure
      role="img"
      aria-label={`Concept placeholder: ${media.brief}`}
      className={`group relative overflow-hidden ${fill ? 'h-full w-full' : ''} ${className}`}
      style={aspect}
      data-reveal={reveal ? 'image' : undefined}
    >
      <div className="media-zoom absolute inset-0">
        <MaterialTexture tone={media.tone} id={`${media.shotId}-${media.tone}`} />
        {/* Directional window light, falling off to the right */}
        <div className="absolute inset-0" style={{ background: 'linear-gradient(100deg, rgb(255 248 236 / 0.16) 0%, rgb(255 248 236 / 0) 45%, rgb(20 12 4 / 0.18) 100%)' }} />
      </div>
      {caption && (
      <figcaption aria-hidden={captionHidden || undefined} className={`absolute inset-x-0 bottom-0 z-[2] flex items-end justify-between gap-4 p-3 sm:p-4 ${ink}`}>
        {notes ? (
          <span className="max-w-[34ch] text-[12px] leading-snug opacity-80">
            <span className="label mr-2 opacity-90">{media.shotId}</span>
            {media.brief}
          </span>
        ) : (
          <span className="label opacity-70">Photography pending</span>
        )}
      </figcaption>
      )}
    </figure>
  );
}
