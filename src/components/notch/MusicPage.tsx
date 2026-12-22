import { Pause, Play, SkipBack, SkipForward } from 'lucide-react';
import { LINES, LINE_SECONDS, FIRST_LINE_AT, SONG } from '../../lib/demo';

const LINE_HEIGHT = 27;

function clock(seconds: number) {
  const whole = Math.max(0, Math.floor(seconds));
  return `${Math.floor(whole / 60)}:${String(whole % 60).padStart(2, '0')}`;
}

type MusicPageProps = {
  time: number;
  playing: boolean;
  onToggle: () => void;
  onSeek: (time: number) => void;
};

export default function MusicPage({ time, playing, onToggle, onSeek }: MusicPageProps) {
  const now = Math.min(LINES.length - 1, Math.max(0, Math.floor((time - FIRST_LINE_AT) / LINE_SECONDS)));
  const jump = (by: number) => {
    const next = (now + by + LINES.length) % LINES.length;
    onSeek(FIRST_LINE_AT + next * LINE_SECONDS);
  };
  const control = 'grid h-9 w-11 place-items-center rounded-full transition-colors hover:bg-white/10';

  return (
    <div className="grid h-full grid-cols-[1fr_1fr] gap-5 sm:gap-7">
      <div className="flex min-w-0 flex-col justify-between">
        <div className="flex items-center gap-3">
          <img src="/cover-160.webp" alt="" width={56} height={56} className="h-14 w-14 rounded-[10px]" />
          <div className="min-w-0">
            <p className="truncate text-[15px] font-semibold">{SONG.title}</p>
            <p className="truncate text-[13px] text-white/60">{SONG.artist}</p>
          </div>
        </div>
        <div>
          <div className="h-[5px] overflow-hidden rounded-full bg-white/20">
            <div
              className="h-full rounded-full"
              style={{ width: `${(time / SONG.length) * 100}%`, background: 'var(--tint)' }}
            />
          </div>
          <div className="mt-1.5 flex justify-between text-[11px] tabular-nums text-white/60">
            <span>{clock(time)}</span>
            <span>-{clock(SONG.length - time)}</span>
          </div>
        </div>
        <div className="-mt-1 flex items-center justify-center gap-1">
          <button type="button" aria-label="Previous line" onClick={() => jump(-1)} className={control}>
            <SkipBack className="h-5 w-5 fill-current" />
          </button>
          <button type="button" aria-label={playing ? 'Pause' : 'Play'} onClick={onToggle} className={control}>
            {playing ? <Pause className="h-6 w-6 fill-current" /> : <Play className="h-6 w-6 fill-current" />}
          </button>
          <button type="button" aria-label="Next line" onClick={() => jump(1)} className={control}>
            <SkipForward className="h-5 w-5 fill-current" />
          </button>
        </div>
      </div>

      <div className="lyrics relative overflow-hidden">
        <div
          className="absolute inset-x-0 top-0 transition-transform duration-500 ease-out"
          style={{ transform: `translateY(${58 - now * LINE_HEIGHT}px)` }}
        >
          {LINES.map((line, index) => (
            <p
              key={line}
              data-now={index === now ? '' : undefined}
              className="truncate text-[13px] font-semibold sm:text-[15px]"
              style={{ height: LINE_HEIGHT, lineHeight: `${LINE_HEIGHT}px` }}
            >
              {line}
            </p>
          ))}
        </div>
      </div>
    </div>
  );
}
