/**
 * Admin session tokens: `<expiry>.<signature>`, HMAC-SHA256 over the expiry and
 * user with ADMIN_SESSION_SECRET. Web Crypto only, so the same code runs in
 * middleware (edge) and in server actions (Node). The secret never reaches the
 * client; the cookie is httpOnly, Secure in production and SameSite=Strict.
 */
export const ADMIN_COOKIE = 'cg_admin';
export const SESSION_HOURS = 8;

const enc = new TextEncoder();

const toB64Url = (buf: ArrayBuffer) =>
  btoa(String.fromCharCode(...new Uint8Array(buf))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');

export const adminConfig = () => {
  const user = process.env.ADMIN_USER ?? '';
  const password = process.env.ADMIN_PASSWORD ?? '';
  const secret = process.env.ADMIN_SESSION_SECRET ?? '';
  const ready = user.length > 0 && password.length >= 12 && secret.length >= 32;
  return { user, password, secret, ready };
};

/** Constant-time comparison for equal-length strings; unequal lengths fail. */
export const safeEqual = (a: string, b: string): boolean => {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i += 1) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
};

const sign = async (payload: string, secret: string) => {
  const key = await crypto.subtle.importKey('raw', enc.encode(secret), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  return toB64Url(await crypto.subtle.sign('HMAC', key, enc.encode(payload)));
};

export const createSessionToken = async (user: string, secret: string, now = Date.now()) => {
  const expiry = String(now + SESSION_HOURS * 3600_000);
  return `${expiry}.${await sign(`${expiry}:${user}`, secret)}`;
};

export const verifySessionToken = async (token: string | undefined, user: string, secret: string, now = Date.now()) => {
  if (!token || !secret || !user) return false;
  const [expiry, signature] = token.split('.');
  if (!expiry || !signature || !/^\d+$/.test(expiry) || Number(expiry) < now) return false;
  return safeEqual(signature, await sign(`${expiry}:${user}`, secret));
};
