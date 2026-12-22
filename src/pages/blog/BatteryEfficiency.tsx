import ArticleSEO from '../../components/ArticleSEO';
import ArticleFooter from '../../components/ArticleFooter';
import { useEntrance } from '../../hooks/useEntrance';
import { Link } from 'react-router-dom';
import { H2, P, UL, LINK } from '../../components/prose';
import { PERFORMANCE } from '../../data/product.js';

export default function BatteryEfficiency() {
    const entrance = useEntrance();

    return (
        <div className="pt-32 pb-20 px-6 max-w-4xl mx-auto">
            <ArticleSEO 
                title="Does Dynamic Notch Affect Your MacBook Battery Life?"
                description="The memory and processor numbers for Dynamic Notch 5.0, how we measured them, and how to check them on your own Mac."
                publishDate="2026-03-20"
                url="https://www.dynamicnotch.tech/blog/battery-efficiency"
            />
            <article
                {...entrance({ duration: 0.6 })}
                className="prose prose-invert prose-lg max-w-none"
            >
                <header className="mb-12">
                    <h1 className="title-gradient mb-4 text-4xl font-semibold tracking-[-0.03em] md:text-5xl">
                        Does Dynamic Notch Affect Your MacBook Battery Life?
                    </h1>
                    <div className="flex items-center gap-4 text-sm text-[var(--color-text-secondary)]">
                        <span className="font-medium text-white/80">By Aryaan</span>
                        <span aria-hidden="true">•</span>
                        <time dateTime="2026-03-20">March 20, 2026</time>
                        <span aria-hidden="true">•</span>
                        <span>1 min read</span>
                    </div>
                </header>

                <section>
                    <p className={P}>
                        Any app that runs all day should have to answer this. Here are the numbers for version 5.0, measured on a 13 inch MacBook Air with M2.
                    </p>
                    <h2 className={H2}>The numbers</h2>
                    <ul className={UL}>
                        <li><strong className="text-white">Memory, closed:</strong> {PERFORMANCE.ram}</li>
                        <li><strong className="text-white">Memory, open with music:</strong> {PERFORMANCE.ramOpen}</li>
                        <li><strong className="text-white">Processor, resting:</strong> {PERFORMANCE.idleCpu}</li>
                        <li><strong className="text-white">Processor, open:</strong> {PERFORMANCE.activeCpu}</li>
                    </ul>
                    <p className={P}>
                        Memory can jump well above that for a moment when you switch pages, then it settles again. An older version of this post quoted lower figures. These are the ones to trust.
                    </p>
                    <h2 className={H2}>What about battery life?</h2>
                    <p className={P}>
                        We have not measured battery hours, so we will not promise you a number. What we can say is that an app resting at {PERFORMANCE.idleCpu} of the processor is doing very little.
                    </p>
                    <h2 className={H2}>Why it is light</h2>
                    <p className={P}>
                        It is written in Swift and SwiftUI, the tools Apple makes for Mac apps. There is no web browser hidden inside. The camera is on only while the mirror is open, and any part you switch off stops working in the background.
                    </p>
                    <h2 className={H2}>Check it yourself</h2>
                    <p className={P}>
                        Open Activity Monitor, which comes with every Mac, and search for Dynamic Notch. The CPU tab shows the processor, the Memory tab shows memory, and the Energy tab shows its effect on power. If your numbers look much worse than ours, <Link to="/contact" className={LINK}>tell us</Link>, because that is a bug.
                    </p>
                </section>
            </article>
            <ArticleFooter currentId="battery-efficiency" />
        </div>
    );
}
