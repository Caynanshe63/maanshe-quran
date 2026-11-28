import { useEffect, useState } from 'react';
import { load, save } from '../lib/storage';
import { TOTAL_PAGES } from '../data/surahPageMapping';
export function useReadingProgress() {
  const [page, setPage] = useState<number>(() => Math.min(TOTAL_PAGES, Math.max(1, load('page', 1))));
  useEffect(() => save('page', page), [page]);
  return { page, goTo: (n: number) => setPage(Math.min(TOTAL_PAGES, Math.max(1, Math.round(n) || 1))) };
}
