import { useState } from 'react';
import {
  Bluetooth, CalendarDays, ClipboardList, CloudSun, Download, House, Inbox, ListMusic, NotebookPen, Pipette, Target,
  Timer, Volume2, type LucideIcon,
} from 'lucide-react';
import SectionHeading from '../SectionHeading';
import Details from './Details';
import { FEATURES, featureDetails } from '../../data/product.js';

type Page = { id: string; label: string; Icon: LucideIcon; feature: string; line: string };

const PAGES: Page[] = [
  { id: 'home', feature: 'Themes and appearance', label: 'Home', Icon: House, line: 'Your song, your next event and the weather, the moment it opens. Drag the pieces around to suit you.' },
  { id: 'files', feature: 'File tray', label: 'Files', Icon: Inbox, line: 'Park files here and take them anywhere. Convert pictures and PDFs, zip them or share them on the way.' },
  { id: 'calendar', feature: 'Calendar and events', label: 'Calendar', Icon: CalendarDays, line: 'Your events and reminders from every account on your Mac, in one place. Add, edit and delete them, with a nudge five minutes before a meeting.' },
  { id: 'weather', feature: 'Weather', label: 'Weather', Icon: CloudSun, line: 'The next hours, the next ten days and the air quality, for as many cities as you save.' },
  { id: 'notes', feature: 'Quick notes', label: 'Notes', Icon: NotebookPen, line: 'Catch a thought before it goes. Connect Apple Notes and it syncs both ways, or keep your notes here only.' },
  { id: 'clipboard', feature: 'Clipboard history', label: 'Clipboard', Icon: ClipboardList, line: 'The last 30 things you copied. Search them, pin the ones you reuse, click to copy again. It skips password managers.' },
  { id: 'colour', feature: 'Colour picker', label: 'Colour', Icon: Pipette, line: 'Pick any pixel on your screen. Copy it as HEX, RGB, HSL or Swift, with the contrast already worked out.' },
  { id: 'timer', feature: 'Timer', label: 'Timer', Icon: Timer, line: 'Tap a preset, or type 1h 30m. Close the notch and it keeps counting beside the camera.' },
  { id: 'task', feature: 'Current task', label: 'Task', Icon: Target, line: 'Pin the one thing you are meant to be doing. It stays in view until it is done.' },
  { id: 'playlists', feature: 'Media player', label: 'Playlists', Icon: ListMusic, line: 'Your playlists and their songs, right in the notch. Apple Music needs no setup. For Spotify, paste a playlist link, or connect your own developer key with Premium.' },
];

const PILL = 'flex h-9 w-full max-w-[230px] items-center justify-between rounded-b-[14px] bg-black px-3 text-[13px] font-semibold';

/** What the closed notch shows, redrawn in HTML. */
function ClosedNotches() {
  return (
    <div className="mt-20 grid gap-x-6 gap-y-10 md:mt-24 sm:grid-cols-2 lg:grid-cols-4">
      {[
        { title: 'Volume and brightness', note: 'macOS still shows its own too', left: <Volume2 className="h-4 w-4" />, right: <span className="h-1.5 w-14 overflow-hidden rounded-full bg-white/25"><span className="block h-full w-2/3 rounded-full bg-white" /></span> },
        { title: 'Headphones', note: 'With the battery, when macOS shares it', left: <Bluetooth className="h-4 w-4" />, right: <span className="text-emerald-300">82%</span> },
        { title: 'Downloads', note: 'Then the file lands in your tray', left: <Download className="h-4 w-4" />, right: <span className="tabular-nums">64%</span> },
        { title: 'Your timer', note: 'Counting while you work', left: <Timer className="h-4 w-4" />, right: <span className="tabular-nums">24:51</span> },
      ].map((pill) => (
        <div key={pill.title} className="flex flex-col items-center text-center">
          <div className="flex w-full justify-center rounded-2xl bg-gradient-to-b from-[#3A3680] via-[#8E4F80] to-[#D98A78] pb-10">
            <span className={PILL} aria-hidden="true">
              <span className="text-[var(--tint)]">{pill.left}</span>
              {pill.right}
            </span>
          </div>
          <p className="mt-4 font-semibold">{pill.title}</p>
          <p className="mt-1 text-sm text-[var(--color-text-secondary)]">{pill.note}</p>
        </div>
      ))}
    </div>
  );
}

export default function Explorer() {
  const [page, setPage] = useState(PAGES[0]);

  return (
    <section id="features" className="px-5 py-16 md:px-6 md:py-24">
      <div className="mx-auto max-w-6xl">
        <SectionHeading title="Everything else in there">
          Turn on what you like. Anything you switch off is gone from the notch and never asks for permission.
        </SectionHeading>

        <div className="mx-auto mt-12 max-w-4xl">
          <img
            src={`/shots/5.0/${page.id}.webp`}
            width={1280}
            height={640}
            loading="lazy"
            className="shot"
            alt={`The ${page.label} page open in Dynamic Notch 5.0`}
          />
          <div className="mt-5 flex flex-wrap justify-center gap-1.5" role="group" aria-label="Pages in the notch">
            {PAGES.map((entry) => (
              <button
                key={entry.id}
                type="button"
                aria-pressed={entry === page}
                onClick={() => setPage(entry)}
                className={`flex h-11 items-center gap-2 rounded-full px-4 text-sm font-medium transition-colors ${
                  entry === page ? 'bg-white text-[#1c1530]' : 'bg-white/[0.07] text-white/80 hover:bg-white/15'
                }`}
              >
                <entry.Icon className="h-4 w-4" aria-hidden="true" />
                {entry.label}
              </button>
            ))}
          </div>
          <p className="mx-auto mt-6 min-h-[5.5rem] max-w-xl text-center text-lg leading-relaxed text-white/85 sm:min-h-14" aria-live="polite">
            {page.line}
          </p>
          <Details of={page.feature} className="mx-auto mt-6 grid max-w-2xl content-start sm:min-h-[8.5rem] sm:grid-cols-2" />
        </div>

        <h3 className="mt-16 text-center text-2xl font-semibold tracking-[-0.02em] md:mt-20 md:text-3xl">Closed, it still tells you things</h3>
        <ClosedNotches />

        <details className="group mx-auto mt-16 max-w-4xl rounded-3xl bg-[var(--color-surface)] md:mt-20">
          <summary className="flex cursor-pointer items-center justify-between rounded-3xl px-6 py-5 text-lg font-semibold">
            All {FEATURES.length} features, in one list
            <span className="text-2xl font-light transition-transform group-open:rotate-45" aria-hidden="true">+</span>
          </summary>
          <dl className="grid gap-x-10 gap-y-6 px-6 pb-8 pt-2 md:grid-cols-2">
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
      </div>
    </section>
  );
}
