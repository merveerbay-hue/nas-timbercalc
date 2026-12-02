import 'server-only';
import { mockCommerce } from './mock';
import { shopifyCommerce } from './shopify';
import type { CommerceAdapter } from './types';

export const getCommerce = (): CommerceAdapter =>
  process.env.COMMERCE_PROVIDER === 'shopify' ? shopifyCommerce : mockCommerce;

export type { CommerceAdapter } from './types';
