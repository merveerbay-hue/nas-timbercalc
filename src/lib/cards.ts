import 'server-only';
import type { CardData } from '@/components/shop/ProductGrid';
import { PREVIEW_MARKET, markets } from '@/content/markets';
import { t, type Locale } from '@/i18n/config';
import type { Dictionary } from '@/i18n/dictionary';
import { cms } from '@/lib/cms';
import { getModeFlags } from '@/config/site';
import { canAddToTestBag } from '@/lib/lifecycle';
import type { MediaPlaceholder, Product } from '@/lib/types';

const asPlaceholder = (p: Product, role: string): MediaPlaceholder | undefined => {
  const m = p.media.find((x) => x.role === role)?.media;
  return m?.kind === 'placeholder' ? m : undefined;
};

export const toCard = (p: Product, locale: Locale, dict: Dictionary): CardData => {
  const flags = getModeFlags();
  const variant = p.variants[0];
  const currency = markets.find((m) => m.code === PREVIEW_MARKET)?.currency ?? 'EUR';
  // Fixture prices/availability are previewed against the preview market only.
  const avail = p.fixture ? variant?.marketAvailability[PREVIEW_MARKET] : undefined;
  const availabilityKey: CardData['availabilityKey'] = avail ?? 'unavailable';
  const statusLabel = p.fixture
    ? avail === 'in-stock'
      ? dict.status.available
      : avail === 'preorder'
        ? dict.status['coming-soon']
        : 'Out of stock'
    : `${dict.status[p.lifecycle]} · ${dict.status.notForSale}`;
  const family = cms.families().find((f) => f.key === p.family);
  return {
    id: p.id,
    slug: p.slug,
    reference: p.reference,
    title: t(p.title, locale),
    subtitle: t(p.subtitle, locale),
    family: p.family,
    familyName: family?.name ?? p.family.toUpperCase(),
    materials: p.materials.map((slug) => ({ slug, name: cms.material(slug) ? t(cms.material(slug)!.name, locale) : slug })),
    price: p.fixture ? variant?.prices[currency] : undefined,
    currency,
    statusKey: p.lifecycle,
    statusLabel,
    availabilityKey,
    fixture: Boolean(p.fixture),
    primary: asPlaceholder(p, 'primary') ?? { kind: 'placeholder', shotId: p.reference, tone: 'paper', aspect: '4/5', brief: 'Primary packshot pending.' },
    secondary: asPlaceholder(p, 'secondary'),
    swatches: p.variants.filter((v) => v.swatch).map((v) => ({ color: v.swatch!, label: t(v.title, locale) })),
    testBag: canAddToTestBag(p, flags),
    variantId: variant?.id,
    createdAt: p.createdAt,
    summary: t(p.summary, locale),
  };
};
