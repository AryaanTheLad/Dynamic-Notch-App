import { Check, Play } from 'lucide-react';
import BuyButton from '../BuyButton';
import { REFUND_SHORT, REQUIREMENTS } from '../../data/product.js';

const PROMISES = ['One payment, no subscription', 'Every update free', REFUND_SHORT, 'Checked and notarized by Apple'];

/**
 * The first screen is a Mac at dusk with the notch already open (see notch/Notch.tsx).
 * The horizon is pinned to the foot of that panel, so the words land on the dark hills.
 */
export default function Hero() {
  return (
    <section className="relative isolate px-5 pb-10 pt-[318px] text-center md:pb-12 md:pt-[316px]">
      <div className="dusk" aria-hidden="true">
        <picture>
          {/* A soft picture, so phones get the 9 KB one whatever their pixel density. */}
          <source media="(max-width: 767px)" srcSet="/dusk-1280.webp" />
          <img src="/dusk-2560.webp" width={2560} height={1600} alt="" fetchPriority="high" />
        </picture>
      </div>

      <p className="text-[15px] font-medium text-white/90 [text-shadow:0_1px_12px_rgb(40_10_50/0.7)]">
        That notch works. Have a go.
      </p>
      <h1 className="mx-auto mt-4 max-w-[15ch] text-[2.65rem] font-semibold leading-[1.02] tracking-[-0.045em] sm:text-6xl md:max-w-4xl md:text-[4.75rem]">
        A Dynamic Island for the MacBook you already own
      </h1>
      <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-white/85 md:text-xl">
        Skip a song, park a file, join a call or find what you copied. It all opens from the notch, so you never leave what you’re doing.
      </p>
      <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
        <BuyButton placement="hero" size="lg" />
        <a href="#film" className="quiet h-14 px-7 text-lg">
          <Play className="h-4 w-4 fill-current" aria-hidden="true" />
          Watch the film
        </a>
      </div>
      <ul className="mx-auto mt-6 flex max-w-xs flex-col items-start gap-x-7 gap-y-1.5 text-[15px] text-white/90 max-sm:w-fit sm:max-w-none sm:flex-row sm:flex-wrap sm:justify-center">
        {PROMISES.map((promise) => (
          <li key={promise} className="flex items-center gap-2">
            <Check className="h-4 w-4 shrink-0 text-[var(--color-sun)]" aria-hidden="true" />
            {promise}
          </li>
        ))}
      </ul>
      <p className="mt-3 text-sm text-white/75">
        Needs {REQUIREMENTS.minMacOSLabel}, {REQUIREMENTS.architecture}
      </p>
    </section>
  );
}
