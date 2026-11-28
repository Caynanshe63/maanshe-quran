import { Hit } from '../lib/search';
export default function SearchResults({ hits, onPick }: { hits: Hit[]; onPick: (p: number) => void }) {
  if (!hits.length) return <p className="text-center text-muted py-8">No matches</p>;
  return <ul className="space-y-2">{hits.map((h) => (
    <li key={h.page}><button onClick={() => onPick(h.page)} className="w-full rounded-xl border border-line bg-surface px-4 py-3 text-left">
      <div className="flex justify-between text-sm text-muted"><span>Page {h.page}</span><span dir="rtl" className="ar text-base text-ink">{h.surah}</span></div>
      <div dir="rtl" className="ar text-lg mt-1">…{h.snippet}…</div></button></li>))}</ul>;
}
