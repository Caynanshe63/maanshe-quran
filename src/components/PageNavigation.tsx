import { ChevronLeft, ChevronRight, ZoomIn, ZoomOut } from 'lucide-react';
import { useState } from 'react';
import { TOTAL_PAGES } from '../data/surahPageMapping';
const b = 'p-2.5 rounded-full border border-line text-accent disabled:opacity-30';
export default function PageNavigation({ page, goTo, zoom, setZoom }: { page: number; goTo: (n: number) => void; zoom: number; setZoom: (z: number) => void }) {
  const [draft, setDraft] = useState<string | null>(null);
  const commit = () => { if (draft !== null) goTo(parseInt(draft, 10)); setDraft(null); };
  return (
    <nav className="safe-b flex items-center justify-between gap-1 px-3 py-2 border-t border-line bg-surface">
      {/* Arabic book order: "next" page sits on the left */}
      <button className={b} disabled={page >= TOTAL_PAGES} onClick={() => goTo(page + 1)} aria-label="Next page"><ChevronLeft size={22} /></button>
      <button className={b} disabled={zoom <= 1} onClick={() => setZoom(Math.max(1, +(zoom - 0.5).toFixed(1)))} aria-label="Zoom out"><ZoomOut size={20} /></button>
      <form className="flex items-center gap-1 text-sm" onSubmit={(e) => { e.preventDefault(); commit(); (document.activeElement as HTMLElement)?.blur(); }}>
        <input inputMode="numeric" aria-label="Go to page" className="w-14 text-center rounded-lg border border-line bg-bg py-1.5" value={draft ?? page} onFocus={(e) => { setDraft(''); e.currentTarget.select(); }} onChange={(e) => setDraft(e.target.value.replace(/\D/g, ''))} onBlur={commit} />
        <span className="text-muted">/ {TOTAL_PAGES}</span>
      </form>
      <button className={b} disabled={zoom >= 3} onClick={() => setZoom(Math.min(3, +(zoom + 0.5).toFixed(1)))} aria-label="Zoom in"><ZoomIn size={20} /></button>
      <button className={b} disabled={page <= 1} onClick={() => goTo(page - 1)} aria-label="Previous page"><ChevronRight size={22} /></button>
    </nav>
  );
}
