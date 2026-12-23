import { useEffect, useRef, useState } from 'react';
import { Volume2 } from 'lucide-react';
import { DEMO_VIDEO } from '../../data/product.js';
import { trackDemoPlayed } from '../../lib/analytics';
import { joinTurns, leaveTurns } from '../../lib/turns';

/** Smaller files for the same picture. A browser that cannot play it takes the next source. */
const HEVC = 'video/mp4; codecs="hvc1.2.4.L123.B0"';

/**
 * The film. A short silent preview plays by itself once it is properly on screen. The film
 * is many times the size, so none of it is downloaded until somebody asks for it, with the
 * play button or a scene. Reduced motion or data saving leaves a still picture instead.
 */
export default function Film() {
  const preview = useRef<HTMLVideoElement>(null);
  const film = useRef<HTMLVideoElement>(null);
  const [asked, setAsked] = useState(false);
  /** The film has its first picture, so the preview can go. */
  const [showing, setShowing] = useState(false);
  const [time, setTime] = useState(0);

  useEffect(() => {
    const el = showing ? film.current : preview.current;
    const saveData = (navigator as { connection?: { saveData?: boolean } }).connection?.saveData;
    if (!el) return;
    const still = saveData || window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    // The film is paused by us when it scrolls away, or by the visitor, who then keeps the last word.
    let ours = false;
    const watcher = new IntersectionObserver(
      ([entry]) => {
        if (!showing) {
          if (entry.isIntersecting && !still) joinTurns(el);
          else leaveTurns(el);
        } else if (entry.isIntersecting && ours) {
          void el.play().catch(() => {});
          ours = false;
        } else if (!entry.isIntersecting && !el.paused) {
          ours = true;
          el.pause();
        }
      },
      { threshold: 0.45 },
    );
    watcher.observe(el);
    return () => {
      watcher.disconnect();
      leaveTurns(el);
    };
  }, [showing]);

  function playFrom(seconds: number) {
    const el = film.current;
    if (!el) return;
    if (!asked) {
      setAsked(true);
      trackDemoPlayed('film');
    }
    // Before the file has loaded, this is where it will start.
    el.currentTime = seconds;
    setTime(seconds);
    void el.play().catch(() => {});
  }

  const scenes = DEMO_VIDEO.scenes;
  const now = asked ? scenes.filter((scene) => scene.at <= time + 0.05).at(-1) : undefined;

  return (
    <section id="film" className="px-4 pb-10 md:px-6 md:pb-12">
      <div className="mx-auto max-w-5xl">
        <div className="relative overflow-hidden rounded-[22px] ring-1 ring-white/12 bg-black [aspect-ratio:16/9]">
          <video
            ref={film}
            className="h-full w-full"
            controls={showing}
            playsInline
            preload="none"
            width={DEMO_VIDEO.width}
            height={DEMO_VIDEO.height}
            onPlaying={() => setShowing(true)}
            onTimeUpdate={(event) => setTime(event.currentTarget.currentTime)}
            aria-label="Dynamic Notch 5.1 in motion: the notch opening, music and lyrics, the file tray with convert, compress and AirDrop, clipboard, calendar, weather, notes, colour, timer, volume, lock screen and themes"
          >
            <source src={DEMO_VIDEO.srcSmallHevc} type={HEVC} media="(max-width: 767px)" />
            <source src={DEMO_VIDEO.srcSmall} type="video/mp4" media="(max-width: 767px)" />
            <source src={DEMO_VIDEO.srcHevc} type={HEVC} />
            <source src={DEMO_VIDEO.src} type="video/mp4" />
          </video>
          {!showing && (
            <>
              <video
                ref={preview}
                className="absolute inset-0 h-full w-full"
                poster={DEMO_VIDEO.poster}
                muted
                playsInline
                preload="none"
                aria-hidden="true"
                tabIndex={-1}
              >
                <source src={DEMO_VIDEO.previewHevc} type={HEVC} />
                <source src={DEMO_VIDEO.preview} type="video/mp4" />
              </video>
              <button
                type="button"
                onClick={() => playFrom(0)}
                className="group absolute inset-0 flex items-start justify-end p-3 md:p-5"
                aria-label={`Play the film with sound, ${DEMO_VIDEO.seconds} seconds`}
              >
                <span className="flex h-8 items-center gap-1.5 rounded-full bg-white pl-2.5 pr-3 text-xs font-semibold text-[#1c1530] shadow-[0_8px_30px_rgba(0,0,0,0.45)] transition-transform group-hover:scale-105 md:h-14 md:gap-3 md:pl-5 md:pr-6 md:text-lg">
                  <Volume2 className={`h-4 w-4 md:h-5 md:w-5 ${asked ? 'animate-pulse' : ''}`} aria-hidden="true" />
                  {asked ? 'Loading' : 'Play with sound'}
                </span>
              </button>
            </>
          )}
        </div>

        <div className="mt-4 flex flex-wrap justify-center gap-1.5" role="group" aria-label="Jump to a scene">
          {scenes.map((scene) => (
            <button
              key={scene.label}
              type="button"
              onClick={() => playFrom(scene.at)}
              aria-pressed={now === scene}
              className={`h-10 rounded-full px-3.5 text-sm font-medium transition-colors ${
                now === scene ? 'bg-white text-[#1c1530]' : 'bg-white/[0.07] text-white/80 hover:bg-white/15'
              }`}
            >
              {scene.label}
            </button>
          ))}
        </div>
        <p className="mt-3 text-center text-sm text-[var(--color-text-secondary)]">
          Real app screens, with sample songs, events and files. It has music and fast cuts.
        </p>
      </div>
    </section>
  );
}
