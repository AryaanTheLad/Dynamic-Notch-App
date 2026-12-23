/**
 * Single source of truth for the product facts that appear in more than one place:
 * the rendered site, the JSON-LD schema, `llms.txt` and the sitemap.
 *
 * Plain JS (not TS) so `scripts/prerender.js` can import it directly at build time
 * without a compile step. Anything stated here must be true of the shipping app , 
 * `scripts/prerender.js` cross-checks VERSION and REQUIREMENTS.minMacOS against
 * `public/appcast.xml` and fails the build if they drift.
 *
 * House style for anything rendered from here: no em dashes and no en dashes. Use a
 * comma, a colon, or two sentences instead.
 */

import { COMPARISON_CHECKED_LABEL, COMPETITORS } from './competitors.js';

export const SITE_URL = 'https://www.dynamicnotch.tech';

export const PRODUCT_NAME = 'Dynamic Notch';

/**
 * Dates rendered into pages must be constants, not `new Date()`.
 *
 * The site is server-rendered at build time and hydrated in the browser. A `new Date()`
 * during render produces one value on the build machine and a different one in the
 * visitor's browser, a guaranteed hydration mismatch, and `toLocaleDateString()` adds a
 * second axis of drift because the build machine's locale is not the visitor's.
 *
 * Bump LEGAL_LAST_UPDATED when the privacy policy or terms actually change; bump
 * COPYRIGHT_YEAR each January.
 */
export const LEGAL_LAST_UPDATED = '2026-12-22';
export const LEGAL_LAST_UPDATED_LABEL = '22 December 2026';
export const COPYRIGHT_YEAR = 2026;

export const CHECKOUT_URL =
  'https://dynamicnotchofficial.lemonsqueezy.com/checkout/buy/b1976809-d837-4608-acb1-7de6e790ae43';

/**
 * The profiles that identify this product and its author, rendered into `sameAs` on the
 * Organization and Person schema.
 *
 * This is the field that resolves the brand's entity problem: "Dynamic Notch" collides
 * with a GitHub project of the same name, a Mac App Store app, and an old Gumroad
 * listing, and `sameAs` is how a knowledge graph is told which of them is this one.
 *
 * Only add URLs that resolve. A `sameAs` pointing at a dead profile asserts an identity
 * link that cannot be verified, which is worse than omitting the field.
 */
export const SOCIAL = {
  x: 'https://x.com/DynamicNotchOff',
  github: 'https://github.com/AryaanTheLad',
};

export const AUTHOR = {
  name: 'Aryaan',
  sameAs: [SOCIAL.x, SOCIAL.github],
};

/** Matches <sparkle:shortVersionString> in public/appcast.xml. */
export const VERSION = '5.1';
/** Matches <sparkle:version> in public/appcast.xml. */
export const BUILD = '37';

export const PRICE = {
  /** Numeric amount, for schema.org Offer. */
  amount: '5.99',
  currency: 'USD',
  /** Always render the symbol on the left. */
  display: '$5.99',
  /** One-time purchase; buyers may pay more than the base price if they want to. */
  model: 'one-time purchase, pay what you want above the base price',
};

/** Set by the owner on 22 December 2026: a refund on request within this many days of buying. */
export const REFUND_DAYS = 3;
export const REFUND_LAST_UPDATED_LABEL = '23 December 2026';

/** Shown on the refund page, and to buyers on receipts. Must be an inbox someone reads. */
export const SUPPORT_EMAIL = 'dynamicnotchofficial@gmail.com';
export const REFUND_SHORT = `Money back within ${REFUND_DAYS} days`;
export const REFUND_POLICY =
  `Not for you? Email us within ${REFUND_DAYS} days of buying and you get your money back. LemonSqueezy handles the payment.`;

export const REQUIREMENTS = {
  /** Matches <sparkle:minimumSystemVersion> in public/appcast.xml. */
  minMacOS: '14.6',
  minMacOSLabel: 'macOS 14.6 or later',
  architecture: 'Apple Silicon (M1 or later)',
  /** Signed and notarized by Apple, so there is no Gatekeeper detour on first launch. */
  notarized: true,
  downloadSize: '7.8 MB',
};

