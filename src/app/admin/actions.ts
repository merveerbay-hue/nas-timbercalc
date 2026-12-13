'use server';

import { randomBytes } from 'node:crypto';
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { revalidatePath } from 'next/cache';
import { cookies, headers } from 'next/headers';
import { redirect } from 'next/navigation';
import { products } from '@/content/catalog';
import { journal } from '@/content/editorial';
import { LOCALES, type Localized } from '@/i18n/config';
import { imageSize } from '@/lib/admin/image-size';
import { textToBody, textToLines, textToList } from '@/lib/admin/markup';
import { ADMIN_COOKIE, SESSION_HOURS, adminConfig, createSessionToken, safeEqual, verifySessionToken } from '@/lib/admin/session';
import { knownShots } from '@/lib/admin/shots';
import { readStore, uploadsDir, writeStore } from '@/lib/admin/store';
import type { JournalArticle, ProductLifecycle, PublishState } from '@/lib/types';

export type ActionState = { ok: boolean; message: string } | null;

const LIFECYCLES: ProductLifecycle[] = ['concept', 'prototype', 'sample-approved', 'production', 'coming-soon', 'available', 'archived'];
const PUBLISH: PublishState[] = ['draft', 'preview', 'published'];
const CATEGORIES: JournalArticle['category'][] = ['design', 'materials', 'rituals', 'care'];
const MAX_UPLOAD = 15 * 1024 * 1024;

/* ── Auth ─────────────────────────────────────────────────────────── */

const attempts = new Map<string, { count: number; until: number }>();

const clientKey = async () => {
  const h = await headers();
  return (h.get('x-forwarded-for') ?? '').split(',')[0]?.trim() || h.get('x-real-ip') || 'local';
};

/** Every mutating action re-checks the session; middleware is not the only gate. */
const requireAdmin = async () => {
  const config = adminConfig();
  const token = (await cookies()).get(ADMIN_COOKIE)?.value;
  if (!config.ready || !(await verifySessionToken(token, config.user, config.secret))) redirect('/admin/login');
};

export async function login(_prev: ActionState, form: FormData): Promise<ActionState> {
  const config = adminConfig();
  if (!config.ready) return { ok: false, message: 'Panel henüz yapılandırılmadı: sunucuda ADMIN_USER, ADMIN_PASSWORD ve ADMIN_SESSION_SECRET tanımlanmalı.' };
  const key = await clientKey();
  const now = Date.now();
  const entry = attempts.get(key);
  if (entry && entry.until > now && entry.count >= 5) return { ok: false, message: 'Çok fazla deneme. 15 dakika sonra tekrar deneyin.' };

  const user = String(form.get('user') ?? '');
  const password = String(form.get('password') ?? '');
  if (!(safeEqual(user, config.user) && safeEqual(password, config.password))) {
    const next = entry && entry.until > now ? entry.count + 1 : 1;
    attempts.set(key, { count: next, until: now + 15 * 60_000 });
    return { ok: false, message: 'Kullanıcı adı ya da şifre hatalı.' };
  }
  attempts.delete(key);
  (await cookies()).set(ADMIN_COOKIE, await createSessionToken(config.user, config.secret), {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production' && process.env.ADMIN_INSECURE_COOKIE !== '1',
    sameSite: 'strict',
    path: '/',
    maxAge: SESSION_HOURS * 3600,
  });
  redirect('/admin');
}

export async function logout() {
  (await cookies()).delete(ADMIN_COOKIE);
  redirect('/admin/login');
}

/* ── Helpers ──────────────────────────────────────────────────────── */

const str = (form: FormData, name: string, max: number) => String(form.get(name) ?? '').trim().slice(0, max);

const localized = (form: FormData, name: string, max: number): Localized | undefined => {
  const en = str(form, `${name}_en`, max);
  if (!en) return undefined;
  const out: Localized = { en };
  for (const l of LOCALES) if (l !== 'en') {
    const v = str(form, `${name}_${l}`, max);
    if (v) out[l] = v;
  }
  return out;
};

const localizedWith = <T,>(form: FormData, name: string, max: number, parse: (s: string) => T, empty: (v: T) => boolean): Localized<T> | undefined => {
  const en = parse(str(form, `${name}_en`, max));
  if (empty(en)) return undefined;
  const out: Localized<T> = { en };
  for (const l of LOCALES) if (l !== 'en') {
    const v = parse(str(form, `${name}_${l}`, max));
    if (!empty(v)) out[l] = v;
  }
  return out;
};

const refresh = () => {
  revalidatePath('/[locale]', 'layout');
  revalidatePath('/admin', 'layout');
};

/* ── Products ─────────────────────────────────────────────────────── */

export async function saveProduct(slug: string, _prev: ActionState, form: FormData): Promise<ActionState> {
  await requireAdmin();
  const base = products.find((p) => p.slug === slug);
  if (!base) return { ok: false, message: 'Ürün bulunamadı.' };
  const lifecycle = str(form, 'lifecycle', 40) as ProductLifecycle;
  const publish = str(form, 'publish', 20) as PublishState;
  if (!LIFECYCLES.includes(lifecycle) || !PUBLISH.includes(publish)) return { ok: false, message: 'Geçersiz durum seçimi.' };

  const title = localized(form, 'title', 120);
  const summary = localized(form, 'summary', 800);
  if (!title || !summary) return { ok: false, message: 'İngilizce isim ve özet boş bırakılamaz.' };

  const store = readStore();
  store.products[slug] = {
    title,
    subtitle: localized(form, 'subtitle', 160),
    summary,
    story: localizedWith(form, 'story', 10_000, textToList, (v) => v.length === 0),
    functions: localizedWith(form, 'functions', 1_000, textToLines, (v) => v.length === 0),
    lifecycle,
    publish,
    updatedAt: new Date().toISOString(),
  };
  writeStore(store, `Ürün güncellendi: ${base.title.en}`);
  refresh();
  return { ok: true, message: 'Kaydedildi. Site birkaç saniye içinde güncellenir.' };
}

