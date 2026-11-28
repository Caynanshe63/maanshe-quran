import { surahs } from './surahs';
export const TOTAL_PAGES = 604;
export const surahForPage = (p: number) => [...surahs].reverse().find((s) => s.page <= p) ?? surahs[0];