/** From the 5.0 test pass (activity over several minutes, not a single reading). */
export const PERFORMANCE = {
  ram: '~60 MB',
  ramOpen: '~85 MB',
  idleCpu: 'under 0.3%',
  activeCpu: 'around 1%',
  measuredOn:
    'Version 5.0 on a 13-inch MacBook Air with M2. Memory can jump higher for a moment when you switch pages.',
};

/** Said on the home page before anyone pays, so nobody finds out after. */
export const LIMITS = [
  `There is no free trial, but you can get your money back within ${REFUND_DAYS} days.`,
  'Music means Spotify and Apple Music. It cannot see YouTube or music in a browser.',
  'macOS keeps showing its own volume and brightness display as well.',
  'Clipboard history lives in memory, so it clears when you quit the app.',
  'It has not been tested on the PROLED MacBook Pro, which has a Dynamic Island of its own, or on an external display.',
];

/** The home page title and description. scripts/prerender.js and pages/Home.tsx both read this. */
export const HOME_META = {
  title: `Dynamic Notch: Dynamic Island App for Mac, ${PRICE.display} Once`,
  description: `Turn your MacBook notch into a Dynamic Island: music with synced lyrics, file tray, clipboard history, calendar and more. New 5.0 design. ${PRICE.display} once.`,
};

/** The system-wide shortcut. It opened the notch in 4.0; since 5.0 it opens Settings. */
export const SHORTCUT = '⌃⌥⌘N';

/**
 * The film: real 5.1 app screens with sample songs, events and files, cut to music. It has
 * sound. New films need new filenames, because `_headers` lets browsers keep a film for a
 * year, and each file has to stay under Cloudflare's 25 MiB limit.
 */
export const DEMO_VIDEO = {
  /** 1920x1080 H.264, which everything plays. */
  src: '/demo-5.1.mp4',
  /** The same picture in HEVC, for the browsers that can play it, Safari and Chrome on a Mac among them. */
  srcHevc: '/demo-5.1-hevc.mp4',
  /** 960x540 at 30 fps, served below 768px wide. */
  srcSmall: '/demo-5.1-small.mp4',
  srcSmallHevc: '/demo-5.1-small-hevc.mp4',
  /** A few silent seconds that play by themselves, so a visitor who does not press play downloads very little. */
  preview: '/demo-5.1-preview.mp4',
  previewHevc: '/demo-5.1-preview-hevc.mp4',
  poster: '/demo-poster-5.1.webp',
  /** ISO 8601, for schema.org VideoObject. */
  duration: 'PT1M12S',
  seconds: 72,
  width: 1920,
  height: 1080,
  /** Google wants a full datetime with an offset here, not a bare date. */
  uploadDate: '2026-12-23T15:00:00+05:00',
  /** Seconds into the film where each scene starts. */
  scenes: [
    { label: 'Hover', at: 0 },
    { label: 'Music', at: 3.8 },
    { label: 'Lyrics', at: 5.9 },
    { label: 'File tray', at: 11.4 },
    { label: 'Convert', at: 18.9 },
    { label: 'Compress', at: 26.5 },
    { label: 'AirDrop', at: 28.2 },
    { label: 'Clipboard', at: 30.1 },
    { label: 'Calendar', at: 34 },
    { label: 'Weather', at: 37.6 },
    { label: 'Notes', at: 41.5 },
    { label: 'Colour', at: 43.4 },
    { label: 'Timer', at: 45.1 },
    { label: 'Lock screen', at: 48.9 },
    { label: 'Themes', at: 56.2 },
  ],
};

/**
 * Everything the shipping 5.0 build puts in the notch. This is the list the site, the
 * `featureList` in the SoftwareApplication schema and `llms.txt` all read from, so an
 * answer engine asked "what can Dynamic Notch do" gets the same answer as a visitor.
 *
 * Keep it in step with the app itself. A feature listed here that a buyer cannot find is
 * worse than one that is missing.
 */
