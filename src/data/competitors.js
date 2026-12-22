/**
 * The other apps in the MacBook notch category, and the honest read on each.
 *
 * The home page table, the comparison pages, the alternative pages and `llms.txt` all read
 * from here, so one rival's price can never be quoted three ways on three pages.
 *
 * Rules for anything added here:
 *
 * 1. Every price, trial and refund window was read on the developer's own page or
 *    repository on COMPARISON_CHECKED, never off someone else's roundup. The evidence is in
 *    docs/research-2026-12.md. NotchNook's sale price ends on 31 December 2026: re-check it.
 * 2. `focus` is what the app is genuinely good at, written as though its developer were
 *    reading it. No strawmen.
 * 3. "Not stated" is a fine answer. A guess is not.
 */

/** Rendered on the comparison pages so the reader knows how fresh the figures are. */
export const COMPARISON_CHECKED = '2026-12-22';
export const COMPARISON_CHECKED_LABEL = '22 December 2026';

export const COMPETITORS = [
  {
    id: 'dynamic-notch',
    name: 'Dynamic Notch',
    self: true,
    url: '/',
    price: '$5.99',
    amount: '5.99',
    currency: 'USD',
    priceModel: 'One-time',
    trial: 'No',
    refund: '3 days',
    openSource: false,
    minMacOS: 'macOS 14.6',
    architecture: 'Apple Silicon',
    focus:
      'Sixteen features for $5.99: music with synced lyrics, a lock screen player, a file tray that converts pictures and PDFs, ' +
      'AirDrop, clipboard history, notes, a timer, calendar editing, a colour picker with contrast, a ' +
      'camera mirror, weather and volume and brightness.',
    bestFor: 'Replacing several menu bar utilities at once with one small payment.',
    tradeoff:
      'No free trial, Apple Silicon only, and not open source. It has not been tested on the PROLED ' +
      'MacBook Pro.',
  },
  {
    id: 'boring-notch',
    name: 'Boring Notch',
    url: 'https://github.com/TheBoredTeam/boring.notch',
    price: 'Free',
    amount: '0',
    currency: 'USD',
    priceModel: 'Open source',
    trial: 'Free anyway',
    refund: 'Free',
    openSource: true,
    license: 'GPL-3.0',
    minMacOS: 'macOS 14',
    architecture: 'Apple Silicon and Intel',
    focus:
      'The best-known open-source option, with 11.6k GitHub stars. Music controls with a visualiser, ' +
      'a file shelf with AirDrop, a calendar, and its own volume, brightness and keyboard light displays.',
    bestFor: 'Anyone who wants the source, a GPL licence, and no payment at all.',
    tradeoff:
      'It is not notarized by Apple, so macOS warns you the first time and you have to allow it by ' +
      'hand. The last stable release was November 2025, with test versions since. Support is GitHub ' +
      'issues.',
  },
  {
    id: 'atoll',
    name: 'Atoll',
    url: 'https://github.com/Ebullioscopic/Atoll',
    price: 'Free',
    amount: '0',
    currency: 'USD',
    priceModel: 'Open source',
    trial: 'Free anyway',
    refund: 'Free',
    openSource: true,
    license: 'GPL-3.0',
    minMacOS: 'macOS 14.6',
    architecture: 'Not stated',
    focus:
      'A newer open-source app built on Boring Notch, with 5.5k GitHub stars. Media, live activities, ' +
      'timers, volume and brightness displays, lock screen features and extensions.',
    bestFor: 'Free software fans who want timers and lock screen features too.',
    tradeoff: 'A community project, so help comes from GitHub issues.',
  },
  {
    id: 'notchnook',
    name: 'NotchNook',
    url: 'https://lo.cafe/notchnook',
    price: '$15 on sale, or $3 a month',
    amount: '15.00',
    currency: 'USD',
    priceModel: 'One-time or monthly',
    priceNote:
      'The $15 Pro price is a sale that ends on 31 December 2026. A smaller Classic version is $10 ' +
      'once or $2 a month.',
    trial: '48 hours',
    refund: '7 days',
    openSource: false,
    minMacOS: 'macOS 14.6',
    architecture: 'Apple Silicon (Classic also runs on Intel)',
    focus:
      'One of the first in the category and the one with the longest feature list: lyrics, calendar, ' +
      'a tray, clipboard, a teleprompter, a file converter and approvals for AI coding agents.',
    bestFor: 'People who want the most features, or who use AI coding agents all day.',
    tradeoff: 'Costs more, and the full feature list needs the Pro version.',
  },
  {
    id: 'alcove',
    name: 'Alcove',
    url: 'https://tryalcove.com',
    price: '$12.99',
    amount: '12.99',
    currency: 'USD',
    priceModel: 'One-time',
    trial: '72 hours',
    refund: '14 days',
    openSource: false,
    minMacOS: 'macOS 15',
    architecture: 'Not stated',
    focus:
      'Closest in spirit to Apple’s own Dynamic Island: live activities, notifications, gestures, ' +
      'volume and brightness displays and lock screen widgets. One licence covers three devices.',
    bestFor: 'People who care most about animation and an iPhone feel.',
    tradeoff: 'Needs macOS 15, and it is more about glancing than about tools like notes or a clipboard.',
  },
  {
    id: 'droppy',
    name: 'Droppy',
    url: 'https://getdroppy.app',
    price: '$9.99',
    amount: '9.99',
    currency: 'USD',
    priceModel: 'One-time',
    trial: '3 days',
    refund: '14 days',
    openSource: false,
    minMacOS: 'macOS 14',
    architecture: 'Apple Silicon and Intel',
    focus:
      'Strongest on files: a tray, links you can share and free iPhone and Android apps, plus lock ' +
      'screen features and more than 55 free add-ons. One licence covers two Macs.',
    bestFor: 'People who share files all day, or want their phone joined in.',
    tradeoff: 'There is a lot in it, so expect to spend time choosing and setting up add-ons.',
  },
  {
    id: 'dynamiclake',
    name: 'DynamicLake',
    url: 'https://www.dynamiclake.com',
    price: '$12.90 or more',
    amount: '12.90',
    currency: 'USD',
    priceModel: 'One-time',
    trial: 'Limited free version',
    refund: '14 days',
    openSource: false,
    minMacOS: 'macOS 14',
    architecture: 'Not stated',
    focus:
      'Dynamic Island style presentation with music, calls, message notifications, file drop, timers, ' +
      'plugins and iPhone Live Activities. One licence covers three devices.',
    bestFor: 'People who want calls and messages in the notch.',
    tradeoff: 'You choose what to pay above $12.90, so it starts at about twice the price of this one.',
  },
  {
    id: 'mediamate',
    name: 'MediaMate',
    url: 'https://wouter01.gumroad.com/l/mediamate',
    price: '€6.99 or more',
    amount: '6.99',
    currency: 'EUR',
    priceModel: 'One-time',
    trial: 'Not stated',
    refund: '14 days',
    openSource: false,
    minMacOS: 'Not stated',
    architecture: 'Not stated',
    focus:
      'Clean iOS-style displays for volume and brightness, plus a Now Playing controller. It does one ' +
      'job and does it tidily.',
    bestFor: 'Replacing the macOS volume display and nothing more.',
    tradeoff: 'Not a general notch app. No file tray, clipboard or notes.',
  },
];

/** The comparison pages lead with the product, so it is always first. */
export const OTHERS = COMPETITORS.filter((app) => !app.self);

export function competitor(id) {
  const found = COMPETITORS.find((app) => app.id === id);
  if (!found) throw new Error(`no competitor with id "${id}" in src/data/competitors.js`);
  return found;
}
