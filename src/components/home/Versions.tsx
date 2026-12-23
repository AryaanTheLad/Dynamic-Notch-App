import { useCallback, useEffect, useRef, useState, type CSSProperties } from 'react';
import { ChevronsLeftRight, Pause, Play } from 'lucide-react';
import BuyButton from '../BuyButton';
import SectionHeading from '../SectionHeading';

type Pair = {
  id: string;
  label: string;
  /** What 4.0 did, checked against its source, and what replaced it. */
  was: string;
  now: string;
  before: string;
  after: string;
  /** Where to look in the old picture, in percent, when the old version is easy to miss. */
  spot?: { left: number; top: number; width: number; height: number };
};

const PAIRS: Pair[] = [
  { id: 'home', label: 'Home', was: 'A song and two buttons', now: 'Song, next event and weather at a glance', before: 'before-4.0', after: 'home' },
  { id: 'music', label: 'Music', was: 'Play, pause and skip', now: 'Live lyrics, playlists, shuffle and repeat', before: 'before-music', after: 'lyrics' },
  { id: 'files', label: 'Files', was: 'A plain list of names', now: 'Previews, convert, zip, Quick Look and undo', before: 'before-files', after: 'files' },
  { id: 'calendar', label: 'Calendar', was: 'Look, but not add anything', now: 'Add, edit and delete events and reminders', before: 'before-calendar', after: 'calendar' },
  { id: 'weather', label: 'Weather', was: 'One number in the corner', now: 'Hourly, ten days, air quality, saved cities', before: 'before-4.0', after: 'weather', spot: { left: 10.3, top: 0.4, width: 9.4, height: 5.6 } },
  { id: 'notes', label: 'Notes', was: 'Plain text only', now: 'Rich text, search and Apple Notes sync', before: 'before-notes', after: 'note' },
  { id: 'clipboard', label: 'Clipboard', was: 'A list to scroll through', now: 'Search it, and pin what you reuse', before: 'before-clipboard', after: 'clipboard' },
  { id: 'task', label: 'Tasks', was: 'A text box and a Save button', now: 'Tick it off and see what is up next', before: 'before-task', after: 'task' },
];

/** Where the line rests. The panels sit inside these edges, so each rest shows one version whole. */
const OLD = 96;
const NEW = 4;
const HOLD_OLD = 1300;
const SWEEP = 1200;
const HOLD_NEW = 2300;
const TURN = HOLD_OLD + SWEEP + HOLD_NEW;

const ease = (t: number) => (t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2);

/**
 * `tour` goes through every page by itself. `once` is one page somebody picked: it plays
 * and then stays put. `still` leaves the line wherever it was dragged.
 */
type Mode = 'tour' | 'once' | 'still';