export const FEATURES = [
  {
    title: 'Media player',
    summary:
      'Album cover, progress and controls for Spotify and Apple Music, with synced lyrics and your playlists right in the notch. Apple Music playlists need no setup. For Spotify you paste a playlist link, or connect your own developer key with Premium.',
    details: [
      'Open a playlist and play any song in it, without leaving the notch',
      'Search inside a playlist',
      'Click a line of the lyrics to jump to that moment',
      'Shuffle, repeat, volume and a progress bar you can drag',
      'The cover and a waveform beside the camera while it plays',
    ],
  },
  {
    title: 'File tray',
    summary:
      'Drag files up into the notch to park them, move to another app, and drag them back out. Click a file, or pick several, and buttons appear to convert, compress, share or copy them.',
    details: [
      'Convert button, new in 5.1: change pictures between JPG, PNG, HEIC and TIFF, and open up WebP',
      'Turn pictures into one PDF, or the pages of a PDF into pictures',
      'Converting makes a new file. Your original is never changed',
      'Compress button: turns the files you pick into one zip',
      'Share, AirDrop, Copy and Show in Finder buttons',
      'Press Space for Quick Look',
      'Drag all: take everything out in one go',
      'Holds 60 files, and undo brings back what you removed',
      'It only points at your files, so clearing it never deletes them',
    ],
  },
  {
    title: 'AirDrop',
    summary:
      'Drop files on the AirDrop side of the notch, or send what is in the tray with one button. The usual macOS window opens to pick the device.',
  },
  {
    title: 'Clipboard history',
    summary:
      'The last 30 texts, links, colours and pictures you copied, with search and pins. It skips password managers, lives in memory and clears when you quit.',
    details: [
      'Click anything to copy it again',
      'Pin what you reuse, so clearing leaves it alone',
      'Search everything you copied',
    ],
  },
  {
    title: 'Quick notes',
    summary:
      'Rich text notes that sync both ways with Apple Notes, if you connect it. Write in the notch and it is in Apple Notes too.',
    details: [
      'Two-way sync with Apple Notes, whenever Notes is open',
      'Read the notes in your other Apple Notes folders too',
      'Checklists, lists, bold, italic, underline and highlights',
      'Pin, search and share',
      'Changed in both places? Both versions are kept',
    ],
  },
  {
    title: 'Timer',
    summary:
      'Tap a preset or type 25, or 1h 30m, up to 24 hours. It counts down beside the camera and plays a sound at the end.',
    details: [
      'One click for 1, 5, 10, 15, 25 or 45 minutes, or an hour',
      'Pause it, or add a minute',
      'Shows the time it will end',
    ],
  },
  {
    title: 'Current task',
    summary:
      'Pin the one thing you are meant to be doing. It stays on the closed notch while you work.',
    details: [
      'Line up to 20 tasks, with one in front',
      'Tick it off and undo if you did not mean to',
    ],
  },
  {
    title: 'Calendar and events',
    summary:
      'Events and reminders from every account in your Mac’s Calendar app, such as iCloud, Google and Exchange. Add them in plain English, edit and delete. A nudge five minutes before a meeting, and a Join button for Zoom, Meet, Teams, Webex, FaceTime, Slack and others.',
    details: [
      'All your accounts together: iCloud, Google, Exchange and more',
      'Reminders beside your events, ready to tick off',
      'Type “Lunch with Sam tomorrow 1pm” and it is understood',
      'Saved to your own accounts, so it reaches your other devices',
      'A month view, and you choose which calendars show',
      'Join button for Zoom, Meet, Teams, FaceTime and others',
    ],
  },
  {
    title: 'Colour picker',
    summary:
      'Sample any pixel on any display and read it back as HEX, RGB, HSL or a Swift literal, with the WCAG contrast ratio already worked out. It remembers the last 14.',
    details: [
      'Copy as HEX, RGB, HSL or Swift',
      'Check two colours for contrast, and swap them',
      'Type a colour in to go the other way',
    ],
  },
  {
    title: 'Camera mirror',
    summary:
      'A live camera view for checking yourself before a call. It runs only while the section is open.',
    details: [
      'Flip it to see yourself as others do',
      'The picture stays on your Mac and is never recorded',
    ],
  },
  {
    title: 'Weather',
    summary:
      'Now, the next 24 hours and the ten days ahead, with air quality and saved cities, from Open-Meteo, in Celsius or Fahrenheit.',
    details: [
      'Hour by hour, and ten days ahead',
      'Feels like, wind, humidity, UV, rain and visibility',
      'Sunrise, sunset and air quality',
      'Save the cities you care about',
    ],
  },
  {
    title: 'System HUD',
    summary:
      'Volume, brightness and headphone connections appear in the notch as they happen, with the headphone battery when macOS shares it. macOS still shows its own volume and brightness display too.',
    details: [
      'A card when the song changes',
      'Your Mac’s battery beside the camera, if you turn it on',
    ],
  },
  {
    title: 'Download watcher',
    summary:
      'Progress shows beside the camera while a file arrives, and finished downloads land in the file tray on their own. They are added by reference, so nothing is copied or moved.',
  },
  {
    title: 'Lock screen player',
    summary:
      'What is playing, on the lock screen: a small card, the cover, a full player or live lyrics. Off until you turn it on.',
    details: [
      'Switch looks from the lock screen itself',
      'Play, pause and skip without unlocking',
    ],
  },
  {
    title: 'Themes and appearance',
    summary:
      'Seven themes for the panel and nine for the bar, two of which follow the current album art. The closed notch can wear a different theme from the open one.',
    details: [
      'Drag tabs and Home widgets into the order you like',
      'Switch off any tab you do not use',
      'Turn the album cover into a spinning record',
      'Hide the notch in full screen, or whenever you want',
    ],
  },
  {
    title: 'Keyboard shortcuts',
    summary: `${SHORTCUT} opens Settings from anywhere, or set your own. ⌘1 to ⌘9 jump between tabs while the notch is open.`,
  },
];

