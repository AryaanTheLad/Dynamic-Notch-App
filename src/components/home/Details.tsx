import { Check } from 'lucide-react';
import { featureDetails } from '../../data/product.js';

/** The smaller things one feature does, as a tick list. */
export default function Details({ of, className = '' }: { of: string; className?: string }) {
  return (
    <ul className={`gap-x-8 gap-y-2.5 text-left text-[15px] leading-snug text-white/85 ${className}`}>
      {featureDetails(of).map((detail) => (
        <li key={detail} className="flex gap-2.5">
          <Check className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-accent-soft)]" aria-hidden="true" />
          {detail}
        </li>
      ))}
    </ul>
  );
}
