# Yönetim paneli (`/admin`)

Ürünleri, dergi yazılarını ve görselleri siteye kod yazmadan değiştirmek için.

## Giriş

- Adres: `/admin` (örn. `http://localhost:3000/admin`). Gizli önizleme (mod A) açıksa önce önizleme
  şifresi, sonra panel girişi istenir.
- Panel kendi kullanıcı adı ve şifresiyle korunur. Sunucuda şu değişkenler tanımlanmalıdır
  (`.env.local` ya da barındırma ayarları); tanımlı değilse panel açılmaz:

  | Değişken | Açıklama |
  | --- | --- |
  | `ADMIN_USER` | Kullanıcı adı |
  | `ADMIN_PASSWORD` | En az 12 karakter |
  | `ADMIN_SESSION_SECRET` | En az 32 rastgele karakter (`openssl rand -hex 32`) |
  | `CONTENT_STORE_DIR` | Değişikliklerin ve yüklenen görsellerin kaydedildiği klasör (varsayılan `./.data`) |

- Oturum 8 saat sürer. 15 dakikada 5 hatalı denemeden sonra giriş geçici olarak durur.

## Bölümler

- **Ürünler:** İsim, alt başlık, kısa özet, işlevler (her satıra bir tane), hikâye (paragraflar boş
  satırla ayrılır), aşama (konsept → satışta) ve yayın durumu (taslak, önizleme, yayında). Her alan
  İngilizce, Türkçe ve Almanca yan yana düzenlenir; İngilizce zorunludur.
- **Dergi yazıları:** Başlık, kısa özet, kategori, yayın durumu ve metin. Metinde `## ` ara başlık,
  `> ` alıntı yapar; `[image: KOD]` satırları yazıdaki görselin yeridir.
- **Görseller:** Çekim koduyla adlandırılmış dosyaları (`HOME-02.png`, `MAT-WALNUT-A.png`) toplu
  yükleyin; her dosya kendi yerine oturur. "Konsept görsel" notu varsayılan olarak açıktır. Sayfa
  her çekim kodunun durumunu (yüklendi / bekleniyor) gösterir.

## Güvenlik ve kayıt

- Değişiklikler kodda yazılı içeriğin üzerine eklenir; "İlk hâline döndür" ile geri alınır.
- Her kayıttan önce önceki hâl `CONTENT_STORE_DIR/history/` klasörüne kopyalanır. "Siteden kaldır"
  görseli yalnızca siteden çıkarır, dosya diskte kalır. Panelden hiçbir şey kalıcı olarak silinmez.
- Fiyat, stok, ödeme ve satış panelden açılamaz.
- Görsel dosyaları içerikten tanınır (PNG, JPEG, WebP); diğer dosyalar reddedilir.

## Barındırma notu

Panel değişiklikleri sunucunun diskine yazar. Kalıcı, yazılabilir diski olan bir sunucu (VPS ya da
kalıcı birimli bir konteyner) gerekir. Vercel gibi sunucusuz barındırmada disk kalıcı değildir; orada
bir veritabanı ya da başlıksız CMS bağlantısı (Sanity önerilir) kurulmalıdır. Depolama
`src/lib/admin/store.ts` içinde tek bir yerde olduğu için bu değişiklik sayfaları etkilemez.
