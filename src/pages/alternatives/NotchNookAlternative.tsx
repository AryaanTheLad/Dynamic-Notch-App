import { Link } from 'react-router-dom';
import AppEntry from '../../components/AppEntry';
import ComparisonTable from '../../components/ComparisonTable';
import LandingPage from '../../components/LandingPage';
import { H2, P, UL, LEAD, LINK } from '../../components/prose';
import { PRICE } from '../../data/product.js';

export default function NotchNookAlternative() {
  return (
    <LandingPage route="/alternatives/notchnook" heading="NotchNook alternatives" ctaTitle={`Sixteen features, ${PRICE.display}, once`}>
      <p className={LEAD}>
        The best free NotchNook alternatives are Boring Notch and Atoll. The lowest one-time price we found among the paid
        apps we compared is <Link to="/" className={LINK}>Dynamic Notch</Link> at {PRICE.display}. Alcove, at $12.99, is the
        one to try if you care most about how it moves.
      </p>
      <p className={P}>I make Dynamic Notch, so read this knowing that. NotchNook is a good app and there are real reasons to stay with it.</p>

      <h2 className={H2}>All of them side by side</h2>
      <ComparisonTable />

      <h2 className={H2}>Why people look around</h2>
      <p className={P}>
        Usually it is the price. NotchNook Pro is $15 while its sale lasts, until 31 December 2026, or $3 a month. A
        smaller Classic version is $10. None of the apps below has a monthly plan.
      </p>
      <AppEntry id="boring-notch" />
      <AppEntry id="atoll" />
      <AppEntry id="alcove" />
      <AppEntry id="droppy" />

      <h2 className={H2}>What you get and lose with Dynamic Notch</h2>
      <ul className={UL}>
        <li><strong className="text-white">You keep:</strong> music with lyrics, a file tray, calendar, clipboard history and the glass look.</li>
        <li><strong className="text-white">You gain:</strong> about $9 against the sale price. It is {PRICE.display} once.</li>
        <li><strong className="text-white">You lose:</strong> the 48 hour trial, the teleprompter and everything for AI agents. Dynamic Notch has a converter too, but only for pictures and PDFs.</li>
      </ul>

      <h2 className={H2}>Stay with NotchNook if</h2>
      <ul className={UL}>
        <li>You use its AI agent tools, teleprompter, or its file converter for more than pictures and PDFs.</li>
        <li>You have an Intel MacBook. NotchNook Classic runs on it, and Dynamic Notch does not support Intel.</li>
        <li>You already paid and it works. Do not pay twice.</li>
      </ul>
    </LandingPage>
  );
}
