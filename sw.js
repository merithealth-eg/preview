// Hand-written service worker for offline reading of Merit Health Guide.
// Cache version and precache URLs are injected at build time by Vite.
const CACHE_PREFIX = 'merit-guide-';
const CACHE_VERSION = 'e915527cbee5';
const CACHE_NAME = `${CACHE_PREFIX}${CACHE_VERSION}`;
const PRECACHE_URLS = [
  "./app.html",
  "./favicon.svg",
  "./manifest.webmanifest",
  "./images/community.webp",
  "./images/hiv-treatment-form.svg",
  "./images/merit/explaining.webp",
  "./images/merit/guide.webp",
  "./images/merit/identity-mark.svg",
  "./images/merit/identity-welcome.webp",
  "./images/merit/logo-180.png",
  "./images/merit/logo-192.png",
  "./images/merit/logo-48.png",
  "./images/merit/logo-512.png",
  "./images/merit/logo-96.png",
  "./images/merit/prevention.webp",
  "./images/merit/privacy.webp",
  "./images/merit/smile.webp",
  "./images/merit/support.webp",
  "./images/merit/thinking.webp",
  "./images/merit/welcome.webp",
  "./images/news-red-ribbon.svg",
  "./images/nuit/identity-welcome.webp",
  "./images/pep-bottle.svg",
  "./images/prep-bottle.svg",
  "./images/vaccine-form.svg",
  "./assets/AboutPage-BFPYajN6.js",
  "./assets/BookingPage-Bxp2OQBG.js",
  "./assets/BottlePhoto-DqwfXF-v.js",
  "./assets/Breadcrumb-CGhg8YMR.js",
  "./assets/Callout-B8kHHStk.js",
  "./assets/ContactPage-C04zi8iR.js",
  "./assets/DirIcon-P6cEFfFJ.js",
  "./assets/GuidePage-C8Y2N6xT.js",
  "./assets/GuideTocSidebar-DV4GfJvx.js",
  "./assets/HivWindowPeriods-CXk_zPSe.js",
  "./assets/HomePage-BWzlGJ1w.js",
  "./assets/IllustrativeFigure-CvSPNLpQ.js",
  "./assets/NewsArticlePage-CRZXl_Pj.js",
  "./assets/NewsPage-DqPcIbXV.js",
  "./assets/NotFoundPage-AojpktaM.js",
  "./assets/PreventionPage-B4BliHu_.js",
  "./assets/PrivacyPage-CI9wS9fz.js",
  "./assets/ReservationNotice-Bryl8e47.js",
  "./assets/SearchPage-CiGIY4tE.js",
  "./assets/ServicesPage-CtALWC3l.js",
  "./assets/SiteAssistant-C6RVwoVg.js",
  "./assets/SourcesPage-De9g2QHe.js",
  "./assets/TestingPage-C0FTyHmw.js",
  "./assets/TopicDetailPage-BwL9OO1r.js",
  "./assets/UrgentConsultPage-D7fIJTg2.js",
  "./assets/UrgentHelpPage-BewwxV3-.js",
  "./assets/app-BodjNIUQ.js",
  "./assets/app-SeKrwBn9.css",
  "./assets/ar-Cn2FVpJj.js",
  "./assets/articleAddress-39uBgJ6X.js",
  "./assets/bug-BEAJPBrY.js",
  "./assets/clock-vPb4H5Ah.js",
  "./assets/de-BBUV557-.js",
  "./assets/de-BUqS6SZ5.js",
  "./assets/diseaseImages-DKqfwIcb.js",
  "./assets/en-CXuWrmnO.js",
  "./assets/es-C1B1m2kQ.js",
  "./assets/es-CzeI_EPe.js",
  "./assets/external-link-BrDRhI29.js",
  "./assets/flask-conical-Dm1-q_eE.js",
  "./assets/fr-AmhJcK5o.js",
  "./assets/fr-BpLfHK-k.js",
  "./assets/guideSections-BOAkC5am.js",
  "./assets/guideSections-DfdbAomO.js",
  "./assets/guideSections-Dh8C8vak.js",
  "./assets/guideSections-Qxj_tymm.js",
  "./assets/guideSections-l2GSry_c.js",
  "./assets/heart-handshake-BQWv4Xhi.js",
  "./assets/hi-B3SGWlPK.js",
  "./assets/hi-BhnGiYyP.js",
  "./assets/hi-DYH3RRmj.js",
  "./assets/illustrativeImages-vCH42_p9.js",
  "./assets/map-pin-OygD47of.js",
  "./assets/navigation-BVVYOMMR.js",
  "./assets/navigation-BY9in38R.js",
  "./assets/navigation-CstX2jYa.js",
  "./assets/navigation-DSMDgInp.js",
  "./assets/navigation-ShLfQ7QF.js",
  "./assets/news-9dVvMMOV.js",
  "./assets/preventionDetails-SU2a8i5B.js",
  "./assets/rotate-ccw-DDhXKJqt.js",
  "./assets/searchSynonyms-DYukUyv4.js",
  "./assets/send-DQgA3HW8.js",
  "./assets/sources-Bh5-XR8C.js",
  "./assets/sources-CnKzCyhU.js",
  "./assets/sources-D3_8x0v5.js",
  "./assets/sources-DM3kwMRx.js",
  "./assets/sources-DjVA86yz.js",
  "./assets/sw-BkY03-rQ.js",
  "./assets/sw-Cskcwg-x.js",
  "./assets/sw-Cx_dpkvB.js",
  "./assets/testingData-BPAH6DW3.js",
  "./assets/testingData-CFjc9c_2.js",
  "./assets/testingData-D330WS9m.js",
  "./assets/testingData-D720HPfr.js",
  "./assets/testingData-DVNUxOTy.js",
  "./assets/tr-29Ytvj4W.js",
  "./assets/tr-BbGnNO7M.js",
  "./assets/ur-C_xx9dhu.js",
  "./assets/ur-DdYkFzty.js",
  "./assets/ur-Dqdeloea.js",
  "./assets/usePageMeta-tPSugONf.js",
  "./assets/zh-DHiVlya5.js",
  "./assets/zh-DT1gDHm0.js",
  "./assets/zh-Stl68qfB.js"
];

