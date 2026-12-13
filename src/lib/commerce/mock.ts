import { collections, products } from '@/content/catalog';
import { getModeFlags } from '@/config/site';
import { isVisible } from '@/lib/lifecycle';
import { applyProductEdits } from '@/lib/admin/store';
import type { CommerceAdapter } from './types';

export const mockCommerce: CommerceAdapter = {
  name: 'mock',
  live: false,
  async listProducts() {
    const flags = getModeFlags();
    return applyProductEdits(products).filter((p) => isVisible(p, flags));
  },
  async getProduct(slug) {
    return (await this.listProducts()).find((p) => p.slug === slug);
  },
  async listCollections() {
    const flags = getModeFlags();
    return collections.filter((c) => isVisible(c, flags));
  },
  async getCollection(slug) {
    return (await this.listCollections()).find((c) => c.slug === slug);
  },
  async createHostedCheckout() {
    // The mock never creates a checkout. It must not be presented as working.
    return { ok: false, reason: 'disabled' };
  },
};