export default function Versions() {
  const root = useRef<HTMLDivElement>(null);
  const range = useRef<HTMLInputElement>(null);
  const clock = useRef(0);
  const [[index, previous], setPages] = useState([0, 0]);
  const [mode, setMode] = useState<Mode>('still');
  const [visible, setVisible] = useState(false);

  const place = useCallback((at: number, progress: number) => {
    root.current?.style.setProperty('--at', `${at}%`);
    root.current?.style.setProperty('--progress', String(progress));
    if (range.current) range.current.value = String(at);
  }, []);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    let begun = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const watcher = new IntersectionObserver(
      ([entry]) => {
        setVisible(entry.isIntersecting);
        if (entry.isIntersecting && !begun) {
          begun = true;
          setMode('tour');
        }
      },
      { threshold: 0.5 },
    );
    watcher.observe(el);
    return () => watcher.disconnect();
  }, []);

  useEffect(() => {
    if (mode === 'still' || !visible) return;
    let last = performance.now();
    let frame = requestAnimationFrame(function step(now) {
      // A hidden tab can leave a long gap, which should not skip a page.
      clock.current += Math.min(now - last, 100);
      last = now;
      const t = clock.current;
      const swept = ease(Math.min(1, Math.max(0, (t - HOLD_OLD) / SWEEP)));
      place(OLD + (NEW - OLD) * swept, Math.min(1, t / TURN));
      if (t >= TURN) {
        if (mode === 'once') {
          setMode('still');
          return;
        }
        clock.current = 0;
        setPages(([current]) => [(current + 1) % PAIRS.length, current]);
      }
      frame = requestAnimationFrame(step);
    });
    return () => cancelAnimationFrame(frame);
  }, [mode, visible, place]);

  function show(next: number) {
    if (next !== index) setPages([next, index]);
    clock.current = 0;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      place(50, 1);
      return;
    }
    place(OLD, 0);
    setMode('once');
  }

  function toggle() {
    if (mode !== 'still') {
      setMode('still');
      return;
    }
    if (clock.current >= TURN) {
      clock.current = 0;
      setPages([(index + 1) % PAIRS.length, index]);
    }
    setMode('tour');
  }

  const upcoming = (index + 1) % PAIRS.length;
  const active = PAIRS[index];
  const playing = mode !== 'still';

  return (
    <section id="new" className="px-5 py-9 md:px-6 md:py-12">
      <div className="mx-auto max-w-5xl">
        <SectionHeading wide title="You pay once. It keeps getting better.">
          Here is the last big update, page by page. Everyone who owned the app got it free.
        </SectionHeading>

        <div ref={root} className="mt-8" style={{ '--at': '50%', '--progress': 0 } as CSSProperties}>
          <div className="compare relative aspect-[2/1] overflow-hidden rounded-[20px] ring-1 ring-white/10">
            {PAIRS.map((pair, i) => {
              // This page fades in over the last one, and the next one is fetched ahead of its turn.
              const on = i === index;
              const leaving = i === previous && !on;
              if (!on && !leaving && i !== upcoming) return null;
              return (
                <div key={pair.id} className={`absolute inset-0 ${on ? 'z-[1] transition-opacity duration-300' : ''} ${on || leaving ? '' : 'opacity-0'}`} aria-hidden={!on}>
                  <img src={`/shots/5.0/${pair.after}.webp`} width={1280} height={640} loading="lazy" className="h-full w-full" alt={`${pair.label} in Dynamic Notch 5.0: ${pair.now.toLowerCase()}`} />
                  <div className={`absolute inset-0 ${leaving ? 'hidden' : ''}`} style={{ clipPath: 'inset(0 calc(100% - var(--at)) 0 0)' }}>
                    <img src={`/shots/5.0/${pair.before}.webp`} width={1280} height={640} loading="lazy" className="h-full w-full" alt={`${pair.label} in Dynamic Notch 4.0: ${pair.was.toLowerCase()}`} />
                    {pair.spot && (
                      <span
                        className="absolute rounded-full ring-2 ring-[var(--color-sun)]"
                        style={{ left: `${pair.spot.left}%`, top: `${pair.spot.top}%`, width: `${pair.spot.width}%`, height: `${pair.spot.height}%` }}
                        aria-hidden="true"
                      />
                    )}
                  </div>
                </div>
              );
            })}

            <span className="absolute z-[2] bottom-3 left-3 rounded-full bg-black/60 px-3 py-1 text-sm font-semibold md:bottom-4 md:left-4" aria-hidden="true">4.0<span className="ml-2 hidden font-normal text-white/80 md:inline">{active.was}</span></span>
            <span className="absolute z-[2] bottom-3 right-3 rounded-full bg-black/60 px-3 py-1 text-sm font-semibold md:bottom-4 md:right-4" aria-hidden="true">5.0<span className="ml-2 hidden font-normal text-white/90 md:inline">{active.now}</span></span>
            <span className="pointer-events-none absolute inset-y-0 z-[1] w-0.5 -translate-x-1/2 bg-white" style={{ left: 'var(--at)' }} aria-hidden="true">
              <span className="grip absolute md:top-[78%] left-1/2 top-[52%] grid h-9 w-9 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white text-[#1c1530] shadow-lg md:h-11 md:w-11">
                <ChevronsLeftRight className="h-5 w-5" />
              </span>
            </span>
            <input
              ref={range}
              type="range"
              min={0}
              max={100}
              step="any"
              defaultValue={50}
              onInput={(event) => {
                setMode('still');
                clock.current = TURN;
                root.current?.style.setProperty('--at', `${event.currentTarget.value}%`);
              }}
              aria-label={`Compare ${active.label} in version 4.0 with version 5.0`}
              className="absolute inset-0 z-[3] h-full w-full touch-pan-y"
            />
            <button
              type="button"
              onClick={toggle}
              aria-label={playing ? 'Pause the comparison' : 'Play the comparison'}
              className="absolute bottom-1.5 left-1/2 z-[4] grid h-8 w-8 -translate-x-1/2 place-items-center rounded-full bg-black/60 transition-colors hover:bg-black/80 md:bottom-3 md:h-10 md:w-10"
            >
              {playing ? <Pause className="h-4 w-4 fill-current" aria-hidden="true" /> : <Play className="h-4 w-4 fill-current" aria-hidden="true" />}
            </button>
          </div>

          <ul className="mt-3 grid grid-cols-2 gap-2 lg:grid-cols-4">
            {PAIRS.map((pair, i) => (
              <li key={pair.id}>
                <button
                  type="button"
                  aria-pressed={i === index}
                  onClick={() => show(i)}
                  className={`relative flex h-full w-full flex-col overflow-hidden rounded-2xl px-3.5 py-3 text-left transition-colors md:px-4 ${
                    i === index ? 'bg-[var(--color-surface-raised)]' : 'bg-[var(--color-surface)] hover:bg-[var(--color-surface-raised)]'
                  }`}
                >
                  <span className="block font-semibold">{pair.label}</span>
                  <span className="mt-1 block text-[13px] leading-snug text-white/60">
                    <span className="sr-only">Version 4.0: </span>
                    <s className="decoration-white/40">{pair.was}</s>
                  </span>
                  <span className="mt-1 block text-[15px] leading-snug text-white/90">
                    <span className="sr-only">Version 5.0: </span>
                    {pair.now}
                  </span>
                  {i === index && (
                    <span className="absolute inset-x-0 bottom-0 h-0.5 origin-left bg-[var(--color-sun)]" style={{ transform: 'scaleX(var(--progress))' }} aria-hidden="true" />
                  )}
                </button>
              </li>
            ))}
          </ul>
        </div>

        <p className="mx-auto mt-6 max-w-3xl text-center text-white/85">
          <strong className="font-semibold text-white">New since 4.0, with no old version to show:</strong> music on the lock
          screen, a file converter, download progress beside the camera, and tabs you drag into your own order.
        </p>
        <div className="mt-6 text-center">
          <BuyButton placement="tour" />
          <p className="mt-3 text-sm text-[var(--color-text-secondary)]">
            Already have it? Open Dynamic Notch and check for updates.
          </p>
        </div>
      </div>
    </section>
  );
}
