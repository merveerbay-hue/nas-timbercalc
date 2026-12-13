import Link from 'next/link';
import { products } from '@/content/catalog';
import { applyProductEdits, readStore } from '@/lib/admin/store';
import { LIFECYCLE_LABELS, PUBLISH_LABELS, label } from '../fields';
import { Shell } from '../shell';

export default function AdminProducts() {
  const store = readStore();
  const list = applyProductEdits(products, store);
  return (
    <Shell active="/admin/products" title="Ürünler">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[40rem] text-left">
          <thead className="text-[14px] text-muted">
            <tr className="border-b border-espresso/15">
              <th className="py-3 pr-4 font-normal">Ürün</th>
              <th className="py-3 pr-4 font-normal">Kod</th>
              <th className="py-3 pr-4 font-normal">Aşama</th>
              <th className="py-3 pr-4 font-normal">Yayın</th>
              <th className="py-3 font-normal">Düzenleme</th>
            </tr>
          </thead>
          <tbody>
            {list.map((p) => (
              <tr key={p.slug} className="border-b border-espresso/10">
                <td className="py-3 pr-4">
                  <Link href={`/admin/products/${p.slug}`} className="link-quiet">
                    {p.title.en}
                  </Link>
                  <span className="block text-[14px] text-muted">{p.subtitle.tr ?? p.subtitle.en}</span>
                </td>
                <td className="py-3 pr-4 text-[15px] text-muted">{p.reference}</td>
                <td className="py-3 pr-4 text-[15px]">{label(LIFECYCLE_LABELS, p.lifecycle)}</td>
                <td className="py-3 pr-4 text-[15px]">{label(PUBLISH_LABELS, p.publish).split(' (')[0]}</td>
                <td className="py-3 text-[15px] text-muted">{store.products[p.slug] ? 'Panelden düzenlendi' : 'İlk hâli'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Shell>
  );
}
