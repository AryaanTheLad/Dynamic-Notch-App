import { Link } from 'react-router-dom';
import LandingPage from '../components/LandingPage';
import Shot from '../components/Shot';
import { H2, P, UL, LEAD, LINK } from '../components/prose';
import { PRICE } from '../data/product.js';

export default function MacLyricsApp() {
  return (
    <LandingPage route="/mac-lyrics-app" heading="Synced lyrics on a Mac" ctaTitle="Sing along under your camera">
      <p className={LEAD}>
        You can have Spotify and Apple Music lyrics on your Mac, in time with the song, without opening either app.{' '}
        <Link to="/" className={LINK}>Dynamic Notch</Link> puts them inside the MacBook notch for {PRICE.display} once. If you
        want free, Lyric Fever puts them in the menu bar.
      </p>

      <Shot
        name="lyrics"
        alt="Open MacBook notch with the album cover and controls on the left and synced lyrics on the right"
        caption="Now Playing in Dynamic Notch 5.0. The song and its words are ours, made for this picture."
      />

      <h2 className={H2}>How to turn them on</h2>
      <ol className={UL.replace('list-disc', 'list-decimal')}>
        <li>Play something in Spotify or Apple Music.</li>
        <li>Move the pointer to the notch and choose the music tab.</li>
        <li>Choose Lyrics. The line being sung is bright, and the rest follow along.</li>
      </ol>
      <p className={P}>
        The first time, macOS asks if Dynamic Notch may control your music app. Say yes, or it cannot see what is playing.
        The same lyrics can also fill your <Link to="/mac-lock-screen-music-player" className={LINK}>lock screen</Link>.
      </p>

      <h2 className={H2}>Where the words come from</h2>
      <p className={P}>
        From LRCLIB, a free lyrics library that anyone can add to. To find a match, the app sends it the title, artist,
        album and length of the song, and nothing about you.
      </p>
      <p className={P}>
        So a new or rare song may have no lyrics yet, and some have words that are not timed. The app tells you when that
        happens. You do not need Spotify Premium for lyrics here.
      </p>

      <h2 className={H2}>Other ways to do it</h2>
      <ul className={UL}>
        <li><strong className="text-white">The players themselves.</strong> Spotify and Apple Music both show lyrics in their own window. Free, but you have to keep that window in view.</li>
        <li>
          <strong className="text-white">Lyric Fever.</strong>{' '}
          <a href="https://github.com/aviwad/LyricFever" target="_blank" rel="noopener" className={LINK}>Open source</a>, for Spotify and Apple
          Music. It shows lyrics in the menu bar, full screen or in a small pop-up. It needs macOS 15.
        </li>
        <li><strong className="text-white">NotchNook.</strong> Also has lyrics in the notch. $15 on sale or $3 a month, with a 48 hour trial.</li>
      </ul>
      <p className={P}>
        If lyrics are the only thing you want, start with the free one. Dynamic Notch makes sense when you would also use{' '}
        <Link to="/#features" className={LINK}>the file tray, calendar, clipboard and the rest</Link>.
      </p>

      <h2 className={H2}>What it cannot do</h2>
      <ul className={UL}>
        <li>It cannot see music in a browser, so no YouTube or web players.</li>
        <li>It works with Spotify and Apple Music only.</li>
        <li>It needs the internet to find lyrics.</li>
      </ul>
    </LandingPage>
  );
}
