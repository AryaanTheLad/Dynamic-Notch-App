import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import BuyButton from './BuyButton';
import HomeLink from './HomeLink';
import Notch from './notch/Notch';
import { PRICE } from '../data/product.js';

const LINKS = [
  { to: '/#features', label: 'Features' },
  { to: '/#new', label: 'What’s new' },
  { to: '/#pricing', label: 'Price' },
];

const link = 'rounded-md px-2.5 py-2 text-[13px] font-medium text-white/80 transition-colors hover:bg-white/15 hover:text-white';

/** The Mac menu bar: name and menus on the left, the notch in the middle, Buy on the right. */
export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className="menubar fixed inset-x-0 top-0 z-50" data-solid={scrolled || undefined}>
      <div className="flex h-12 items-center justify-between px-3 sm:px-4">
        <nav aria-label="Main" className="flex items-center">
          <HomeLink className="mr-1 flex items-center gap-2 rounded-md py-2 pr-2 text-[13px] font-semibold">
            <img src="/logo-48.webp" alt="" width="24" height="24" className="h-6 w-6" />
            <span className="sr-only min-[1100px]:not-sr-only">Dynamic Notch</span>
          </HomeLink>
          <span className="menus hidden md:flex">
            {LINKS.map(({ to, label }) => (
              <Link key={to} to={to} className={link}>{label}</Link>
            ))}
          </span>
        </nav>
        <div className="flex items-center gap-1">
          <Link to="/#faq" className={`${link} asides hidden md:block`}>FAQ</Link>
          <Link to="/blog" className={`${link} asides hidden md:block`}>Guides</Link>
          <BuyButton placement="navbar" size="sm" className="menubar-buy ml-1">
            Buy<span className="hidden min-[860px]:inline">&nbsp;for {PRICE.display}</span>
          </BuyButton>
        </div>
      </div>
      <div className="absolute left-1/2 top-0 -translate-x-1/2">
        <Notch />
      </div>
    </header>
  );
}
