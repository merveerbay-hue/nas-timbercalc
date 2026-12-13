'use client';

import { createContext, useContext, type ReactNode } from 'react';
import type { Localized } from '@/i18n/config';

export type MediaOverride = { src: string; width: number; height: number; alt: Localized; concept: boolean };

const Ctx = createContext<Record<string, MediaOverride>>({});

/** Images uploaded in the admin panel, keyed by shot ID. Provided once in the locale layout. */
export function MediaOverridesProvider({ value, children }: { value: Record<string, MediaOverride>; children: ReactNode }) {
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export const useMediaOverride = (shotId: string | undefined) => {
  const map = useContext(Ctx);
  return shotId ? map[shotId] : undefined;
};
