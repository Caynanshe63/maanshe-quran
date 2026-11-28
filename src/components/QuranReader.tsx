import { useEffect, useRef, useState } from 'react';
import { renderPage } from '../lib/pdf';
import { load, save } from '../lib/storage';
import PageNavigation from './PageNavigation';
import { surahForPage, TOTAL_PAGES } from '../data/surahPageMapping';
export default function QuranReader({ page, goTo, dark }: { page: number; goTo: (n: number) => void; dark: boolean }) {
  const box = useRef<HTMLDivElement>(null), canvas = useRef<HTMLCanvasElement>(null), touch = useRef<{ x: number; y: number } | null>(null);
  const [zoom, setZoom] = useState<number>(() => load('zoom', 1)); const [err, setErr] = useState(''); const [w, setW] = useState(0);
  useEffect(() => save('zoom', zoom), [zoom]);
  useEffect(() => { const el = box.current!; const ro = new ResizeObserver(() => setW(el.clientWidth)); ro.observe(el); setW(el.clientWidth); return () => ro.disconnect(); }, []);
  useEffect(() => {
    if (!w || !canvas.current) return; let task: { cancel(): void; promise: Promise<unknown> } | undefined, dead = false; setErr('');
    renderPage(canvas.current, page, w * zoom).then((t) => { if (dead) return t.cancel(); task = t; return t.promise; }).catch((e) => { if (!dead && e?.name !== 'RenderingCancelledException') setErr('Could not load the PDF page.'); });
    box.current?.scrollTo(0, 0); return () => { dead = true; task?.cancel(); };
  }, [page, w, zoom]);
  useEffect(() => { for (const n of [page + 1, page - 1]) if (n >= 1 && n <= TOTAL_PAGES) import('../lib/pdf').then((m) => m.loadPdf().then((d) => d.getPage(n))).catch(() => {}); }, [page]);
  const onEnd = (e: React.TouchEvent) => {
    const t = touch.current; touch.current = null; if (!t || zoom > 1) return;
    const dx = e.changedTouches[0].clientX - t.x, dy = e.changedTouches[0].clientY - t.y;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5) goTo(page + (dx < 0 ? 1 : -1)); // swipe left = next (RTL book)
  };
  return (
    <>
      <div className="text-center text-xs text-muted py-1">{surahForPage(page).en} · {surahForPage(page).ar}</div>
      <div ref={box} className="flex-1 overflow-auto" onTouchStart={(e) => (touch.current = { x: e.touches[0].clientX, y: e.touches[0].clientY })} onTouchEnd={onEnd}>
        <canvas ref={canvas} className="mx-auto block" style={{ filter: dark ? 'brightness(.85) contrast(1.05)' : undefined }} />
        {err && <p className="text-center text-muted py-6">{err}</p>}
      </div>
      <PageNavigation page={page} goTo={goTo} zoom={zoom} setZoom={setZoom} />
    </>
  );
}
