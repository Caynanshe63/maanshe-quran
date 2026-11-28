import { surahForPage } from '../data/surahPageMapping';
/** Strip tashkeel, tatweel, Quranic marks; unify alef/yaa/taa-marbuta forms. Used for the query and the index only; displayed text is never altered. */
export const normalizeArabic = (s: string) => s
  .replace(/[\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06ED\u0640]/g, '')
  .replace(/[\u0622\u0623\u0625\u0671]/g, '\u0627').replace(/\u0649/g, '\u064A').replace(/\u0629/g, '\u0647').replace(/\s+/g, ' ').trim();

export interface Hit { page: number; surah: string; snippet: string }
/** Index file (public/quran/search-index.json) = { pages: string[604] } of verified, normalized text per PDF page. */
let index: Promise<string[] | null> | null = null;
export const loadIndex = () => (index ??= fetch('./quran/search-index.json').then((r) => (r.ok ? r.json() : null)).then((j) => (j && Array.isArray(j.pages) && j.pages.length === 604 ? (j.pages as string[]) : null)).catch(() => null));
export async function search(q: string): Promise<Hit[] | null> {
  const pages = await loadIndex(); if (!pages) return null;
  const nq = normalizeArabic(q); if (!nq) return [];
  const out: Hit[] = [];
  pages.forEach((t, i) => { const at = t.indexOf(nq); if (at >= 0) out.push({ page: i + 1, surah: surahForPage(i + 1).ar, snippet: t.slice(Math.max(0, at - 20), at + nq.length + 20) }); });
  return out.slice(0, 200);
}
