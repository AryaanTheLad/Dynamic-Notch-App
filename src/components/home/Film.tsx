import { useRef, useState } from 'react';
import { Play } from 'lucide-react';
import BuyButton from '../BuyButton';
import { DEMO_VIDEO } from '../../data/product.js';
import { trackDemoPlayed } from '../../lib/analytics';

/** The film, downloaded only when someone asks for it, with a button for every scene. */
export default function Film() {
  const video = useRef<HTMLVideoElement>(null);
  const [started, setStarted] = useState(false);
  const [time, setTime] = useState(0);

  function playFrom(seconds: number) {
    const el = video.current;
    if (!el) return;
    if (!started) {
      setStarted(true);
      trackDemoPlayed('film');
    }
    // The first seek waits for the file to say how long it is.
    if (el.readyState > 0) el.currentTime = seconds;
    else el.addEventListener('loadedmetadata', () => (el.currentTime = seconds), { once: true });
    void el.play().catch(() => {});
  }

  const scenes = DEMO_VIDEO.scenes;
  const now = started ? scenes.filter((scene) => scene.at <= time + 0.05).at(-1) : undefined;

  return (
    <section id="film" className="px-4 pb-16 md:px-6 md:pb-24">
      <div className="mx-auto max-w-5xl">
        <div className="relative overflow-hidden rounded-[22px] ring-1 ring-white/12 [aspect-ratio:16/10]">
          <video
            ref={video}
            className="h-full w-full"
            poster={DEMO_VIDEO.poster}
            controls={started}
            playsInline
            muted
            preload="none"
            width={DEMO_VIDEO.width}
            height={DEMO_VIDEO.height}
            onTimeUpdate={(event) => setTime(event.currentTarget.currentTime)}
            aria-label="Dynamic Notch 5.0 opening from the MacBook notch: home, lyrics, files, calendar, weather, notes, clipboard, colour, timer, volume, lock screen and themes"
          >
            <source src={DEMO_VIDEO.srcSmall} type="video/mp4" media="(max-width: 767px)" />
            <source src={DEMO_VIDEO.src} type="video/mp4" />
          </video>
          {!started && (
            <button
              type="button"
              onClick={() => playFrom(0)}
              className="group absolute inset-0 grid place-items-center pt-[22%]"
              aria-label="Play the film, 56 seconds"
            >
              <span className="flex h-16 items-center gap-3 rounded-full bg-black/55 pl-6 pr-7 text-lg font-semibold backdrop-blur-xl transition-transform group-hover:scale-105">
                <Play className="h-5 w-5 fill-current" aria-hidden="true" />
                Play, 56 seconds
              </span>
            </button>
          )}
        </div>

        <div className="mt-5 flex flex-wrap justify-center gap-1.5" role="group" aria-label="Jump to a scene">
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
        <p className="mt-5 text-center text-sm text-[var(--color-text-secondary)]">
          The real app, recorded with sample songs, events and files. No sound, nothing to turn down.
        </p>
        <div className="mt-8 text-center">
          <BuyButton placement="film" />
        </div>
      </div>
    </section>
  );
}
