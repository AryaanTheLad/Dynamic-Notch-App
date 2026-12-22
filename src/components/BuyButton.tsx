import type { ReactNode } from 'react';
import { CHECKOUT_URL, PRICE } from '../data/product.js';
import { trackCheckout, type CtaPlacement } from '../lib/analytics';

type BuyButtonProps = {
  placement: CtaPlacement;
  /** Route without the leading slash, for the pages that report which one sold. */
  page?: string;
  size?: 'sm' | 'md' | 'lg';
  children?: ReactNode;
  className?: string;
};

const SIZES = {
  sm: 'h-9 px-4 text-sm',
  md: 'h-12 px-7 text-base',
  lg: 'h-14 px-9 text-lg',
};

/** The only purchase button on the site: one label, one colour, one destination. */
export default function BuyButton({ placement, page, size = 'md', children, className = '' }: BuyButtonProps) {
  return (
    <a
      href={CHECKOUT_URL}
      target="_blank"
      rel="noopener noreferrer"
      onClick={(event) => trackCheckout(placement, page ? { page } : {}, event)}
      className={`buy ${SIZES[size]} ${className}`}
    >
      {children ?? `Buy for ${PRICE.display}`}
    </a>
  );
}
