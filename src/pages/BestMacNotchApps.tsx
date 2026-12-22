import { Link } from 'react-router-dom';
import AppEntry from '../components/AppEntry';
import ComparisonTable from '../components/ComparisonTable';
import LandingPage from '../components/LandingPage';
import { H2, H3, P, UL, LEAD, LINK } from '../components/prose';
import { OTHERS } from '../data/competitors.js';
import { PERFORMANCE, PRICE } from '../data/product.js';

export default function BestMacNotchApps() {
  return (
    <LandingPage route="/best-mac-notch-apps" heading="The best Mac notch apps in 2026">
      <p className={LEAD}>
        If you want free, start with Boring Notch, or Atoll for more features. If you want one low price for a lot of
        everyday tools, that is Dynamic Notch at {PRICE.display}. If you want the longest feature list, NotchNook. If you
        want the one that feels most like an iPhone, Alcove.
      </p>
      <p className={P}>
        I make <Link to="/" className={LINK}>Dynamic Notch</Link>, so I am not neutral. To keep this fair, every price,
        trial and refund window below was read on the maker’s own page, and every app gets its best case, not its worst.
      </p>

      <h2 className={H2}>All eight side by side</h2>
      <ComparisonTable />

      <h2 className={H2}>Pick one in a minute</h2>
      <ul className={UL}>
        <li><strong className="text-white">I do not want to pay.</strong> Boring Notch or Atoll. Both are open source.</li>
        <li><strong className="text-white">I want to try before I pay.</strong> NotchNook, Alcove or Droppy. Dynamic Notch has no trial.</li>
        <li><strong className="text-white">I want fewer apps in my menu bar, cheaply.</strong> <Link to="/" className={LINK}>Dynamic Notch</Link>, sixteen features for {PRICE.display} once.</li>
        <li><strong className="text-white">I run AI coding agents all day.</strong> NotchNook. Dynamic Notch does nothing for them.</li>
        <li><strong className="text-white">I only hate the macOS volume display.</strong> MediaMate.</li>
        <li><strong className="text-white">I have an Intel MacBook.</strong> Boring Notch or NotchNook Classic.</li>
      </ul>

      <h2 className={H2}>Each app, honestly</h2>
      {OTHERS.map((app) => <AppEntry key={app.id} id={app.id} />)}
      <div>
        <h3 className={H3}>Dynamic Notch, <span className="font-normal text-white/60">{PRICE.display}</span></h3>
        <p className={P}>
          Mine. Version 5.0 has <Link to="/mac-lyrics-app" className={LINK}>synced lyrics</Link>, a{' '}
          <Link to="/mac-lock-screen-music-player" className={LINK}>lock screen player</Link>, a file tray that converts pictures and PDFs, clipboard
          history, notes, a timer, calendar editing, weather and a colour picker with contrast checks. It uses{' '}
          {PERFORMANCE.ram} of memory closed and is notarized by Apple.{' '}
          <strong className="text-white">The catch:</strong> no free trial, Apple Silicon only, not open source, and
          music means Spotify and Apple Music, not a browser tab.
        </p>
      </div>

      <p className={P}>
        Already using one of these? Here are the alternatives to{' '}
        <Link to="/alternatives/droppy" className={LINK}>Droppy</Link>,{' '}
        <Link to="/alternatives/notchnook" className={LINK}>NotchNook</Link> and{' '}
        <Link to="/alternatives/boring-notch" className={LINK}>Boring Notch</Link>.
      </p>

      <h2 className={H2}>Four things to check before you install any of them</h2>
      <ul className={UL}>
        <li><strong className="text-white">Is it notarized?</strong> That means Apple scanned it for malware and knows who published it. If it is not, macOS will warn you.</li>
        <li><strong className="text-white">Is it one payment?</strong> Most are. NotchNook also sells a monthly plan.</li>
        <li><strong className="text-white">Can you get your money back?</strong> The refund column above is there for a reason.</li>
        <li><strong className="text-white">Does it run on your macOS?</strong> Alcove needs macOS 15. Dynamic Notch works from 14.6.</li>
      </ul>

      <h2 className={H2}>Do you need one at all?</h2>
      <p className={P}>
        Maybe not. The new MacBook Pro with the PROLED display has Apple’s own Dynamic Island, and macOS 27.3 shows Live
        Activities in the menu bar of other Macs. <Link to="/dynamic-island-for-mac" className={LINK}>Here is what Apple’s version does and does not do</Link>.
        If you just want the notch out of sight, <Link to="/blog/how-to-hide-macbook-notch" className={LINK}>there are five ways to hide it</Link>.
      </p>
    </LandingPage>
  );
}
