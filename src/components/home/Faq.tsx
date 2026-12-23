import { Link } from 'react-router-dom';
import SectionHeading from '../SectionHeading';
import { FAQS } from '../../data/product.js';
import { trackFaqOpened } from '../../lib/analytics';

const HALF = Math.ceil(FAQS.length / 2);

/**
 * Questions and answers live in src/data/product.js because scripts/prerender.js builds
 * the FAQPage schema from the same array, so the markup always matches the page.
 */
export default function Faq() {
  return (
    <section id="faq" className="px-5 py-9 md:px-6 md:py-12">
      <div className="mx-auto max-w-6xl">
        <SectionHeading title="Questions" />
        <div className="mt-8 grid items-start gap-x-12 lg:grid-cols-2">
          {[FAQS.slice(0, HALF), FAQS.slice(HALF)].map((column, side) => (
          <div key={side}>
          {column.map((faq) => (
            <details
              key={faq.question}
              onToggle={(event) => {
                if (event.currentTarget.open) trackFaqOpened(faq.question);
              }}
              className={`group border-t border-white/12 last:border-b ${side === 0 ? 'max-lg:last:border-b-0' : ''}`}
            >
              <summary className="flex cursor-pointer items-start justify-between gap-6 py-4">
                <h3 className="text-lg font-medium leading-snug">{faq.question}</h3>
                <span className="-mt-1 text-2xl font-light text-white/60 transition-transform group-open:rotate-45" aria-hidden="true">+</span>
              </summary>
              <p className="max-w-[62ch] pb-6 leading-relaxed text-[var(--color-text-secondary)]">{faq.answer}</p>
            </details>
          ))}
          </div>
          ))}
        </div>
        <p className="mt-8 text-center text-[var(--color-text-secondary)]">
          Something else?{' '}
          <Link to="/contact" className="text-white underline decoration-white/40 underline-offset-4 hover:decoration-white">
            Ask the person who made it
          </Link>
        </p>
      </div>
    </section>
  );
}
