import { useEffect, useRef } from 'react';

type ClipProps = { name: string; label: string };

/** A short silent loop that loads and plays only while it is on screen. */
export default function Clip({ name, label }: ClipProps) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const watcher = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) void el.play().catch(() => {});
        else el.pause();
      },
      { threshold: 0.35 },
    );
    watcher.observe(el);
    return () => watcher.disconnect();
  }, []);

  return (
    <video
      ref={ref}
      className="shot"
      src={`/shots/5.0/clip-${name}.mp4`}
      poster={`/shots/5.0/clip-${name}.webp`}
      width={960}
      height={540}
      muted
      loop
      playsInline
      preload="none"
      aria-label={label}
    />
  );
}
