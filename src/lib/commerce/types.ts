import type { Collection, CurrencyCode, Product } from '@/lib/types';

export type CheckoutLine = { variantId: string; quantity: number };

export type CheckoutResult =
  | { ok: true; redirectUrl: string }
  | { ok: false; reason: 'disabled' | 'not-configured' | 'not-purchasable' };

/**
 * Commerce adapter (brief §35). The storefront only talks to this interface, so
 * the backend (Shopify Storefront API, or a modular backend with a hosted
 * payment provider) can be connected once the operating model is decided.
 * Raw card data never touches this application: checkout is always hosted.
 */
export type CommerceAdapter = {
  readonly name: string;
  readonly live: boolean;
  listProducts(): Promise<Product[]>;
  getProduct(slug: string): Promise<Product | undefined>;
  listCollections(): Promise<Collection[]>;
  getCollection(slug: string): Promise<Collection | undefined>;
  createHostedCheckout(lines: CheckoutLine[], market: string, currency: CurrencyCode): Promise<CheckoutResult>;
};