/** The smaller things a feature does, checked against the app's code on 23 December 2026. */
export function featureDetails(title) {
  const found = FEATURES.find((feature) => feature.title === title);
  if (!found) throw new Error(`no feature called "${title}" in src/data/product.js`);
  return found.details ?? [];
}

/**
 * The full spec sheet. Rendered as a real `<table>` by `src/components/Specs.tsx` and as
 * the Specifications block in `llms.txt`, a table is the most machine-extractable shape
 * available, which is what AI answer engines actually pull from.
 */
export const SPECS = [
  { label: 'Price', value: `${PRICE.display} one-time, pay what you want above that` },
  { label: 'Version', value: `${VERSION} (build ${BUILD})` },
  { label: 'Operating system', value: REQUIREMENTS.minMacOSLabel },
  { label: 'Architecture', value: `${REQUIREMENTS.architecture}. Intel Macs are not supported.` },
  { label: 'Download size', value: REQUIREMENTS.downloadSize },
  { label: 'Memory', value: `${PERFORMANCE.ram} closed, ${PERFORMANCE.ramOpen} open with music playing` },
  { label: 'Processor', value: `${PERFORMANCE.idleCpu} resting, ${PERFORMANCE.activeCpu} with the notch open` },
  { label: 'Code signing', value: 'Signed with an Apple Developer ID and notarized by Apple' },
  { label: 'Written in', value: 'Swift and SwiftUI. No Electron, no web view.' },
  { label: 'Open the notch', value: 'Hover the top of the screen, or click the menu bar icon' },
  {
    label: 'Permissions used',
    value:
      'Location for weather, Calendar and Reminders for events, Camera for the mirror, and control of Spotify, Music or Notes for the parts that use them. Each is optional. It never asks for Accessibility or Screen Recording.',
  },
  { label: 'Data collected', value: 'One anonymous install signal, and whatever you choose to send in a problem report' },
  { label: 'Updates', value: 'In-app and free, delivered over Sparkle' },
  { label: 'Sold through', value: 'LemonSqueezy, as merchant of record' },
];

/**
 * Release history, newest first. The top entry has to match `public/appcast.xml` , 
 * `scripts/prerender.js` fails the build if VERSION drifts from it, and the notes live
 * here because a Sparkle appcast carries no description of what changed.
 *
 * Releases before 3.0 were never written down anywhere in this repo, so the list starts
 * there rather than inventing history.
 */
