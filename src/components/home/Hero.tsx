import { Play } from 'lucide-react';
import BuyButton from '../BuyButton';
import { REQUIREMENTS, REFUND_SHORT } from '../../data/product.js';

/**
 * The first screen is a Mac at dusk with the notch already open (see notch/Notch.tsx).
 * The horizon is pinned to the foot of that panel, so the words land on the dark hills.
 */
export default function Hero() {
  return (
    <section className="relative isolate px-5 pb-24 pt-[326px] text-center md:pb-32 md:pt-[330px]">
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
      <h1 className="mx-auto mt-5 max-w-[15ch] text-[2.65rem] font-semibold leading-[1.02] tracking-[-0.045em] sm:text-6xl md:max-w-4xl md:text-[4.75rem]">
        A Dynamic Island for the MacBook you already own
      </h1>
      <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-white/85 md:text-xl">
        Live lyrics, a file tray, your calendar, clipboard history and more, opening from the notch you never use.
      </p>
      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <BuyButton placement="hero" size="lg" />
        <a href="#film" className="quiet h-14 px-7 text-lg">
          <Play className="h-4 w-4 fill-current" aria-hidden="true" />
          Watch the film
        </a>
      </div>
      <p className="mt-5 text-sm text-white/75">
        Once. No subscription. {REFUND_SHORT}.
        <br />
        {REQUIREMENTS.minMacOSLabel}, {REQUIREMENTS.architecture}
      </p>
    </section>
  );
}
