const EMAIL = /^[^\s@]{1,64}@[^\s@]{1,255}\.[^\s@]{2,}$/;

export const isEmail = (value: unknown): value is string => typeof value === 'string' && value.length <= 254 && EMAIL.test(value);

export const clean = (value: FormDataEntryValue | null, max = 200): string =>
  typeof value === 'string' ? value.trim().slice(0, max) : '';

export const isUrl = (value: string): boolean => {
  if (!value) return true;
  try {
    const url = new URL(value.startsWith('http') ? value : `https://${value}`);
    return url.hostname.includes('.');
  } catch {
    return false;
  }
};

/** Fixed-window in-memory limiter. Per instance only — replace with a shared store in production. */
const hits = new Map<string, { count: number; reset: number }>();
export const rateLimit = (key: string, limit = 5, windowMs = 60_000): boolean => {
  const now = Date.now();
  const entry = hits.get(key);
  if (!entry || entry.reset < now) {
    hits.set(key, { count: 1, reset: now + windowMs });
    return true;
  }
  entry.count += 1;
  return entry.count <= limit;
};
