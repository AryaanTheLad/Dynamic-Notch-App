import BuyButton from '../BuyButton';
import { FEATURES, FIRST_LAUNCH_STEPS, PRICE, REFUND_POLICY, REQUIREMENTS, SPECS } from '../../data/product.js';

export default function Pricing() {
  return (
    <section id="pricing" className="px-5 py-16 md:px-6 md:py-24">
      <div className="mx-auto max-w-5xl">
        <div className="relative isolate overflow-hidden rounded-[32px] px-6 py-16 text-center md:py-24">
          <img src="/dusk-1280.webp" srcSet="/dusk-1280.webp 1280w, /dusk-2560.webp 2560w" sizes="(max-width: 1024px) 100vw, 1024px" alt="" loading="lazy" width={1280} height={800} className="absolute inset-0 -z-10 h-full w-full object-cover object-[50%_100%]" />
          <span className="absolute inset-0 -z-10 bg-[#1d1440]/45" aria-hidden="true" />
          <h2 className="text-[5rem] font-semibold leading-none tracking-[-0.06em] md:text-[8.5rem]">{PRICE.display}</h2>
          <p className="mt-4 text-2xl font-semibold tracking-[-0.02em] md:text-3xl">Once. Then it is yours.</p>
          <p className="mx-auto mt-5 max-w-md text-lg leading-relaxed text-white/85">
            All {FEATURES.length} features and every update. No subscription, no account, no bigger plan to be sold later.
          </p>
          <BuyButton placement="pricing" size="lg" className="mt-9">Buy Dynamic Notch</BuyButton>
          <p className="mx-auto mt-6 max-w-md text-sm leading-relaxed text-white/80">
            {REFUND_POLICY} You can pay more if you want to. It unlocks nothing, it just helps.
          </p>
        </div>

        <div className="mt-20 grid gap-14 md:mt-28 md:grid-cols-[1fr_1.35fr] md:gap-20">
          <div>
            <h2 className="text-3xl font-semibold tracking-[-0.03em]">Set up in a minute</h2>
            <ol className="mt-7 space-y-6">
              {FIRST_LAUNCH_STEPS.map((step, index) => (
                <li key={step} className="flex gap-4 text-lg leading-snug">
                  <span className="w-5 shrink-0 font-semibold tabular-nums text-[var(--color-accent-soft)]">{index + 1}</span>
                  <span className="text-white/85">{step}</span>
                </li>
              ))}
            </ol>
            <p className="mt-7 leading-relaxed text-[var(--color-text-secondary)]">
              Apple has checked and notarized it, so there is no security warning to click past. The download is{' '}
              {REQUIREMENTS.downloadSize}.
            </p>
          </div>
          <div id="specs">
            <h2 className="text-3xl font-semibold tracking-[-0.03em]">The details</h2>
            <table className="mt-5 w-full border-collapse text-left text-[15px]">
              <caption className="sr-only">Dynamic Notch technical specifications</caption>
              <tbody>
                {SPECS.map((spec) => (
                  <tr key={spec.label} className="border-t border-white/10 first:border-0">
                    <th scope="row" className="w-[36%] py-3 pr-4 align-top font-medium">{spec.label}</th>
                    <td className="py-3 text-[var(--color-text-secondary)]">{spec.value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
