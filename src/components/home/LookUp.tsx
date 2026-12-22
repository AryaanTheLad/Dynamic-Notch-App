import { ArrowUp } from 'lucide-react';
import { openNotch, type NotchTab } from '../../lib/notch';

/** Opens the working notch at the top of the page on the page being talked about. */
export default function LookUp({ tab, children }: { tab: NotchTab; children: string }) {
  return (
    <button type="button" data-look-up onClick={() => openNotch(tab)} className="quiet mt-6 h-11 px-5 text-[15px]">
      <ArrowUp className="h-4 w-4" aria-hidden="true" />
      {children}
    </button>
  );
}
