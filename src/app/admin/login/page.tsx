import { adminConfig } from '@/lib/admin/session';
import { login } from '../actions';
import { ActionForm, Submit } from '../ui';

export default function LoginPage() {
  const ready = adminConfig().ready;
  return (
    <main className="flex min-h-dvh items-center justify-center bg-paper px-6">
      <div className="w-full max-w-sm">
        <p className="text-[18px]">
          crow &amp; grain <span className="text-muted">· yönetim</span>
        </p>
        <h1 className="serif mt-6 text-h3">Giriş</h1>
        {!ready && (
          <p className="mt-4 border border-espresso/20 bg-chalk p-3 text-[15px]">
            Panel henüz yapılandırılmadı. Sunucuda <code>ADMIN_USER</code>, en az 12 karakterlik <code>ADMIN_PASSWORD</code> ve en az 32 karakterlik{' '}
            <code>ADMIN_SESSION_SECRET</code> tanımlanmalı.
          </p>
        )}
        <ActionForm action={login} className="mt-6 space-y-4">
          <label className="block">
            <span className="text-[14px] text-muted">Kullanıcı adı</span>
            <input name="user" autoComplete="username" required className="mt-1 w-full border border-espresso/20 bg-chalk px-3 py-2" />
          </label>
          <label className="block">
            <span className="text-[14px] text-muted">Şifre</span>
            <input name="password" type="password" autoComplete="current-password" required className="mt-1 w-full border border-espresso/20 bg-chalk px-3 py-2" />
          </label>
          <Submit pendingText="Giriş yapılıyor…">Giriş yap</Submit>
        </ActionForm>
      </div>
    </main>
  );
}
