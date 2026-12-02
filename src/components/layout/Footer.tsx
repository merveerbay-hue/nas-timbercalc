import Link from 'next/link';
import { NewsletterForm } from '@/components/shop/NewsletterForm';
import { Monogram, Wordmark } from '@/components/ui/Logo';
import type { Locale } from '@/i18n/config';
import type { Dictionary } from '@/i18n/dictionary';
import type { BrandSettings } from '@/lib/types';
import { LocaleSwitcher } from './LocaleSwitcher';

export function Footer({ locale, dict, brand }: { locale: Locale; dict: Dictionary; brand: BrandSettings }) {
  const href = (p: string) => `/${locale}${p}`;
  const columns = [
    {
      title: dict.footer.shop,
      links: [
        [dict.nav.allObjects, '/shop'],
        [dict.nav.collections, '/collections/roots'],
        [dict.nav.rituals, '/rituals'],
        [dict.nav.materials, '/materials'],
      ],
    },
    {
      title: dict.footer.about,
      links: [
        [dict.footer.ourStory, '/philosophy'],
        [dict.nav.journal, '/journal'],
        [dict.nav.trade, '/trade'],
      ],
    },
    {
      title: dict.footer.help,
      links: [
        [dict.nav.care, '/care'],
        [dict.footer.shipping, '/legal/shipping-returns'],
        [dict.footer.contact, '/contact'],
      ],
    },
    {
      title: dict.footer.legal,
      links: [
        [dict.footer.privacy, '/legal/privacy'],
        [dict.footer.terms, '/legal/terms'],
        [dict.footer.cookies, '/legal/cookies'],
      ],
    },
  ];

  return (
    <footer className="grain bg-soil text-linen">
      <div className="container-cg relative z-[2] pt-20 pb-10 sm:pt-28">
        <div className="grid-editorial gap-y-16">
          <div className="col-span-4 md:col-span-4 lg:col-span-5">
            <Monogram tone="linen" width={56} />
            <p className="serif mt-10 max-w-[18ch] text-h3 leading-[1.15]">{brand.positioning[locale] ?? brand.positioning.en}</p>
          </div>
          <div className="col-span-4 md:col-span-4 lg:col-span-5 lg:col-start-8">
            <p className="label text-linen/60">{dict.footer.newsletter}</p>
            <p className="mt-3 max-w-[40ch] text-ui text-linen/75">{dict.newsletter.body}</p>
            <div className="mt-6">
              <NewsletterForm tone="dark" />
            </div>
          </div>
        </div>

        <div className="grid-editorial mt-20 gap-y-10 border-t border-linen/15 pt-12">
          {columns.map((col) => (
            <nav key={col.title} aria-label={col.title} className="col-span-2 lg:col-span-2">
              <p className="label text-linen/60">{col.title}</p>
              <ul className="mt-5 space-y-3 text-ui">
                {col.links.map(([label, path]) => (
                  <li key={path}>
                    <Link href={href(path as string)} className="link-quiet">{label}</Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
          <div className="col-span-4 md:col-span-8 lg:col-span-3 lg:col-start-10">
            <p className="label text-linen/60">{dict.nav.countryLanguage}</p>
            <div className="mt-5 [&_.field]:border-linen/30 [&_.text-muted]:text-linen/60 [&_select]:bg-soil">
              <LocaleSwitcher />
            </div>
            <ul className="mt-8 flex gap-6 text-ui">
              {/* Social handles not yet confirmed; links render once set in BrandSettings. */}
              {brand.social.instagram ? <li><a href={brand.social.instagram} className="link-quiet" rel="noopener">Instagram</a></li> : <li className="text-linen/60">Instagram</li>}
              {brand.social.pinterest ? <li><a href={brand.social.pinterest} className="link-quiet" rel="noopener">Pinterest</a></li> : <li className="text-linen/60">Pinterest</li>}
            </ul>
          </div>
        </div>

        <div className="mt-24 flex flex-col gap-8 sm:flex-row sm:items-end sm:justify-between">
          <Wordmark tone="linen" width={260} />
          <div className="text-[12px] text-linen/60 sm:text-right">
            <p className="tracking-[0.3em]">{brand.tagline}</p>
            <p className="mt-2">© {new Date().getFullYear()} CROW & GRAIN. {dict.footer.rights}</p>
            <p className="mt-1">{dict.footer.preview}</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
