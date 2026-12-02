import type { CommerceAdapter } from './types';

/**
 * Shopify Storefront API adapter — scaffold only, intentionally not implemented.
 * Before implementing: verify Shopify Payments / third-party gateway eligibility
 * for a Türkiye-based company and the target markets (see COMMERCE_ARCHITECTURE.md).
 * Tokens are read server-side only.
 */
const notConfigured = () => {
  throw new Error('Shopify adapter is not configured. Set COMMERCE_PROVIDER=mock until approved.');
};

export const shopifyCommerce: CommerceAdapter = {
  name: 'shopify',
  live: false,
  listProducts: async () => notConfigured(),
  getProduct: async () => notConfigured(),
  listCollections: async () => notConfigured(),
  getCollection: async () => notConfigured(),
  createHostedCheckout: async () => ({ ok: false, reason: 'not-configured' }),
};
