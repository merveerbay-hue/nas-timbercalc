import 'server-only';
import { mkdirSync, readFileSync, renameSync, writeFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import type { Localized } from '@/i18n/config';
import type { ArticleBlock, JournalArticle, Product, ProductLifecycle, PublishState } from '@/lib/types';

/**
 * Edits made in the admin panel, stored as one JSON document on the server's
 * disk (CONTENT_STORE_DIR, default ./.data). The code content stays the
 * baseline; these edits are layered on top when content is read. Every save
 * first snapshots the previous document into ./history, so nothing is lost.
 *
 * Hosting note: this needs a persistent, writable disk (a VPS or container
 * with a volume). Serverless hosting needs a database adapter instead.
 */
export type ProductEdit = {
  title?: Localized;
  subtitle?: Localized;
  summary?: Localized;
  story?: Localized<string[]>;
  functions?: Localized<string[]>;
  lifecycle?: ProductLifecycle;
  publish?: PublishState;
  updatedAt: string;
};

export type ArticleEdit = {
  title?: Localized;
  dek?: Localized;
  category?: JournalArticle['category'];
  body?: Localized<ArticleBlock[]>;
  readingMinutes?: number;
  publish?: PublishState;
  updatedAt: string;
};

export type MediaEdit = {
  file: string;
  width: number;
  height: number;
  alt: Localized;
  concept: boolean;
  updatedAt: string;
};

export type LogEntry = { at: string; what: string };

export type ContentStore = {
  products: Record<string, ProductEdit>;
  articles: Record<string, ArticleEdit>;
  media: Record<string, MediaEdit>;
  log: LogEntry[];
};

const EMPTY: ContentStore = { products: {}, articles: {}, media: {}, log: [] };

export const storeDir = () => process.env.CONTENT_STORE_DIR || join(process.cwd(), '.data');
export const uploadsDir = () => join(storeDir(), 'uploads');
const storeFile = () => join(storeDir(), 'content.json');

export const readStore = (): ContentStore => {
  try {
    const raw = JSON.parse(readFileSync(storeFile(), 'utf8')) as Partial<ContentStore>;
    return { ...EMPTY, ...raw, products: raw.products ?? {}, articles: raw.articles ?? {}, media: raw.media ?? {}, log: raw.log ?? [] };
  } catch {
    return structuredClone(EMPTY);
  }
};

export const writeStore = (next: ContentStore, what: string) => {
  const dir = storeDir();
  mkdirSync(join(dir, 'history'), { recursive: true });
  const file = storeFile();
  const stamp = new Date().toISOString();
  if (existsSync(file)) writeFileSync(join(dir, 'history', `content-${stamp.replace(/[:.]/g, '-')}.json`), readFileSync(file));
  const doc: ContentStore = { ...next, log: [{ at: stamp, what }, ...next.log].slice(0, 200) };
  const tmp = `${file}.tmp`;
  writeFileSync(tmp, JSON.stringify(doc, null, 2));
  renameSync(tmp, file);
};

const merge = <T extends object>(base: T, edit: Partial<T> | undefined): T => {
  if (!edit) return base;
  const out = { ...base } as T;
  for (const [k, v] of Object.entries(edit)) if (v !== undefined && k !== 'updatedAt') (out as Record<string, unknown>)[k] = v;
  return out;
};

export const applyProductEdits = (products: Product[], store = readStore()) => products.map((p) => merge(p, store.products[p.slug] as Partial<Product>));
export const applyArticleEdits = (articles: JournalArticle[], store = readStore()) => articles.map((a) => merge(a, store.articles[a.slug] as Partial<JournalArticle>));

/** Uploaded images by shot ID, in the shape the client Media component needs. */
export type MediaOverride = { src: string; width: number; height: number; alt: Localized; concept: boolean };
export const mediaOverrides = (store = readStore()): Record<string, MediaOverride> =>
  Object.fromEntries(
    Object.entries(store.media).map(([id, m]) => [id, { src: `/media/${m.file}`, width: m.width, height: m.height, alt: m.alt, concept: m.concept }]),
  );
