import type { Locale } from '@/i18n/config';

const INTL: Record<Locale, string> = { en: 'en-GB', tr: 'tr-TR', de: 'de-DE' };

/** Formats a price in its own currency. Never converts between currencies. */
export const formatMoney = (amount: number, currency: string, locale: Locale) =>
  new Intl.NumberFormat(INTL[locale], { style: 'currency', currency, maximumFractionDigits: amount % 1 === 0 ? 0 : 2 }).format(amount);

export const formatDate = (iso: string, locale: Locale) =>
  new Intl.DateTimeFormat(INTL[locale], { day: 'numeric', month: 'long', year: 'numeric' }).format(new Date(iso));
