import { LOCALES, LOCALE_LABELS, type Localized } from '@/i18n/config';

const input = 'w-full border border-espresso/20 bg-chalk px-3 py-2 text-[16px] leading-6 focus-visible:outline-2';

/** One field in English, Turkish and German side by side. English is required. */
export function LocalizedField({
  name,
  label,
  value,
  rows,
  hint,
}: {
  name: string;
  label: string;
  value: Localized | undefined;
  rows?: number;
  hint?: string;
}) {
  return (
    <fieldset className="border-t border-espresso/10 pt-5">
      <legend className="text-[17px]">{label}</legend>
      {hint && <p className="mt-1 text-[14px] text-muted">{hint}</p>}
      <div className="mt-3 grid gap-4 lg:grid-cols-3">
        {LOCALES.map((l) => (
          <label key={l} className="block">
            <span className="text-[14px] text-muted">
              {LOCALE_LABELS[l]}
              {l === 'en' ? ' · zorunlu' : ''}
            </span>
            {rows ? (
              <textarea name={`${name}_${l}`} defaultValue={value?.[l] ?? ''} rows={rows} lang={l} required={l === 'en'} className={`${input} mt-1`} />
            ) : (
              <input name={`${name}_${l}`} defaultValue={value?.[l] ?? ''} lang={l} required={l === 'en'} className={`${input} mt-1`} />
            )}
          </label>
        ))}
      </div>
    </fieldset>
  );
}

export function Select({ name, label, value, options }: { name: string; label: string; value: string; options: [string, string][] }) {
  return (
    <label className="block">
      <span className="text-[14px] text-muted">{label}</span>
      <select name={name} defaultValue={value} className={`${input} mt-1`}>
        {options.map(([v, l]) => (
          <option key={v} value={v}>
            {l}
          </option>
        ))}
      </select>
    </label>
  );
}

export const LIFECYCLE_LABELS: [string, string][] = [
  ['concept', 'Konsept'],
  ['prototype', 'Prototip / geliştiriliyor'],
  ['sample-approved', 'Numune onaylandı'],
  ['production', 'Üretimde'],
  ['coming-soon', 'Yakında'],
  ['available', 'Satışta'],
  ['archived', 'Arşiv'],
];

export const PUBLISH_LABELS: [string, string][] = [
  ['draft', 'Taslak (sitede görünmez)'],
  ['preview', 'Önizleme (yalnızca gizli önizlemede)'],
  ['published', 'Yayında'],
];

export const CATEGORY_LABELS: [string, string][] = [
  ['design', 'Tasarım'],
  ['materials', 'Malzemeler'],
  ['rituals', 'Ritüeller'],
  ['care', 'Bakım'],
];

export const label = (list: [string, string][], v: string) => list.find(([k]) => k === v)?.[1] ?? v;
