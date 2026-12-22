import { useState } from 'react';
import SectionHeading from '../SectionHeading';
import { setNotch } from '../../lib/notch';

/** Names and colours from the app. The two album themes borrow the sample cover's red. */
const THEMES = [
  { name: 'Glass', tint: '#C7E6FF', wash: 'rgba(158,204,255,.10)' },
  { name: 'Signature', tint: '#FFB054', wash: 'transparent' },
  { name: 'Monochrome', tint: '#FFFFFF', wash: 'transparent' },
  { name: 'Midnight', tint: '#8CBAFF', wash: 'rgba(51,92,173,.28)' },
  { name: 'Solar', tint: '#FF9E4D', wash: 'rgba(255,168,77,.16)' },
  { name: 'Album Art', tint: '#F0776B', wash: 'transparent' },
  { name: 'Album Glass', tint: '#F0776B', wash: 'rgba(240,119,107,.16)' },
];

export default function Themes() {
  const [picked, setPicked] = useState(THEMES[0]);

  function pick(theme: (typeof THEMES)[number]) {
    setPicked(theme);
    const root = document.documentElement.style;
    root.setProperty('--tint', theme.tint);
    root.setProperty('--wash', theme.wash);
    setNotch({ open: true, tab: 'music' });
  }

  return (
    <section id="themes" className="px-5 py-16 md:px-6 md:py-24">
      <div className="mx-auto max-w-4xl">
        <SectionHeading title="Pick a theme. Then look up.">
          Seven for the open notch, and the closed one can wear its own. Two take their colour from your album cover.
        </SectionHeading>
        <div className="mt-12 grid grid-cols-3 gap-x-2 gap-y-6 sm:grid-cols-7" role="group" aria-label="Themes">
          {THEMES.map((theme) => (
            <button
              key={theme.name}
              type="button"
              data-look-up
              aria-pressed={theme === picked}
              onClick={() => pick(theme)}
              className="group grid justify-items-center gap-3 rounded-2xl py-2 text-sm font-medium text-white/80 last:col-start-2 hover:text-white sm:last:col-start-auto"
            >
              <span
                className={`grid h-16 w-16 place-items-center rounded-full border-2 bg-black transition-colors ${
                  theme === picked ? 'border-white' : 'border-white/15 group-hover:border-white/50'
                }`}
              >
                {theme.name.startsWith('Album') ? (
                  <img src="/cover-160.webp" alt="" width={32} height={32} loading="lazy" className="h-8 w-8 rounded-full" />
                ) : (
                  <span className="h-8 w-8 rounded-full" style={{ background: theme.tint }} />
                )}
              </span>
              {theme.name}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
