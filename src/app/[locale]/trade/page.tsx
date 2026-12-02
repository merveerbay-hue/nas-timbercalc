import type { Metadata } from 'next';
import { TradeForm } from '@/components/shop/TradeForm';
import { Kicker } from '@/components/ui/Kicker';
import { Media } from '@/components/ui/Media';
import { getModeFlags } from '@/config/site';
import type { Locale } from '@/i18n/config';
import { pageMetadata } from '@/lib/seo';

export async function generateMetadata({ params }: { params: Promise<{ locale: Locale }> }): Promise<Metadata> {
  const { locale } = await params;
  return pageMetadata({ locale, path: '/trade', title: 'Trade & Wholesale', description: 'For interior designers, retailers, concept stores, hospitality projects and design distributors.' });
}

const AUDIENCE = ['Interior designers', 'Independent retailers', 'Concept stores', 'Hotels', 'Restaurants', 'Design distributors', 'Hospitality projects'];

export default async function TradePage({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  const notes = getModeFlags().showConceptImageryNotes;
  return (
    <>
      <section className="grain bg-espresso text-linen">
        <div className="container-cg relative z-[2] grid-editorial gap-y-12 py-24 sm:py-32">
          <div className="col-span-4 md:col-span-8 lg:col-span-7">
            <Kicker className="text-linen/70">Trade & Wholesale</Kicker>
            <h1 className="serif mt-6 text-hero font-light">For the people who shape rooms.</h1>
            <p className="mt-8 max-w-[52ch] text-linen/80">
              We are building a trade programme for designers, retailers and hospitality partners who care about material, function and the way objects are used every day. Tell us about your work and we will be in touch as the first collection approaches production.
            </p>
          </div>
          <ul className="col-span-4 self-end border-t border-linen/20 md:col-span-8 lg:col-span-4 lg:col-start-9">
            {AUDIENCE.map((a) => <li key={a} className="border-b border-linen/20 py-3 text-ui">{a}</li>)}
          </ul>
        </div>
      </section>
      <section className="container-cg py-24 sm:py-32">
        <div className="grid-editorial gap-y-16">
          <div className="col-span-4 md:col-span-8 lg:col-span-4">
            <Media media={{ kind: 'placeholder', shotId: 'TRADE-01', tone: 'oak', aspect: '3/4', brief: 'A considered hospitality setting — a café counter or hotel breakfast table — with objects in real use.' }} locale={locale} notes={notes} sizes="33vw" />
            <div className="mt-10 space-y-6 text-ui text-muted">
              <div><p className="label text-espresso">Planned for approved accounts</p><p className="mt-2">Trade pricing, minimum order quantities, downloadable catalogues, requests for quotation and international distribution enquiries.</p></div>
              <p>Wholesale prices are never shown publicly.</p>
            </div>
          </div>
          <div className="col-span-4 md:col-span-8 lg:col-span-7 lg:col-start-6">
            <h2 className="serif text-h2 font-light">Apply for a trade account</h2>
            <p className="mt-4 text-muted">Fields marked * are required.</p>
            <div className="mt-12"><TradeForm /></div>
          </div>
        </div>
      </section>
    </>
  );
}
