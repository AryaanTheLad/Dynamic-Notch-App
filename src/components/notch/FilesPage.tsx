import { useRef } from 'react';
import { File, FileImage, FileText, Inbox, Trash2 } from 'lucide-react';

export type TrayItem = { id: string; name: string; size: number };

export const TRAY_LIMIT = 6;

function formatBytes(bytes: number) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

function FileIcon({ name }: { name: string }) {
  const ext = name.split('.').pop()?.toLowerCase() ?? '';
  const className = 'h-9 w-9 text-[var(--tint)]';
  if (['png', 'jpg', 'jpeg', 'gif', 'webp', 'heic', 'svg'].includes(ext)) return <FileImage strokeWidth={1.3} className={className} />;
  if (['txt', 'md', 'pdf', 'doc', 'docx', 'rtf', 'pages'].includes(ext)) return <FileText strokeWidth={1.3} className={className} />;
  return <File strokeWidth={1.3} className={className} />;
}

type FilesPageProps = {
  items: TrayItem[];
  dragging: boolean;
  onAdd: (files: FileList | null) => void;
  onClear: () => void;
};

/** The names and sizes are read in the browser. Nothing is uploaded anywhere. */
export default function FilesPage({ items, dragging, onAdd, onClear }: FilesPageProps) {
  const input = useRef<HTMLInputElement>(null);

  return (
    <div className="flex h-full flex-col">
      <input
        ref={input}
        type="file"
        multiple
        tabIndex={-1}
        aria-hidden="true"
        className="hidden"
        onChange={(event) => {
          onAdd(event.target.files);
          event.target.value = '';
        }}
      />
      {items.length === 0 || dragging ? (
        <button
          type="button"
          onClick={() => input.current?.click()}
          className={`grid flex-1 place-content-center justify-items-center gap-1.5 rounded-2xl border border-dashed transition-colors ${
            dragging ? 'border-white/80 bg-white/15' : 'border-white/35 bg-white/[0.06] hover:bg-white/10'
          }`}
        >
          <Inbox className="h-8 w-8 text-[var(--tint)]" strokeWidth={1.5} />
          <span className="text-sm font-semibold">{dragging ? 'Let go' : 'Drag a file up here'}</span>
          <span className="text-xs text-white/60">or click to choose one. Nothing is uploaded.</span>
        </button>
      ) : (
        <>
          <ul className="grid flex-1 grid-cols-3 content-start gap-x-2 gap-y-1 overflow-hidden sm:grid-cols-6">
            {items.map((item, index) => (
              <li key={item.id} className={`min-w-0 justify-items-center text-center ${index > 2 ? 'hidden sm:grid' : 'grid'}`}>
                <FileIcon name={item.name} />
                <span className="mt-1 w-full truncate text-[11px]">{item.name}</span>
                <span className="text-[10px] text-white/55">{formatBytes(item.size)}</span>
              </li>
            ))}
          </ul>
          <p className="mb-2 text-xs text-white/65">In the app you drag them back out: Finder, Slack, AirDrop.</p>
          <div className="flex items-center justify-between">
            <span className="text-xs text-white/60">{items.length === 1 ? '1 item' : `${items.length} items`}</span>
            <span className="flex gap-1.5">
              <button type="button" onClick={() => input.current?.click()} className="cell h-8 px-3 text-xs font-medium">Add</button>
              <button type="button" onClick={onClear} aria-label="Clear the tray" className="cell grid h-8 w-9 place-items-center">
                <Trash2 className="h-3.5 w-3.5" />
              </button>
            </span>
          </div>
        </>
      )}
    </div>
  );
}
