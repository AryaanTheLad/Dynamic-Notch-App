import { useEffect, useState } from 'react';
import { Check, Laptop } from 'lucide-react';
import BuyButton from './BuyButton';
import { SITE_URL } from '../data/product.js';
import { trackMobileHandoff } from '../lib/analytics';

/**
 * A phone cannot run a Mac app, so beside Buy it offers the more useful thing: getting
 * this page onto the Mac. The share sheet covers AirDrop, Notes, Mail and Handoff; where
 * there is none, the link is copied.
 */
export default function MobileBar() {
  const [shown, setShown] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const onScroll = () => setShown(window.scrollY > 700);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  async function send() {
    try {
      if (navigator.share) {
        await navigator.share({ title: 'Dynamic Notch for Mac', url: SITE_URL });
        trackMobileHandoff('share');
        return;
      }
      await navigator.clipboard.writeText(SITE_URL);
      trackMobileHandoff('copy_link');
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Cancelled or blocked. The address bar still works.
    }
  }

  return (
    <div
      inert={!shown}
      className={`fixed inset-x-0 bottom-0 z-40 flex gap-2 bg-[#0A0714]/90 px-4 pt-3 backdrop-blur-xl transition-transform duration-300 md:hidden ${shown ? '' : 'translate-y-full'}`}
      style={{ paddingBottom: 'max(0.75rem, env(safe-area-inset-bottom))' }}
    >
      <button type="button" onClick={send} className="quiet h-12 flex-1 whitespace-nowrap px-3 text-[15px]">
        {copied ? <Check className="h-4 w-4" aria-hidden="true" /> : <Laptop className="h-4 w-4" aria-hidden="true" />}
        <span aria-live="polite">{copied ? 'Link copied' : 'Send to my Mac'}</span>
      </button>
      <BuyButton placement="sticky" className="flex-1 px-3" />
    </div>
  );
}
