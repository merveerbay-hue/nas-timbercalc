import 'server-only';
import { brand, families } from '@/content/catalog';
import { careGuides, journal, materials, policies, rituals } from '@/content/editorial';
import { markets } from '@/content/markets';
import { getModeFlags } from '@/config/site';
import { isVisible } from '@/lib/lifecycle';
import { applyArticleEdits } from '@/lib/admin/store';

/**
 * Content repository (brief §36). Backed by mock content today; a headless CMS
 * adapter (Sanity recommended — see COMMERCE_ARCHITECTURE.md) replaces these
 * functions without touching page templates. Draft/preview/published filtering
 * happens here so templates never see content they should not render.
 */
const visible = <T extends { publish: 'draft' | 'preview' | 'published' }>(items: T[]) => {
  const flags = getModeFlags();
  return items.filter((item) => isVisible(item, flags));
};

export const cms = {
  brand: () => brand,
  families: () => families,
  materials: () => visible(materials),
  material: (slug: string) => visible(materials).find((m) => m.slug === slug),
  rituals: () => visible(rituals),
  journal: () => visible(applyArticleEdits(journal)),
  article: (slug: string) => visible(applyArticleEdits(journal)).find((a) => a.slug === slug),
  careGuides: () => visible(careGuides),
  careGuide: (slug: string) => visible(careGuides).find((g) => g.slug === slug),
  policies: () => policies,
  policy: (slug: string) => policies.find((p) => p.slug === slug),
  markets: () => markets,
};
