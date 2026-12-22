import { Check, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import SectionHeading from '../SectionHeading';
import { LIMITS, PERFORMANCE } from '../../data/product.js';

/** Buyers in this niche now ask one question first, so it gets a straight answer. */
export function ApplesOwn() {
  return (
    <section className="px-4 py-16 md:px-6 md:py-24">
      <div className="mx-auto max-w-6xl rounded-[32px] bg-[#DCD6FF] px-6 py-12 text-[#1B1338] md:px-14 md:py-16">
        <h2 className="text-[2.1rem] font-semibold leading-[1.06] tracking-[-0.035em] md:text-[3.25rem]">Doesn’t Apple do this now?</h2>
        <div className="mt-9 grid gap-8 text-lg leading-relaxed text-[#1B1338]/85 md:grid-cols-3 md:gap-12">
          <p>
            <strong className="mb-1.5 block text-xl font-semibold text-[#1B1338]">On one Mac, yes</strong>
            The MacBook Pro with the PROLED display, new in November 2026, has its own Dynamic Island.
          </p>
          <p>
            <strong className="mb-1.5 block text-xl font-semibold text-[#1B1338]">On the rest, a little</strong>
            macOS 27.3 shows Live Activities in the menu bar. Your notch does not become a panel you can open.
          </p>
          <p>
            <strong className="mb-1.5 block text-xl font-semibold text-[#1B1338]">This one is for yours</strong>
            Any Apple Silicon MacBook with a notch, from macOS 14.6, with files, notes and clipboard too.
          </p>
        </div>
        <p className="mt-9">
          <Link to="/dynamic-island-for-mac" className="font-medium underline decoration-[#1B1338]/40 underline-offset-4 hover:decoration-[#1B1338]">
            Which Macs have what, with sources
          </Link>
        </p>
      </div>
    </section>
  );
}

const GOOD_FIT = [
  'Your MacBook has a notch and an Apple chip',
  'You use Spotify or Apple Music',
  'You move files, copy things and join calls all day',
  'You would rather pay once than every month',
];

export function BeforeYouBuy() {
  return (
    <section className="px-5 py-16 md:px-6 md:py-24">
      <div className="mx-auto max-w-5xl">
        <SectionHeading title="Read this before you buy">
          One person makes this app. It is better to lose a sale than to surprise you.
        </SectionHeading>
        <div className="mt-12 grid gap-5 md:grid-cols-2">
          <div className="rounded-3xl bg-[var(--color-surface)] p-7 md:p-9">
            <h3 className="text-xl font-semibold">You will like it if</h3>
            <ul className="mt-5 space-y-4">
              {GOOD_FIT.map((item) => (
                <li key={item} className="flex gap-3 text-white/85">
                  <Check className="mt-0.5 h-5 w-5 shrink-0 text-emerald-300" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
            <h3 className="mt-9 text-xl font-semibold">How heavy is it?</h3>
            <dl className="mt-4 grid grid-cols-3 gap-4">
              {[
                [PERFORMANCE.ram, 'memory, closed'],
                [PERFORMANCE.ramOpen, 'memory, open with music'],
                [PERFORMANCE.idleCpu, 'processor, resting'],
              ].map(([value, label]) => (
                <div key={label} className="flex flex-col-reverse justify-end">
                  <dt className="mt-1 text-sm leading-snug text-[var(--color-text-secondary)]">{label}</dt>
                  <dd className="text-2xl font-semibold tracking-tight">{value}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-4 text-sm text-white/60">{PERFORMANCE.measuredOn}</p>
          </div>
          <div className="rounded-3xl bg-[var(--color-surface)] p-7 md:p-9">
            <h3 className="text-xl font-semibold">What it does not do</h3>
            <ul className="mt-5 space-y-4">
              {LIMITS.map((item) => (
                <li key={item} className="flex gap-3 text-white/85">
                  <X className="mt-0.5 h-5 w-5 shrink-0 text-[#FF9E9E]" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
