import Link from 'next/link';
import type { ReactNode } from 'react';
import { logout } from './actions';

const NAV = [
  ['/admin', 'Genel bakış'],
  ['/admin/products', 'Ürünler'],
  ['/admin/journal', 'Dergi yazıları'],
  ['/admin/media', 'Görseller'],
] as const;

/** Signed-in frame: top bar with sections, a link to the site and sign-out. */
export function Shell({ active, title, children, actions }: { active: string; title: string; children: ReactNode; actions?: ReactNode }) {
  return (
    <div className="min-h-dvh">
      <header className="border-b border-espresso/10 bg-paper">
        <div className="nav-x flex min-h-[3.75rem] flex-wrap items-center justify-between gap-4 py-2">
          <Link href="/admin" className="text-[18px]">
            crow &amp; grain <span className="text-muted">· yönetim</span>
          </Link>
          <nav aria-label="Yönetim" className="flex flex-wrap items-center gap-x-6 gap-y-1">
            {NAV.map(([href, text]) => (
              <Link key={href} href={href} aria-current={active === href ? 'page' : undefined} className={`nav-fade ${active === href ? 'underline underline-offset-[6px]' : 'hover:text-muted'}`}>
                {text}
              </Link>
            ))}
            <a href="/tr" target="_blank" rel="noopener" className="nav-fade text-muted hover:text-espresso">
              Siteyi aç ↗
            </a>
            <form action={logout}>
              <button type="submit" className="nav-fade text-muted hover:text-espresso">
                Çıkış
              </button>
            </form>
          </nav>
        </div>
      </header>
      <main className="nav-x mx-auto max-w-[105rem] pb-24 pt-10">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h1 className="serif text-h3">{title}</h1>
          {actions}
        </div>
        <div className="mt-8">{children}</div>
      </main>
    </div>
  );
}
