import { Link } from 'react-router-dom';
import ArticleSEO from '../../components/ArticleSEO';
import ArticleFooter from '../../components/ArticleFooter';
import { useEntrance } from '../../hooks/useEntrance';
import { H1, H2, P, UL, LEAD, LINK } from '../../components/prose';

export default function MenuBarIconsHidden() {
    const entrance = useEntrance();

    return (
        <div className="mx-auto max-w-4xl px-5 pb-20 pt-32 md:px-6">
            <ArticleSEO
                title="Menu Bar Icons Hidden Behind the Notch? How to Fix It"
                description="Mac menu bar icons missing or hidden behind the notch? Why macOS stops drawing them, how to get them back for free, and which apps help."
                publishDate="2026-12-22"
                url="https://www.dynamicnotch.tech/blog/menu-bar-icons-hidden-behind-notch"
            />
            <article {...entrance({ duration: 0.6 })}>
                <header className="mb-10">
                    <h1 className={H1}>Menu bar icons hidden behind the notch? How to fix it</h1>
                    <p className="text-sm text-[var(--color-text-secondary)]">
                        By Aryaan. <time dateTime="2026-12-22">December 22, 2026</time>. 3 min read
                    </p>
                </header>

                <p className={LEAD}>
                    Your icons are not broken. There is no room for them. Quit the menu bar apps you do not need, or
                    switch their icons off in System Settings, and the missing ones come back.
                </p>

                <h2 className={H2}>Why they disappear</h2>
                <p className={P}>
                    Icons line up from the right side of the screen. The menus of the app you are using, like File and
                    Edit, line up from the left. The notch sits in the middle. When the icons run out of space, macOS
                    leaves the extra ones out and does not tell you.
                </p>
                <p className={P}>
                    That is why it seems random. An app with many menus leaves less room, so an icon can be there in
                    Finder and gone in Photoshop.
                </p>

                <h2 className={H2}>Get them back for free</h2>
                <ol className={UL.replace('list-disc', 'list-decimal')}>
                    <li><strong className="text-white">Switch to Finder.</strong> It has few menus. If the icon returns, space is the problem.</li>
                    <li><strong className="text-white">Look for a double arrow beside the notch.</strong> People report that macOS 27 shows one when icons do not fit, and that pressing it reveals the rest. Apple’s guide did not mention it when we wrote this, so your Mac may differ.</li>
                    <li><strong className="text-white">Turn off icons you never use.</strong> On macOS 26 and later, open System Settings, then Menu Bar. You can switch off Apple’s own icons and, under Allow in the Menu Bar, other apps too.</li>
                    <li><strong className="text-white">Quit what you do not need.</strong> Then stop it opening again in System Settings, General, Login Items.</li>
                    <li><strong className="text-white">Move the important ones.</strong> Hold Command and drag an icon to the right. The ones furthest right are the last to vanish.</li>
                    <li><strong className="text-white">Choose More Space.</strong> In System Settings, Displays. Everything gets a little smaller and more icons fit.</li>
                </ol>

                <h2 className={H2}>Fix one stubborn app</h2>
                <p className={P}>
                    If one app has so many menus that they run into the notch, quit it, find it in Applications, choose Get
                    Info, and tick Scale to fit below built-in camera if your Mac shows it. The app then stays under the
                    notch. You lose a strip of screen while it is open.
                </p>

                <h2 className={H2}>Apps that manage the menu bar</h2>
                <ul className={UL}>
                    <li><strong className="text-white"><a href="https://www.macbartender.com" target="_blank" rel="noopener" className={LINK}>Bartender 7</a>.</strong> The well-known one. It runs on macOS 26 and 27, can move icons out of the way of the notch, and has a free trial.</li>
                    <li><strong className="text-white"><a href="https://github.com/thaw-app/Thaw" target="_blank" rel="noopener" className={LINK}>Thaw</a>.</strong> Free and open source, made from an older app called Ice. Check its page for a version that suits your macOS.</li>
                </ul>
                <p className={P}>
                    macOS 27 changed how the menu bar is drawn, and many of these apps needed an update. If yours stopped
                    working, look for a new version before you replace it.
                </p>

                <h2 className={H2}>Or need fewer icons</h2>
                <p className={P}>
                    I make <Link to="/" className={LINK}>Dynamic Notch</Link>, and it does not manage your icons. It can replace
                    a few of the apps behind them. If a timer, a clipboard history, a weather app, a file shelf and a colour
                    picker each have an icon, those five jobs can live inside the notch instead, behind one icon you can
                    also switch off.
                </p>
                <p className={P}>
                    There are free apps like it too. <Link to="/best-mac-notch-apps" className={LINK}>Here are eight, compared</Link>.
                    And if it is the notch itself that annoys you,{' '}
                    <Link to="/blog/how-to-hide-macbook-notch" className={LINK}>you can hide it</Link>. That will not bring your icons back, though.
                </p>
            </article>
            <ArticleFooter currentId="menu-bar-icons-hidden-behind-notch" />
        </div>
    );
}
