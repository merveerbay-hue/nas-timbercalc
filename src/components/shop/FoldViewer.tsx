'use client';

import { useState } from 'react';
import { useI18n } from '@/components/layout/i18n-context';

type State = 'folded' | 'elevated';

/**
 * Signature interaction (brief §31). Until approved photography / video / GLB
 * exists, it switches between two *schematic envelopes* drawn from the
 * provisional target dimensions. It deliberately does not draw or animate any
 * hinge, pivot or frame geometry — that hardware is not yet validated.
 * Later: replace each state with approved synchronised photographs or a
 * video-based transition, keeping the same two-state control.
 */
const W = 440; // nominal surface length, mm
const TOP = 35; // tabletop thickness, mm
const FOLDED = 45; // target folded thickness, mm
const ELEVATED = 155; // target elevated height, mm
const PAD = 60;
const VIEW_H = ELEVATED + PAD * 2;

function Dim({ x1, y1, x2, y2, label, vertical = false }: { x1: number; y1: number; x2: number; y2: number; label: string; vertical?: boolean }) {
  return (
    <g className="text-current" strokeWidth={0.8}>
      <line x1={x1} y1={y1} x2={x2} y2={y2} stroke="currentColor" />
      {vertical ? (
        <>
          <line x1={x1 - 4} y1={y1} x2={x1 + 4} y2={y1} stroke="currentColor" />
          <line x1={x2 - 4} y1={y2} x2={x2 + 4} y2={y2} stroke="currentColor" />
          <text x={x1 + 10} y={(y1 + y2) / 2 + 4} fontSize={11} fill="currentColor" className="num" style={{ fontFamily: 'var(--font-sans)' }}>{label}</text>
        </>
      ) : (
        <>
          <line x1={x1} y1={y1 - 4} x2={x1} y2={y1 + 4} stroke="currentColor" />
          <line x1={x2} y1={y2 - 4} x2={x2} y2={y2 + 4} stroke="currentColor" />
          <text x={(x1 + x2) / 2} y={y1 - 8} fontSize={11} textAnchor="middle" fill="currentColor" className="num" style={{ fontFamily: 'var(--font-sans)' }}>{label}</text>
        </>
      )}
    </g>
  );
}

export function Schematic({ state }: { state: State }) {
  const floor = PAD + ELEVATED;
  const left = PAD;
  const height = state === 'elevated' ? ELEVATED : FOLDED;
  const topY = floor - height;
  return (
    <svg viewBox={`0 0 ${W + PAD * 2 + 60} ${VIEW_H}`} className="h-auto w-full" role="img" aria-label={state === 'elevated' ? 'Elevated configuration, schematic envelope: approximately 155 mm high' : 'Folded configuration, schematic envelope: approximately 45 mm thick'}>
      {/* ground line */}
      <line x1={PAD - 30} y1={floor} x2={W + PAD + 30} y2={floor} stroke="currentColor" strokeOpacity={0.35} strokeWidth={0.8} />
      {/* solid wood top — softened ends */}
      <rect x={left} y={topY} width={W} height={TOP} rx={10} fill="currentColor" fillOpacity={0.92} />
      {/* support envelope only: geometry intentionally not drawn */}
      <rect x={left + 26} y={topY + TOP} width={W - 52} height={height - TOP} fill="none" stroke="currentColor" strokeOpacity={0.55} strokeDasharray="4 4" strokeWidth={0.8} />
      <text x={left + W / 2} y={topY + TOP + (height - TOP) / 2 + 4} fontSize={10} textAnchor="middle" fill="currentColor" fillOpacity={0.7} style={{ fontFamily: 'var(--font-sans)', letterSpacing: '0.12em' }}>
        {state === 'elevated' ? 'SUPPORT FRAMES — GEOMETRY PENDING PROTOTYPE' : 'FOLDED FRAMES'}
      </text>
      <Dim x1={left} y1={topY - 22} x2={left + W} y2={topY - 22} label="440 mm" />
      <Dim x1={left + W + 26} y1={topY} x2={left + W + 26} y2={floor} label={state === 'elevated' ? '≈ 155 mm' : '≈ 45 mm'} vertical />
      <Dim x1={left - 18} y1={topY} x2={left - 18} y2={topY + TOP} label="" vertical />
      <text x={left - 24} y={topY + TOP / 2 + 4} fontSize={10} textAnchor="end" fill="currentColor" className="num" style={{ fontFamily: 'var(--font-sans)' }}>35</text>
    </svg>
  );
}

export function FoldViewer() {
  const { dict } = useI18n();
  const [state, setState] = useState<State>('elevated');
  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <p className="label opacity-70" id="fold-viewer-label">{dict.product.viewer}</p>
        <div role="group" aria-labelledby="fold-viewer-label" className="flex border border-current/30">
          {(['folded', 'elevated'] as const).map((s) => (
            <button
              key={s}
              type="button"
              aria-pressed={state === s}
              onClick={() => setState(s)}
              className="label min-h-11 px-5 transition-colors duration-200 aria-pressed:bg-linen aria-pressed:text-espresso"
            >
              {s === 'folded' ? dict.product.folded : dict.product.elevated}
            </button>
          ))}
        </div>
      </div>
      <div className="relative mt-8">
        {(['folded', 'elevated'] as const).map((s) => (
          <div key={s} className={`transition-opacity duration-500 ${s === 'folded' ? '' : 'absolute inset-0'} ${state === s ? 'opacity-100' : 'pointer-events-none opacity-0'}`} aria-hidden={state !== s}>
            <Schematic state={s} />
          </div>
        ))}
      </div>
      <p className="mt-4 text-[12px] leading-snug opacity-60">
        Conceptual schematic drawn from provisional targets. {dict.status.provisional}. Mechanism not shown until validated.
      </p>
    </div>
  );
}
