import Link from 'next/link';
import { notFound } from 'next/navigation';
import { products } from '@/content/catalog';
import { listToText } from '@/lib/admin/markup';
import { applyProductEdits, readStore } from '@/lib/admin/store';
import { LOCALES, type Localized } from '@/i18n/config';
import { resetProduct, saveProduct } from '../../actions';
import { LIFECYCLE_LABELS, LocalizedField, PUBLISH_LABELS, Select } from '../../fields';
import { Shell } from '../../shell';
import { ActionForm, Submit } from '../../ui';

const asText = (v: Localized<string[]> | undefined, join: (x: string[]) => string): Localized | undefined =>
  v ? (Object.fromEntries(LOCALES.filter((l) => v[l]).map((l) => [l, join(v[l]!)])) as Localized) : undefined;

export default async function AdminProduct({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const base = products.find((p) => p.slug === slug);
  if (!base) notFound();
  const store = readStore();
  const p = applyProductEdits([base], store)[0]!;
  const edited = Boolean(store.products[slug]);

  return (
    <Shell
      active="/admin/products"
      title={p.title.en}
      actions={
        <span className="flex gap-6 text-[15px]">
          <Link href="/admin/products" className="text-muted hover:text-espresso">← Ürünler</Link>
          <a href={`/tr/products/${slug}`} target="_blank" rel="noopener" className="text-muted hover:text-espresso">Sitede gör ↗</a>
        </span>
      }
    >
      <ActionForm action={saveProduct.bind(null, slug)} className="space-y-8">
        <div className="grid gap-4 sm:grid-cols-2 lg:max-w-3xl">
          <Select name="lifecycle" label="Aşama" value={p.lifecycle} options={LIFECYCLE_LABELS} />
          <Select name="publish" label="Yayın durumu" value={p.publish} options={PUBLISH_LABELS} />
        </div>
        <LocalizedField name="title" label="İsim" value={p.title} hint="Örn. ROOTS — LEVEL. Marka kuralı: koleksiyon adı, uzun tire, ürün adı." />
        <LocalizedField name="subtitle" label="Alt başlık" value={p.subtitle} />
        <LocalizedField name="summary" label="Kısa özet" value={p.summary} rows={4} />
        <LocalizedField name="functions" label="İşlevler" value={asText(p.functions, (x) => x.join('\n'))} rows={4} hint="Her satıra bir işlev." />
        <LocalizedField name="story" label="Hikâye" value={asText(p.story, listToText)} rows={14} hint="Paragrafları boş bir satırla ayırın." />
        <div className="flex flex-wrap items-center gap-4 border-t border-espresso/10 pt-6">
          <Submit>Kaydet</Submit>
          <span className="text-[14px] text-muted">Ölçüler, malzemeler, fiyat ve satış bu sürümde panelden değiştirilmez.</span>
        </div>
      </ActionForm>
      {edited && (
        <form action={resetProduct.bind(null, slug)} className="mt-4">
          <button type="submit" className="text-[15px] text-muted underline underline-offset-4 hover:text-espresso">
            İlk hâline döndür (önceki hâl yedekte kalır)
          </button>
        </form>
      )}
    </Shell>
  );
}
