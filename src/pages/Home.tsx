import SEO from '../components/SEO';
import MobileBar from '../components/MobileBar';
import MoreFromCreator from '../components/MoreFromCreator';
import Benefits from '../components/home/Benefits';
import { ApplesOwn, BeforeYouBuy } from '../components/home/Decide';
import Faq from '../components/home/Faq';
import Film from '../components/home/Film';
import Hero from '../components/home/Hero';
import Pricing from '../components/home/Pricing';
import Themes from '../components/home/Themes';
import Versions from '../components/home/Versions';
import { HOME_META } from '../data/product.js';

/**
 * In the order a buyer thinks: what is it, show me, what does it do for me, will it last,
 * does my Mac already do this, is it for me, what does it cost, what have I missed.
 */
export default function Home() {
  return (
    <>
      <SEO title={HOME_META.title} description={HOME_META.description} />
      <Hero />
      <Film />
      <Benefits />
      <Versions />
      <Themes />
      <ApplesOwn />
      <BeforeYouBuy />
      <Pricing />
      <Faq />
      <MoreFromCreator />
      <MobileBar />
    </>
  );
}
