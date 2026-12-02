import { test } from 'node:test';
import assert from 'node:assert/strict';
import { canAddToTestBag, isPurchasable, isVisible } from '../src/lib/lifecycle.ts';
import { searchEntries } from '../src/lib/search.ts';
import type { ModeFlags } from '../src/config/site.ts';
import type { Market, Product, ProductVariant } from '../src/lib/types.ts';

const A: ModeFlags = { mode: 'A', label: '', requiresAuth: true, allowIndexing: false, checkoutEnabled: false, showTemplateFixtures: true, showConceptImageryNotes: true };
const B: ModeFlags = { ...A, mode: 'B', requiresAuth: false, showTemplateFixtures: false, showConceptImageryNotes: false };
const C: ModeFlags = { ...B, mode: 'C', allowIndexing: true, checkoutEnabled: true };

const variant: ProductVariant = { id: 'v', sku: 's', title: { en: 'v' }, prices: { EUR: 100 }, marketAvailability: { DE: 'in-stock' } };
const market: Market = { code: 'DE', name: 'DE', active: true, currency: 'EUR', locales: ['de'], paymentMethods: [], taxMode: 'inclusive', shippingMethods: [], dutiesTreatment: 'ddp', legalDocuments: [], units: 'metric' };
const product = (over: Partial<Product> = {}): Product => ({
  id: 'p', slug: 'p', reference: 'R', title: { en: 'P' }, subtitle: { en: '' }, family: 'grain', collection: 'roots',
  lifecycle: 'available', publish: 'published', purchaseApproved: true, materials: [], functions: { en: [] }, summary: { en: '' },
  media: [], variants: [variant], specifications: [], accessories: [], related: [], createdAt: '2026-01-01', ...over,
});

test('approved, available, priced product in an active market is purchasable only when checkout is enabled', () => {
  assert.equal(isPurchasable(product(), variant, market, C), true);
  assert.equal(isPurchasable(product(), variant, market, A), false);
  assert.equal(isPurchasable(product(), variant, market, B), false);
});

test('concept, prototype and unapproved products are never purchasable', () => {
  for (const lifecycle of ['concept', 'prototype', 'sample-approved', 'production', 'coming-soon', 'archived'] as const) {
    assert.equal(isPurchasable(product({ lifecycle }), variant, market, C), false, lifecycle);
  }
  assert.equal(isPurchasable(product({ purchaseApproved: false }), variant, market, C), false);
});

test('inactive market, missing price or no stock blocks purchase', () => {
  assert.equal(isPurchasable(product(), variant, { ...market, active: false }, C), false);
  assert.equal(isPurchasable(product(), { ...variant, prices: {} }, market, C), false);
  assert.equal(isPurchasable(product(), { ...variant, marketAvailability: { DE: 'preorder' } }, market, C), false);
  assert.equal(isPurchasable(product(), variant, undefined, C), false);
});

test('fixtures are visible only in mode A and never purchasable', () => {
  const fx = product({ fixture: true, publish: 'draft' });
  assert.equal(isVisible(fx, A), true);
  assert.equal(isVisible(fx, B), false);
  assert.equal(isVisible(fx, C), false);
  assert.equal(isPurchasable(fx, variant, market, C), false);
  assert.equal(canAddToTestBag(fx, A), true);
  assert.equal(canAddToTestBag(fx, B), false);
  assert.equal(canAddToTestBag(product(), A), false);
});

test('drafts are hidden outside private mode', () => {
  assert.equal(isVisible({ publish: 'draft' }, B), false);
  assert.equal(isVisible({ publish: 'preview' }, B), false);
  assert.equal(isVisible({ publish: 'published' }, B), true);
});

test('search matches all terms, ignoring case and diacritics', () => {
  const entries = [
    { type: 'material' as const, title: 'Ceviz', href: '/tr/materials/walnut', meta: 'Derin', keywords: 'walnut' },
    { type: 'journal' as const, title: 'Ketenin yıkanması', href: '/x', meta: '', keywords: 'linen care' },
  ];
  assert.deepEqual(searchEntries(entries, 'CEVIZ').map((e) => e.href), ['/tr/materials/walnut']);
  assert.equal(searchEntries(entries, 'linen care').length, 1);
  assert.equal(searchEntries(entries, 'linen walnut').length, 0);
  assert.equal(searchEntries(entries, '   ').length, 0);
});
