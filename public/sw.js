// Installs only if EVERY file (including the full PDF) is cached with the expected size.
const CACHE = 'maanshe-v1';
self.addEventListener('install', (e) => e.waitUntil((async () => {
  const man = await (await fetch('precache.json', { cache: 'no-store' })).json();
  const c = await caches.open(CACHE + '-' + man.version);
  for (const f of [{ url: './', size: 0 }, ...man.files]) {
    const r = await fetch(f.url, { cache: 'reload' });
    if (!r.ok) throw new Error('fetch failed: ' + f.url);
    if (f.size) { const b = await r.clone().blob(); if (b.size !== f.size) throw new Error('incomplete: ' + f.url); }
    await c.put(new Request(f.url), r);
  }
  await c.put('precache.json', new Response(JSON.stringify(man)));
  self.skipWaiting();
})()));
self.addEventListener('activate', (e) => e.waitUntil((async () => {
  const man = await (await caches.match('precache.json'))?.json();
  for (const k of await caches.keys()) if (man && k !== CACHE + '-' + man.version) await caches.delete(k);
  await self.clients.claim();
})()));
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;
  e.respondWith((async () => {
    const hit = await caches.match(e.request, { ignoreSearch: true });
    if (hit) return hit;
    try { return await fetch(e.request); } catch { return (await caches.match('./')) ?? Response.error(); }
  })());
});
