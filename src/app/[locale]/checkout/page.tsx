import type { Metadata } from 'next';
import Link from 'next/link';
import { getModeFlags } from '@/config/site';
import type { Locale } from '@/i18n/config';
import { getDictionary } from '@/i18n/dictionary';

export const metadata: Metadata = { title: 'Checkout', robots: { index: false, follow: false } };

/**
 * Checkout is always hosted by the payment platform (brief §21). This route
 * only explains the state; it never collects addresses or card data itself.
 */
export default async function CheckoutPage({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  const dict = getDictionary(locale);
  const { checkoutEnabled } = getModeFlags();
  return (
    <div className="container-cg max-w-[44rem] pb-32 pt-24">
      <h1 className="serif text-hero font-light">{dict.bag.checkout}</h1>
      <p className="mt-8 text-muted">
        {checkoutEnabled
          ? 'You will be redirected to our secure hosted checkout.'
          : `${dict.bag.checkoutDisabled} When launched, checkout will be hosted by the selected payment platform; card details are never handled by this website.`}
      </p>
      <Link href={`/${locale}/bag`} className="btn btn-ghost mt-10">{dict.bag.viewBag}</Link>
    </div>
  );
}
