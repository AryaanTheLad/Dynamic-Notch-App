import { Link } from 'react-router-dom';
import AppEntry from '../../components/AppEntry';
import ComparisonTable from '../../components/ComparisonTable';
import LandingPage from '../../components/LandingPage';
import { H2, P, UL, LEAD, LINK } from '../../components/prose';
import { PRICE } from '../../data/product.js';

export default function BoringNotchAlternative() {
  return (
    <LandingPage route="/alternatives/boring-notch" heading="Boring Notch alternatives">
      <p className={LEAD}>
        Boring Notch is free, open source and good. If it does what you need, keep it. If you want to stay free but have
        more in it, try Atoll. If you want clipboard history, notes, weather and an app that opens without a security
        warning, <Link to="/" className={LINK}>Dynamic Notch</Link> is {PRICE.display} once.
      </p>
      <p className={P}>I make Dynamic Notch, so here are the cases where paying makes sense, and the ones where it does not.</p>

      <h2 className={H2}>Two good reasons to switch</h2>
      <p className={P}>
        <strong className="text-white">The security warning.</strong> Boring Notch is not notarized by Apple. Its own
        instructions explain how to get past the warning macOS shows. Plenty of people are fine with that, because the
        source is public. If you are not, or if it is a work Mac, choose a notarized app.
      </p>
      <p className={P}>
        <strong className="text-white">You want more in it.</strong> When we checked, weather and lock screen widgets were
        still on its to-do list. Dynamic Notch has both, plus clipboard history, notes, a colour picker and a pinned task.
      </p>

      <h2 className={H2}>All of them side by side</h2>
      <ComparisonTable />

      <h2 className={H2}>The closest matches</h2>
      <AppEntry id="atoll" />
      <AppEntry id="alcove" />
      <AppEntry id="notchnook" />

      <h2 className={H2}>Stay with Boring Notch if</h2>
      <ul className={UL}>
        <li>You mostly want music controls. It does them well and costs nothing.</li>
        <li>You have an Intel MacBook.</li>
        <li>You want to read or change the source code.</li>
        <li>You would rather not pay. That is a perfectly good reason.</li>
      </ul>
    </LandingPage>
  );
}
