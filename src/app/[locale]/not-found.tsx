import Link from 'next/link';
import { Monogram } from '@/components/ui/Logo';

export default function NotFound() {
  return (
    <div className="container-cg flex min-h-[70vh] flex-col items-start justify-center py-24">
      <Monogram width={40} decorative />
      <h1 className="serif mt-10 text-hero font-light">This page has wandered off.</h1>
      <p className="mt-6 max-w-[44ch] text-muted">The page you were looking for does not exist, or is not published yet.</p>
      <Link href="/" className="btn btn-ghost mt-10">Return home</Link>
    </div>
  );
}
