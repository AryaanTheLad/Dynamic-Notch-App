/**
 * Title, description and date for every guide and comparison page.
 *
 * The page component and `scripts/prerender.js` both read this, so the tab title a visitor
 * sees can never drift from the one a search engine was given. Titles stay under 60
 * characters and descriptions under 155. The keyword behind each is in
 * docs/research-2026-12.md, section 3. Change `updated` only when the page really changes.
 */
export const PAGE_META = {
  '/best-mac-notch-apps': {
    title: 'Best Mac Notch Apps in 2026: Free and Paid, Compared',
    crumb: 'Best Mac notch apps',
    description:
      'Mac notch apps compared on price, trial, refund and what each does best: Boring Notch, Atoll, NotchNook, Alcove, Droppy, DynamicLake and Dynamic Notch.',
    updated: '2026-12-22',
    priority: '0.9',
  },
  '/dynamic-island-for-mac': {
    title: 'Dynamic Island for Mac: What Apple Has and How to Get It',
    crumb: 'Dynamic Island for Mac',
    description:
      'Which Macs have Apple’s Dynamic Island, what macOS 27.3 Live Activities do on the rest, and how to get one on any Apple Silicon MacBook, free or paid.',
    updated: '2026-12-22',
    priority: '0.9',
  },
  '/mac-notch-app': {
    title: 'Mac Notch App Guide: What It Does and How to Choose',
    crumb: 'Mac notch apps',
    description:
      'What a MacBook notch app does, which Macs it works on, why menu bar icons vanish behind the notch, and four checks to make before you install one.',
    updated: '2026-12-22',
    priority: '0.9',
  },
  '/mac-lyrics-app': {
    title: 'Synced Lyrics on Mac: Spotify and Apple Music, in the Notch',
    crumb: 'Synced lyrics on a Mac',
    description:
      'See synced Spotify and Apple Music lyrics on your Mac without opening the player, in the notch or on the lock screen. How it works, plus free options.',
    updated: '2026-12-22',
    priority: '0.9',
  },
  '/mac-lock-screen-music-player': {
    title: 'Mac Lock Screen Music Player: How to Get One',
    crumb: 'Music on the Mac lock screen',
    description:
      'How to show what is playing on the Mac lock screen: a small card, album cover, full player or live lyrics for Spotify and Apple Music. Setup and limits.',
    updated: '2026-12-22',
    priority: '0.9',
  },
  '/compare/boring-notch-vs-notchnook-vs-alcove': {
    title: 'Boring Notch vs NotchNook vs Alcove: Which to Pick (2026)',
    crumb: 'Boring Notch vs NotchNook vs Alcove',
    description:
      'Boring Notch, NotchNook and Alcove side by side: price, trial, refund, macOS version, known issues and who each one suits. By the maker of a rival app.',
    updated: '2026-12-22',
    priority: '0.8',
  },
  '/alternatives/notchnook': {
    title: 'NotchNook Alternatives in 2026: Free and One-Time Options',
    crumb: 'NotchNook alternatives',
    description:
      'NotchNook alternatives for Mac with prices, trials and refund terms read from each developer. Free open-source picks and one-time options from $5.99.',
    updated: '2026-12-22',
    priority: '0.8',
  },
  '/alternatives/droppy': {
    title: 'Droppy Alternatives for Mac in 2026: Free and Paid',
    crumb: 'Droppy alternatives',
    description:
      'Looking for a simpler or cheaper Droppy alternative? Dynamic Notch, Alcove, NotchNook, Boring Notch and Atoll compared, with prices, trials and refunds.',
    updated: '2026-12-23',
    priority: '0.8',
  },
  '/alternatives/boring-notch': {
    title: 'Boring Notch Alternatives for Mac: Free and Paid',
    crumb: 'Boring Notch alternatives',
    description:
      'Boring Notch is free and good. If you want clipboard history, weather, notes or a notarized app, compare Atoll, Alcove, NotchNook and Dynamic Notch.',
    updated: '2026-12-22',
    priority: '0.8',
  },
};

export function pageMeta(route) {
  const found = PAGE_META[route];
  if (!found) throw new Error(`no page meta for "${route}" in src/data/pageMeta.js`);
  return found;
}
