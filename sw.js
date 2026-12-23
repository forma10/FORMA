/* FORMA service worker - offline app shell */
const VERSION = 'forma-2026-12-23-sub6';
const PRECACHE = 'forma-precache-' + VERSION;
const RUNTIME = 'forma-runtime-' + VERSION;
const CORE = [
"./",
"./index.html",
"./manifest.json",
"./config.json",
"./plans.json",
"./icon-192.png",
"./icon-512.png",
"./icon-maskable-512.png",
"./apple-touch-icon-180.png",
"./favicon-32.png",
"./app.js?v=sub4-2026-12-23",
"./subs.js?v=sub6-2026-12-23",
"./sync.js?v=sync2-2026-12-23",
"./img/f0a2c6d914.webp"
];

const CORE_IMG = [
"./img/00efd22d2f.webp",
"./img/0199d48f0a.webp",
"./img/0351a32632.webp",
"./img/041a8b4299.webp",
"./img/05ad7a1b06.webp",
"./img/0785283e65.webp",
"./img/090831e75d.webp",
"./img/0961cd6ec4.webp",
"./img/0b8cc80af9.webp",
"./img/0c5691f860.webp",
"./img/11b737d753.webp",
"./img/14460dced8.webp",
"./img/163ec81d8b.webp",
"./img/179e20a977.webp",
"./img/17b22a476d.webp",
"./img/185acb4039.webp",
"./img/19ef1d2b7e.webp",
"./img/1a00276cfc.webp",
"./img/1a63a4691b.webp",
"./img/1e2094dd90.webp",
"./img/206147feed.webp",
"./img/20b449c4c3.webp",
"./img/21304f1637.webp",
"./img/261883307d.webp",
"./img/2671949dbc.webp",
"./img/292699af0e.webp",
"./img/29e3abdf58.webp",
"./img/2a4791ffe5.webp",
"./img/2bbe627e92.webp",
"./img/2cd9588833.webp",
"./img/2eae6b20c1.webp",
"./img/2eccd57e64.webp",
"./img/30df1bc815.webp",
"./img/3141777416.webp",
"./img/31e88f3551.webp",
"./img/34f33e9eec.webp",
"./img/37689c775d.webp",
"./img/377c87bd9c.webp",
"./img/3780a3d41d.webp",
"./img/37e9e8d965.webp",
"./img/3871ae5c05.webp",
"./img/3a705f5424.webp",
"./img/3ad0d8b30d.webp",
"./img/3c448004fa.webp",
"./img/3c5c3be75b.webp",
"./img/3e1e8a6cb9.webp",
"./img/40f93da224.webp",
"./img/431be40e42.webp",
"./img/44018e62a2.webp",
"./img/44f2a99ce7.webp",
"./img/455a5453f8.webp",
"./img/45b0af6ad4.webp",
"./img/45fe5ea1d1.webp",
"./img/4744e883c3.webp",
"./img/4961361bf0.webp",
"./img/4de199954f.webp",
"./img/4ea591e89f.webp",
"./img/4ef7f28ce6.webp",
"./img/4f9cd8f362.webp",
"./img/4fd2d27423.webp",
"./img/524bebf383.webp",
"./img/527e163a08.webp",
"./img/532f3a9a86.webp",
"./img/5391d9a282.webp",
"./img/54eb645054.webp",
"./img/55f3ba7b2d.webp",
"./img/5796f25f81.webp",
"./img/585fec80c9.webp",
"./img/5a0ce65e10.webp",
"./img/5ce9acb668.webp",
"./img/5d6e6580db.webp",
"./img/624ad4a697.webp",
"./img/62614d9505.webp",
"./img/636770c204.webp",
"./img/64a3514671.webp",
"./img/67ce348d2a.webp",
"./img/6abbe2b536.webp",
"./img/6ad4bef4dd.webp",
"./img/6b74cf0a83.webp",
"./img/6c1f83f9a2.webp",
"./img/6d01bbea56.webp",
"./img/6d1db75d08.webp",
"./img/6df48f7558.webp",
"./img/71c8b958fd.webp",
"./img/71efbbb05b.webp",
"./img/74af275cd3.webp",
"./img/75eadd7826.webp",
"./img/78618968c9.webp",
"./img/78b1f1d338.webp",
"./img/7e0655b11e.webp",
"./img/7e7f8c6f57.webp",
"./img/843d5ab5b8.webp",
"./img/88421f01b0.webp",
"./img/8904c43348.webp",
"./img/8b2c427843.webp",
"./img/8bb5b940ca.webp",
"./img/8e8ab3e3ec.webp",
"./img/92b8d0f842.webp",
"./img/950401461e.webp",
"./img/95586ee2f2.webp",
"./img/966a8a921a.webp",
"./img/98885b3a42.webp",
"./img/99d8b7e84f.webp",
"./img/99f85724c4.webp",
"./img/9aa6d75a1e.webp",
"./img/9de0c5be7e.webp",
"./img/a068d9ecb3.webp",
"./img/a0a7ed2cdf.webp",
"./img/a1da9da83c.webp",
"./img/a524844c03.webp",
"./img/a6671378f7.webp",
"./img/a88a6e9e8d.webp",
"./img/a949d4efd1.webp",
"./img/aa9c011370.webp",
"./img/acf199392f.webp",
"./img/b31c4fe37e.webp",
"./img/b6256616dc.webp",
"./img/b7b82fea1d.webp",
"./img/b8d240fa5c.webp",
"./img/ba036ebced.webp",
"./img/bb393e1dfc.webp",
"./img/bcbea90936.webp",
"./img/bf8c464197.webp",
"./img/c06323bd9e.webp",
"./img/c26dfe2ecc.webp",
"./img/c2d0482c05.webp",
"./img/c3ceea7455.webp",
"./img/c4d0b41116.webp",
"./img/c7dc84d481.webp",
"./img/c93206d352.webp",
"./img/cb5e6e4741.webp",
"./img/cc375b1c9c.webp",
"./img/cd8f99f091.webp",
"./img/d0c447dd97.webp",
"./img/d1cb12bb25.webp",
"./img/d2c12e074b.webp",
"./img/d3ad1cf407.webp",
"./img/d403c66f64.webp",
"./img/d9d5acc2c6.webp",
"./img/daca61c853.webp",
"./img/dee7d283a8.webp",
"./img/e0ea22ec97.webp",
"./img/e13416d7a9.webp",
"./img/e278afdb52.webp",
"./img/e37ce25798.webp",
"./img/e5feadcb20.webp",
"./img/e802cc6f84.webp",
"./img/e8c7c45179.webp",
"./img/ebab232630.webp",
"./img/ee4d59cd26.webp",
"./img/ef37066447.webp",
"./img/ef82239330.webp",
"./img/f106d2643d.webp",
"./img/f15c11192c.webp",
"./img/f1e718d064.webp",
"./img/f21d5f2573.webp",
"./img/f387dc6b3a.webp",
"./img/f4c49ceb88.webp",
"./img/f6752037e9.webp",
"./img/f7618f0ba9.webp",
"./img/f7e87f08d0.webp",
"./img/fa03ee5691.webp",
"./img/fabfc1cf29.webp"
];

