'use client';

import Link from 'next/link';
import { Icon } from '@/components/ui/Icon';
import { MaterialTexture } from '@/components/ui/Media';
import type { MediaPlaceholder } from '@/lib/types';
import { formatMoney } from '@/lib/format';
import { useI18n } from './i18n-context';
import { useStore } from './store';

export function BagContents({ onNavigate, page = false }: { onNavigate?: () => void; page?: boolean }) {
  const { dict, locale } = useI18n();
  const { bag, products, setQuantity, removeLine, checkoutEnabled } = useStore();
  const lines = bag
    .map((line) => ({ line, product: products.find((p) => p.id === line.productId) }))
    .filter((x): x is { line: typeof x.line; product: NonNullable<typeof x.product> } => Boolean(x.product));
  const currency = lines[0]?.product.currency ?? 'EUR';
  const subtotal = lines.reduce((sum, { line, product }) => sum + (product.price ?? 0) * line.quantity, 0);

  if (lines.length === 0) {
    return (
      <div className="py-12">
        <p className="serif text-h3">{dict.bag.empty}</p>
        <p className="mt-3 text-muted">{dict.bag.emptyHint}</p>
        <Link href={`/${locale}/collections/roots`} onClick={onNavigate} className="btn btn-ghost mt-8">{dict.common.explore} ROOTS</Link>
      </div>
    );
  }

  return (
    <div className={page ? 'grid gap-12 lg:grid-cols-[1fr_22rem]' : 'flex h-full flex-col'}>
      <ul className={`divide-y divide-espresso/10 ${page ? '' : 'flex-1 overflow-y-auto'}`}>
        {lines.map(({ line, product }) => (
          <li key={line.variantId} className="grid grid-cols-[5.5rem_1fr] gap-5 py-6">
            <div className="relative aspect-[4/5] overflow-hidden">
              <MaterialTexture tone={product.tone as MediaPlaceholder['tone']} id={`bag-${product.id}`} />
            </div>
            <div className="flex flex-col">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <Link href={`/${locale}/products/${product.slug}`} onClick={onNavigate} className="serif text-[1.375rem] leading-tight">{product.title}</Link>
                  <p className="text-ui text-muted">{product.variantTitle}</p>
                  {product.fixture && <p className="label mt-1 text-clay-ink">{dict.status.fixture}</p>}
                </div>
                <p className="num text-ui">{product.price !== undefined ? formatMoney(product.price * line.quantity, currency, locale) : dict.status.priceTbc}</p>
              </div>
              <div className="mt-auto flex items-center justify-between pt-4">
                <div className="flex items-center border border-espresso/20" role="group" aria-label={dict.bag.quantity}>
                  <button type="button" className="flex h-10 w-10 items-center justify-center disabled:opacity-30" onClick={() => setQuantity(line.variantId, line.quantity - 1)} disabled={line.quantity <= 1} aria-label={`${dict.bag.quantity} −1`}>
                    <Icon name="minus" size={16} />
                  </button>
                  <span className="num w-8 text-center text-ui" aria-live="polite">{line.quantity}</span>
                  <button type="button" className="flex h-10 w-10 items-center justify-center disabled:opacity-30" onClick={() => setQuantity(line.variantId, line.quantity + 1)} disabled={line.quantity >= 10} aria-label={`${dict.bag.quantity} +1`}>
                    <Icon name="plus" size={16} />
                  </button>
                </div>
                <button type="button" className="link-quiet text-ui text-muted" onClick={() => removeLine(line.variantId)}>{dict.bag.remove}</button>
              </div>
            </div>
          </li>
        ))}
      </ul>
      <div className={`border-t border-espresso/10 pt-6 ${page ? 'lg:border-t-0 lg:pt-6' : ''}`}>
        <div className="flex items-baseline justify-between">
          <span className="label">{dict.bag.subtotal}</span>
          <span className="num serif text-[1.5rem]">{formatMoney(subtotal, currency, locale)}</span>
        </div>
        <p className="mt-2 text-[13px] text-muted">{dict.bag.taxesNote}</p>
        <button type="button" className="btn btn-solid mt-6 w-full" disabled={!checkoutEnabled} aria-describedby="checkout-note">
          {dict.bag.checkout}
        </button>
        {!checkoutEnabled && <p id="checkout-note" className="mt-3 text-[13px] leading-snug text-muted">{dict.bag.checkoutDisabled}</p>}
        {!page && (
          <Link href={`/${locale}/bag`} onClick={onNavigate} className="label link-cg mt-6 inline-block">{dict.bag.viewBag}</Link>
        )}
      </div>
    </div>
  );
}
