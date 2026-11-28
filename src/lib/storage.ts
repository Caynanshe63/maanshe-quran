export const load = <T,>(k: string, d: T): T => { try { const v = localStorage.getItem('mq:' + k); return v == null ? d : (JSON.parse(v) as T); } catch { return d; } };
export const save = (k: string, v: unknown) => { try { localStorage.setItem('mq:' + k, JSON.stringify(v)); } catch { /* storage full/blocked */ } };

export type OfflineState = 'ready' | 'installing' | 'unavailable';
/** "ready" only if the PDF AND every precached file is in the cache with the exact expected byte size. */
export async function verifyOffline(): Promise<OfflineState> {
  if (!('caches' in window) || !('serviceWorker' in navigator)) return 'unavailable';
  try {
    const mr = await caches.match('precache.json');
    if (!mr) return (await navigator.serviceWorker.getRegistration()) ? 'installing' : 'unavailable';
    const man = (await mr.json()) as { files: { url: string; size: number }[] };
    for (const f of man.files) {
      const r = await caches.match(f.url);
      if (!r || (await r.clone().blob()).size !== f.size) return 'installing';
    }
    return 'ready';
  } catch { return 'unavailable'; }
}
