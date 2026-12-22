import { useEffect, useState } from 'react';
import { Check, Copy, Pipette, X } from 'lucide-react';
import { COLOUR_FORMATS, contrast, formatColour, type ColourFormat } from '../../lib/colour';

/** Chromium only, and missing from TypeScript's DOM types. */
type EyeDropperConstructor = new () => { open: () => Promise<{ sRGBHex: string }> };
const eyeDropper = () => (window as unknown as { EyeDropper?: EyeDropperConstructor }).EyeDropper;

function Grade({ pass, children }: { pass: boolean; children: string }) {
  return (
    <span className="inline-flex items-center gap-1">
      {pass ? <Check className="h-3 w-3" aria-hidden="true" /> : <X className="h-3 w-3" aria-hidden="true" />}
      <span className="sr-only">{pass ? 'Passes' : 'Fails'} </span>
      {children}
    </span>
  );
}

export type ColourState = { text: string; back: string };

type ColourPageProps = { colours: ColourState; onChange: (next: ColourState) => void };

export default function ColourPage({ colours, onChange }: ColourPageProps) {
  const [format, setFormat] = useState<ColourFormat>('HEX');
  const [copied, setCopied] = useState(false);
  const [canPick, setCanPick] = useState(false);
  // eslint-disable-next-line react-hooks/set-state-in-effect -- only the browser knows
  useEffect(() => setCanPick(Boolean(eyeDropper())), []);

  const ratio = contrast(colours.text, colours.back);
  const value = formatColour(colours.text, format);

  async function pick() {
    const Dropper = eyeDropper();
    if (!Dropper) return;
    try {
      const { sRGBHex } = await new Dropper().open();
      onChange({ ...colours, text: sRGBHex.toLowerCase() });
    } catch {
      // The visitor pressed Escape.
    }
  }

  async function copy() {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      // Clipboard blocked. The value is still on screen to copy by hand.
    }
  }

  const well = 'cell relative flex h-9 items-center gap-2 px-2.5 text-xs font-medium';

  return (
    <div className="grid h-full grid-cols-2 gap-3 sm:gap-4">
      <div className="flex flex-col gap-2">
        <div
          className="flex flex-1 flex-col justify-between rounded-xl p-3 ring-1 ring-white/15"
          style={{ background: colours.back, color: colours.text }}
        >
          <div className="flex items-start justify-between">
            <span className="text-3xl font-semibold leading-none">Aa</span>
            <span className="text-base font-medium tabular-nums">{ratio.toFixed(2)}:1</span>
          </div>
          <div className="flex gap-3 text-[11px] font-medium">
            <Grade pass={ratio >= 4.5}>AA</Grade>
            <Grade pass={ratio >= 7}>AAA</Grade>
            <Grade pass={ratio >= 3}>Large</Grade>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-2">
          {(['text', 'back'] as const).map((key) => (
            <label key={key} className={well}>
              <span className="h-4 w-4 shrink-0 rounded-full ring-1 ring-white/30" style={{ background: colours[key] }} />
              {key === 'text' ? 'Text' : 'Back'}
              <input
                type="color"
                value={colours[key]}
                onChange={(event) => onChange({ ...colours, [key]: event.target.value })}
                className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
              />
            </label>
          ))}
        </div>
      </div>
      <div className="flex min-w-0 flex-col justify-center gap-2.5">
        {canPick && (
          <button type="button" onClick={pick} className="cell flex h-9 items-center justify-center gap-2 text-[13px] font-semibold">
            <Pipette className="h-4 w-4" /> Pick from screen
          </button>
        )}
        <div className="flex">
          {COLOUR_FORMATS.map((name) => (
            <button
              key={name}
              type="button"
              aria-pressed={format === name}
              onClick={() => setFormat(name)}
              className={`h-8 flex-1 rounded-lg text-[11px] font-semibold ${format === name ? 'bg-white/20' : 'text-white/60 hover:text-white'}`}
            >
              {name}
            </button>
          ))}
        </div>
        <button type="button" onClick={copy} className="cell flex h-9 items-center justify-between gap-2 px-3 text-left text-xs">
          <span className="truncate font-mono text-[11px]">{value}</span>
          {copied ? <Check className="h-3.5 w-3.5 shrink-0" /> : <Copy className="h-3.5 w-3.5 shrink-0" />}
          <span className="sr-only" aria-live="polite">{copied ? 'Copied' : 'Copy'}</span>
        </button>
      </div>
    </div>
  );
}
