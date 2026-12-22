import { Link } from 'react-router-dom';
import LandingPage from '../components/LandingPage';
import Shot from '../components/Shot';
import { H2, P, UL, LEAD, LINK } from '../components/prose';
import { PRICE } from '../data/product.js';

export default function MacLockScreenMusicPlayer() {
  return (
    <LandingPage route="/mac-lock-screen-music-player" heading="A music player on the Mac lock screen" ctaTitle="Put your music on the lock screen">
      <p className={LEAD}>
        To see what is playing on a locked Mac, use an app that adds it.{' '}
        <Link to="/" className={LINK}>Dynamic Notch</Link> does it for Spotify and Apple Music, in four looks, for{' '}
        {PRICE.display} once. We looked for a setting in macOS that does the same and did not find one in Apple’s guides.
      </p>

      <Shot
        name="lock-lyrics"
        height={800}
        alt="Mac lock screen with the album cover, playback controls and live lyrics"
        caption="The Lyrics look, in the app’s own full screen preview. The name and password box are drawn. The song is ours."
      />

      <h2 className={H2}>How to set it up</h2>
      <ol className={UL.replace('list-disc', 'list-decimal')}>
        <li>Open Dynamic Notch settings and choose Lock Screen.</li>
        <li>Switch on Music on the lock screen. It is off until you do.</li>
        <li>Pick a look, then press Try it full screen to see it without locking.</li>
        <li>Play a song and lock your Mac with Control, Command and Q.</li>
      </ol>

      <h2 className={H2}>The four looks</h2>
      <ul className={UL}>
        <li><strong className="text-white">Card.</strong> A small player above your name, like on an iPhone.</li>
        <li><strong className="text-white">Cover.</strong> Just the album art, edge to edge.</li>
        <li><strong className="text-white">Player.</strong> The album art with playback controls.</li>
        <li><strong className="text-white">Lyrics.</strong> <Link to="/mac-lyrics-app" className={LINK}>Words in time with the music</Link>.</li>
      </ul>
      <p className={P}>
        You can swap looks from the bottom left corner of the lock screen. You can also dim the picture, hide the clock,
        and choose how long a paused song stays.
      </p>

      <Shot
        name="lock-card"
        height={800}
        alt="Mac lock screen with a small music card above the user name"
        caption="The Card look keeps your own wallpaper in view."
      />

      <h2 className={H2}>Read this before you count on it</h2>
      <ul className={UL}>
        <li>It relies on parts of macOS that Apple does not document. A macOS update could break it until the app is updated. If your version is not supported, the app says so.</li>
        <li>Anyone who walks past can see and control the song. They cannot get past your password.</li>
        <li>It works with Spotify and Apple Music only, not a browser.</li>
      </ul>

      <h2 className={H2}>Other apps that do this</h2>
      <p className={P}>
        Alcove has lock screen widgets for $12.99, and you can try it for 72 hours. Atoll is free and lists lock screen
        features too. Both are in <Link to="/best-mac-notch-apps" className={LINK}>our comparison of eight notch apps</Link>.
      </p>
    </LandingPage>
  );
}
