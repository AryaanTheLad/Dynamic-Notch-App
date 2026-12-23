import { useEffect, useRef } from 'react';
import { joinTurns, leaveTurns } from '../../lib/turns';

type ClipProps = {
  name: string;
  label: string;
  /** Inside a card that already has its own corners. */
  flush?: boolean;
};

/** A short silent clip that loads and plays only while it is on screen, in turn with any other. */
export default function Clip({ name, label, flush = false }: ClipProps) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const watcher = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) joinTurns(el);
        else leaveTurns(el);
      },
      { threshold: 0.35 },
    );
    watcher.observe(el);
    return () => {
      watcher.disconnect();
      leaveTurns(el);
    };
  }, []);

  return (
    <video
      ref={ref}
      className={flush ? 'block h-auto w-full' : 'shot'}
      src={`/shots/5.0/clip-${name}.mp4`}
      poster={`/shots/5.0/clip-${name}.webp`}
      width={960}
      height={540}
      muted
      playsInline
      preload="none"
      aria-label={label}
    />
  );
}
