import { Link } from 'react-router-dom';
import LandingPage from '../../components/LandingPage';
import { H2, P, UL, LEAD, LINK } from '../../components/prose';
import { competitor, COMPARISON_CHECKED_LABEL } from '../../data/competitors.js';
import { PRICE } from '../../data/product.js';

const APPS = ['boring-notch', 'notchnook', 'alcove'].map((id) => competitor(id));

const ROWS: [string, string[]][] = [
  ['Price', APPS.map((app) => app.price)],
  ['Free trial', APPS.map((app) => app.trial)],
  ['Refund', APPS.map((app) => app.refund)],
  ['Needs', APPS.map((app) => app.minMacOS)],
  ['Chip', APPS.map((app) => app.architecture)],
  ['Open source', APPS.map((app) => (app.openSource ? 'Yes, GPL-3.0' : 'No'))],
  ['Best for', APPS.map((app) => app.bestFor)],
  ['The catch', APPS.map((app) => app.tradeoff)],
];

export default function BoringNotchVsNotchNookVsAlcove() {
  return (
    <LandingPage route="/compare/boring-notch-vs-notchnook-vs-alcove" heading="Boring Notch vs NotchNook vs Alcove" ctaTitle="Or the fourth option">
      <p className={LEAD}>
        Pick Boring Notch if you want free. Pick NotchNook if you want the most features. Pick Alcove if you want it to look
        and move like an iPhone. All three are good, and all three can be tried before you pay anything.
      </p>
      <p className={P}>
        I make a rival app, <Link to="/" className={LINK}>Dynamic Notch</Link>. It gets one short section at the end and
        nothing before that.
      </p>

      <h2 className={H2}>The facts</h2>
      <div className="my-8 overflow-x-auto rounded-2xl bg-[var(--color-surface)]">
        <table className="w-full min-w-[44rem] text-left text-[15px]">
          <thead>
            <tr>
              <td className="px-4 py-3" />
              {APPS.map((app) => (
                <th key={app.id} scope="col" className="px-4 py-3">
                  <a href={app.url} target="_blank" rel="noopener" className="underline decoration-white/30 underline-offset-4 hover:decoration-white">{app.name}</a>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {ROWS.map(([label, cells]) => (
              <tr key={label} className="border-t border-white/10">
                <th scope="row" className="whitespace-nowrap px-4 py-4 align-top">{label}</th>
                {cells.map((cell, i) => (
                  <td key={APPS[i].id} className="px-4 py-4 align-top text-[var(--color-text-secondary)]">{cell}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className={P}>
        Read on each maker’s own page on {COMPARISON_CHECKED_LABEL}. {competitor('notchnook').priceNote}
      </p>

      <h2 className={H2}>Boring Notch vs NotchNook</h2>
      <p className={P}>
        This is free against features. Boring Notch covers music, a file shelf and your calendar. NotchNook adds a
        clipboard, a teleprompter, a file converter and tools for AI agents. If you would not use those, the free one is
        the smart pick. The other difference is setup: Boring Notch is not notarized, so macOS warns you the first time.
      </p>

      <h2 className={H2}>NotchNook vs Alcove</h2>
      <p className={P}>
        This is tools against feel. NotchNook is a panel full of things to use. Alcove is about glancing: live activities,
        notifications and smooth movement. On price they are close. Alcove gives you longer to decide, with a 72 hour trial
        and a 14 day refund. It needs macOS 15.
      </p>

      <h2 className={H2}>Boring Notch vs Alcove</h2>
      <p className={P}>
        If you want music controls and a file shelf, Boring Notch does that for nothing. If you want notifications and an
        iPhone feel, and $12.99 is fine, try Alcove for three days and see.
      </p>

      <h2 className={H2}>Good to know</h2>
      <ul className={UL}>
        <li>Run only one notch app at a time. They all draw in the same place.</li>
        <li>Boring Notch has a more feature-rich cousin called Atoll, which is also free.</li>
        <li>Alcove says openly that it uses parts of macOS Apple does not document. So does Dynamic Notch. It means a macOS update can break a feature for a while.</li>
      </ul>

      <h2 className={H2}>And mine</h2>
      <p className={P}>
        Dynamic Notch sits between them: more everyday tools than Boring Notch, notarized, and {PRICE.display} once. It has
        no trial, no AI tools and no Intel support. <Link to="/best-mac-notch-apps" className={LINK}>See all eight apps compared</Link>.
      </p>
    </LandingPage>
  );
}
