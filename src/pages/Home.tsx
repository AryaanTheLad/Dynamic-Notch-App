import SEO from '../components/SEO';
import MobileBar from '../components/MobileBar';
import MoreFromCreator from '../components/MoreFromCreator';
import { ApplesOwn, BeforeYouBuy } from '../components/home/Decide';
import Explorer from '../components/home/Explorer';
import Faq from '../components/home/Faq';
import Film from '../components/home/Film';
import Hero from '../components/home/Hero';
import Pricing from '../components/home/Pricing';
import Themes from '../components/home/Themes';
import WhatsNew from '../components/home/WhatsNew';
import { HOME_META } from '../data/product.js';

export default function Home() {
  return (
    <>
      <SEO title={HOME_META.title} description={HOME_META.description} />
      <Hero />
      <Film />
      <WhatsNew />
      <Explorer />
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
