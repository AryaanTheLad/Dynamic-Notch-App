import { useCallback, useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { Inbox, Music, Pipette, Tag, Timer, X, type LucideIcon } from 'lucide-react';
import BuyButton from '../BuyButton';
import { PRICE, REFUND_SHORT } from '../../data/product.js';
import { setNotch, useNotch, type NotchTab } from '../../lib/notch';
import MusicPage from './MusicPage';
import FilesPage, { TRAY_LIMIT, type TrayItem } from './FilesPage';
import TimerPage, { TimerRing } from './TimerPage';
import { NO_TIMER, SONG_LOOP_AT, SONG_START, timerClock, type TimerState } from '../../lib/demo';
import ColourPage, { type ColourState } from './ColourPage';

const TABS: { id: NotchTab; label: string; Icon: LucideIcon }[] = [
  { id: 'music', label: 'Now Playing', Icon: Music },
  { id: 'files', label: 'Files', Icon: Inbox },
  { id: 'timer', label: 'Timer', Icon: Timer },
  { id: 'colour', label: 'Colour', Icon: Pipette },
  { id: 'buy', label: 'Yours for good', Icon: Tag },
];

/** Same rest and leave times as the app, so it feels like the app. */
const HOVER_MS = 180;
const LEAVE_MS = 320;
/** Past this, a visitor is reading the page and the open panel would be in the way. */
const TOP_OF_PAGE = 140;

const WAVE = [[0.42, 0.62], [0.36, 0.9], [0.48, 0.7], [0.31, 1], [0.52, 0.78]];

function Wave({ paused }: { paused: boolean }) {
  return (
    <span className="wave flex items-center gap-[2px]" data-paused={paused || undefined} aria-hidden="true">
      {WAVE.map(([seconds, peak], index) => (
        <i key={index} style={{ '--d': `${seconds}s`, '--m': peak } as React.CSSProperties} />
      ))}
    </span>
  );
}

/**
 * The site's own notch: a working copy of the app, built to its measurements.
 *
 * There is no trial, so this is the closest a visitor gets to one. It sits where the real
 * notch is, opens on hover the way the app does, and keeps its state while closed: start a
 * timer, scroll away, and the closed notch counts it down.
 *
 * On the home page it is open in the served HTML, because an open notch is the best first
 * picture of the product and costs no extra request. It closes once you scroll.
 */
export default function Notch() {
  const { pathname } = useLocation();
  const isHome = pathname === '/';
  const { open: wanted, tab } = useNotch();
  const open = wanted ?? isHome;

  const root = useRef<HTMLDivElement>(null);
  const hoverTimer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const [touched, setTouched] = useState(false);
  const [time, setTime] = useState(SONG_START);
  const [playing, setPlaying] = useState(true);
  const [items, setItems] = useState<TrayItem[]>([]);
  const [dragging, setDragging] = useState(false);
  const [timer, setTimer] = useState<TimerState>(NO_TIMER);
  const [colours, setColours] = useState<ColourState>({ text: '#ffd9a8', back: '#2a1a45' });

  const show = useCallback((next: boolean) => {
    clearTimeout(hoverTimer.current);
    setTouched(true);
    setNotch({ open: next });
  }, []);

  const atTop = useCallback(() => isHome && window.scrollY < TOP_OF_PAGE, [isHome]);

  // A new page starts from its own default: open at the top of home, closed elsewhere.
  useEffect(() => setNotch({ open: null }), [pathname]);

  // Closes when the visitor starts reading, reopens when they come back to the top.
  useEffect(() => {
    let wasAtTop = atTop();
    const onScroll = () => {
      const isAtTop = atTop();
      if (isAtTop === wasAtTop) return;
      wasAtTop = isAtTop;
      if (isAtTop) setNotch({ open: true });
      else if (!root.current?.matches(':hover')) setNotch({ open: false });
    };
    if (isHome && !wasAtTop) setNotch({ open: false });
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [atTop, isHome]);

  // Escape or a click elsewhere puts it away.
  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => event.key === 'Escape' && show(false);
    const onDown = (event: PointerEvent) => {
      const target = event.target as Element;
      if (!atTop() && !root.current?.contains(target) && !target.closest('[data-look-up]')) show(false);
    };
    window.addEventListener('keydown', onKey);
    window.addEventListener('pointerdown', onDown);
    return () => {
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('pointerdown', onDown);
    };
  }, [open, show, atTop]);

  // Like the app, the tray opens when a dragged file enters the screen. Dropping outside it
  // is swallowed, so a near miss never replaces the page with the visitor's own file.
  useEffect(() => {
    const hasFiles = (event: DragEvent) => event.dataTransfer?.types.includes('Files');
    const onEnter = (event: DragEvent) => {
      if (!hasFiles(event)) return;
      event.preventDefault();
      setTouched(true);
      setDragging(true);
      setNotch({ open: true, tab: 'files' });
    };
    const onLeave = (event: DragEvent) => !event.relatedTarget && setDragging(false);
    const onDrop = (event: DragEvent) => {
      if (!hasFiles(event)) return;
      event.preventDefault();
      setDragging(false);
    };
    window.addEventListener('dragenter', onEnter);
    window.addEventListener('dragover', onEnter);
    window.addEventListener('dragleave', onLeave);
    window.addEventListener('drop', onDrop);
    return () => {
      window.removeEventListener('dragenter', onEnter);
      window.removeEventListener('dragover', onEnter);
      window.removeEventListener('dragleave', onLeave);
      window.removeEventListener('drop', onDrop);
    };
  }, []);

  const singing = open && playing && tab === 'music';
  useEffect(() => {
    if (!singing) return;
    const id = setInterval(() => {
      if (!document.hidden) setTime((now) => (now + 0.5 >= SONG_LOOP_AT ? SONG_START : now + 0.5));
    }, 500);
    return () => clearInterval(id);
  }, [singing]);

  const { running } = timer;
  useEffect(() => {
    if (!running) return;
    const startedAt = Date.now();
    let counted = 0;
    const id = setInterval(() => {
      // Counted from the clock, because a background tab runs its intervals late.
      const passed = Math.floor((Date.now() - startedAt) / 1000) - counted;
      if (passed <= 0) return;
      counted += passed;
      setTimer((now) => {
        const left = Math.max(0, now.left - passed);
        return { ...now, left, running: left > 0 };
      });
    }, 250);
    return () => clearInterval(id);
  }, [running]);

  function addFiles(files: FileList | null) {
    if (!files?.length) return;
    const added = Array.from(files, (file, index) => ({
      id: `${file.name}-${file.size}-${Date.now()}-${index}`,
      name: file.name,
      size: file.size,
    }));
    setItems((current) => [...added, ...current].slice(0, TRAY_LIMIT));
  }

  const active = TABS.find((entry) => entry.id === tab) ?? TABS[0];
  const timing = timer.total > 0;

  return (
    <div
      ref={root}
      data-first={touched ? undefined : ''}
      className="flex w-max flex-col items-center"
      onPointerEnter={(event) => {
        if (event.pointerType !== 'mouse') return;
        clearTimeout(hoverTimer.current);
        if (!open) hoverTimer.current = setTimeout(() => show(true), HOVER_MS);
      }}
      onPointerLeave={(event) => {
        if (event.pointerType !== 'mouse') return;
        clearTimeout(hoverTimer.current);
        if (open && !dragging && !atTop()) hoverTimer.current = setTimeout(() => show(false), LEAVE_MS);
      }}
    >
      <section
        aria-label="Working demo of Dynamic Notch"
        className="notch"
        data-open={open || undefined}
        onDrop={(event) => addFiles(event.dataTransfer.files)}
      >
        {open ? (
          <>
            <div className="flex h-8 items-center justify-between pl-6 pr-3 sm:pl-7 sm:pr-4">
              <p className="flex items-center gap-1.5 text-[13px] font-semibold">
                <active.Icon className="h-3.5 w-3.5 text-white/70" aria-hidden="true" />
                {active.label}
              </p>
              <button
                type="button"
                aria-label="Close the notch"
                onClick={() => show(false)}
                className="grid h-7 w-7 place-items-center rounded-full bg-white/10 text-white/75 hover:bg-white/20 hover:text-white"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>
            <div key={tab} className="notch-page h-[calc(100%-32px)] px-5 pb-4 pt-2.5 sm:px-7">
              {tab === 'music' && (
                <MusicPage time={time} playing={playing} onToggle={() => setPlaying((on) => !on)} onSeek={setTime} />
              )}
              {tab === 'files' && (
                <FilesPage items={items} dragging={dragging} onAdd={addFiles} onClear={() => setItems([])} />
              )}
              {tab === 'timer' && <TimerPage timer={timer} onChange={setTimer} />}
              {tab === 'colour' && <ColourPage colours={colours} onChange={setColours} />}
              {tab === 'buy' && (
                <div className="flex h-full items-center gap-5 sm:gap-7">
                  <img src="/apple-touch-icon.png" alt="" width={104} height={104} className="h-20 w-20 rounded-[22%] ring-1 ring-white/15 sm:h-[104px] sm:w-[104px]" />
                  <div>
                    <p className="text-2xl font-semibold tracking-tight">{PRICE.display}, once.</p>
                    <p className="mt-1 text-[13px] leading-snug text-white/70">
                      Everything in it, and every update. {REFUND_SHORT}.
                    </p>
                    <BuyButton placement="notch" size="sm" className="mt-3.5" />
                  </div>
                </div>
              )}
            </div>
          </>
        ) : (
          <button
            type="button"
            aria-label="Open the notch"
            aria-expanded="false"
            onClick={() => show(true)}
            className="flex h-full w-full items-center justify-between rounded-b-[inherit] px-[7px] text-[var(--tint)]"
          >
            {timing ? <TimerRing timer={timer} size={18} stroke={13} /> : <img src="/cover-160.webp" alt="" width={20} height={20} className="h-5 w-5 rounded-[5px]" />}
            {timing ? (
              <span className="pr-1.5 text-xs font-semibold tabular-nums">{timer.left ? timerClock(timer.left) : 'Done'}</span>
            ) : (
              <span className="pr-1.5"><Wave paused={!playing} /></span>
            )}
          </button>
        )}
      </section>

      {open && (
        <div className="pt-2">
          <div className="notch-tabs flex h-11 items-center gap-0.5 rounded-full p-1 sm:h-[38px]" role="group" aria-label="Notch pages">
            {TABS.map(({ id, label, Icon }) => (
              <button
                key={id}
                type="button"
                aria-label={id === 'buy' ? `Buy, ${PRICE.display}` : label}
                aria-pressed={tab === id}
                onClick={() => {
                  setTouched(true);
                  setNotch({ open: true, tab: id });
                }}
                className={`flex h-full min-w-11 items-center justify-center gap-1.5 rounded-full px-2 transition-colors ${
                  tab === id ? 'bg-white/20' : 'hover:bg-white/10'
                } ${id === 'buy' ? 'pr-3 text-[var(--color-sun)]' : tab === id ? 'text-[var(--tint)]' : 'text-white/75'}`}
              >
                <Icon className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
                {id === 'buy' && <span className="text-[13px] font-semibold">{PRICE.display}</span>}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