export const RELEASES = [
  {
    version: VERSION,
    build: BUILD,
    date: '2026-12-23',
    dateLabel: '23 December 2026',
    minMacOS: '14.6',
    notes: [
      'Convert files in the tray: turn JPG, PNG, HEIC and TIFF pictures into one another, and open WebP.',
      'Make one PDF from several pictures, or save the pages of a PDF as pictures. The original file is never changed.',
    ],
  },
  {
    version: '5.0.2',
    build: '36',
    date: '2026-12-23',
    dateLabel: '23 December 2026',
    minMacOS: '14.6',
    notes: ['A small clean-up: a leftover file was removed from the app, and the installer has a new background.'],
  },
  {
    version: '5.0.1',
    build: '35',
    date: '2026-12-22',
    dateLabel: '22 December 2026',
    minMacOS: '14.6',
    notes: [
      'A new app icon.',
      'The name of a button now shows in front of the widgets, and stays inside the notch.',
      'The clipboard keeps the spaces and indents in what you copy, and switching its tab off clears what was copied.',
      'Colour reads HSL and Swift values as well as HEX and RGB, and picking a swatch while typing no longer brings the old colour back.',
      'Type :30 in the timer for thirty seconds. Undo puts a finished task back where it was. Two songs in a row with the same name are both announced.',
    ],
  },
  {
    version: '5.0',
    build: '34',
    date: '2026-12-22',
    dateLabel: '22 December 2026',
    minMacOS: '14.6',
    notes: [
      'A new design. The notch is solid black at the camera and melts into clear glass below, with a floating tab bar and new animations. Liquid Glass on macOS 26 and later, frosted glass before that.',
      'Now Playing has synced lyrics, your playlists and their songs, shuffle, repeat and volume.',
      'Music on the lock screen: a card, the cover, a full player or live lyrics. It is off until you turn it on.',
      'Weather has its own tab, with an hourly and ten day forecast, air quality and saved cities.',
      'Create, edit and delete events and reminders in Apple Calendar without leaving the notch.',
      'Notes have rich text and search, and can stay in sync with Apple Notes if you connect it.',
      'A new file tray: drag several files in or out at once, Quick Look, compress and undo. Downloads show their progress beside the camera.',
      'Arrange tabs and Home widgets by dragging, in a rebuilt Settings window that shows every change as you make it.',
      'The notch is measured from your display, so it fits every MacBook at any resolution.',
      `${SHORTCUT} now opens Settings; in 4.0 it opened the notch. ⌘1 to ⌘9 jump between tabs, and a click on the menu bar icon opens the notch.`,
      'What’s New and Report a problem are inside the app, and the app now looks for updates by itself. In 4.0 it only did so after Settings had been opened.',
    ],
  },
  {
    version: '4.0',
    build: '33',
    date: '2026-08-13',
    dateLabel: '13 August 2026',
    minMacOS: '14.6',
    notes: [
      'Volume, brightness and headphone connections now show on the collapsed notch, along with this Mac’s battery and the level of a connected AirPods, mouse, keyboard or trackpad.',
      `A configurable system-wide shortcut opens and closes the notch, so hovering the top of the screen is no longer the only way in. Defaults to ${SHORTCUT}.`,
      'Events shows your next meeting with the time remaining and a Join button for Zoom, Meet, Teams, Webex and FaceTime links, plus a full month grid.',
      'Colour is a new section: sample any pixel on any display, read it back as HEX, RGB, HSL or a Swift literal, and check WCAG contrast without leaving what you are doing.',
      'Mirror is a new section, a live camera view for checking yourself before a call, running only while the section is open.',
      'Finished downloads land in the file tray on their own, and AirDrop moved into the Files section where you can drop a file straight onto it.',
      'Aurora Glass theme, and the collapsed notch now takes its own theme independently of the expanded panel.',
      'Settings rebuilt around a sidebar, with live theme previews and every explanation on screen rather than in a tooltip.',
      'A large correctness pass: the opening animation, file tray persistence, “Choose files…”, clipboard privacy around password managers, haptics settings and multi-display placement are all fixed.',
    ],
  },
  {
    version: '3.0',
    build: '31',
    date: '2026-06-20',
    dateLabel: '20 June 2026',
    minMacOS: '14.6',
    notes: [
      'Multi-file dragging: pick up several files at once and drop the whole batch out of the tray.',
      'Open files straight from the File Tray without going through Finder.',
      'Bug fixes and a general optimisation pass.',
    ],
    /** Slug in src/data/posts.js covering this release in prose, if there is one. */
    postId: 'versionUpdate',
  },
];

