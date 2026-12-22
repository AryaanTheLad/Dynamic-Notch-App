import { Link } from 'react-router-dom';
import LandingPage from '../components/LandingPage';
import { H2, P, UL, LEAD, LINK } from '../components/prose';
import { PRICE, REQUIREMENTS } from '../data/product.js';

const APPLE_NEWS = 'https://www.apple.com/newsroom/2026/10/apple-unveils-groundbreaking-macbook-pro-with-proled-xdr-display/';
const APPLE_LIVE = 'https://support.apple.com/en-us/120684';
const RELEASED = 'https://9to5mac.com/2026/12/14/apple-releases-macos-27-3-golden-gate-heres-everything-new/';

const Out = ({ href, children }: { href: string; children: string }) => (
  <a href={href} target="_blank" rel="noopener" className={LINK}>{children}</a>
);

export default function DynamicIslandForMac() {
  return (
    <LandingPage route="/dynamic-island-for-mac" heading="Dynamic Island for Mac" ctaTitle="Get one on the MacBook you have">
      <p className={LEAD}>
        One Mac has a real Dynamic Island from Apple: the 14 and 16 inch MacBook Pro with the PROLED display, on sale since
        November 2026. Every other MacBook with a notch needs an app. Some are free, and{' '}
        <Link to="/" className={LINK}>Dynamic Notch</Link> is {PRICE.display} once.
      </p>

      <h2 className={H2}>Which Mac has what</h2>
      <div className="my-8 overflow-x-auto rounded-2xl bg-[var(--color-surface)]">
        <table className="w-full min-w-[34rem] text-left text-[15px]">
          <thead>
            <tr>
              <th scope="col" className="px-4 py-3">Your Mac</th>
              <th scope="col" className="px-4 py-3">What Apple gives you</th>
              <th scope="col" className="px-4 py-3">What an app adds</th>
            </tr>
          </thead>
          <tbody className="text-[var(--color-text-secondary)] [&_td]:px-4 [&_td]:py-4 [&_td]:align-top [&_th]:px-4 [&_th]:py-4 [&_th]:align-top [&_th]:text-white [&_tr]:border-t [&_tr]:border-white/10">
            <tr>
              <th scope="row">MacBook Pro with PROLED display</th>
              <td>A Dynamic Island with Spotlight, Live Activities, Siri, calls and music</td>
              <td>Dynamic Notch has not been tested on it</td>
            </tr>
            <tr>
              <th scope="row">Other MacBooks with a notch, macOS 27.3</th>
              <td>Live Activities, in the menu bar</td>
              <td>A notch that opens, with files, notes, lyrics and more</td>
            </tr>
            <tr>
              <th scope="row">The same MacBooks on older macOS</th>
              <td>iPhone Live Activities from macOS 26. Nothing before that</td>
              <td>The same, from macOS 14.6</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p className={P}>
        Sources: <Out href={APPLE_NEWS}>Apple’s MacBook Pro announcement</Out>, <Out href={APPLE_LIVE}>Apple’s Live Activities page</Out>{' '}
        and <Out href={RELEASED}>9to5Mac on macOS 27.3</Out>.
      </p>

      <h2 className={H2}>Is macOS 27.3 enough on its own?</h2>
      <p className={P}>
        It might be. Live Activities show what an app is doing right now, like a timer or a delivery. If that is all you
        want, update macOS and save your money. On a MacBook with a notch, though, they sit in the menu bar. They do not
        turn the notch into a panel you can open.
      </p>
      <p className={P}>
        They are also not tools. You cannot drop files on one, search what you copied, or write a note there.
      </p>

      <h2 className={H2}>What you can do with an app</h2>
      <p className={P}>
        A Mac has a pointer, so its island can do more than the one on an iPhone. Push the pointer to the top of the
        screen and it stops there. No aiming.
      </p>
      <ul className={UL}>
        <li><strong className="text-white">Music.</strong> Controls, playlists and <Link to="/mac-lyrics-app" className={LINK}>synced lyrics</Link> for Spotify and Apple Music.</li>
        <li><strong className="text-white">Files.</strong> Drag them up to park them, switch app, drag them back out.</li>
        <li><strong className="text-white">Your next meeting.</strong> With a Join button for Zoom, Meet, Teams and others.</li>
        <li><strong className="text-white">Small tools.</strong> Timer, notes, clipboard history, weather, colour picker.</li>
      </ul>

      <h2 className={H2}>How to add one to your MacBook</h2>
      <ol className={UL.replace('list-disc', 'list-decimal')}>
        <li>Check the Apple menu, About This Mac. Dynamic Notch needs {REQUIREMENTS.minMacOSLabel} and {REQUIREMENTS.architecture}.</li>
        <li>Pick an app. <Link to="/best-mac-notch-apps" className={LINK}>We compared eight</Link>, and two of them are free.</li>
        <li>Drag it to Applications and open it.</li>
        <li>Move the pointer to the notch. It opens.</li>
      </ol>

      <h2 className={H2}>What if my Mac has no notch?</h2>
      <p className={P}>
        Dynamic Notch draws a small black pill at the top of the screen instead. The app is built for that, but it has not
        been tested on an external display, so please do not buy it only for a Mac mini or a Mac Studio.
      </p>
    </LandingPage>
  );
}
