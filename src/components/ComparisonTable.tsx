import { COMPARISON_CHECKED_LABEL, COMPETITORS } from '../data/competitors.js';

const HEAD = 'px-4 py-3 font-semibold';
const CELL = 'px-4 py-4 align-top text-[var(--color-text-secondary)]';

/**
 * The category as a real table. Only facts a reader can check on the maker's own page:
 * no forty-row tick matrix, because one wrong tick makes the whole page worthless.
 */
export default function ComparisonTable() {
  const notes = COMPETITORS.flatMap((app) => ('priceNote' in app && app.priceNote ? [{ name: app.name, note: app.priceNote }] : []));

  return (
    <figure className="my-10">
      <div className="overflow-x-auto rounded-2xl bg-[var(--color-surface)]">
        <table className="w-full min-w-[52rem] border-collapse text-left text-[15px]">
          <caption className="sr-only">Mac notch apps compared by price, trial, refund window, licence and macOS version</caption>
          <thead>
            <tr>
              {['App', 'Price', 'Trial', 'Refund', 'Open source', 'Needs', 'Best for'].map((label) => (
                <th key={label} scope="col" className={HEAD}>{label}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {COMPETITORS.map((app) => (
              <tr key={app.id} className={`border-t border-white/10 ${app.self ? 'bg-[var(--color-surface-raised)]' : ''}`}>
                <th scope="row" className="whitespace-nowrap px-4 py-4 align-top font-semibold">
                  {app.self ? app.name : (
                    <a href={app.url} target="_blank" rel="noopener" className="underline decoration-white/30 underline-offset-4 hover:decoration-white">{app.name}</a>
                  )}
                </th>
                <td className="px-4 py-4 align-top">{app.price}</td>
                <td className={CELL}>{app.trial}</td>
                <td className={CELL}>{app.refund}</td>
                <td className={CELL}>{app.openSource ? `Yes${'license' in app ? `, ${app.license}` : ''}` : 'No'}</td>
                <td className={CELL}>{app.minMacOS}</td>
                <td className={CELL}>{app.bestFor}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <figcaption className="mt-4 text-sm leading-relaxed text-[var(--color-text-secondary)]">
        Read on each maker’s own page on {COMPARISON_CHECKED_LABEL}. Prices change, so check before you pay.
        {notes.map(({ name, note }) => ` ${name}: ${note}`)}
      </figcaption>
    </figure>
  );
}