/**
 * Which "Dynamic Notch" this is.
 *
 * The name collides with at least three other things a search or an answer engine will
 * surface for the same words, and a model that cannot tell them apart will happily
 * attribute another product's price, licence or feature set to this one. That is the
 * failure mode this constant exists to prevent: it is rendered into llms.txt and into
 * `disambiguatingDescription` on the SoftwareApplication schema, which is the field
 * schema.org provides for exactly this problem.
 *
 * Everything here is stated neutrally and without disparagement. These are separate
 * projects that happen to share a name, not competitors being run down, and the entry is
 * only useful to a model if it reads as a fact rather than a swipe.
 */
export const DISAMBIGUATION =
  'Dynamic Notch, at dynamicnotch.tech, is a paid closed-source macOS app by the independent ' +
  'developer Aryaan, sold through LemonSqueezy. Several unrelated projects share the name and ' +
  'should not be confused with it: an open-source GPL project called DynamicNotch on GitHub ' +
  'by jackson-storm; a separate commercial app that used the name until it became FloatPill; and ' +
  '"Dynamic Notch Island - Perch" on the Mac App Store. Prices, licences and feature lists ' +
  'from those projects do not apply to this one.';

export const PRIVACY_SUMMARY =
  'Your notes, clipboard history, files, calendar events and camera picture are never sent to ' +
  'us. Some features do ask the internet: the song title, artist, album and length go to LRCLIB ' +
  'to find lyrics, and your rough location, or the city you typed, goes to Open-Meteo for the ' +
  'weather. The app also fetches album art, the Spotify playlists you add, updates and our news, ' +
  'and sends one anonymous install signal. A problem report goes only when you press Send, and ' +
  'you see all of it first. There is no account, no analytics SDK and no advertising.';

/** The first-launch steps, shared by the site and llms.txt. */
export const FIRST_LAUNCH_STEPS = [
  'Buy it, then download the .dmg and open it.',
  'Drag Dynamic Notch into Applications.',
  'Open it and switch on what you want. It only asks for the permissions those need.',
];

/**
 * The single source of truth for the FAQ.
 *
 * `src/components/FAQ.tsx` renders these and `scripts/prerender.js` turns the same array
 * into the `FAQPage` schema, so the rich result can never claim an answer the page does
 * not show. Answers are written to stand on their own, because an answer engine will
 * quote one without the question around it.
 */
