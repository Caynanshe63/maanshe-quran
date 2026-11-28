import { useMemo, useState } from 'react';
import { surahs } from '../data/surahs';
import { normalizeArabic } from '../lib/search';
import SearchBar from './SearchBar';
export default function SurahList({ onPick }: { onPick: (page: number) => void }) {
  const [q, setQ] = useState('');
  const list = useMemo(() => {
    const n = normalizeArabic(q), l = q.trim().toLowerCase().replace(/[-'’ ]/g, '');
    if (!n) return surahs;
    return surahs.filter((s) => normalizeArabic(s.ar).includes(n) || s.en.toLowerCase().replace(/[-'’ ]/g, '').includes(l) || String(s.number) === q.trim());
  }, [q]);
  return (
    <div className="flex-1 overflow-y-auto px-4 pb-8">
      <div className="py-3 sticky top-0 bg-bg"><SearchBar value={q} onChange={setQ} placeholder="Search Surah · ابحث عن سورة" /></div>
      <ul className="space-y-2">
        {list.map((s) => (
          <li key={s.number}><button onClick={() => onPick(s.page)} className="w-full flex items-center gap-3 rounded-xl border border-line bg-surface px-4 py-3 text-left active:opacity-70">
            <span className="w-9 h-9 grid place-items-center rounded-full border border-accent text-accent text-sm">{s.number}</span>
            <span className="flex-1"><span className="block">{s.en}</span><span className="text-xs text-muted">Page {s.page}</span></span>
            <span dir="rtl" className="ar text-2xl">{s.ar}</span>
          </button></li>
        ))}
        {list.length === 0 && <p className="text-center text-muted py-8">No Surah found</p>}
      </ul>
    </div>
  );
}
