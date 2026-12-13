'use client';

import { createContext, useActionState, useContext, useTransition, type FormEvent, type ReactNode } from 'react';
import type { ActionState } from './actions';

const Pending = createContext(false);

export function Submit({ children, pendingText = 'Kaydediliyor…' }: { children: ReactNode; pendingText?: string }) {
  const pending = useContext(Pending);
  return (
    <button type="submit" disabled={pending} className="btn btn-solid">
      {pending ? pendingText : children}
    </button>
  );
}

/**
 * Form bound to a server action, with an inline status line. Submits through a
 * transition instead of the `action` prop so React does not reset the fields:
 * after a failed save the editor keeps what they typed.
 */
export function ActionForm({
  action,
  children,
  className = '',
}: {
  action: (prev: ActionState, form: FormData) => Promise<ActionState>;
  children: ReactNode;
  className?: string;
}) {
  const [state, run] = useActionState(action, null);
  const [pending, start] = useTransition();
  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    start(() => run(data));
  };
  return (
    <form onSubmit={onSubmit} className={className} aria-busy={pending}>
      <Pending.Provider value={pending}>{children}</Pending.Provider>
      <p role="status" aria-live="polite" className={`min-h-6 text-[15px] ${state?.ok ? 'text-espresso' : 'text-[#8c3b2b]'}`}>
        {state?.message}
      </p>
    </form>
  );
}
