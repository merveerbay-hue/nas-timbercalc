'use client';

import { useState } from 'react';
import { useI18n } from '@/components/layout/i18n-context';
import { useStore } from '@/components/layout/store';
import { Icon } from '@/components/ui/Icon';
import { formatMoney } from '@/lib/format';

export type PanelVariant = { id: string; title: string; swatch?: string; price?: number };

export function PurchasePanel({
  productId,
  reference,
  title,
  subtitle,
  statusLabel,
  provisional,
  variants,
  currency,
  testBag,
  fixture,
}: {
  productId: string;
  reference: string;
  title: string;
  subtitle: string;
  statusLabel: string;
  provisional: boolean;
  variants: PanelVariant[];
  currency: string;
  testBag: boolean;
  fixture: boolean;
}) {
  const { dict, locale } = useI18n();
  const { addToBag, wishlist, toggleWishlist } = useStore();
  const [variantId, setVariantId] = useState(variants[0]?.id);
  const variant = variants.find((v) => v.id === variantId) ?? variants[0];
  const saved = wishlist.includes(productId);

  const primaryAction = testBag && variant ? (
    <button type="button" className="btn btn-solid flex-1" onClick={() => addToBag(productId, variant.id)}>
      {dict.shop.addToBag} <span className="opacity-60">· test</span>
    </button>
  ) : (
    <a href="#waitlist" className="btn btn-solid flex-1">{dict.shop.notifyMe}</a>
  );

  return (
    <>
      <div className="lg:sticky lg:top-[calc(var(--header-h)+2rem)]">
        <p className="num label text-muted">{reference}</p>
        <h1 className="serif mt-4 text-[clamp(2.25rem,1.6rem+2vw,3.5rem)] font-light leading-[1.02]">{title}</h1>
        <p className="mt-2 text-muted">{subtitle}</p>

        <div className="mt-8 border-y border-espresso/12 py-4">
          <p className="num text-body">{variant?.price !== undefined ? formatMoney(variant.price, currency, locale) : dict.status.priceTbc}</p>
          <p className="label mt-1 text-olive-ink">{statusLabel}</p>
        </div>
        {provisional && <p className="mt-3 text-[13px] leading-snug text-muted">{dict.status.provisional}.</p>}
        {fixture && <p className="label mt-3 text-clay-ink">{dict.status.fixture}</p>}

        {variants.length > 0 && (
          <fieldset className="mt-8">
            <legend className="label">
              {dict.product.variant}: <span className="normal-case tracking-normal text-muted">{variant?.title}</span>
            </legend>
            <div className="mt-3 flex gap-3">
              {variants.map((v) => (
                <label key={v.id} className="cursor-pointer">
                  <input type="radio" name="variant" value={v.id} checked={v.id === variantId} onChange={() => setVariantId(v.id)} className="peer sr-only" />
                  <span className="flex h-11 w-11 items-center justify-center rounded-full ring-1 ring-espresso/20 peer-checked:ring-2 peer-checked:ring-espresso peer-checked:ring-offset-2 peer-checked:ring-offset-paper peer-focus-visible:outline-2" title={v.title}>
                    <span className="h-8 w-8 rounded-full" style={{ background: v.swatch ?? '#d8d0c3' }} />
                    <span className="sr-only">{v.title}</span>
                  </span>
                </label>
              ))}
            </div>
          </fieldset>
        )}

        <div className="mt-8 flex gap-3">
          {primaryAction}
          <button type="button" onClick={() => toggleWishlist(productId)} aria-pressed={saved} aria-label={saved ? dict.shop.removeFromWishlist : dict.shop.addToWishlist} className="btn btn-ghost !px-0 w-12">
            <Icon name="heart" size={18} fill={saved ? 'currentColor' : 'none'} />
          </button>
        </div>
        <p className="mt-4 text-[13px] text-muted">{dict.product.deliveryTbc}</p>
      </div>

      {/* Mobile sticky action */}
      <div className="fixed inset-x-0 bottom-0 z-30 flex items-center gap-3 border-t border-espresso/10 bg-paper/95 px-[var(--gutter)] py-3 lg:hidden">
        <div className="min-w-0 flex-1">
          <p className="serif truncate text-[1.125rem] leading-tight">{title}</p>
          <p className="num text-[12px] text-muted">{variant?.price !== undefined ? formatMoney(variant.price, currency, locale) : statusLabel}</p>
        </div>
        <div className="flex shrink-0">{primaryAction}</div>
      </div>
    </>
  );
}
