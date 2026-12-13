import '../globals.css';
import { fontVariables } from '../fonts';
import type { Metadata } from 'next';
import type { ReactNode } from 'react';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Yönetim paneli · crow & grain',
  robots: { index: false, follow: false, nocache: true },
};

export default function AdminRootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="tr" className={fontVariables}>
      <body className="min-h-dvh bg-paper text-espresso">{children}</body>
    </html>
  );
}
