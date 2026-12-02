import type { Metadata } from 'next';
import Link from 'next/link';
import type { Locale } from '@/i18n/config';
import { pageMetadata } from '@/lib/seo';

export async function generateMetadata({ params }: { params: Promise<{ locale: Locale }> }): Promise<Metadata> {
  const { locale } = await params;
  return pageMetadata({ locale, path: '/contact', title: 'Contact', description: 'Get in touch with CROW & GRAIN.' });
}

export default async function ContactPage({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  return (
    <div className="container-cg pb-32 pt-16 sm:pt-24">
      <h1 className="serif text-hero font-light">Contact</h1>
      <div className="mt-16 grid gap-12 md:grid-cols-3">
        <div className="border-t border-espresso/15 pt-6">
          <h2 className="label">General enquiries</h2>
          <p className="mt-3 text-muted">A contact address will be published before launch.</p>
        </div>
        <div className="border-t border-espresso/15 pt-6">
          <h2 className="label">Trade & wholesale</h2>
          <p className="mt-3 text-muted">Please use the <Link href={`/${locale}/trade`} className="link-cg text-espresso">trade application</Link>.</p>
        </div>
        <div className="border-t border-espresso/15 pt-6">
          <h2 className="label">Press</h2>
          <p className="mt-3 text-muted">Press materials will be available after launch.</p>
        </div>
      </div>
    </div>
  );
}
