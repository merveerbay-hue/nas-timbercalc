export const LOCALES = ['en', 'tr', 'de'] as const;
export const FUTURE_LOCALES = ['fr', 'nl', 'es', 'it'] as const;
export type Locale = (typeof LOCALES)[number];
export const DEFAULT_LOCALE: Locale = 'en';

export const LOCALE_LABELS: Record<Locale, string> = {
  en: 'English',
  tr: 'Türkçe',
  de: 'Deutsch',
};

export const isLocale = (value: string | undefined): value is Locale =>
  LOCALES.includes(value as Locale);

/** Localized field: English is required, other locales fall back to English. */
export type Localized<T = string> = { en: T } & Partial<Record<Locale, T>>;

export const t = <T,>(field: Localized<T>, locale: Locale): T => field[locale] ?? field.en;

export const isTranslated = (field: Localized<unknown>, locale: Locale): boolean =>
  locale === 'en' || field[locale] !== undefined;
