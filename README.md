# Maanshe Quran
Offline Quran reader PWA for the As-Susi / Abu Amr mushaf PDF (604 pages, original file untouched at `public/quran/as-susi.pdf`).

## Run
    npm install
    npm run dev          # development
    npm run build        # type-check + production build + precache manifest
    npm run preview      # serve dist/ on your network (offline mode needs the built app)

## Install on iPhone (offline)
Offline needs HTTPS (or localhost). Host `dist/` on any static HTTPS host (GitHub Pages, Netlify, Cloudflare Pages), then:
1. Open the URL in **Safari** and wait until the home screen says "✓ Fully available offline".
2. Share → **Add to Home Screen**.
3. Test: enable Airplane Mode and open the app from the Home Screen.

## Surah → page mapping
Derived from the PDF itself: the Surah title banners use a distinct font; exactly 114 were found and the order gives Surah 1–114. It matches the standard 604-page layout and was spot-checked visually (Al-Kahf p.293, Ya-Sin p.440, Al-Ikhlas/Al-Falaq/An-Nas p.604).

## Search
The PDF text uses private font encoding (unreadable when extracted), so no index exists yet. To enable search, add `public/quran/search-index.json` = `{"pages": [ ...604 normalized strings, one per PDF page... ]}`; the UI turns on automatically. Until then the Search screen says it is unavailable.
