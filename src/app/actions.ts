'use server';

import { headers } from 'next/headers';
import { clean, isEmail, isUrl, rateLimit } from '@/lib/validation';

export type FormState = { status: 'idle' | 'success' | 'error'; errors?: Record<string, string>; message?: string };

const clientKey = async (scope: string) => {
  const h = await headers();
  const ip = h.get('x-forwarded-for')?.split(',')[0]?.trim() ?? h.get('x-real-ip') ?? 'local';
  return `${scope}:${ip}`;
};

/**
 * Newsletter / waiting list. Validates and rate-limits; does NOT store or send
 * anything until a provider is connected (NEWSLETTER_PROVIDER=mock).
 */
export async function subscribeNewsletter(_prev: FormState, form: FormData): Promise<FormState> {
  if (clean(form.get('company_website'))) return { status: 'success' }; // honeypot
  if (!rateLimit(await clientKey('newsletter'))) return { status: 'error', message: 'rate' };
  const email = clean(form.get('email'), 254);
  const errors: Record<string, string> = {};
  if (!isEmail(email)) errors.email = 'email';
  if (form.get('consent') !== 'on') errors.consent = 'consent';
  if (Object.keys(errors).length) return { status: 'error', errors };
  return { status: 'success' };
}

const BUSINESS_TYPES = ['interior-designer', 'retailer', 'concept-store', 'hotel', 'restaurant', 'distributor', 'hospitality-project', 'other'];
const VOLUMES = ['under-5k', '5k-25k', '25k-100k', 'over-100k', 'unknown'];

/** Trade application. Validated server-side; stored nowhere until the CMS/CRM is connected. */
export async function submitTradeApplication(_prev: FormState, form: FormData): Promise<FormState> {
  if (clean(form.get('company_website'))) return { status: 'success' };
  if (!rateLimit(await clientKey('trade'), 3)) return { status: 'error', message: 'rate' };
  const data = {
    company: clean(form.get('company')),
    website: clean(form.get('website')),
    country: clean(form.get('country'), 80),
    businessType: clean(form.get('businessType'), 40),
    volume: clean(form.get('volume'), 40),
    name: clean(form.get('name')),
    email: clean(form.get('email'), 254),
  };
  const errors: Record<string, string> = {};
  if (data.company.length < 2) errors.company = 'required';
  if (!isUrl(data.website)) errors.website = 'url';
  if (!data.country) errors.country = 'required';
  if (!BUSINESS_TYPES.includes(data.businessType)) errors.businessType = 'required';
  if (!VOLUMES.includes(data.volume)) errors.volume = 'required';
  if (data.name.length < 2) errors.name = 'required';
  if (!isEmail(data.email)) errors.email = 'email';
  if (form.get('privacy') !== 'on') errors.privacy = 'required';
  if (Object.keys(errors).length) return { status: 'error', errors };
  return { status: 'success' };
}
