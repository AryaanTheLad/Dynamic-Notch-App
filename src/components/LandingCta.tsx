import { Link } from 'react-router-dom';
import BuyButton from './BuyButton';
import { LINK } from './prose';
import { FEATURES, PRICE, REFUND_SHORT, REQUIREMENTS } from '../data/product.js';

interface LandingCtaProps {
  /** Route without the leading slash, reported as `page` on checkout_start. */
  page: string;
  title?: string;
}

/** The closing purchase block for the pages people reach from search. */
export default function LandingCta({ page, title = 'Put it on your own notch' }: LandingCtaProps) {
  return (
    <aside className="my-12 rounded-3xl bg-[var(--color-surface-raised)] p-7 md:p-9">
      <h2 className="text-2xl font-semibold tracking-[-0.02em]">{title}</h2>
      <p className="mb-6 mt-3 leading-relaxed text-[var(--color-text-secondary)]">
        Dynamic Notch has {FEATURES.length} features for {PRICE.display}, once. No subscription, and {REFUND_SHORT.toLowerCase()}.{' '}
        {REQUIREMENTS.minMacOSLabel} on Apple Silicon. The notch at the top of this page is a small working copy, and{' '}
        <Link to="/#film" className={LINK}>the 56 second film</Link> shows the real one.
      </p>
      <BuyButton placement="landing" page={page} />
    </aside>
  );
}
