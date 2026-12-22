import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { postPath, relatedPosts } from '../data/posts.js';
import BuyButton from './BuyButton';
import { PRICE, REFUND_SHORT, REQUIREMENTS } from '../data/product.js';

type ArticleFooterProps = {
    /** Slug of the post being read, so it is excluded from the related list. */
    currentId: string;
};

/**
 * Every article used to be a dead end, no internal links and no CTA anywhere in the
 * eleven posts. This gives each one two related reads, a product line and a way back.
 */
export default function ArticleFooter({ currentId }: ArticleFooterProps) {
    const related = relatedPosts(currentId, 2);

    return (
        <footer className="mt-20 border-t border-white/10 pt-12">
            <div className="mb-12 rounded-3xl bg-[var(--color-surface-raised)] p-7 md:p-9">
                <h2 className="text-2xl font-semibold tracking-[-0.02em]">Your notch could be doing this</h2>
                <p className="mb-6 mt-3 leading-relaxed text-[var(--color-text-secondary)]">
                    Live lyrics, a file tray, clipboard history, a calendar and a timer, inside the notch.{' '}
                    {PRICE.display} once, no subscription. {REFUND_SHORT}. {REQUIREMENTS.minMacOSLabel} on Apple Silicon.
                </p>
                <div className="flex flex-wrap items-center gap-3">
                    <BuyButton placement="article" page={`blog/${currentId}`} />
                    <Link to="/" className="quiet h-12 px-6">See what it does</Link>
                </div>
            </div>

            {/* Related reading */}
            {related.length > 0 && (
                <div className="mb-12">
                    <h2 className="mb-6 text-xl font-semibold">
                        Keep reading
                    </h2>
                    <div className="grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-5">
                        {related.map((post) => (
                            <Link
                                key={post.id}
                                to={postPath(post)}
                                className="group block rounded-3xl border border-white/[0.07] bg-[var(--color-surface)] p-6 transition-colors hover:border-white/15 hover:bg-[var(--color-surface-raised)]"
                            >
                                <div className="mb-3 flex items-center gap-3 text-xs text-[var(--color-text-secondary)]">
                                    <time dateTime={post.dateISO}>{post.date}</time>
                                    <span aria-hidden="true">•</span>
                                    <span>{post.readTime}</span>
                                </div>
                                <h3 className="text-base font-medium leading-snug text-white">
                                    {post.title}
                                </h3>
                                <span className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-white/70 transition-colors group-hover:text-white">
                                    Read
                                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                                </span>
                            </Link>
                        ))}
                    </div>
                </div>
            )}

            <Link
                to="/blog"
                className="inline-flex items-center gap-2 py-3 text-sm font-medium text-white/70 hover:text-white transition-colors"
            >
                <ArrowLeft className="w-4 h-4" />
                All articles
            </Link>
        </footer>
    );
}
