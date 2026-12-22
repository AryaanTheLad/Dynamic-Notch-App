import { Link } from 'react-router-dom';
import AppEntry from '../../components/AppEntry';
import ComparisonTable from '../../components/ComparisonTable';
import LandingPage from '../../components/LandingPage';
import { H2, P, UL, LEAD, LINK } from '../../components/prose';
import { competitor } from '../../data/competitors.js';
import { PRICE, REFUND_DAYS } from '../../data/product.js';

const OURS = competitor('dynamic-notch');
const DROPPY = competitor('droppy');

/** Read in Droppy's own handbook on 23 December 2026. Sources: docs/research-2026-12.md. */
const ROWS: [string, string, string][] = [
  ['Price', `${OURS.price} once`, `${DROPPY.price} once, for two Macs`],
  ['Free trial', 'No', '3 days, everything included'],
  ['Refund', `Within ${REFUND_DAYS} days`, 'Within 14 days'],
  ['Works on', `${OURS.minMacOS}, Apple Silicon`, `${DROPPY.minMacOS}, Apple Silicon and Intel`],
  ['Macs without a notch', 'Not made for them', 'Yes, as a floating pill'],
  ['Extra features', 'Sixteen, all built in', 'More than 55 free add-ons you pick from a store'],
  ['Music', 'Spotify and Apple Music', 'Those two, YouTube Music and browser players'],
  ['Clipboard history', 'Last 30 items, cleared when you quit', 'Longer history, kept until you clear it'],
  ['Phone app', 'No', 'iPhone and Android'],
  ['Notarized by Apple', 'Yes', 'Yes'],
];

const CELL = 'px-4 py-3.5 align-top text-[var(--color-text-secondary)]';

export default function DroppyAlternative() {
  return (
    <LandingPage route="/alternatives/droppy" heading="Droppy alternatives for Mac" ctaTitle={`The simpler one is ${PRICE.display}, once`}>
      <p className={LEAD}>
        If Droppy feels like more app than you need, <Link to="/" className={LINK}>Dynamic Notch</Link> covers the everyday
        jobs, music with lyrics, files, clipboard, calendar, notes and a timer, for {PRICE.display} once instead of{' '}
        {DROPPY.price}. If you want a phone app or dozens of add-ons, stay with Droppy.
      </p>
      <p className={P}>
        I make Dynamic Notch, so read this knowing that. The Droppy facts here come from its own website and handbook, read
        on 23 December 2026.
      </p>

      <h2 className={H2}>Dynamic Notch and Droppy, side by side</h2>
      <div className="my-8 overflow-x-auto rounded-2xl bg-[var(--color-surface)]">
        <table className="w-full min-w-[36rem] border-collapse text-left text-[15px]">
          <caption className="sr-only">Dynamic Notch compared with Droppy</caption>
          <thead>
            <tr>
              <td className="px-4 py-3" />
              <th scope="col" className="px-4 py-3 font-semibold">Dynamic Notch</th>
              <th scope="col" className="px-4 py-3 font-semibold">
                <a href={DROPPY.url} target="_blank" rel="noopener" className="underline decoration-white/30 underline-offset-4 hover:decoration-white">Droppy</a>
              </th>
            </tr>
          </thead>
          <tbody>
            {ROWS.map(([label, ours, theirs]) => (
              <tr key={label} className="border-t border-white/10">
                <th scope="row" className="w-[26%] px-4 py-3.5 align-top font-medium">{label}</th>
                <td className="px-4 py-3.5 align-top">{ours}</td>
                <td className={CELL}>{theirs}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h2 className={H2}>Reasons to pick Dynamic Notch instead</h2>
      <ul className={UL}>
        <li><strong className="text-white">There is less to set up.</strong> Everything is already inside. You do not choose add-ons from a store first.</li>
        <li><strong className="text-white">It costs $4 less.</strong> {PRICE.display} once, with every update. No subscription and no account.</li>
        <li><strong className="text-white">Your clipboard leaves no trail.</strong> The last 30 things you copied stay in memory and are gone when you quit. Droppy can do this too, as a setting.</li>
        <li><strong className="text-white">The everyday parts are there.</strong> The file tray has buttons to convert pictures and PDFs, compress, share and AirDrop. Notes sync both ways with Apple Notes. The calendar shows events and reminders from every account on your Mac.</li>
        <li>
          <strong className="text-white">The music side is covered.</strong> You get{' '}
          <Link to="/mac-lyrics-app" className={LINK}>synced lyrics</Link> in the notch and a{' '}
          <Link to="/mac-lock-screen-music-player" className={LINK}>player on the lock screen</Link>, for Spotify and Apple Music.
        </li>
      </ul>

      <h2 className={H2}>Stay with Droppy if</h2>
      <ul className={UL}>
        <li>You want your files and clipboard on your iPhone or Android phone too. Dynamic Notch has no phone app.</li>
        <li>You share files with links, or watch AI coding agents work. Dynamic Notch does neither.</li>
        <li>Your music plays in a browser or in YouTube Music.</li>
        <li>You use an Intel Mac, an iMac or a Mac mini.</li>
        <li>You want to try before you pay, or need one licence for two Macs.</li>
        <li>You already bought it and it works. Do not pay twice.</li>
      </ul>

      <h2 className={H2}>Other Droppy alternatives</h2>
      <AppEntry id="alcove" />
      <AppEntry id="notchnook" />
      <AppEntry id="boring-notch" />
      <AppEntry id="atoll" />

      <h2 className={H2}>All of them in one table</h2>
      <ComparisonTable />
      <p className={P}>
        For more on each one, read <Link to="/best-mac-notch-apps" className={LINK}>the best Mac notch apps compared</Link>.
      </p>
    </LandingPage>
  );
}
