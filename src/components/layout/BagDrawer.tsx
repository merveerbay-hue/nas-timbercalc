'use client';

import { useEffect, useRef } from 'react';
import { Icon } from '@/components/ui/Icon';
import { BagContents } from './BagContents';
import { useI18n } from './i18n-context';
import { useStore } from './store';

export function BagDrawer() {
  const { dict } = useI18n();
  const { bagOpen, setBagOpen } = useStore();
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (bagOpen && !dialog.open) dialog.showModal();
    if (!bagOpen && dialog.open) dialog.close();
  }, [bagOpen]);

  return (
    <dialog
      ref={ref}
      aria-labelledby="bag-title"
      onClose={() => setBagOpen(false)}
      onClick={(e) => e.target === ref.current && setBagOpen(false)}
      className="ml-auto mr-0 h-dvh max-h-none w-full max-w-[28rem] bg-paper p-0 text-espresso"
    >
      <div className="flex h-full flex-col px-6 pb-6 sm:px-8">
        <div className="flex h-[var(--header-h)] shrink-0 items-center justify-between border-b border-espresso/10">
          <h2 id="bag-title" className="label">{dict.bag.title}</h2>
          <button type="button" className="-mr-2 flex h-11 w-11 items-center justify-center" aria-label={dict.nav.close} onClick={() => setBagOpen(false)}>
            <Icon name="close" size={22} />
          </button>
        </div>
        <div className="min-h-0 flex-1">
          <BagContents onNavigate={() => setBagOpen(false)} />
        </div>
      </div>
    </dialog>
  );
}
