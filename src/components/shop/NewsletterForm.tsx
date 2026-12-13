'use client';

import { useActionState, useId } from 'react';
import { subscribeNewsletter, type FormState } from '@/app/actions';
import { useI18n } from '@/components/layout/i18n-context';

export function NewsletterForm({ tone = 'light', source = 'newsletter' }: { tone?: 'light' | 'dark'; source?: 'newsletter' | 'waitlist' }) {
  const { dict } = useI18n();
  const id = useId();
  const [state, action, pending] = useActionState<FormState, FormData>(subscribeNewsletter, { status: 'idle' });
  const errEmail = state.errors?.email;
  const errConsent = state.errors?.consent;

  if (state.status === 'success') {
    return (
      <p role="status" className="serif text-h3">
        {dict.newsletter.success}
      </p>
    );
  }

  return (
    <form action={action} noValidate className="w-full">
      <input type="hidden" name="source" value={source} />
      <div aria-hidden="true" className="absolute left-[-9999px]">
        <label>Company website<input name="company_website" tabIndex={-1} autoComplete="off" /></label>
      </div>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end">
        <div className="flex-1">
          <label htmlFor={`${id}-email`} className={`label ${tone === 'dark' ? '' : 'opacity-70'}`}>{dict.common.email}</label>
          <input
            id={`${id}-email`}
            name="email"
            type="email"
            autoComplete="email"
            required
            aria-invalid={errEmail ? true : undefined}
            aria-describedby={errEmail ? `${id}-email-err` : undefined}
            className={`field ${tone === 'dark' ? 'border-linen/30' : ''}`}
          />
        </div>
        <button type="submit" disabled={pending} className={`btn ${tone === 'dark' ? 'btn-light' : 'btn-solid'}`}>
          {pending ? dict.common.sending : dict.common.joinList}
        </button>
      </div>
      {errEmail && <p id={`${id}-email-err`} role="alert" className="mt-2 text-[13px]">{dict.newsletter.errorEmail}</p>}
      <label className={`mt-5 flex cursor-pointer items-start gap-3 text-[13px] leading-snug ${tone === 'dark' ? '' : 'opacity-80'}`}>
        <input type="checkbox" name="consent" className="mt-0.5 h-4 w-4 shrink-0 accent-current" aria-invalid={errConsent ? true : undefined} aria-describedby={errConsent ? `${id}-c-err` : undefined} />
        <span>{dict.newsletter.consent}</span>
      </label>
      {errConsent && <p id={`${id}-c-err`} role="alert" className="mt-2 text-[13px]">{dict.newsletter.errorConsent}</p>}
      {state.message === 'rate' && <p role="alert" className="mt-2 text-[13px]">{dict.newsletter.errorGeneric}</p>}
      <p className={`mt-4 text-[12px] ${tone === 'dark' ? '' : 'opacity-80'}`}>{dict.newsletter.mockNote}</p>
    </form>
  );
}
