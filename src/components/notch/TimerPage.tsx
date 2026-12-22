import { Pause, Play, Plus, X } from 'lucide-react';
import { NO_TIMER, timerClock, type TimerState } from '../../lib/demo';

export function TimerRing({ timer, size, stroke }: { timer: TimerState; size: number; stroke: number }) {
  const radius = 50 - stroke / 2;
  const length = 2 * Math.PI * radius;
  const fraction = timer.total ? timer.left / timer.total : 1;
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" aria-hidden="true" className="-rotate-90">
      <circle cx="50" cy="50" r={radius} fill="none" stroke="rgba(255,255,255,.18)" strokeWidth={stroke} />
      <circle
        cx="50" cy="50" r={radius} fill="none" stroke="var(--tint)" strokeWidth={stroke} strokeLinecap="round"
        strokeDasharray={length} strokeDashoffset={length * (1 - fraction)}
      />
    </svg>
  );
}

const PRESETS = [1, 5, 25];

type TimerPageProps = { timer: TimerState; onChange: (next: TimerState) => void };

export default function TimerPage({ timer, onChange }: TimerPageProps) {
  const set = timer.total > 0;
  const done = set && timer.left === 0;
  const button = 'cell grid h-[52px] place-content-center justify-items-center gap-0.5 text-[11px] font-medium';

  return (
    <div className="grid h-full grid-cols-[132px_1fr] items-center gap-6 sm:gap-8">
      <div className="relative grid h-[132px] w-[132px] place-items-center">
        <span className="absolute inset-0"><TimerRing timer={timer} size={132} stroke={5} /></span>
        <span className="text-[30px] font-light tabular-nums">{timerClock(set ? timer.left : 0)}</span>
      </div>
      <div>
        <p className="text-[17px] font-semibold">{done ? 'Time is up' : set ? 'Scroll away. It keeps counting.' : 'Set a timer'}</p>
        <p className="mt-0.5 text-[13px] text-white/60">
          {done ? 'The app plays a sound here' : set ? 'Look for it beside the camera' : 'It counts down beside the camera'}
        </p>
        <div className="mt-4 grid grid-cols-3 gap-2">
          {set && !done ? (
            <>
              <button type="button" className={button} onClick={() => onChange(NO_TIMER)}><X className="h-4 w-4" />Cancel</button>
              <button type="button" className={button} onClick={() => onChange({ ...timer, total: timer.total + 60, left: timer.left + 60 })}>
                <Plus className="h-4 w-4" />Minute
              </button>
              <button type="button" className={button} onClick={() => onChange({ ...timer, running: !timer.running })}>
                {timer.running ? <Pause className="h-4 w-4 fill-current" /> : <Play className="h-4 w-4 fill-current" />}
                {timer.running ? 'Pause' : 'Resume'}
              </button>
            </>
          ) : (
            PRESETS.map((minutes) => (
              <button
                key={minutes}
                type="button"
                className={button}
                onClick={() => onChange({ total: minutes * 60, left: minutes * 60, running: true })}
              >
                <span className="text-base font-semibold leading-none">{minutes}</span>min
              </button>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