const OFFLINE_FALLBACK_HTML = `<!doctype html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>غير متصل بالإنترنت | مبادرة ميريت</title>
  <style>
    body { font-family: system-ui, -apple-system, sans-serif; margin: 0; padding: 2rem; background: #f7fafa; color: #0f2426; display: grid; place-items: center; min-height: 100vh; text-align: center; }
    main { max-width: 28rem; background: #fff; border: 1px solid #d7e3e4; border-radius: 1rem; padding: 1.75rem; }
    h1 { font-size: 1.25rem; margin: 0 0 0.75rem; color: #147a7e; }
    p { font-size: 0.95rem; line-height: 1.7; margin: 0 0 1.25rem; color: #445a5c; }
    button { background: #147a7e; color: #fff; border: 0; border-radius: 0.75rem; padding: 0.65rem 1.25rem; font-weight: 700; cursor: pointer; }
  </style>
</head>
<body>
  <main>
    <h1>هذه الصفحة غير محفوظة للاستخدام دون إنترنت</h1>
    <p>لا يوجد اتصال بالإنترنت حالياً، وهذه الصفحة غير متوفرة في الذاكرة المؤقتة بعد. اتصل بالإنترنت وأعد المحاولة.</p>
    <p dir="ltr" lang="en" style="font-size:0.85rem;opacity:0.8;">You are offline and this page is not cached yet. Connect to the internet and try again.</p>
    <button type="button" onclick="location.reload()">إعادة المحاولة / Retry</button>
  </main>
</body>
</html>`;

