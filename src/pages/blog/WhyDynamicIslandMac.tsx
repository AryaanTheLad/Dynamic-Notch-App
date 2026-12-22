import { Link } from 'react-router-dom';
import ArticleSEO from '../../components/ArticleSEO';
import ArticleFooter from '../../components/ArticleFooter';
import { useEntrance } from '../../hooks/useEntrance';
import { FEATURES, PERFORMANCE, PRICE, REQUIREMENTS } from '../../data/product.js';

const H2 = 'text-2xl font-semibold mt-12 mb-4 text-white';
const P = 'text-[var(--color-text-secondary)] leading-relaxed mb-6';
const UL = 'list-disc pl-6 text-[var(--color-text-secondary)] leading-relaxed space-y-3 mb-6';
const LINK = 'text-[var(--color-accent-soft)] underline underline-offset-4 hover:text-white transition-colors';

export default function WhyDynamicIslandMac() {
    const entrance = useEntrance();

    return (
        <div className="pt-32 pb-20 px-6 max-w-4xl mx-auto">
            <ArticleSEO
                title="Why Your Mac Deserves a Dynamic Island"
                description="Most MacBooks have a notch that does nothing when you touch it. Here is what a Dynamic Island could do with that space, and what Apple does now."
                publishDate="2026-01-02"
                modifiedDate="2026-12-22"
                url="https://www.dynamicnotch.tech/blog/why-dynamic-island-mac"
            />
            <article
                {...entrance({ duration: 0.6 })}
                className="prose prose-invert prose-lg max-w-none"
            >
                <header className="mb-12">
                    <h1 className="title-gradient mb-4 text-4xl font-semibold tracking-[-0.03em] md:text-5xl">
                        Why Your Mac Deserves a Dynamic Island
                    </h1>
                    <div className="flex items-center gap-4 text-sm text-[var(--color-text-secondary)]">
                        <span className="font-medium text-white/80">By Aryaan</span>
                        <span aria-hidden="true">•</span>
                        <time dateTime="2026-01-02">January 2, 2026</time>
                        <span aria-hidden="true">•</span>
                        <span>5 min read</span>
                    </div>
                </header>

                <section>
                    <p className="mb-8 rounded-2xl bg-[var(--color-surface)] p-5 leading-relaxed">
                        Updated in December 2026. Apple now sells one MacBook Pro with a Dynamic Island of its own.{' '}
                        <Link to="/dynamic-island-for-mac" className={LINK}>Here is which Mac has what</Link>.
                    </p>
                    <h2 className={H2}>The same cutout, two different decisions</h2>
                    <p className={P}>
                        Apple put a camera housing into the top of two products and then did completely
                        different things with the space around it. On iPhone it became the Dynamic Island:
                        timers, playback, live activities and AirDrop progress: a small, permanent surface for
                        the thing you are currently doing. On every MacBook with a notch before November 2026, the same cutout was left as a gap in the menu bar.
                    </p>
                    <p className={P}>
                        That asymmetry is the whole argument. The hardware made the same trade on both
                        machines. For years, only one of them got anything back for it.
                    </p>

                    <h2 className={H2}>Why that specific space is worth something</h2>
                    <p className={P}>
                        The top edge of the screen has a property the rest of the display does not: it is
                        the one place your cursor can reach without aiming. Throw the pointer upward and it stops at the edge, every time. That is also why the menu bar works so well up there.
                    </p>
                    <p className={P}>
                        It is also directly in your line of sight while you work. Anything parked there is
                        glanceable in a way a Dock badge or a window in the background is not.
                    </p>
                    <p className={P}>
                        Most people respond to the notch by trying to make that area disappear with a black
                        menu bar, a dark wallpaper. We wrote up{' '}
                        <Link to="/blog/how-to-hide-macbook-notch" className={LINK}>
                            every method for hiding the MacBook notch
                        </Link>{' '}
                        and they all work. They just spend the most reachable part of the screen on making
                        it do nothing more convincingly.
                    </p>

                    <h2 className={H2}>What it does once it has a job</h2>
                    <p className={P}>
                        Dynamic Notch puts {FEATURES.length} things in that space. Each one replaces a
                        window you would otherwise have opened, looked at for two seconds, and closed:
                    </p>
                    <ul className={UL}>
                        {FEATURES.map((feature) => (
                            <li key={feature.title}>
                                <strong>{feature.title}:</strong> {feature.summary}
                            </li>
                        ))}
                    </ul>
                    <p className={P}>
                        The pattern behind all of them is the same. None is a task you sit down to do; every
                        one is a two-second interruption to something else. Those are exactly the
                        interactions worth moving somewhere you can reach without breaking stride.
                    </p>

                    <h2 className={H2}>How you actually use it</h2>
                    <p className={P}>
                        Move the pointer to the notch and it expands. Click to open it properly, or drag a
                        file straight onto it to drop that file into the tray. Drag back out when you want
                        it somewhere else: Finder, a message, an AirDrop sheet. There is no window to manage.
                    </p>
                    <p className={P}>
                        It runs quietly in the background: {PERFORMANCE.ram} of memory,{' '}
                        {PERFORMANCE.idleCpu} CPU while idle and {PERFORMANCE.activeCpu} with the notch
                        expanded. It needs {REQUIREMENTS.minMacOSLabel} on{' '}
                        {REQUIREMENTS.architecture}, and it is signed and notarized by Apple, so it opens
                        like any other Mac app. The full numbers are in the{' '}
                        <Link to="/#specs" className={LINK}>specifications table</Link>.
                    </p>

                    <h2 className={H2}>Hiding it is still an option</h2>
                    <p className={P}>
                        This is not an argument that the notch is beautiful. You have already paid for it, so it may as
                        well do something. If you would rather not see it, the guide above has five ways to hide it,
                        and none of them needs our app.
                    </p>
                    <p className={P}>
                        Dynamic Notch is {PRICE.display} once, with no subscription.{' '}
                        <Link to="/#pricing" className={LINK}>See what is included</Link>, or read the{' '}
                        <Link to="/changelog" className={LINK}>changelog</Link> for what has shipped so far.
                    </p>
                    <p className={P}>
                        If you are still weighing it up, the practical version of this argument is in{' '}
                        <Link to="/dynamic-island-for-mac" className={LINK}>
                            how to get a Dynamic Island on a Mac
                        </Link>
                        , and every app in the category, including the free ones, is compared in{' '}
                        <Link to="/best-mac-notch-apps" className={LINK}>
                            the best Mac notch apps
                        </Link>
                        .
                    </p>
                </section>
            </article>
            <ArticleFooter currentId="why-dynamic-island-mac" />
        </div>
    );
}
