/**
 * Operating modes (brief §45). Switched by configuration only — no rebuild of
 * templates or content is required to move between modes.
 */
export type SiteMode = 'A' | 'B' | 'C';

export type ModeFlags = {
  mode: SiteMode;
  label: string;
  requiresAuth: boolean;
  allowIndexing: boolean;
  checkoutEnabled: boolean;
  showTemplateFixtures: boolean;
  showConceptImageryNotes: boolean;
};

const MODES: Record<SiteMode, ModeFlags> = {
  A: {
    mode: 'A',
    label: 'Private development',
    requiresAuth: true,
    allowIndexing: false,
    checkoutEnabled: false,
    showTemplateFixtures: true,
    showConceptImageryNotes: true,
  },
  B: {
    mode: 'B',
    label: 'Approved brand preview',
    requiresAuth: false,
    allowIndexing: false,
    checkoutEnabled: false,
    showTemplateFixtures: false,
    showConceptImageryNotes: false,
  },
  C: {
    mode: 'C',
    label: 'Commercial launch',
    requiresAuth: false,
    allowIndexing: true,
    checkoutEnabled: true,
    showTemplateFixtures: false,
    showConceptImageryNotes: false,
  },
};

const parseMode = (value: string | undefined): SiteMode =>
  value === 'B' || value === 'C' ? value : 'A';

export const getModeFlags = (): ModeFlags => MODES[parseMode(process.env.SITE_MODE)];

export const siteUrl = (): string =>
  (process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000').replace(/\/$/, '');
