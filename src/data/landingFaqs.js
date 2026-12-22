/**
 * The questions at the foot of each guide, keyed by route.
 *
 * `src/components/FaqSection.tsx` renders these and `scripts/prerender.js` turns the same
 * array into the page's `FAQPage` data, so the two can never disagree.
 *
 * Each answer has to make sense on its own, because it may be quoted without its question.
 * Plain text only, no links. Facts come from docs/research-2026-12.md and product.js.
 */
export const LANDING_FAQS = {
  '/best-mac-notch-apps': [
    {
      question: 'What is the best free Mac notch app?',
      answer:
        'Boring Notch is the best known, with 11.6k GitHub stars, music controls, a file shelf and a calendar. ' +
        'Atoll is built on it and adds timers and lock screen features. Both are free and open source. Boring ' +
        'Notch is not notarized by Apple, so macOS warns you the first time you open it.',
    },
    {
      question: 'Do notch apps work on a Mac without a notch?',
      answer:
        'Some do. Dynamic Notch draws a small black pill at the top of the screen when there is no notch, but it ' +
        'has not been tested on an external display. Check with the maker before you buy one for a Mac mini.',
    },
    {
      question: 'Do Mac notch apps slow down a MacBook?',
      answer:
        'A well-made one should not. We measured Dynamic Notch 5.0 on a MacBook Air with M2 at about 60 MB of ' +
        'memory closed, about 85 MB open with music, and under 0.3% of the processor at rest. We have not ' +
        'measured the others. You can check any app yourself in Activity Monitor.',
    },
    {
      question: 'Are Mac notch apps safe to install?',
      answer:
        'Look for two things. Notarized means Apple scanned the app for malware and knows who published it. Open ' +
        'source means anyone can read the code. Be careful with any app that asks you to turn off System ' +
        'Integrity Protection. None of the apps on this page should need that.',
    },
  ],

  '/dynamic-island-for-mac': [
    {
      question: 'Does macOS have a built-in Dynamic Island?',
      answer:
        'Only on one Mac. The 14 and 16 inch MacBook Pro with the PROLED display, sold since November 2026, has a ' +
        'Dynamic Island. On other Macs, macOS 27.3 shows Live Activities in the menu bar, which is not the same ' +
        'as a notch you can open.',
    },
    {
      question: 'Can I get a Dynamic Island on a MacBook Air?',
      answer:
        'Yes, with an app. Any MacBook Air with a notch works, which means the 13 inch from 2022 and the 15 inch ' +
        'from 2023. Boring Notch is free. Dynamic Notch is $5.99 once and needs macOS 14.6 or later.',
    },
    {
      question: 'Does it work on the MacBook Neo?',
      answer:
        'The MacBook Neo has no notch, so there is nothing for an island to grow out of. Dynamic Notch has not ' +
        'been tested on it, so we do not suggest buying it for that Mac.',
    },
    {
      question: 'Is there a free Dynamic Island for Mac?',
      answer:
        'Yes. Boring Notch and Atoll are free and open source. Among the paid apps we compared, one-time prices ' +
        'start at $5.99 for Dynamic Notch and go up to about $15.',
    },
  ],

  '/mac-notch-app': [
    {
      question: 'What is a Mac notch app?',
      answer:
        'An app that makes the camera notch on a MacBook useful. Point at the notch and it opens into a small ' +
        'panel for music, files, timers, notes or meetings, then closes again when you move away.',
    },
    {
      question: 'Is there a free Mac notch app?',
      answer:
        'Yes. Boring Notch and Atoll are both free and open source. Boring Notch also runs on Intel Macs.',
    },
    {
      question: 'How do you open the notch?',
      answer:
        'Move the pointer to the top of the screen, over the notch. In Dynamic Notch you can also click the menu ' +
        'bar icon, and Command 1 to Command 9 jump between tabs while it is open.',
    },
    {
      question: 'Do notch apps use much memory or battery?',
      answer:
        'It depends on the app. Dynamic Notch 5.0 uses about 60 MB of memory closed and under 0.3% of the ' +
        'processor at rest, measured on a MacBook Air with M2. We have not measured battery life.',
    },
  ],

  '/mac-lyrics-app': [
    {
      question: 'Do I need Spotify Premium for lyrics?',
      answer:
        'Not in Dynamic Notch. Lyrics come from LRCLIB, a free lyrics library, and not from Spotify. The app only ' +
        'needs to see which song is playing in the Spotify app on your Mac.',
    },
    {
      question: 'Does it work with Apple Music?',
      answer: 'Yes. Dynamic Notch shows synced lyrics for both Apple Music and Spotify on macOS 14.6 or later.',
    },
    {
      question: 'Why does my song have no lyrics?',
      answer:
        'Nobody has added that song to the LRCLIB library yet, which happens with new and rare music. Some songs ' +
        'have words but no timing, so they show without following along.',
    },
    {
      question: 'Can I see lyrics for music in a browser?',
      answer: 'No. Dynamic Notch reads the Spotify and Apple Music apps. It cannot see YouTube or a web player.',
    },
  ],

  '/mac-lock-screen-music-player': [
    {
      question: 'Can I show Spotify on my Mac lock screen?',
      answer:
        'Yes, with an app. Dynamic Notch shows what Spotify or Apple Music is playing on the Mac lock screen as a ' +
        'card, a cover, a full player or live lyrics. You switch it on in Settings, under Lock Screen.',
    },
    {
      question: 'Is it safe to have controls on the lock screen?',
      answer:
        'Someone at your Mac could pause or skip your song. They still need your password for everything else. If ' +
        'you do not want that, leave the feature off, which is how it starts.',
    },
    {
      question: 'Which version of macOS does it need?',
      answer:
        'Dynamic Notch needs macOS 14.6 or later. The lock screen player relies on parts of macOS that Apple does ' +
        'not document, so if a version does not support it, the app tells you in Settings.',
    },
  ],

  '/compare/boring-notch-vs-notchnook-vs-alcove': [
    {
      question: 'Is NotchNook worth it over Boring Notch?',
      answer:
        'Only if you will use what it adds, such as the clipboard, teleprompter, file converter or AI agent ' +
        'tools. For music, files and a calendar, Boring Notch does the job for free. NotchNook has a 48 hour ' +
        'trial, so you can find out.',
    },
    {
      question: 'Is NotchNook a one-time payment?',
      answer:
        'It can be. NotchNook Pro was $15 once on 22 December 2026, on sale until 31 December, or $3 a month. A ' +
        'smaller Classic version was $10 once or $2 a month.',
    },
    {
      question: 'Is Boring Notch safe?',
      answer:
        'The code is public, so anyone can check it. It is not notarized by Apple, because the team has no Apple ' +
        'developer account, so macOS shows a warning. Only download it from its own GitHub page.',
    },
    {
      question: 'Does Alcove work on macOS 14?',
      answer: 'No. Alcove needs macOS 15. On macOS 14, look at Boring Notch, NotchNook or Dynamic Notch.',
    },
  ],

  '/alternatives/notchnook': [
    {
      question: 'Is there a free NotchNook alternative?',
      answer: 'Yes. Boring Notch and Atoll are both free and open source. Atoll has the longer feature list of the two.',
    },
    {
      question: 'Which paid NotchNook alternative costs least?',
      answer:
        'Of the paid apps we compared on 22 December 2026, Dynamic Notch had the lowest one-time price, at $5.99. ' +
        'MediaMate starts at 6.99 euros, but it only does volume, brightness and music.',
    },
    {
      question: 'Is NotchNook a subscription?',
      answer:
        'You can pay monthly or once. Dynamic Notch, Alcove and Droppy are one payment only, and Boring Notch and ' +
        'Atoll are free.',
    },
  ],

  '/alternatives/droppy': [
    {
      question: 'Is Droppy free?',
      answer:
        'No. It has a 3 day free trial, then it is $9.99 once for two Macs. Its add-ons, called Droplets, and its ' +
        'phone apps are free with the licence.',
    },
    {
      question: 'Is there a free Droppy alternative?',
      answer:
        'Yes. Boring Notch and Atoll are both free. Among the paid apps we compared, Dynamic Notch has the lowest ' +
        'one-time price, at $5.99.',
    },
    {
      question: 'What does Droppy do that Dynamic Notch does not?',
      answer:
        'Phone apps, share links, tools for AI coding agents, YouTube Music and browser players, Intel Macs and Macs ' +
        'without a notch. If you need any of those, choose Droppy.',
    },
    {
      question: 'Can I use Droppy and Dynamic Notch together?',
      answer: 'It is not a good idea. Both draw in the same place at the top of the screen. Quit one before you open the other.',
    },
  ],

  '/alternatives/boring-notch': [
    {
      question: 'Is Boring Notch still maintained?',
      answer:
        'Yes. Its last stable release was in November 2025, and test versions of the next one came out in ' +
        'September and October 2026.',
    },
    {
      question: 'Why does macOS warn me about Boring Notch?',
      answer:
        'Because it is not notarized by Apple. The team says it has no Apple developer account. That does not ' +
        'mean it is harmful, but Apple has not scanned it. Dynamic Notch is notarized and opens without a warning.',
    },
    {
      question: 'Can I run two Mac notch apps at once?',
      answer: 'It is not a good idea. Both draw in the same place at the top of the screen. Quit one before you open the other.',
    },
  ],
};

export function landingFaqs(route) {
  const found = LANDING_FAQS[route];
  if (!found) throw new Error(`no landing FAQs for route "${route}" in src/data/landingFaqs.js`);
  return found;
}
