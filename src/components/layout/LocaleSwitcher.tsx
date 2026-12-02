'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useId, useRef, useState } from 'react';
import { Icon } from '@/components/ui/Icon';
import { LOCALE_LABELS, LOCALES, type Locale } from '@/i18n/config';
import { useI18n } from './i18n-context';

// Markets are configured in content/markets.ts; none are active yet.
const COUNTRIES = [
  ['INT', 'International'],
  ['TR', 'Türkiye'],
  ['DE', 'Deutschland'],
  ['NL', 'Nederland'],
  ['GB', 'United Kingdom'],
  ['US', 'United States'],
] as const;

const swapLocale = (pathname: string, next: Locale) => pathname.replace(/^\/(en|tr|de)(?=\/|$)/, `/${next}`);

export function LocaleSwitcher({ compact = false, tone = 'dark' }: { compact?: boolean; tone?: 'dark' | 'light' }) {
  const { locale, dict } = useI18n();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [country, setCountry] = useState('INT');
  const id = useId();
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    try {
      setCountry(window.localStorage.getItem('cg-market') ?? 'INT');
    } catch {
      /* ignore */
    }
  }, []);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    document.addEventListener('mousedown', onDown);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onDown);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  const chooseCountry = (code: string) => {
    setCountry(code);
    try {
      window.localStorage.setItem('cg-market', code);
    } catch {
      /* ignore */
    }
  };

  const remember = (next: Locale) => {
    document.cookie = `cg-locale=${next}; path=/; max-age=31536000; samesite=lax`;
  };

  const body = (
    <div className="space-y-6">
      <div>
        <p className="label text-muted">Language</p>
        <ul className="mt-3 flex gap-5">
          {LOCALES.map((l) => (
            <li key={l}>
              <Link href={swapLocale(pathname, l)} onClick={() => remember(l)} lang={l} hrefLang={l} aria-current={l === locale ? 'true' : undefined} className="link-quiet text-ui aria-[current=true]:!bg-[length:100%_1px]">
                {LOCALE_LABELS[l]}
              </Link>
            </li>
          ))}
        </ul>
      </div>
      <div>
        <label htmlFor={`${id}-country`} className="label text-muted">Country / region</label>
        <select id={`${id}-country`} value={country} onChange={(e) => chooseCountry(e.target.value)} className="field mt-1 cursor-pointer">
          {COUNTRIES.map(([code, name]) => (
            <option key={code} value={code}>{name}</option>
          ))}
        </select>
        <p className="mt-2 text-[12px] leading-snug text-muted">We are not shipping to any country yet. Markets will open individually after launch.</p>
      </div>
    </div>
  );

  if (!compact) return body;

  return (
    <div ref={ref} className="relative">
      <button type="button" aria-expanded={open} aria-controls={`${id}-pop`} aria-label={dict.nav.countryLanguage} onClick={() => setOpen((v) => !v)} className="label flex h-11 items-center gap-1.5 px-2">
        <Icon name="globe" size={18} />
        <span className={tone === 'light' ? 'text-linen' : ''}>{locale.toUpperCase()}</span>
      </button>
      {open && (
        <div id={`${id}-pop`} className="absolute right-0 top-full z-50 mt-2 w-80 border border-espresso/10 bg-paper p-6 text-espresso shadow-[0_12px_40px_-20px_rgb(41_37_31/0.35)]">
          {body}
        </div>
      )}
    </div>
  );
}
