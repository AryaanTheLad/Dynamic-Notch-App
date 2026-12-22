import ArticleSEO from '../../components/ArticleSEO';
import ArticleFooter from '../../components/ArticleFooter';
import { useEntrance } from '../../hooks/useEntrance';
import { Link } from 'react-router-dom';
import { H2, P, UL, LINK } from '../../components/prose';

export default function NotchCustomization() {
    const entrance = useEntrance();

    return (
        <div className="pt-32 pb-20 px-6 max-w-4xl mx-auto">
            <ArticleSEO 
                title="How Much Can You Customize the macOS Notch?"
                description="Seven themes, nine looks for the closed notch, and tabs and widgets you can drag around. What you can change in Dynamic Notch 5.0 and what you cannot."
                publishDate="2026-03-01"
                url="https://www.dynamicnotch.tech/blog/notch-customization"
            />
            <article
                {...entrance({ duration: 0.6 })}
                className="prose prose-invert prose-lg max-w-none"
            >
                <header className="mb-12">
                    <h1 className="title-gradient mb-4 text-4xl font-semibold tracking-[-0.03em] md:text-5xl">
                        How Much Can You Customize the macOS Notch?
                    </h1>
                    <div className="flex items-center gap-4 text-sm text-[var(--color-text-secondary)]">
                        <span className="font-medium text-white/80">By Aryaan</span>
                        <span aria-hidden="true">•</span>
                        <time dateTime="2026-03-01">March 1, 2026</time>
                        <span aria-hidden="true">•</span>
                        <span>1 min read</span>
                    </div>
                </header>

                <section>
                    <p className={P}>
                        On its own, macOS gives you no way to change the notch. With Dynamic Notch 5.0 you can change most things about the panel that opens out of it.
                    </p>
                    <h2 className={H2}>How it looks</h2>
                    <ul className={UL}>
                        <li><strong className="text-white">Seven themes for the open notch.</strong> Glass, Signature, Monochrome, Midnight, Solar, Album Art and Album Glass. The last two take their colour from the song.</li>
                        <li><strong className="text-white">Nine looks for the closed notch.</strong> It can match the open one or wear its own.</li>
                        <li><strong className="text-white">Three materials.</strong> Liquid Glass, Tinted or Solid. Liquid Glass needs macOS 26 or later, and older versions get frosted glass.</li>
                    </ul>
                    <p className={P}>
                        You can <Link to="/#themes" className={LINK}>try the themes on the home page</Link>. The notch up there changes as you pick.
                    </p>
                    <h2 className={H2}>What is in it</h2>
                    <ul className={UL}>
                        <li>Drag the tabs into any order and switch off the ones you do not use.</li>
                        <li>Choose up to three widgets for Home, and arrange them.</li>
                        <li>Decide what the closed notch shows first: music, your timer or your task.</li>
                        <li>Choose whether it opens on Home, on the last page, or on whatever is happening now.</li>
                    </ul>
                    <h2 className={H2}>What you cannot change</h2>
                    <p className={P}>
                        The notch itself is a hole in the screen, so no app can make it smaller or take it away. If that is what you are after, here is <Link to="/blog/how-to-hide-macbook-notch" className={LINK}>how to hide it</Link>.
                    </p>
                </section>
            </article>
            <ArticleFooter currentId="notch-customization" />
        </div>
    );
}
