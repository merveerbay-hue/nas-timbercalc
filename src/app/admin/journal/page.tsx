import Link from 'next/link';
import { journal } from '@/content/editorial';
import { applyArticleEdits, readStore } from '@/lib/admin/store';
import { CATEGORY_LABELS, PUBLISH_LABELS, label } from '../fields';
import { Shell } from '../shell';

export default function AdminJournal() {
  const store = readStore();
  const list = applyArticleEdits(journal, store);
  return (
    <Shell active="/admin/journal" title="Dergi yazıları">
      <ul className="divide-y divide-espresso/10 border-y border-espresso/10">
        {list.map((a) => (
          <li key={a.slug} className="grid gap-1 py-4 sm:grid-cols-[1fr_auto] sm:items-baseline sm:gap-6">
            <div>
              <Link href={`/admin/journal/${a.slug}`} className="link-quiet text-[18px]">
                {a.title.tr ?? a.title.en}
              </Link>
              <p className="text-[15px] text-muted">{a.dek.tr ?? a.dek.en}</p>
            </div>
            <p className="text-[15px] text-muted">
              {label(CATEGORY_LABELS, a.category)} · {label(PUBLISH_LABELS, a.publish).split(' (')[0]}
              {store.articles[a.slug] ? ' · düzenlendi' : ''}
            </p>
          </li>
        ))}
      </ul>
    </Shell>
  );
}
