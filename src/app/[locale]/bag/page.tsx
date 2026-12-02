import type { Metadata } from 'next';
import { BagContents } from '@/components/layout/BagContents';
import type { Locale } from '@/i18n/config';
import { getDictionary } from '@/i18n/dictionary';

export const metadata: Metadata = { title: 'Bag', robots: { index: false, follow: false } };

export default async function BagPage({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  const dict = getDictionary(locale);
  return (
    <div className="container-cg pb-32 pt-16 sm:pt-24">
      <h1 className="serif text-hero font-light">{dict.bag.title}</h1>
      <div className="mt-12 border-t border-espresso/12">
        <BagContents page />
      </div>
    </div>
  );
}
