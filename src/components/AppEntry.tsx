import { P, H3 } from './prose';
import { competitor } from '../data/competitors.js';

/** One rival, in the same shape everywhere: what it is good at, who for, and the catch. */
export default function AppEntry({ id }: { id: string }) {
  const app = competitor(id);
  return (
    <div>
      <h3 className={H3}>
        {app.name}, <span className="font-normal text-white/60">{app.price}</span>
      </h3>
      <p className={P}>
        {app.focus} <strong className="text-white">Best for:</strong> {app.bestFor.charAt(0).toLowerCase() + app.bestFor.slice(1)}{' '}
        <strong className="text-white">The catch:</strong> {app.tradeoff.charAt(0).toLowerCase() + app.tradeoff.slice(1)}
      </p>
    </div>
  );
}
