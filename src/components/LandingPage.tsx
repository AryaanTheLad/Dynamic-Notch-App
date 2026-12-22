import type { ReactNode } from 'react';
import SEO from './SEO';
import FaqSection from './FaqSection';
import LandingCta from './LandingCta';
import { H1 } from './prose';
import { useEntrance } from '../hooks/useEntrance';
import { pageMeta } from '../data/pageMeta.js';
import { SITE_URL } from '../data/product.js';

interface LandingPageProps {
  route: string;
  heading: string;
  ctaTitle?: string;
  children: ReactNode;
}

const dateLabel = (iso: string) =>
  new Date(`${iso}T12:00:00Z`).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });

/** The frame every guide and comparison page shares: who wrote it, when, questions, buy. */
export default function LandingPage({ route, heading, ctaTitle, children }: LandingPageProps) {
  const entrance = useEntrance();
  const { title, description, updated } = pageMeta(route);

  return (
    <div className="mx-auto max-w-4xl px-5 pb-12 pt-32 md:px-6">
      <SEO title={title} description={description} type="article" url={`${SITE_URL}${route}`} />
      <article {...entrance({ duration: 0.6 })}>
        <header className="mb-10">
          <h1 className={H1}>{heading}</h1>
          <p className="text-sm text-[var(--color-text-secondary)]">
            By Aryaan, who makes Dynamic Notch. Updated <time dateTime={updated}>{dateLabel(updated)}</time>
          </p>
        </header>
        {children}
        <FaqSection route={route} />
        <LandingCta page={route.slice(1)} title={ctaTitle} />
      </article>
    </div>
  );
}
