import { useLocation } from 'react-router-dom';

/**
 * react-router stamps the first location of a session with the key `default` and gives
 * every later one a generated key. It is the same on the server and in the browser, so it
 * can decide what renders without a hydration mismatch.
 */
const INITIAL_LOCATION_KEY = 'default';

type EntranceOptions = {
  delay?: number;
  /** Accepted so call sites can describe intent. The CSS animation has one shape. */
  y?: number;
  duration?: number;
  inView?: boolean;
};

type EntranceProps = { 'data-enter'?: ''; style?: { animationDelay: string } };

/**
 * A short fade up when the visitor moves between pages, done in CSS (`[data-enter]` in
 * src/index.css, switched off by prefers-reduced-motion).
 *
 * The first page of a session gets nothing: its HTML is already painted, and hiding it to
 * animate it back in would delay the largest paint and blank the page without scripts.
 * Because of that, framer-motion never ran for most visitors, yet every one of them
 * downloaded it. This replaced it.
 */
export function useEntrance() {
  const { key } = useLocation();
  const isFirstPageOfSession = key === INITIAL_LOCATION_KEY;

  return function entrance({ delay = 0 }: EntranceOptions = {}): EntranceProps {
    if (isFirstPageOfSession) return {};
    return delay
      ? { 'data-enter': '', style: { animationDelay: `${Math.min(delay, 0.3)}s` } }
      : { 'data-enter': '' };
  };
}