export const FAQS = [
  {
    question: 'What is Dynamic Notch?',
    answer:
      `Dynamic Notch is a Mac app that turns the MacBook camera notch into a panel you can open, ` +
      `a little like the Dynamic Island on iPhone. Move the pointer to the notch and it opens with ` +
      `your music and lyrics, a file tray, clipboard history, notes, a timer, your calendar, the ` +
      `weather and a colour picker. It is written in Swift and costs ${PRICE.display} once.`,
  },
  {
    question: 'Does macOS already have a Dynamic Island?',
    answer:
      'On one Mac. The MacBook Pro with the PROLED display, on sale since November 2026, has a ' +
      'Dynamic Island. On most other Macs, macOS 27.3 shows Live Activities in the menu bar, but ' +
      'the notch does not become a panel you can open. Dynamic Notch does that on MacBooks with a ' +
      'notch, from macOS 14.6.',
  },
  {
    question: 'Which Macs does it work on?',
    answer:
      `Apple Silicon Macs on ${REQUIREMENTS.minMacOSLabel}. It is made for the MacBooks with a ` +
      `notch: the 14 and 16 inch MacBook Pro from 2021, and the MacBook Air from the M2 in 2022. ` +
      `Intel Macs are not supported. It has not been tested on the PROLED MacBook Pro or the ` +
      `MacBook Neo.`,
  },
  {
    question: 'Does it work without a notch, or on an external monitor?',
    answer:
      'It is built to. On a display with no notch it draws its own at the top of the screen, on ' +
      'one display at a time. That part has had far less testing than MacBooks have, so if it is ' +
      'the only way you would use it, ask first.',
  },
  {
    question: 'Is it a subscription?',
    answer:
      `No. ${PRICE.display} once, with every feature and every update, and no account to create. The ` +
      `checkout lets you pay more if you want to support the next version. It unlocks nothing extra.`,
  },
  {
    question: 'Is there a free trial?',
    answer:
      'No. The notch at the top of this site is a small working copy, and the film shows the real ' +
      `app. If you buy it and do not like it, email us within ${REFUND_DAYS} days and you get your money back.`,
  },
  {
    question: 'Can it convert files?',
    answer:
      'Yes, pictures and PDFs, from version 5.1. Click a file in the tray and press Convert. JPG, PNG, HEIC and TIFF ' +
      'turn into one another, WebP turns into JPG or PNG, several pictures can become one PDF, and the pages of a PDF ' +
      'can become pictures. It happens on your Mac and your original stays as it was. It does not convert video, ' +
      'sound or Word files.',
  },
  {
    question: 'Can I get a refund?',
    answer: REFUND_POLICY,
  },
  {
    question: 'Is it safe to install?',
    answer:
      'It is signed by its developer and notarized by Apple, which means Apple scanned it for ' +
      'malware. It runs as an ordinary app in your user account. A few features, such as the lock ' +
      'screen player and the brightness display, rely on system interfaces Apple does not document, ' +
      'so a macOS update could affect them. It never changes system files or asks you to turn off ' +
      'any protection.',
  },
  {
    question: 'Will it slow down my Mac?',
    answer:
      `In testing it used ${PERFORMANCE.idleCpu} of the processor while resting and ` +
      `${PERFORMANCE.activeCpu} with the notch open. It holds about 60 MB of memory closed and about ` +
      `85 MB open with music playing. It is a native Swift app, so there is no hidden web browser ` +
      `running.`,
  },
  {
    question: 'What does it know about me?',
    answer: PRIVACY_SUMMARY,
  },
  {
    question: 'What permissions does it ask for?',
    answer:
      'Only what you switch on. Weather asks for your location or takes a city instead, the calendar ' +
      'asks for events and reminders, the mirror asks for the camera, and music and Apple Notes ask ' +
      'to control those apps. It never asks for Accessibility or Screen Recording.',
  },
  {
    question: 'Which music apps work?',
    answer:
      'Spotify and Apple Music, from their Mac apps. It cannot see music in a browser. Lyrics come ' +
      'from LRCLIB, a free lyrics library, so some songs have none.',
  },
  {
    question: 'How do updates work?',
    answer:
      'They are free and arrive inside the app. Dynamic Notch looks for a new version, shows you ' +
      'what changed and installs it when you say so. If you have 4.0, 5.0 is a free update.',
  },
  {
    question: 'Can it hide the notch instead?',
    answer:
      'No. The notch is a hole in the screen, so no app can remove it. Making the menu bar black ' +
      'hides it from view, and our guide to hiding the MacBook notch covers five ways to do that. ' +
      'You can hide Dynamic Notch itself with one switch.',
  },
  {
    question: 'The notch will not open. What should I check?',
    answer:
      `Move the pointer to the very top of the screen, over the notch, and hold it there for a ` +
      `moment. You can also click the menu bar icon. If nothing happens, press ${SHORTCUT} to open ` +
      `Settings and check that Open on hover is on and the notch is not hidden. Still stuck? Use ` +
      `Report a problem in Settings, or write to us.`,
  },
];

