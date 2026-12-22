import { ArrowUpRight } from 'lucide-react';
import { trackSisterApp } from '../lib/analytics';

/** Cross-promotion for the creator's other Mac app. */
export default function MoreFromCreator() {
  return (
    <section className="px-5 pb-16 pt-4 md:px-6">
      <a
        href="https://www.wetype.tech"
        target="_blank"
        rel="noopener"
        onClick={() => trackSisterApp('wetype')}
        className="group mx-auto flex max-w-3xl items-center gap-5 rounded-3xl bg-[var(--color-surface)] p-5 transition-colors hover:bg-[var(--color-surface-raised)] md:p-6"
      >
        <img src="/wetype-icon.svg" alt="" width={56} height={56} loading="lazy" className="h-14 w-14 shrink-0 rounded-2xl" />
        <span className="flex-1">
          <span className="block font-semibold">Also by Aryaan: WeType</span>
          <span className="mt-1 block text-[15px] leading-snug text-[var(--color-text-secondary)]">
            Finishes your sentences in any Mac app, with a model that runs on your Mac.
          </span>
        </span>
        <ArrowUpRight className="h-5 w-5 shrink-0 text-white/60 group-hover:text-white" aria-hidden="true" />
      </a>
    </section>
  );
}
