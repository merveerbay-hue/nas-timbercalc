'use client';

import Link from 'next/link';
import { useI18n } from '@/components/layout/i18n-context';
import { useStore } from '@/components/layout/store';
import { MaterialTexture } from '@/components/ui/Media';
import type { MediaPlaceholder } from '@/lib/types';

export function WishlistView() {
  const { locale, dict } = useI18n();
  const { wishlist, products, toggleWishlist } = useStore();
  const items = products.filter((p) => wishlist.includes(p.id));
  if (items.length === 0) {
    return <p className="text-muted">Nothing saved yet. Use the heart on any object to keep it here.</p>;
  }
  return (
    <ul className="grid grid-cols-2 gap-[var(--gutter)] md:grid-cols-4">
      {items.map((p) => (
        <li key={p.id}>
          <Link href={`/${locale}/products/${p.slug}`} className="block">
            <div className="relative aspect-[4/5] overflow-hidden"><MaterialTexture tone={p.tone as MediaPlaceholder['tone']} id={`wl-${p.id}`} /></div>
            <p className="serif mt-3 text-[1.25rem] leading-tight">{p.title}</p>
          </Link>
          <button type="button" onClick={() => toggleWishlist(p.id)} className="link-quiet mt-1 text-ui text-muted">{dict.shop.removeFromWishlist}</button>
        </li>
      ))}
    </ul>
  );
}
