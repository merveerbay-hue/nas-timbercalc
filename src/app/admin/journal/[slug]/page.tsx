import Link from 'next/link';
import { notFound } from 'next/navigation';
import { journal } from '@/content/editorial';
import { LOCALES, type Localized } from '@/i18n/config';
import { bodyToText } from '@/lib/admin/markup';
import { applyArticleEdits, readStore } from '@/lib/admin/store';
import { resetArticle, saveArticle } from '../../actions';
import { CATEGORY_LABELS, LocalizedField, PUBLISH_LABELS, Select } from '../../fields';
import { Shell } from '../../shell';
import { ActionForm, Submit } from '../../ui';

export default async function AdminArticle({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const base = journal.find((a) => a.slug === slug);
  if (!base) notFound();
  const store = readStore();
  const a = applyArticleEdits([base], store)[0]!;
  const body = Object.fromEntries(LOCALES.filter((l) => a.body[l]).map((l) => [l, bodyToText(a.body[l]!)])) as Localized;

  return (
    <Shell
      active="/admin/journal"
      title={a.title.tr ?? a.title.en}
      actions={
        <span className="flex gap-6 text-[15px]">
          <Link href="/admin/journal" className="text-muted hover:text-espresso">← Yazılar</Link>
          <a href={`/tr/journal/${slug}`} target="_blank" rel="noopener" className="text-muted hover:text-espresso">Sitede gör ↗</a>
        </span>
      }
    >
      <ActionForm action={saveArticle.bind(null, slug)} className="space-y-8">
        <div className="grid gap-4 sm:grid-cols-2 lg:max-w-3xl">
          <Select name="category" label="Kategori" value={a.category} options={CATEGORY_LABELS} />
          <Select name="publish" label="Yayın durumu" value={a.publish} options={PUBLISH_LABELS} />
        </div>
        <LocalizedField name="title" label="Başlık" value={a.title} />
        <LocalizedField name="dek" label="Kısa özet" value={a.dek} rows={3} />
        <LocalizedField
          name="body"
          label="Metin"
          value={body}
          rows={22}
          hint="Paragrafları boş satırla ayırın. ## ile ara başlık, > ile alıntı. [image: KOD] satırları yazıdaki görselin yeridir; silerseniz görsel yazıdan çıkar."
        />
        <div className="flex flex-wrap items-center gap-4 border-t border-espresso/10 pt-6">
          <Submit>Kaydet</Submit>
          <span className="text-[14px] text-muted">Okuma süresi metin uzunluğundan otomatik hesaplanır.</span>
        </div>
      </ActionForm>
      {store.articles[slug] && (
        <form action={resetArticle.bind(null, slug)} className="mt-4">
          <button type="submit" className="text-[15px] text-muted underline underline-offset-4 hover:text-espresso">
            İlk hâline döndür (önceki hâl yedekte kalır)
          </button>
        </form>
      )}
    </Shell>
  );
}