self.addEventListener('install', function (event) {
  event.waitUntil((async function () {
    const cache = await caches.open(PRECACHE);
    await Promise.all(CORE.map(function (url) {
      return cache.add(new Request(url, { cache: 'reload' })).catch(function () {});
    }));
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', function (event) {
  event.waitUntil((async function () {
    const keys = await caches.keys();
    await Promise.all(keys.map(function (k) {
      if (k !== PRECACHE && k !== RUNTIME) return caches.delete(k);
    }));
    await self.clients.claim();
    // أي صفحة مفتوحة دلوقتي تتحدّث فورًا على النسخة الجديدة (بعد ما التحميل يخلص)
    try {
      await new Promise(function (r) { setTimeout(r, 2000); });
      const cls = await self.clients.matchAll({ type: 'window' });
      for (const c of cls) { try { await c.navigate(c.url); } catch (e) {} }
    } catch (e) {}
    // الصور: تتحمّل بعد ما التطبيق يشتغل وبعدد تحميلات محدود، عشان ماتزاحمش فتح الموقع
    const cache = await caches.open(PRECACHE);
    var i = 0;
    async function worker() {
      while (i < CORE_IMG.length) {
        var url = CORE_IMG[i++];
        try { await cache.add(new Request(url, { cache: 'reload' })); } catch (e) {}
      }
    }
    await Promise.all([worker(), worker(), worker()]);
  })());
});

self.addEventListener('message', function (event) {
  if (event.data === 'SKIP_WAITING') self.skipWaiting();
});

async function networkFirst(request, fallbackUrl) {
  const cache = await caches.open(PRECACHE);
  try {
    const fresh = await fetch(request);
    if (fresh && fresh.ok) cache.put(request, fresh.clone()).catch(function () {});
    return fresh;
  } catch (e) {
    const hit = await cache.match(request, { ignoreSearch: true });
    if (hit) return hit;
    if (fallbackUrl) {
      const fb = await cache.match(fallbackUrl);
      if (fb) return fb;
    }
    return new Response('', { status: 503, statusText: 'offline' });
  }
}

async function cacheThenUpdate(request, fallbackUrl) {
  const cache = await caches.open(PRECACHE);
  let hit = await cache.match(request, { ignoreSearch: true });
  if (!hit && fallbackUrl) hit = await cache.match(fallbackUrl);
  const net = fetch(request).then(function (fresh) {
    if (fresh && fresh.ok) cache.put(request, fresh.clone()).catch(function () {});
    return fresh;
  }).catch(function () { return null; });
  if (hit) return hit;
  const fresh = await net;
  if (fresh) return fresh;
  if (fallbackUrl !== './index.html') {
    const fb = await cache.match('./index.html');
    if (fb) return fb;
  }
  return new Response('', { status: 503, statusText: 'offline' });
}

async function cacheFirst(request) {
  const cache = await caches.open(PRECACHE);
  const hit = await cache.match(request, { ignoreSearch: true });
  if (hit) return hit;
  try {
    const fresh = await fetch(request);
    if (fresh && (fresh.ok || fresh.type === 'opaque')) {
      const rt = await caches.open(RUNTIME);
      rt.put(request, fresh.clone()).catch(function () {});
    }
    return fresh;
  } catch (e) {
    return new Response('', { status: 503, statusText: 'offline' });
  }
}

async function networkFirstNav(request, fallbackUrl) {
  const cache = await caches.open(PRECACHE);
  try {
    const fresh = await Promise.race([
      fetch(new Request(request.url, { cache: 'reload' })),
      new Promise(function (_, rej) { setTimeout(function () { rej(new Error('timeout')); }, 3000); })
    ]);
    if (fresh && fresh.ok) cache.put(request, fresh.clone()).catch(function () {});
    return fresh;
  } catch (e) {
    let hit = await cache.match(request, { ignoreSearch: true });
    if (!hit && fallbackUrl) hit = await cache.match(fallbackUrl, { ignoreSearch: true });
    if (hit) return hit;
    return new Response('', { status: 503, statusText: 'offline' });
  }
}

async function staleExact(request) {
  const cache = await caches.open(PRECACHE);
  const hit = await cache.match(request);
  const net = fetch(request).then(function (r) {
    if (r && r.ok) cache.put(request, r.clone()).catch(function () {});
    return r;
  }).catch(function () { return null; });
  if (hit) return hit;
  const fresh = await net;
  if (fresh) return fresh;
  return new Response('', { status: 503, statusText: 'offline' });
}

self.addEventListener('fetch', function (event) {
  const request = event.request;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);

  if (url.origin !== self.location.origin) {
    if (/(^|\.)fonts\.(googleapis|gstatic)\.com$/.test(url.hostname)) {
      event.respondWith(cacheFirst(request));
    }
    return;
  }

  if (request.mode === 'navigate') {
    const fb = /\/quiz\.html$/.test(url.pathname) ? './quiz.html' : './index.html';
    event.respondWith(networkFirstNav(request, fb));
    return;
  }

  if (/(^|\/)(config|plans)\.json$|(^|\/)(install|account|sync|subs)\.js$/.test(url.pathname)) {
    event.respondWith(networkFirst(request));
    return;
  }

  if (/(^|\/)(app|cen)\.js$/.test(url.pathname)) {
    event.respondWith(staleExact(request));
    return;
  }

  event.respondWith(cacheFirst(request));
});