function resolveUrl(relativePath) {
  return new URL(relativePath, self.location.href).href;
}

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(async (cache) => {
      const urls = Array.isArray(PRECACHE_URLS)
        ? PRECACHE_URLS.map((path) => resolveUrl(path))
        : [];
      await cache.addAll(urls);
      await cache.put(new Request(resolveUrl('./__sw_build__')), new Response(String(Date.now())));

      // Also cache the directory root ('./') when index.html is served there (e.g. GitHub Pages).
      try {
        const rootUrl = resolveUrl('./');
        const rootResponse = await fetch(rootUrl, { cache: 'reload' });
        if (rootResponse.ok) {
          await cache.put(rootUrl, rootResponse);
        }
      } catch {
        // Ignore if './' is not served (e.g. build without index.html copy); app.html is already cached.
      }
    }),
  );
  // Take over on the next load after a deploy instead of waiting for every tab
  // to close. The previous cache generation is kept in activate() so a tab still
  // running the old bundle can still resolve its lazy chunks.
  event.waitUntil(self.skipWaiting());
});

async function buildStamp(cacheName) {
  try {
    const cache = await caches.open(cacheName);
    const response = await cache.match(resolveUrl('./__sw_build__'));
    return response ? Number(await response.text()) || 0 : 0;
  } catch {
    return 0;
  }
}

self.addEventListener('activate', (event) => {
  event.waitUntil(
    (async () => {
      const keys = await caches.keys();
      const older = keys.filter((key) => key.startsWith(CACHE_PREFIX) && key !== CACHE_NAME);
      const stamped = await Promise.all(older.map(async (key) => ({ key, stamp: await buildStamp(key) })));
      // Keep the newest previous generation as a safety net for open tabs that
      // still lazy-load chunks from the old build; drop everything older.
      stamped.sort((a, b) => b.stamp - a.stamp);
      await Promise.all(stamped.slice(1).map(({ key }) => caches.delete(key)));
      await self.clients.claim();
    })(),
  );
});

self.addEventListener('message', (event) => {
  if (event.data && event.data.type === 'SKIP_WAITING') {
    self.skipWaiting();
  }
});

async function matchAnyGeneration(request) {
  const keys = (await caches.keys()).filter((key) => key.startsWith(CACHE_PREFIX));
  for (const key of keys) {
    const hit = await (await caches.open(key)).match(request);
    if (hit) return hit;
  }
  return null;
}

function offlineFallback() {
  return new Response(OFFLINE_FALLBACK_HTML, {
    status: 503,
    statusText: 'Service Unavailable',
    headers: { 'Content-Type': 'text/html; charset=utf-8' },
  });
}

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;
  if (!url.href.startsWith(self.registration.scope)) return;

  // Navigations are network-first: a deploy must reach the visitor on the next
  // load. The cache is only the fallback, so offline reading still works.
  if (request.mode === 'navigate') {
    event.respondWith(
      (async () => {
        const cache = await caches.open(CACHE_NAME);
        try {
          const networkResponse = await fetch(request, { cache: 'no-store' });
          if (!networkResponse || !networkResponse.ok) throw new Error('shell status ' + (networkResponse && networkResponse.status));
          await cache.put(request, networkResponse.clone());
          // Keep the offline shell in step with what the network just served.
          for (const shellUrl of [resolveUrl('./'), resolveUrl('./app.html')]) {
            await cache.put(shellUrl, networkResponse.clone());
          }
          return networkResponse;
        } catch {
          const cached =
            (await cache.match(request)) ||
            (await cache.match(resolveUrl('./'))) ||
            (await cache.match(resolveUrl('./app.html'))) ||
            (await matchAnyGeneration(request));
          return cached || offlineFallback();
        }
      })(),
    );
    return;
  }

  // Hashed assets are immutable, so cache-first is still right for them.
  event.respondWith(
    (async () => {
      const cache = await caches.open(CACHE_NAME);
      const cached = await cache.match(request);
      if (cached) return cached;

      try {
        const networkResponse = await fetch(request);
        if (networkResponse && networkResponse.ok && networkResponse.type === 'basic') {
          await cache.put(request, networkResponse.clone());
          return networkResponse;
        }
        const previous = await matchAnyGeneration(request);
        return previous || networkResponse;
      } catch {
        const previous = await matchAnyGeneration(request);
        if (previous) return previous;
        throw new Error('offline and not cached: ' + url.pathname);
      }
    })(),
  );
});