export async function resetProduct(slug: string) {
  await requireAdmin();
  const store = readStore();
  if (store.products[slug]) {
    delete store.products[slug];
    writeStore(store, `Ürün kod içeriğine döndürüldü: ${slug}`);
    refresh();
  }
  redirect(`/admin/products/${slug}`);
}

/* ── Journal ──────────────────────────────────────────────────────── */

export async function saveArticle(slug: string, _prev: ActionState, form: FormData): Promise<ActionState> {
  await requireAdmin();
  const base = journal.find((a) => a.slug === slug);
  if (!base) return { ok: false, message: 'Yazı bulunamadı.' };
  const category = str(form, 'category', 20) as JournalArticle['category'];
  const publish = str(form, 'publish', 20) as PublishState;
  if (!CATEGORIES.includes(category) || !PUBLISH.includes(publish)) return { ok: false, message: 'Geçersiz kategori ya da durum.' };

  const title = localized(form, 'title', 160);
  const dek = localized(form, 'dek', 400);
  if (!title || !dek) return { ok: false, message: 'İngilizce başlık ve özet boş bırakılamaz.' };

  const store = readStore();
  const previous = store.articles[slug]?.body ?? base.body;
  const body = localizedWith(form, 'body', 40_000, (s) => textToBody(s, previous.en), (v) => v.length === 0);
  if (!body) return { ok: false, message: 'İngilizce metin boş bırakılamaz.' };
  for (const l of LOCALES) if (body[l]) body[l] = textToBody(str(form, `body_${l}`, 40_000), previous[l] ?? previous.en);
  const words = body.en.reduce((n, b) => n + ('text' in b ? b.text.split(/\s+/).length : 0), 0);

  store.articles[slug] = {
    title,
    dek,
    category,
    body,
    readingMinutes: Math.max(1, Math.round(words / 200)),
    publish,
    updatedAt: new Date().toISOString(),
  };
  writeStore(store, `Yazı güncellendi: ${title.en}`);
  refresh();
  return { ok: true, message: 'Kaydedildi. Site birkaç saniye içinde güncellenir.' };
}

export async function resetArticle(slug: string) {
  await requireAdmin();
  const store = readStore();
  if (store.articles[slug]) {
    delete store.articles[slug];
    writeStore(store, `Yazı kod içeriğine döndürüldü: ${slug}`);
    refresh();
  }
  redirect(`/admin/journal/${slug}`);
}

/* ── Media ────────────────────────────────────────────────────────── */

export async function uploadMedia(_prev: ActionState, form: FormData): Promise<ActionState> {
  await requireAdmin();
  const files = form.getAll('files').filter((f): f is File => f instanceof File && f.size > 0);
  if (!files.length) return { ok: false, message: 'Dosya seçilmedi.' };
  const chosen = str(form, 'shotId', 40).toUpperCase();
  if (chosen && files.length > 1) return { ok: false, message: 'Çekim kodu seçtiyseniz tek dosya yükleyin. Toplu yüklemede kodu dosya adından alırım.' };

  const known = new Set(knownShots().map((s) => s.id));
  const concept = form.get('concept') === 'on';
  const alt = localized(form, 'alt', 200);
  const store = readStore();
  mkdirSync(uploadsDir(), { recursive: true });
  const done: string[] = [];
  const skipped: string[] = [];

  for (const file of files) {
    const stem = file.name.replace(/\.[^.]+$/, '').split('_')[0]!.trim().toUpperCase();
    const id = chosen || stem;
    if (!known.has(id)) {
      skipped.push(`${file.name} (çekim kodu tanınmadı)`);
      continue;
    }
    if (file.size > MAX_UPLOAD) {
      skipped.push(`${file.name} (15 MB'tan büyük)`);
      continue;
    }
    const bytes = new Uint8Array(await file.arrayBuffer());
    const info = imageSize(bytes);
    if (!info) {
      skipped.push(`${file.name} (PNG, JPEG ya da WebP değil)`);
      continue;
    }
    const name = `${id}-${randomBytes(4).toString('hex')}.${info.type}`;
    writeFileSync(join(uploadsDir(), name), bytes);
    store.media[id] = {
      file: name,
      width: info.width,
      height: info.height,
      alt: alt ?? { en: id },
      concept,
      updatedAt: new Date().toISOString(),
    };
    done.push(id);
  }
  if (done.length) {
    writeStore(store, `Görsel yüklendi: ${done.join(', ')}`);
    refresh();
  }
  const parts = [done.length ? `${done.length} görsel yüklendi: ${done.join(', ')}.` : '', skipped.length ? `Atlananlar: ${skipped.join('; ')}.` : ''];
  return { ok: done.length > 0, message: parts.filter(Boolean).join(' ') };
}

/** Removes the image from the site; the file itself is kept on disk. */
export async function removeMedia(id: string) {
  await requireAdmin();
  const store = readStore();
  if (store.media[id]) {
    delete store.media[id];
    writeStore(store, `Görsel kaldırıldı (dosya saklandı): ${id}`);
    refresh();
  }
  redirect('/admin/media');
}
