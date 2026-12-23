import type { ReactNode } from 'react';
import { Bluetooth, Download, Timer, Volume2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import BuyButton from '../BuyButton';
import SectionHeading from '../SectionHeading';
import Clip from './Clip';
import Details from './Details';
import LookUp from './LookUp';
import { FEATURES, PRICE, featureDetails } from '../../data/product.js';

const LINK = 'underline decoration-white/40 underline-offset-4 hover:text-white hover:decoration-white';

type CardProps = {
  title: string;
  /** Tailwind column span on a wide screen, out of six. */
  span: string;
  media: ReactNode;
  children: ReactNode;
  action?: ReactNode;
};

function Card({ title, span, media, children, action }: CardProps) {
  const small = span === THIRD;
  return (
    <article className={`flex flex-col overflow-hidden rounded-[20px] bg-[var(--color-surface)] ring-1 ring-white/[0.06] md:rounded-3xl ${span}`}>
      {media}
      <div className={small ? 'p-3.5 md:p-6' : 'p-5 md:p-6'}>
        <h3 className={`font-semibold leading-snug tracking-[-0.02em] ${small ? 'text-base md:text-xl' : 'text-xl'}`}>{title}</h3>
        <p className={`mt-2 text-[var(--color-text-secondary)] ${small ? 'text-sm leading-snug md:text-base md:leading-relaxed' : 'leading-relaxed'}`}>{children}</p>
        {action}
      </div>
    </article>
  );
}

function Picture({ name, alt }: { name: string; alt: string }) {
  return (
    // A small card, so the picture is brought in until the open notch nearly fills it.
    <div className="aspect-[2/1] overflow-hidden">
      <img src={`/shots/5.0/${name}.webp`} width={1280} height={640} loading="lazy" alt={alt} className="h-full w-full origin-top scale-[1.2]" />
    </div>
  );
}

const WIDE = 'col-span-2 lg:col-span-4';
const HALF = 'col-span-2 md:col-span-1 lg:col-span-3';
const THIRD = 'lg:col-span-2';

const PILL = 'flex h-9 w-full max-w-[210px] items-center justify-between rounded-b-[14px] bg-black px-3 text-[13px] font-semibold';

/** What the closed notch shows, redrawn in HTML. */
const PILLS = [
  { title: 'Volume and brightness', note: 'macOS still shows its own too', left: <Volume2 className="h-4 w-4" />, right: <span className="h-1.5 w-14 overflow-hidden rounded-full bg-white/25"><span className="block h-full w-2/3 rounded-full bg-white" /></span> },
  { title: 'Headphones', note: 'With the battery, when macOS shares it', left: <Bluetooth className="h-4 w-4" />, right: <span className="text-emerald-300">82%</span> },
  { title: 'Downloads', note: 'Then the file lands in your tray', left: <Download className="h-4 w-4" />, right: <span className="tabular-nums">64%</span> },
  { title: 'Your timer', note: 'Counting while you work', left: <Timer className="h-4 w-4" />, right: <span className="tabular-nums">24:51</span> },
];

/** What the app does for somebody, each with the real thing in view and nothing to click. */
export default function Benefits() {
  return (
    <section id="features" className="px-5 py-9 md:px-6 md:py-12">
      <div className="mx-auto max-w-6xl">
        <SectionHeading title="Stay in what you’re doing">
          Every small errand that used to mean another app or another window, done from the top of your screen.
        </SectionHeading>

        <div className="mt-8 grid grid-cols-2 gap-3 md:gap-4 lg:grid-cols-6">
          <Card
            span={WIDE}
            title="Change the song and follow the words, without opening Spotify"
            media={<Clip name="lyrics" flush label="The Now Playing page with lyrics moving line by line" />}
            action={<LookUp tab="music">Try it up there</LookUp>}
          >
            Synced lyrics, your playlists, shuffle and volume, right under your camera. For Spotify and Apple Music.{' '}
            <Link to="/mac-lyrics-app" className={LINK}>How lyrics work</Link>
          </Card>
          <Card
            span="col-span-2"
            title="Your music on the lock screen"
            media={
              <img
                src="/shots/5.0/lock-player.webp"
                width={1280}
                height={800}
                loading="lazy"
                alt="Mac lock screen with a full player over a large album cover"
                className="aspect-[16/10] w-full object-cover lg:aspect-auto lg:h-0 lg:min-h-0 lg:flex-1"
              />
            }
          >
            A card, the cover, a full player or live lyrics. Skip a song without unlocking. Off until you turn it on.{' '}
            <Link to="/mac-lock-screen-music-player" className={LINK}>How it works</Link>
          </Card>

          <Card
            span={HALF}
            title="Carry files between apps without juggling windows"
            media={<Clip name="files" flush label="Three pictures dragged onto the notch and kept in the file tray" />}
            action={<LookUp tab="files">Drop a file on this page</LookUp>}
          >
            Drag files up and the notch opens to catch them. Go wherever you need them, and drag them back out.
          </Card>
          <Card
            span={HALF}
            title="Be on time for the call"
            media={<img src="/shots/5.0/event.webp" width={1280} height={640} loading="lazy" alt="A meeting open in the notch, with a Join button" className="aspect-video w-full object-cover object-top" />}
          >
            A nudge five minutes before, then one click on Join for Zoom, Meet, Teams and others. Type “Lunch with Sam
            tomorrow 1pm” to add an event. It works with every account in your Mac’s calendar.
          </Card>

          <Card span={THIRD} title="Find what you copied an hour ago" media={<Picture name="clipboard" alt="Clipboard history in the notch, with search" />}>
            The last 30 texts, links, colours and pictures. Search them and pin the ones you reuse. It skips password managers.
          </Card>
          <Card span={THIRD} title="Turn a HEIC into a JPG on the spot" media={<Picture name="files" alt="The file tray with a picture selected and buttons to convert, zip and share it" />}>
            Convert pictures, make one PDF from several, zip or AirDrop them. Your original is never changed.
          </Card>
          <Card span={THIRD} title="Catch a thought before it goes" media={<Picture name="note" alt="A rich text note with a checklist, open in the notch" />}>
            Notes with checklists and formatting. Connect Apple Notes and they sync both ways.
          </Card>
          <Card span={THIRD} title="Know when to stop" media={<Picture name="timer" alt="A timer running in the notch, with the time it will end" />}>
            Tap 25 minutes, or type 1h 30m. Close the notch and it keeps counting beside the camera.
          </Card>
          <Card span={THIRD} title="Check the sky, not a website" media={<Picture name="weather" alt="Hourly and ten day weather in the notch" />}>
            The next hours, the next ten days and the air quality, for every city you save.
          </Card>
          <Card span={THIRD} title="Match any colour on screen" media={<Picture name="colour" alt="The colour picker in the notch, with contrast worked out" />}>
            Pick a pixel and copy it as HEX, RGB, HSL or Swift, with the contrast already worked out.
          </Card>
        </div>

        <div className="mt-4 rounded-3xl bg-[var(--color-surface)] p-5 ring-1 ring-white/[0.06] md:p-6">
          <h3 className="text-xl font-semibold tracking-[-0.02em]">Closed, it still tells you things</h3>
          <div className="mt-4 grid grid-cols-2 gap-4 lg:grid-cols-4">
            {PILLS.map((pill) => (
              <div key={pill.title}>
                <div className="flex w-full justify-center rounded-2xl bg-gradient-to-b from-[#3A3680] via-[#8E4F80] to-[#D98A78] px-3 pb-7">
                  <span className={PILL} aria-hidden="true">
                    <span className="text-[var(--tint)]">{pill.left}</span>
                    {pill.right}
                  </span>
                </div>
                <p className="mt-3 font-semibold leading-snug">{pill.title}</p>
                <p className="mt-0.5 text-sm leading-snug text-[var(--color-text-secondary)]">{pill.note}</p>
              </div>
            ))}
          </div>
        </div>

        <details className="group mt-4 rounded-3xl bg-[var(--color-surface)] ring-1 ring-white/[0.06]">
          <summary className="flex cursor-pointer items-center justify-between rounded-3xl px-5 py-4 text-lg font-semibold md:px-6">
            All {FEATURES.length} features, in one list
            <span className="text-2xl font-light transition-transform group-open:rotate-45" aria-hidden="true">+</span>
          </summary>
          <dl className="grid gap-x-10 gap-y-6 px-5 pb-8 pt-2 md:grid-cols-2 md:px-6">
            {FEATURES.map((feature) => (
              <div key={feature.title}>
                <dt className="font-semibold">{feature.title}</dt>
                <dd className="mt-1 text-[15px] leading-relaxed text-[var(--color-text-secondary)]">{feature.summary}</dd>
                {featureDetails(feature.title).length > 0 && (
                  <dd className="mt-2">
                    <Details of={feature.title} className="grid" />
                  </dd>
                )}
              </div>
            ))}
          </dl>
        </details>

        <div className="mt-8 text-center">
          <BuyButton placement="features" size="lg">Get all of it for {PRICE.display}</BuyButton>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-white/60">
            Turn off anything you do not want, and it never asks for permission. Pictures show the real app with sample
            songs, events and files. The lock screen is the app’s own preview. A rare song may have no lyrics.
          </p>
        </div>
      </div>
    </section>
  );
}
