import type { Metadata } from 'next';
import { WishlistView } from '@/components/shop/WishlistView';
import type { Locale } from '@/i18n/config';
import { getDictionary } from '@/i18n/dictionary';

export const metadata: Metadata = { title: 'Account', robots: { index: false, follow: false } };

/**
 * Account UI shell. Customer authentication will be provided by the commerce
 * platform (e.g. Shopify Customer Account API); no credentials are handled here.
 */
export default async function AccountPage({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  const dict = getDictionary(locale);
  return (
    <div className="container-cg pb-32 pt-16 sm:pt-24">
      <h1 className="serif text-hero font-light">{dict.nav.account}</h1>
      <div className="mt-16 grid gap-16 lg:grid-cols-[1fr_2fr]">
        <section aria-labelledby="signin" className="border-t border-espresso/15 pt-8">
          <h2 id="signin" className="label">Sign in</h2>
          <p className="mt-4 max-w-[40ch] text-muted">Customer accounts will open with our commercial launch. Sign-in, order history and addresses will be managed securely by our commerce platform.</p>
          <button type="button" className="btn btn-solid mt-8" disabled aria-describedby="signin-note">Sign in</button>
          <p id="signin-note" className="mt-3 text-[13px] text-muted">Not available during private development.</p>
        </section>
        <section id="wishlist" aria-labelledby="wl" className="scroll-mt-28 border-t border-espresso/15 pt-8">
          <h2 id="wl" className="label">{dict.nav.wishlist}</h2>
          <p className="mt-2 text-[13px] text-muted">Saved on this device.</p>
          <div className="mt-8"><WishlistView /></div>
        </section>
      </div>
    </div>
  );
}
