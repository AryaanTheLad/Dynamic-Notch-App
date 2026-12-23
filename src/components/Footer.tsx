import type { ReactNode } from 'react';
import { Link, useLocation } from 'react-router-dom';
import Buddy from './Buddy';
import BuyButton from './BuyButton';
import HomeLink from './HomeLink';
import { COPYRIGHT_YEAR, PRICE, REFUND_POLICY, REQUIREMENTS, SOCIAL } from '../data/product.js';

const link = 'inline-flex min-h-11 items-center hover:text-white md:min-h-9';

/**
 * The guides are linked from every page. They are the way in from search, and a link in
 * the footer is what gets them crawled and passes the home page's weight on to them.
 */
const GROUPS: { title: string; links: [string, string][] }[] = [
  {
    title: 'Compare',
    links: [
      ['/best-mac-notch-apps', 'Best Mac notch apps'],
      ['/compare/boring-notch-vs-notchnook-vs-alcove', 'Boring Notch vs NotchNook vs Alcove'],
      ['/alternatives/notchnook', 'NotchNook alternatives'],
      ['/alternatives/boring-notch', 'Boring Notch alternatives'],
      ['/alternatives/droppy', 'Droppy alternatives'],
    ],
  },
  {
    title: 'Guides',
    links: [
      ['/dynamic-island-for-mac', 'Dynamic Island for Mac'],
      ['/mac-notch-app', 'What is a notch app?'],
      ['/mac-lyrics-app', 'Synced lyrics on a Mac'],
      ['/mac-lock-screen-music-player', 'Music on the lock screen'],
      ['/blog/menu-bar-icons-hidden-behind-notch', 'Icons hidden by the notch'],
      ['/blog/how-to-hide-macbook-notch', 'How to hide the notch'],
    ],
  },
  {
    title: 'Dynamic Notch',
    links: [
      ['/changelog', 'Changelog'],
      ['/blog', 'All guides'],
      ['/contact', 'Contact'],
      ['/privacy', 'Privacy'],
      ['/terms', 'Terms'],
      ['/refund', 'Refunds'],
    ],
  },
];

function Outside({ href, label, children }: { href: string; label: string; children: ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" aria-label={label} className={link}>
      {children}
    </a>
  );
}

export default function Footer() {
  const { pathname } = useLocation();

  return (
    <footer className="mt-10 bg-[#0A0714] px-5 pb-24 pt-16 md:px-6 md:pb-10 md:pt-24">
      <div className="mx-auto max-w-5xl">
        <div className="flex flex-col items-center text-center">
          <Buddy className="w-44" />
          <h2 className="mt-8 text-[2.1rem] font-semibold leading-[1.06] tracking-[-0.035em] md:text-[3.25rem]">
            Give your notch a job
          </h2>
          <BuyButton placement="footer" page={pathname.slice(1)} size="lg" className="mt-8" />
          <p className="mt-5 max-w-md text-sm leading-relaxed text-[var(--color-text-secondary)]">
            {PRICE.display} once. {REQUIREMENTS.minMacOSLabel}, {REQUIREMENTS.architecture}. {REFUND_POLICY}
          </p>
        </div>

        <div className="mt-20 grid gap-10 border-t border-white/10 pt-12 sm:grid-cols-3">
          {GROUPS.map((group) => (
            <nav key={group.title} aria-label={group.title}>
              <h2 className="mb-2 font-semibold">{group.title}</h2>
              <ul className="text-[15px] text-[var(--color-text-secondary)]">
                {group.links.map(([to, label]) => (
                  <li key={to}><Link to={to} className={link}>{label}</Link></li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div className="mt-10 flex flex-wrap items-center gap-x-6 text-sm text-[var(--color-text-secondary)]">
          <HomeLink className={`${link} font-semibold text-white`}>Dynamic Notch</HomeLink>
          <span>© {COPYRIGHT_YEAR}</span>
          <Outside href={SOCIAL.x} label="Dynamic Notch on X">X</Outside>
          <Outside href={SOCIAL.github} label="Aryaan on GitHub">GitHub</Outside>
          <span className="md:ml-auto">Not made by or connected to Apple.</span>
        </div>
      </div>
    </footer>
  );
}
