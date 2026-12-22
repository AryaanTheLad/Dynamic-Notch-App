import { useState } from 'react';
import { ChevronsLeftRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import BuyButton from '../BuyButton';
import SectionHeading from '../SectionHeading';
import Clip from './Clip';
import Details from './Details';
import LookUp from './LookUp';

const H3 = 'text-[1.75rem] font-semibold leading-tight tracking-[-0.03em] md:text-4xl';
const BODY = 'mt-4 text-lg leading-relaxed text-[var(--color-text-secondary)]';
const SMALL = 'mt-4 text-sm leading-relaxed text-white/60';

function BeforeAfter() {
  const [at, setAt] = useState(50);
  return (
    <div className="compare relative overflow-hidden rounded-[20px]">
      <img src="/shots/5.0/home.webp" width={1280} height={640} loading="lazy" className="shot" alt="Dynamic Notch 5.0: glass panel with the song playing, today's events and the weather" />
      <img
        src="/shots/5.0/before-4.0.webp"
        width={1280}
        height={640}
        loading="lazy"
        className="absolute inset-0 h-full w-full"
        style={{ clipPath: `inset(0 ${100 - at}% 0 0)` }}
        alt="Dynamic Notch 4.0: a wide black panel with a song, a files button and a notes button"
      />
      <span className="absolute bottom-4 left-4 rounded-full bg-black/55 px-3 py-1.5 text-sm font-semibold" aria-hidden="true">4.0</span>
      <span className="absolute bottom-4 right-4 rounded-full bg-black/55 px-3 py-1.5 text-sm font-semibold" aria-hidden="true">5.0</span>
      <span className="pointer-events-none absolute inset-y-0 w-0.5 -translate-x-1/2 bg-white" style={{ left: `${at}%` }} aria-hidden="true">
        <span className="grip absolute left-1/2 top-[72%] grid h-11 w-11 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white text-[#1c1530] shadow-lg">
          <ChevronsLeftRight className="h-5 w-5" />
        </span>
      </span>
      <input
        type="range"
        min={0}
        max={100}
        value={at}
        onChange={(event) => setAt(Number(event.target.value))}
        aria-label="Compare version 4.0 with version 5.0"
        className="absolute inset-0 h-full w-full"
      />
    </div>
  );
}

const LOOKS = [
  { id: 'lyrics', label: 'Lyrics', alt: 'album cover, controls and live lyrics' },
  { id: 'player', label: 'Player', alt: 'a full player with a large album cover' },
  { id: 'artwork', label: 'Cover', alt: 'only the album cover' },
  { id: 'card', label: 'Card', alt: 'a small player card' },
];

function LockScreen() {
  const [look, setLook] = useState(LOOKS[0]);
  return (
    <div>
      <img
        src={`/shots/5.0/lock-${look.id}.webp`}
        width={1280}
        height={800}
        loading="lazy"
        className="shot"
        alt={`Mac lock screen with ${look.alt}`}
      />
      <div className="mt-4 flex justify-center gap-1.5" role="group" aria-label="Lock screen looks">
        {LOOKS.map((entry) => (
          <button
            key={entry.id}
            type="button"
            aria-pressed={entry === look}
            onClick={() => setLook(entry)}
            className={`h-10 rounded-full px-4 text-sm font-medium transition-colors ${
              entry === look ? 'bg-white text-[#1c1530]' : 'bg-white/[0.07] text-white/80 hover:bg-white/15'
            }`}
          >
            {entry.label}
          </button>
        ))}
      </div>
    </div>
  );
}

export default function WhatsNew() {
  return (
    <section id="new" className="px-5 py-16 md:px-6 md:py-24">
      <div className="mx-auto max-w-6xl">
        <SectionHeading title="5.0 is a whole new notch">
          Drag the line. The old one was a black box. The new one starts black at the camera and melts into glass.
        </SectionHeading>
        <div className="mx-auto mt-12 max-w-4xl">
          <BeforeAfter />
          <p className={`${SMALL} text-center`}>
            Liquid Glass on macOS 26 and later. Frosted glass on macOS 14.6 to 15.
          </p>
        </div>

        <div className="mt-24 grid items-center gap-8 md:mt-32 md:grid-cols-[1.35fr_1fr] md:gap-14">
          <Clip name="lyrics" label="The Now Playing page with lyrics moving line by line" />
          <div>
            <h3 className={H3}>Lyrics that keep time</h3>
            <p className={BODY}>
              The words follow the song, right under your camera. Your playlists are in there too, so you can change
              the music without opening Spotify or Apple Music.
            </p>
            <Details of="Media player" className="mt-5 grid" />
            <LookUp tab="music">Try it up there</LookUp>
            <p className={SMALL}>
              Lyrics come from LRCLIB, so a rare song may have none. More on{' '}
              <Link to="/mac-lyrics-app" className="underline underline-offset-4 hover:text-white">lyrics on a Mac</Link>.
            </p>
          </div>
        </div>

        <div className="mt-24 grid items-center gap-8 md:mt-32 md:grid-cols-[1fr_1.35fr] md:gap-14">
          <div className="order-last md:order-first">
            <h3 className={H3}>Drop files in. Take them anywhere.</h3>
            <p className={BODY}>
              Start dragging and the notch opens to catch them. Switch apps, then drag them back out.
              Pick a few and buttons appear to convert, zip, share or copy them.
            </p>
            <Details of="File tray" className="mt-5 grid" />
            <LookUp tab="files">Drop a file on this page</LookUp>
          </div>
          <Clip name="files" label="Three pictures dragged onto the notch and kept in the file tray" />
        </div>

        <div className="mt-24 md:mt-32">
          <div className="mx-auto mb-10 max-w-2xl text-center">
            <h3 className={H3}>Your music, on the lock screen</h3>
            <p className={BODY}>
              Lock your Mac and the song stays with you. Pick a look, or leave it off, which is how it starts.
            </p>
          </div>
          <div className="mx-auto max-w-4xl">
            <LockScreen />
            <p className={`${SMALL} text-center`}>
              Shown in the app’s own preview, so the name and password box are drawn. It relies on parts of macOS Apple
              does not document.{' '}
              <Link to="/mac-lock-screen-music-player" className="underline underline-offset-4 hover:text-white">How it works</Link>.
            </p>
          </div>
        </div>

        <div className="mt-16 text-center">
          <BuyButton placement="tour" size="lg">Get all of 5.0 for $5.99</BuyButton>
          <p className="mt-4 text-sm text-[var(--color-text-secondary)]">
            Already have it? 5.0 is free. Open Dynamic Notch and check for updates.
          </p>
        </div>
      </div>
    </section>
  );
}