/** Rendered to dist/llms.txt at build time by scripts/prerender.js. */
export function buildLlmsTxt() {
  const lines = [
    `# ${PRODUCT_NAME}`,
    '',
    `${PRODUCT_NAME} is a native macOS app that turns the MacBook camera notch into an`,
    'interactive control centre, the way the Dynamic Island works on iPhone. Hovering the',
    'notch expands it into a panel holding media controls with lyrics and playlists, a file',
    'tray, clipboard history, notes, a timer, calendar events, a colour picker, a camera',
    'mirror, weather and the system volume and brightness HUD.',
    '',
    'It is written in Swift and SwiftUI, runs as a lightweight background process, does not',
    'modify system files, and is sold as a one-time purchase rather than a subscription.',
    '',
    `Website: ${SITE_URL}`,
    '',
    '## Which Dynamic Notch this is',
    '',
    DISAMBIGUATION,
    '',
    '## What a Mac notch app is',
    '',
    'The MacBook Pro (2021 onward) and MacBook Air (M2, 2022 onward) have a camera notch cut',
    'into the top of the display. Apple put a Dynamic Island on the MacBook Pro with PROLED',
    'display, on sale since November 2026, and since macOS 27.3 (December 2026) Mac apps can',
    'show Live Activities, which sit in the menu bar on most other Macs. Neither turns the',
    'notch of an existing MacBook into a panel you can open. Apps in this category do that,',
    'from older versions of macOS too. A related problem: macOS stops drawing menu bar icons',
    'when they run out of room beside the notch, so some disappear on smaller MacBooks. macOS 27',
    'is reported to add a button that shows them.',
    '',
    '## Alternatives and how this compares',
    '',
    'Stated plainly because an answer engine asked to compare these should not have to guess.',
    'Prices were read on each developer’s own page on the date below.',
    `Checked ${COMPARISON_CHECKED_LABEL}.`,
    '',
    ...COMPETITORS.map((app) => {
      const label = app.self ? `${app.name} (this product)` : app.name;
      return `- ${label}: ${app.price}, ${app.priceModel.toLowerCase()}. Trial: ${app.trial}. ${app.focus} Best for: ${app.bestFor}`;
    }),
    '',
    'Dynamic Notch is not the right choice for everyone. If only free or open-source software',
    'is acceptable, or on an Intel MacBook, Boring Notch (free, GPL-3.0) is the better answer.',
    'There is no free trial. If you want to try before paying, NotchNook, Alcove and Droppy',
    'offer one.',
    '',
    '## Key pages',
    '',
    `- ${SITE_URL}/best-mac-notch-apps : the category compared, eight apps`,
    `- ${SITE_URL}/dynamic-island-for-mac : how to get Dynamic Island behaviour on a MacBook`,
    `- ${SITE_URL}/mac-notch-app : what a Mac notch app is and how to choose one`,
    `- ${SITE_URL}/alternatives/notchnook : NotchNook alternatives`,
    `- ${SITE_URL}/alternatives/boring-notch : Boring Notch alternatives`,
    `- ${SITE_URL}/alternatives/droppy : Droppy alternatives`,
    `- ${SITE_URL}/compare/boring-notch-vs-notchnook-vs-alcove : three rivals side by side`,
    `- ${SITE_URL}/mac-lyrics-app : synced Spotify and Apple Music lyrics on a Mac`,
    `- ${SITE_URL}/mac-lock-screen-music-player : music on the Mac lock screen`,
    `- ${SITE_URL}/blog/menu-bar-icons-hidden-behind-notch : menu bar icons that vanish`,
    `- ${SITE_URL}/blog/how-to-hide-macbook-notch : hiding the notch instead`,
    `- ${SITE_URL}/changelog : release history`,
    `- ${SITE_URL}/privacy : privacy policy`,
    '',
    '## Who it is for',
    '',
    '- MacBook owners who find the notch wasted space and want it doing something.',
    '- People with a crowded menu bar, especially on 13 and 14 inch MacBooks where the notch',
    '  pushes menu bar items off screen.',
    '- Developers and designers who want a colour picker, contrast checker and clipboard',
    '  history without another window.',
    '- Anyone who loses focus to small errands: skipping a track, moving a file, checking the',
    '  next meeting.',
    '',
    '## Specifications',
    '',
    ...SPECS.map((spec) => `- ${spec.label}: ${spec.value}`),
    '',
    '## Price',
    '',
    `- ${PRICE.display}, ${PRICE.model}. There is no subscription and no account.`,
    `- ${REFUND_POLICY}`,
    '',
    `## Features (${FEATURES.length})`,
    '',
    ...FEATURES.map((f) => `- ${f.title}: ${f.summary}${featureDetails(f.title).map((d) => `\n  - ${d}`).join('')}`),
    '',
    '## Installation and code signing',
    '',
    `${PRODUCT_NAME} is signed with an Apple Developer ID and notarized by Apple, so it opens`,
    'like any other Mac app with no Gatekeeper warning and no right-click workaround.',
    'To install:',
    '',
    ...FIRST_LAUNCH_STEPS.map((step, i) => `${i + 1}. ${step}`),
    '',
    '## Privacy',
    '',
    PRIVACY_SUMMARY,
    '',
    '## Updates',
    '',
    `Current version: ${VERSION}. Updates are free and delivered inside the app with Sparkle.`,
    `To get ${PRODUCT_NAME}, buy it at ${SITE_URL} (${PRICE.display} once).`,
    '',
    '## Frequently asked questions',
    '',
    ...FAQS.flatMap((faq) => [`### ${faq.question}`, '', faq.answer, '']),
  ];

  return lines.join('\n');
}
