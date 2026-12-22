/** The invented song and the timer that the page's notch runs on. */

/** An invented song with our own words, so the page never borrows anyone's lyrics. */
export const SONG = { title: 'Paper Lanterns', artist: 'Ada Field', length: 214 };

export const LINES = [
  'Left the kitchen light on low',
  'Rain is keeping time below',
  'Every window holds a glow',
  'Paper lanterns in a row',
  'Take the long way, take it slow',
  'I know every street we know',
  'Morning finds us even so',
  'Paper lanterns, let them go',
  'Let them go',
];
export const LINE_SECONDS = 4;
export const FIRST_LINE_AT = 48;

export const SONG_START = 61;

/** Loops back before the words run out. */
export const SONG_LOOP_AT = FIRST_LINE_AT + LINES.length * LINE_SECONDS;

export type TimerState = {
  /** Seconds the timer was set for, or 0 when none is running. */
  total: number;
  left: number;
  running: boolean;
};

export const NO_TIMER: TimerState = { total: 0, left: 0, running: false };

export function timerClock(seconds: number) {
  return `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`;
}
