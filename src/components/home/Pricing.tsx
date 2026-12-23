import { Check } from 'lucide-react';
import BuyButton from '../BuyButton';
import { FEATURES, FIRST_LAUNCH_STEPS, PRICE, REFUND_POLICY, REQUIREMENTS, SPECS } from '../../data/product.js';

const INCLUDED = [
  `All ${FEATURES.length} features, with nothing held back for a bigger plan`,
  'Music, lyrics and the lock screen player',
  'Files, calendar, notes, clipboard, timer, weather and more',
  'Every update free, the way 5.0 was for everyone on 4.0',
  'No subscription and no account to create',
];

export default function Pricing() {
  return (
    <section id="pricing" className="px-5 py-9 md:px-6 md:py-12">
      <div className="mx-auto max-w-5xl">
        <div className="relative isolate grid items-center gap-8 overflow-hidden rounded-[32px] px-6 py-10 md:grid-cols-2 md:gap-12 md:p-12">
          <img src="/dusk-1280.webp" srcSet="/dusk-1280.webp 1280w, /dusk-2560.webp 2560w" sizes="(max-width: 1024px) 100vw, 1024px" alt="" loading="lazy" width={1280} height={800} className="absolute inset-0 -z-10 h-full w-full object-cover object-[50%_100%]" />
          <span className="absolute inset-0 -z-10 bg-[#1d1440]/45" aria-hidden="true" />
          <div className="text-center md:text-left">
            <h2 className="text-[5rem] font-semibold leading-none tracking-[-0.06em] md:text-[7.5rem]">{PRICE.display}</h2>
            <p className="mt-3 text-2xl font-semibold tracking-[-0.02em] md:text-3xl">Once. Then it is yours.</p>
            <BuyButton placement="pricing" size="lg" className="mt-6">Buy Dynamic Notch</BuyButton>
            <p className="mt-4 text-sm leading-relaxed text-white/85">
              {REQUIREMENTS.minMacOSLabel}, {REQUIREMENTS.architecture}
            </p>
          </div>
          <div className="rounded-3xl bg-[#120B26]/70 p-6 md:p-7">
            <ul className="space-y-3">
              {INCLUDED.map((item) => (
                <li key={item} className="flex gap-3 leading-snug">
                  <Check className="mt-0.5 h-5 w-5 shrink-0 text-[var(--color-sun)]" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
            <p className="mt-5 border-t border-white/15 pt-4 text-sm leading-relaxed text-white/80">
              {REFUND_POLICY} You can pay more if you want to. It unlocks nothing, it just helps.
            </p>
          </div>
        </div>

        <div className="mt-4 rounded-3xl bg-[var(--color-surface)] p-6 md:p-8">
          <h2 className="text-2xl font-semibold tracking-[-0.03em]">Set up in a minute</h2>
          <ol className="mt-5 grid gap-5 md:grid-cols-3 md:gap-8">
            {FIRST_LAUNCH_STEPS.map((step, index) => (
              <li key={step} className="flex gap-3 leading-snug">
                <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-white/10 text-sm font-semibold tabular-nums">{index + 1}</span>
                <span className="pt-0.5 text-white/85">{step}</span>
              </li>
            ))}
          </ol>
          <p className="mt-5 text-[15px] leading-relaxed text-[var(--color-text-secondary)]">
            Apple has checked and notarized it, so there is no security warning to click past. The download is{' '}
            {REQUIREMENTS.downloadSize}.
          </p>
        </div>

        <details id="specs" className="group mt-4 rounded-3xl bg-[var(--color-surface)]">
          <summary className="flex cursor-pointer items-center justify-between rounded-3xl px-6 py-4 md:px-8">
            <h2 className="text-lg font-semibold">Specifications and permissions</h2>
            <span className="text-2xl font-light transition-transform group-open:rotate-45" aria-hidden="true">+</span>
          </summary>
          <table className="mx-6 mb-6 w-[calc(100%-3rem)] text-left text-[15px] leading-relaxed md:mx-8 md:w-[calc(100%-4rem)]">
            <tbody>
              {SPECS.map((spec) => (
                <tr key={spec.label} className="border-t border-white/10">
                  <th scope="row" className="w-[36%] py-3 pr-4 align-top font-medium">{spec.label}</th>
                  <td className="py-3 text-[var(--color-text-secondary)]">{spec.value}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </details>
      </div>
    </section>
  );
}
