import { useEffect, useRef } from 'react';

/** Buddy, from the app icon, peeking over a notch and watching the pointer. */
export default function Buddy({ className = '' }: { className?: string }) {
  const ref = useRef<SVGSVGElement>(null);
  const eyes = useRef<SVGGElement>(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce), (hover: none)').matches) return;
    let frame = 0;
    const onMove = (event: PointerEvent) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const box = ref.current?.getBoundingClientRect();
        if (!box || box.bottom < 0 || box.top > window.innerHeight) return;
        const dx = event.clientX - (box.left + box.width / 2);
        const dy = event.clientY - (box.top + box.height / 2);
        const far = Math.hypot(dx, dy) || 1;
        const reach = Math.min(1, far / 160);
        eyes.current?.setAttribute('transform', `translate(${(dx / far) * 6 * reach} ${(dy / far) * 5 * reach})`);
      });
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('pointermove', onMove);
    };
  }, []);

  return (
    <svg ref={ref} viewBox="0 0 160 84" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="buddy" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#A9ABF7" />
          <stop offset="1" stopColor="#6366F1" />
        </linearGradient>
      </defs>
      <rect x="42" y="4" width="76" height="72" rx="36" fill="url(#buddy)" />
      <g ref={eyes} fill="#08080B">
        <rect x="65" y="22" width="9" height="20" rx="4.5" />
        <rect x="86" y="22" width="9" height="20" rx="4.5" />
      </g>
      <rect x="1" y="51" width="158" height="32" rx="16" fill="#000" stroke="#332C4D" strokeWidth="1.5" />
    </svg>
  );
}
