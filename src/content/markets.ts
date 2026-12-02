import type { Market } from '@/lib/types';

/**
 * Market readiness (brief §33). All markets are inactive: no country is open
 * for sale. Activating one is a configuration change in the CMS/commerce
 * backend once payment, tax, shipping, duties and legal documents are verified.
 */
export const markets: Market[] = [
  { code: 'TR', name: 'Türkiye', active: false, currency: 'TRY', locales: ['tr', 'en'], paymentMethods: [], taxMode: 'tbc', shippingMethods: [], dutiesTreatment: 'tbc', legalDocuments: [], units: 'metric' },
  { code: 'DE', name: 'Deutschland', active: false, currency: 'EUR', locales: ['de', 'en'], paymentMethods: [], taxMode: 'tbc', shippingMethods: [], dutiesTreatment: 'tbc', legalDocuments: [], units: 'metric' },
  { code: 'NL', name: 'Nederland', active: false, currency: 'EUR', locales: ['en'], paymentMethods: [], taxMode: 'tbc', shippingMethods: [], dutiesTreatment: 'tbc', legalDocuments: [], units: 'metric' },
  { code: 'GB', name: 'United Kingdom', active: false, currency: 'GBP', locales: ['en'], paymentMethods: [], taxMode: 'tbc', shippingMethods: [], dutiesTreatment: 'tbc', legalDocuments: [], units: 'metric' },
  { code: 'US', name: 'United States', active: false, currency: 'USD', locales: ['en'], paymentMethods: [], taxMode: 'tbc', shippingMethods: [], dutiesTreatment: 'tbc', legalDocuments: [], units: 'imperial' },
  { code: 'INT', name: 'International', active: false, currency: 'EUR', locales: ['en'], paymentMethods: [], taxMode: 'tbc', shippingMethods: [], dutiesTreatment: 'tbc', legalDocuments: [], units: 'metric' },
];

/** Preview market used to display fixture prices in mode A. */
export const PREVIEW_MARKET = 'DE';
