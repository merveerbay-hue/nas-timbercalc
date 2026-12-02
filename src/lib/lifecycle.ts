import type { ModeFlags } from '@/config/site';
import type { Market, Product, ProductVariant } from './types';

const PURCHASABLE_LIFECYCLES = new Set<Product['lifecycle']>(['available']);

/** Whether a record may be shown at all in the current mode. */
export const isVisible = (
  item: { publish: 'draft' | 'preview' | 'published'; fixture?: boolean },
  flags: ModeFlags,
): boolean => {
  if (item.fixture) return flags.showTemplateFixtures;
  if (flags.mode === 'A') return item.publish !== 'draft' || flags.showTemplateFixtures;
  return item.publish === 'published';
};

/**
 * Only owner-approved, available products in an active market, with a price in
 * that market's currency, may be purchased — and only when checkout is enabled.
 */
export const isPurchasable = (
  product: Product,
  variant: ProductVariant,
  market: Market | undefined,
  flags: ModeFlags,
): boolean =>
  flags.checkoutEnabled &&
  !product.fixture &&
  product.purchaseApproved &&
  PURCHASABLE_LIFECYCLES.has(product.lifecycle) &&
  market !== undefined &&
  market.active &&
  variant.prices[market.currency] !== undefined &&
  variant.marketAvailability[market.code] === 'in-stock';

/**
 * Private mode A lets reviewers put fixtures in a test bag to review cart
 * layouts. Checkout stays disabled, so nothing can be bought.
 */
export const canAddToTestBag = (product: Product, flags: ModeFlags): boolean =>
  flags.mode === 'A' && product.fixture === true;
