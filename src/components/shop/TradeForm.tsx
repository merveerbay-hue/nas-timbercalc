'use client';

import { useActionState } from 'react';
import { submitTradeApplication, type FormState } from '@/app/actions';

const BUSINESS = [
  ['interior-designer', 'Interior designer'],
  ['retailer', 'Independent retailer'],
  ['concept-store', 'Concept store'],
  ['hotel', 'Hotel'],
  ['restaurant', 'Restaurant'],
  ['distributor', 'Design distributor'],
  ['hospitality-project', 'Hospitality project'],
  ['other', 'Other'],
];
const VOLUME = [
  ['unknown', 'Not yet known'],
  ['under-5k', 'Under €5,000 / year'],
  ['5k-25k', '€5,000 – €25,000 / year'],
  ['25k-100k', '€25,000 – €100,000 / year'],
  ['over-100k', 'Over €100,000 / year'],
];
const INTERESTS = ['GRAIN', 'NEST', 'FORAGE', 'FEAST', 'RITUAL', 'PURE', 'STUDIO', 'ROOTS — FOLD'];
const MESSAGES: Record<string, string> = { required: 'This field is required.', email: 'Please enter a valid email address.', url: 'Please enter a valid website address.' };

function Field({ name, label, error, type = 'text', required = false, autoComplete }: { name: string; label: string; error?: string; type?: string; required?: boolean; autoComplete?: string }) {
  return (
    <div>
      <label htmlFor={`t-${name}`} className="label text-muted">{label}{required && <span aria-hidden="true"> *</span>}</label>
      <input id={`t-${name}`} name={name} type={type} required={required} autoComplete={autoComplete} aria-invalid={error ? true : undefined} aria-describedby={error ? `t-${name}-err` : undefined} className="field" />
      {error && <p id={`t-${name}-err`} role="alert" className="mt-1 text-[13px] text-clay-ink">{MESSAGES[error] ?? error}</p>}
    </div>
  );
}

function Select({ name, label, options, error }: { name: string; label: string; options: string[][]; error?: string }) {
  return (
    <div>
      <label htmlFor={`t-${name}`} className="label text-muted">{label} <span aria-hidden="true">*</span></label>
      <select id={`t-${name}`} name={name} required defaultValue="" aria-invalid={error ? true : undefined} aria-describedby={error ? `t-${name}-err` : undefined} className="field cursor-pointer">
        <option value="" disabled>Select…</option>
        {options.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
      </select>
      {error && <p id={`t-${name}-err`} role="alert" className="mt-1 text-[13px] text-clay-ink">{MESSAGES[error]}</p>}
    </div>
  );
}

export function TradeForm() {
  const [state, action, pending] = useActionState<FormState, FormData>(submitTradeApplication, { status: 'idle' });
  const e = state.errors ?? {};
  if (state.status === 'success') {
    return (
      <div role="status" className="border border-espresso/15 bg-chalk p-10">
        <p className="serif text-h3">Thank you. Your application has been received.</p>
        <p className="mt-4 text-muted">Preview mode: applications are validated but not yet stored or sent. Once connected, our team will reply personally.</p>
      </div>
    );
  }
  return (
    <form action={action} noValidate className="space-y-10">
      <div aria-hidden="true" className="absolute left-[-9999px]"><label>Company website<input name="company_website" tabIndex={-1} autoComplete="off" /></label></div>
      <fieldset className="grid gap-8 sm:grid-cols-2">
        <legend className="label mb-6">Company</legend>
        <Field name="company" label="Company name" required error={e.company} autoComplete="organization" />
        <Field name="website" label="Website" error={e.website} type="url" autoComplete="url" />
        <Field name="country" label="Country" required error={e.country} autoComplete="country-name" />
        <Select name="businessType" label="Business type" options={BUSINESS} error={e.businessType} />
        <Select name="volume" label="Estimated purchasing volume" options={VOLUME} error={e.volume} />
      </fieldset>
      <fieldset>
        <legend className="label mb-4">Product interests</legend>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
          {INTERESTS.map((i) => (
            <label key={i} className="flex min-h-10 cursor-pointer items-center gap-3 text-ui"><input type="checkbox" name="interests" value={i} className="h-4 w-4 accent-espresso" />{i}</label>
          ))}
        </div>
      </fieldset>
      <fieldset className="grid gap-8 sm:grid-cols-2">
        <legend className="label mb-6">Contact</legend>
        <Field name="name" label="Full name" required error={e.name} autoComplete="name" />
        <Field name="email" label="Email" type="email" required error={e.email} autoComplete="email" />
        <Field name="phone" label="Phone" type="tel" autoComplete="tel" />
        <div className="sm:col-span-2">
          <label htmlFor="t-message" className="label text-muted">Tell us about your project</label>
          <textarea id="t-message" name="message" rows={4} maxLength={2000} className="field resize-y" />
        </div>
      </fieldset>
      <div className="space-y-3">
        <label className="flex cursor-pointer items-start gap-3 text-ui"><input type="checkbox" name="catalogue" className="mt-1 h-4 w-4 accent-espresso" />Please send me the trade catalogue when it is available.</label>
        <label className="flex cursor-pointer items-start gap-3 text-ui">
          <input type="checkbox" name="privacy" className="mt-1 h-4 w-4 accent-espresso" aria-invalid={e.privacy ? true : undefined} aria-describedby={e.privacy ? 't-privacy-err' : undefined} />
          I agree that CROW & GRAIN may use these details to respond to my application. *
        </label>
        {e.privacy && <p id="t-privacy-err" role="alert" className="text-[13px] text-clay-ink">{MESSAGES.required}</p>}
      </div>
      {state.message === 'rate' && <p role="alert" className="text-[13px] text-clay-ink">Too many attempts. Please try again in a minute.</p>}
      <button type="submit" disabled={pending} className="btn btn-solid">{pending ? 'Sending…' : 'Submit application'}</button>
    </form>
  );
}
