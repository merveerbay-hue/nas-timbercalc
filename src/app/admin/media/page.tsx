import { knownShots } from '@/lib/admin/shots';
import { readStore } from '@/lib/admin/store';
import { removeMedia, uploadMedia } from '../actions';
import { Shell } from '../shell';
import { ActionForm, Submit } from '../ui';

export default function AdminMedia() {
  const store = readStore();
  const shots = knownShots();
  const groups = [...new Set(shots.map((s) => s.group))];
  const input = 'w-full border border-espresso/20 bg-chalk px-3 py-2';

  return (
    <Shell active="/admin/media" title="Görseller">
      <section className="border border-espresso/10 bg-chalk p-6 lg:max-w-4xl">
        <h2 className="text-[20px]">Görsel yükle</h2>
        <p className="mt-2 text-[15px] text-muted">
          Toplu yükleme: dosya adları çekim koduyla aynı olsun (ör. <code>HOME-02.png</code>, <code>MAT-WALNUT-A.png</code>). Tek dosya için aşağıdan kod da
          seçebilirsiniz. PNG, JPEG ya da WebP, dosya başına en çok 15 MB.
        </p>
        <ActionForm action={uploadMedia} className="mt-5 space-y-4">
          <label className="block">
            <span className="text-[14px] text-muted">Dosyalar</span>
            <input type="file" name="files" accept="image/png,image/jpeg,image/webp" multiple required className="mt-1 block w-full text-[15px]" />
          </label>
          <label className="block">
            <span className="text-[14px] text-muted">Çekim kodu (isteğe bağlı, tek dosya için)</span>
            <input name="shotId" list="shot-ids" placeholder="Dosya adından alınır" className={`${input} mt-1`} />
            <datalist id="shot-ids">
              {shots.map((s) => (
                <option key={s.id} value={s.id}>{`${s.group} · ${s.brief.slice(0, 60)}`}</option>
              ))}
            </datalist>
          </label>
          <div className="grid gap-4 sm:grid-cols-3">
            {(['en', 'tr', 'de'] as const).map((l) => (
              <label key={l} className="block">
                <span className="text-[14px] text-muted">Görsel açıklaması ({l.toUpperCase()}){l === 'en' ? '' : ' · isteğe bağlı'}</span>
                <input name={`alt_${l}`} lang={l} placeholder="Ekran okuyucular için kısa tarif" className={`${input} mt-1`} />
              </label>
            ))}
          </div>
          <label className="flex items-center gap-3">
            <input type="checkbox" name="concept" defaultChecked className="h-4 w-4" />
            <span>&ldquo;Konsept görsel&rdquo; notu göster (yapay zekâ ya da gerçek ürün olmayan görseller için açık kalmalı)</span>
          </label>
          <Submit>Yükle</Submit>
        </ActionForm>
      </section>

      {groups.map((g) => (
        <section key={g} className="mt-12">
          <h2 className="text-[20px]">
            {g} <span className="text-muted">· {shots.filter((s) => s.group === g && store.media[s.id]).length} / {shots.filter((s) => s.group === g).length}</span>
          </h2>
          <ul className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
            {shots
              .filter((s) => s.group === g)
              .map((s) => {
                const m = store.media[s.id];
                return (
                  <li key={s.id} className="flex flex-col">
                    <div className="relative bg-stone" style={{ aspectRatio: s.aspect }}>
                      {m ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img src={`/media/${m.file}`} alt="" className="absolute inset-0 h-full w-full object-cover" loading="lazy" />
                      ) : (
                        <span className="absolute inset-0 flex items-center justify-center p-3 text-center text-[13px] text-muted">Görsel bekleniyor</span>
                      )}
                    </div>
                    <p className="mt-2 text-[14px]">{s.id}</p>
                    <p className="text-[13px] leading-snug text-muted">
                      {s.aspect.replace('/', ':')} · {s.brief.slice(0, 70)}
                    </p>
                    {m && (
                      <form action={removeMedia.bind(null, s.id)} className="mt-1">
                        <button type="submit" className="text-[13px] text-muted underline underline-offset-4 hover:text-espresso">
                          Siteden kaldır{m.concept ? ' · konsept' : ''}
                        </button>
                      </form>
                    )}
                  </li>
                );
              })}
          </ul>
        </section>
      ))}
    </Shell>
  );
}
