import Link from 'next/link';
import { products } from '@/content/catalog';
import { journal } from '@/content/editorial';
import { knownShots } from '@/lib/admin/shots';
import { readStore, storeDir } from '@/lib/admin/store';
import { Shell } from './shell';

const date = (iso: string) => new Date(iso).toLocaleString('tr-TR', { dateStyle: 'medium', timeStyle: 'short' });

export default function AdminHome() {
  const store = readStore();
  const shots = knownShots();
  const cards = [
    { href: '/admin/products', title: 'Ürünler', value: products.length, note: `${Object.keys(store.products).length} düzenlendi` },
    { href: '/admin/journal', title: 'Dergi yazıları', value: journal.length, note: `${Object.keys(store.articles).length} düzenlendi` },
    { href: '/admin/media', title: 'Görseller', value: `${Object.keys(store.media).length} / ${shots.length}`, note: 'çekim yerine görsel yüklendi' },
  ];
  return (
    <Shell active="/admin" title="Genel bakış">
      <ul className="grid gap-4 sm:grid-cols-3">
        {cards.map((c) => (
          <li key={c.href}>
            <Link href={c.href} className="block border border-espresso/10 bg-chalk p-6 transition-colors hover:border-espresso/40">
              <span className="text-muted">{c.title}</span>
              <span className="serif mt-2 block text-h3">{c.value}</span>
              <span className="mt-1 block text-[15px] text-muted">{c.note}</span>
            </Link>
          </li>
        ))}
      </ul>

      <section className="mt-12 grid gap-10 lg:grid-cols-[2fr_1fr]">
        <div>
          <h2 className="text-[20px]">Son değişiklikler</h2>
          {store.log.length === 0 ? (
            <p className="mt-3 text-muted">Henüz değişiklik yok.</p>
          ) : (
            <ol className="mt-3 divide-y divide-espresso/10 border-y border-espresso/10">
              {store.log.slice(0, 15).map((e) => (
                <li key={e.at} className="flex flex-wrap justify-between gap-2 py-3">
                  <span>{e.what}</span>
                  <span className="text-[15px] text-muted">{date(e.at)}</span>
                </li>
              ))}
            </ol>
          )}
        </div>
        <aside className="space-y-3 text-[15px] text-muted">
          <h2 className="text-[20px] text-espresso">Nasıl çalışır</h2>
          <p>Kaydettiğiniz değişiklikler sitede birkaç saniye içinde görünür. Kodda yazılı ilk içerik korunur; &ldquo;İlk hâline döndür&rdquo; ile geri alabilirsiniz.</p>
          <p>Her kayıttan önce önceki hâlin bir kopyası saklanır, hiçbir şey silinmez.</p>
          <p>Fiyat, stok ve satış bu panelden açılmaz; satış onayınız olmadan kapalı kalır.</p>
          <p className="break-all">Kayıt yeri: {storeDir()}</p>
        </aside>
      </section>
    </Shell>
  );
}
