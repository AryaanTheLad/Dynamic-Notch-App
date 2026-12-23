import { Link } from 'react-router-dom';
import SEO from '../components/SEO';
import { useEntrance } from '../hooks/useEntrance';
import { PRODUCT_NAME, REFUND_DAYS, REFUND_LAST_UPDATED_LABEL, SUPPORT_EMAIL } from '../data/product.js';

const heading = 'mt-10 mb-4 text-2xl font-semibold text-white';
const link = 'text-white underline underline-offset-4';

/**
 * The payment company is not named on purpose: buyers are told to look at their receipt,
 * which stays true for past orders if the shop moves to another provider.
 */
export default function Refund() {
    const entrance = useEntrance();

    return (
        <>
            <SEO
                title="Refund Policy: Dynamic Notch"
                description={`Ask within ${REFUND_DAYS} days of buying Dynamic Notch and you get your money back. How to ask, and what to include.`}
            />
            <div className="mx-auto max-w-3xl px-6 pt-32 pb-20">
                <div {...entrance({ duration: 0.6 })}>
                    <h1 className="title-gradient text-4xl font-semibold tracking-[-0.03em] md:text-5xl">Refund Policy</h1>
                    <div className="prose prose-invert prose-lg mt-6 text-[var(--color-text-secondary)]">
                        <p>Last updated: {REFUND_LAST_UPDATED_LABEL}</p>

                        <p className="mt-6">
                            If you ask within {REFUND_DAYS} days of buying {PRODUCT_NAME}, you get your money back.
                        </p>

                        <h2 className={heading}>How to ask</h2>
                        <p>
                            Email <a href={`mailto:${SUPPORT_EMAIL}`} className={link}>{SUPPORT_EMAIL}</a> or
                            use the <Link to="/contact" className={link}>contact page</Link>. Include the email
                            address you used at checkout, so we can find your order.
                        </p>

                        <h2 className={heading}>How the money comes back</h2>
                        <p>
                            The refund is handled by the payment company named on your receipt.
                        </p>

                        <h2 className={heading}>If something is not working</h2>
                        <p>
                            Write to us the same way and say what went wrong. Aryaan, who made the app, reads
                            the messages.
                        </p>

                        <h2 className={heading}>Your legal rights</h2>
                        <p>
                            This does not take away any rights the law gives you where you live. The rest of the
                            agreement is in the <Link to="/terms" className={link}>Terms of Service</Link>.
                        </p>
                    </div>
                </div>
            </div>
        </>
    );
}
