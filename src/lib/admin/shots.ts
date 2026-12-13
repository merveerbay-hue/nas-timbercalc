import 'server-only';
import { collections, products } from '@/content/catalog';
import { journal, materials, rituals } from '@/content/editorial';
import { home } from '@/content/home';

export type KnownShot = { id: string; aspect: string; brief: string; group: string };

/** Every placeholder shot ID the site renders, for the media page's picker. */
export const knownShots = (): KnownShot[] => {
  const found = new Map<string, KnownShot>();
  const walk = (v: unknown, group: string) => {
    if (!v || typeof v !== 'object') return;
    if (Array.isArray(v)) return v.forEach((x) => walk(x, group));
    const o = v as Record<string, unknown>;
    if (o.kind === 'placeholder' && typeof o.shotId === 'string') {
      if (!found.has(o.shotId)) found.set(o.shotId, { id: o.shotId, aspect: String(o.aspect), brief: String(o.brief), group });
      return;
    }
    Object.values(o).forEach((x) => walk(x, group));
  };
  walk(home, 'Ana sayfa');
  walk(collections, 'Koleksiyon');
  walk(rituals, 'Ritüeller');
  walk(journal, 'Dergi');
  walk(products, 'Ürünler');
  for (const m of materials) {
    const slug = m.slug.toUpperCase();
    found.set(`MAT-${slug}`, { id: `MAT-${slug}`, aspect: '4/5', brief: `${m.name.en} — macro`, group: 'Malzemeler' });
    found.set(`MAT-${slug}-A`, { id: `MAT-${slug}-A`, aspect: '3/2', brief: `${m.name.en} — tactile macro`, group: 'Malzemeler' });
    found.set(`MAT-${slug}-B`, { id: `MAT-${slug}-B`, aspect: '3/4', brief: `${m.name.en} — in context`, group: 'Malzemeler' });
  }
  return [...found.values()];
};
