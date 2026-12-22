import { Link } from 'react-router-dom';
import LandingPage from '../components/LandingPage';
import { H2, P, UL, LEAD, LINK } from '../components/prose';
import { FEATURES, PRICE, REFUND_DAYS } from '../data/product.js';

export default function MacNotchApp() {
  return (
    <LandingPage route="/mac-notch-app" heading="Mac notch apps, explained">
      <p className={LEAD}>
        A Mac notch app makes the black camera notch on a MacBook useful. Move the pointer to it and it opens into a small
        panel, with things like music, files, a timer or your next meeting. When you leave, it closes and is just a notch
        again.
      </p>

      <h2 className={H2}>What can one do?</h2>
      <p className={P}>
        It depends on the app. Some do one job. <Link to="/" className={LINK}>Dynamic Notch</Link> does{' '}
        {FEATURES.length}, for {PRICE.display} once, and you can switch off the ones you do not want:
      </p>
      <ul className={UL}>
        {FEATURES.slice(0, 8).map((feature) => (
          <li key={feature.title}><strong className="text-white">{feature.title}.</strong> {feature.summary}</li>
        ))}
      </ul>
      <p className={P}>
        The other eight are {FEATURES.slice(8).map((f) => f.title.toLowerCase()).join(', ')}. You can{' '}
        <Link to="/#features" className={LINK}>see each one here</Link>.
      </p>

      <h2 className={H2}>Which MacBooks have a notch?</h2>
      <ul className={UL}>
        <li><strong className="text-white">MacBook Pro 14 and 16 inch</strong>, from 2021</li>
        <li><strong className="text-white">MacBook Air 13 inch</strong>, from 2022, with M2 or later</li>
        <li><strong className="text-white">MacBook Air 15 inch</strong>, from 2023</li>
      </ul>
      <p className={P}>
        The M1 MacBook Air, the 13 inch MacBook Pro and the MacBook Neo do not have one. The newest MacBook Pro, with the
        PROLED display, has <Link to="/dynamic-island-for-mac" className={LINK}>Apple’s own Dynamic Island</Link>.
      </p>

      <h2 className={H2}>The problem you may not know you have</h2>
      <p className={P}>
        Menu bar icons fill up from the right. When they reach the notch there is no room left, and the extra ones vanish
        without a word. The more little apps you run, the sooner it happens.
      </p>
      <p className={P}>
        A notch app helps if it replaces some of those little apps. If it only adds one more icon, it makes things worse.{' '}
        <Link to="/blog/menu-bar-icons-hidden-behind-notch" className={LINK}>Here is how to get missing icons back</Link>, mostly for free.
      </p>

      <h2 className={H2}>Four checks before you install one</h2>
      <ul className={UL}>
        <li><strong className="text-white">Is it notarized?</strong> That means Apple scanned it and knows who made it. If not, macOS shows a warning.</li>
        <li><strong className="text-white">Is it native?</strong> It runs all day, so it should be a real Mac app, not a hidden web browser.</li>
        <li><strong className="text-white">One payment or monthly?</strong> The ones we compared start between about $6 and $15, and one also has a monthly plan.</li>
        <li><strong className="text-white">Can you try it or get a refund?</strong> Many offer a trial. Ours has no trial, but you can get your money back within {REFUND_DAYS} days.</li>
      </ul>
      <p className={P}>
        We checked all of that for eight apps in <Link to="/best-mac-notch-apps" className={LINK}>the best Mac notch apps</Link>.
      </p>
    </LandingPage>
  );
}
