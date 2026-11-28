import { useEffect, useState } from 'react';
import { ArrowRight, BookOpen, List, Search as SearchIcon } from 'lucide-react';
import Header from './components/Header';
import SurahList from './components/SurahList';
import QuranReader from './components/QuranReader';
import SearchBar from './components/SearchBar';
import SearchResults from './components/SearchResults';
import { useTheme } from './hooks/useTheme';
import { useReadingProgress } from './hooks/useReadingProgress';
import { Hit, loadIndex, search } from './lib/search';
import { OfflineState, verifyOffline } from './lib/storage';

type View = 'home' | 'reader' | 'search';
export default function App() {
  const { dark, toggle } = useTheme(); const { page, goTo } = useReadingProgress();
  const [view, setView] = useState<View>('home'); const [q, setQ] = useState(''); const [hits, setHits] = useState<Hit[] | null>(null);
  const [indexOk, setIndexOk] = useState<boolean | null>(null); const [offline, setOffline] = useState<OfflineState>('installing');
  useEffect(() => { loadIndex().then((i) => setIndexOk(!!i)); let n = 0; const t = setInterval(async () => { const s = await verifyOffline(); setOffline(s); if (s === 'ready' || ++n > 40) clearInterval(t); }, 1500); return () => clearInterval(t); }, []);
  useEffect(() => { if (!q.trim()) return setHits(null); const t = setTimeout(() => search(q).then(setHits), 200); return () => clearTimeout(t); }, [q]);
  const open = (p: number) => { goTo(p); setView('reader'); };
  const btn = 'p-2 rounded-full border border-line text-accent';
  const nav = (
    view === 'reader'
      ? <><button className={btn} aria-label="Surahs" onClick={() => setView('home')}><List size={20} /></button><button className={btn} aria-label="Search" onClick={() => setView('search')}><SearchIcon size={20} /></button></>
      : view === 'search' ? <button className={btn} aria-label="Back to reader" onClick={() => setView('reader')}><BookOpen size={20} /></button>
      : <button className={btn} aria-label="Search the Quran" onClick={() => setView('search')}><SearchIcon size={20} /></button>);
  return (
    <div className="h-full flex flex-col max-w-xl mx-auto">
      <Header dark={dark} toggle={toggle} right={nav} left={view === 'search' ? <button className={btn} aria-label="Back" onClick={() => setView('home')}><ArrowRight className="rotate-180" size={20} /></button> : undefined} />
      {view === 'home' && <><SurahList onPick={open} /><button onClick={() => setView('reader')} className="safe-b m-3 rounded-xl bg-accent text-bg py-3 font-medium">Continue reading · page {page}</button>
        <p className="safe-b text-center text-xs text-muted pb-2">{offline === 'ready' ? '✓ Fully available offline' : offline === 'installing' ? 'Downloading for offline use…' : 'Offline mode not active (open the installed/built app)'}</p></>}
      {view === 'reader' && <QuranReader page={page} goTo={goTo} dark={dark} />}
      {view === 'search' && (
        <div className="flex-1 overflow-y-auto px-4 py-3 space-y-3">
          <SearchBar value={q} onChange={setQ} placeholder="ابحث في القرآن" autoFocus />
          {indexOk === false && <div className="rounded-xl border border-line bg-surface p-4 text-sm text-muted">Quran text search is not available yet. The PDF's embedded text uses a private font encoding that cannot be read, and no verified text index for this narration is installed. Surah navigation and the reader are unaffected.</div>}
          {indexOk && hits && <SearchResults hits={hits} onPick={open} />}
        </div>)}
    </div>
  );
}
