/* FORMA service worker — build perf1-2026-12-25
   تغييرات الأداء:
   1) مفيش تحميل مسبق لـ163 صورة (2.37 ميجا) في الخلفية — الصور بتتحفظ أول ما تظهر.
   2) التنقل بقى يفتح من الكاش فوراً ويحدّث في الخلفية (بدل ما يستنى الشبكة 3 ثواني).
   3) مفيش أي إعادة تحميل للصفحة. */
const VERSION="forma-mono-2026-12-26-25";
const PRECACHE="forma-precache-"+VERSION;
const RUNTIME="forma-runtime-"+VERSION;
const CORE=["./","./index.html","./manifest.json","./config.json","./plans.json","./favicon-32.png","./icon-192.png","./account.js?v=sub3-2026-12-23","./app.js?v=mono-2026-12-26","./sync.js?v=sync5-2026-12-25","./subs.js?v=sub4-2026-12-25","./install.js?v=mono-2026-12-26","./img/splash-logo.png","./img/header-logo.png"];

self.addEventListener("install",function(event){event.waitUntil(async function(){const cache=await caches.open(PRECACHE);await Promise.all(CORE.map(function(url){return cache.add(new Request(url,{cache:"no-cache"})).catch(function(){})}));await self.skipWaiting()}())});

self.addEventListener("activate",function(event){event.waitUntil(async function(){
  const keys=await caches.keys();
  await Promise.all(keys.map(function(k){if(k!==PRECACHE&&k!==RUNTIME)return caches.delete(k)}));
  await self.clients.claim();
  /* مفيش إعادة تحميل إجبارية للتابات ومفيش تحميل صور في الخلفية */
}())});

self.addEventListener("message",function(event){if(event.data==="SKIP_WAITING")self.skipWaiting();});

async function networkFirst(request,fallbackUrl){
  const cache=await caches.open(PRECACHE);
  try{const fresh=await fetch(request);if(fresh&&fresh.ok)cache.put(request,fresh.clone()).catch(function(){});return fresh}
  catch(e){const hit=await cache.match(request,{ignoreSearch:true});if(hit)return hit;if(fallbackUrl){const fb=await cache.match(fallbackUrl);if(fb)return fb}return new Response("",{status:503,statusText:"offline"})}
}

/* التنقل: الكاش فوراً + تحديث في الخلفية — الفتح التاني بيبقى لحظي */
async function cacheFirstNav(request,fallbackUrl){
  const cache=await caches.open(PRECACHE);
  let hit=await cache.match(request,{ignoreSearch:true});
  if(!hit&&fallbackUrl)hit=await cache.match(fallbackUrl,{ignoreSearch:true});
  const net=fetch(request).then(function(fresh){if(fresh&&fresh.ok)cache.put(request,fresh.clone()).catch(function(){});return fresh}).catch(function(){return null});
  if(hit){net.catch(function(){});return hit}
  const fresh=await net;
  if(fresh)return fresh;
  if(fallbackUrl!=="./index.html"){const fb=await cache.match("./index.html",{ignoreSearch:true});if(fb)return fb}
  return new Response("",{status:503,statusText:"offline"});
}

async function cacheFirst(request){
  /* FIX: images were written to RUNTIME but only read from PRECACHE, so every view refetched from network */
  const cache=await caches.open(PRECACHE);
  let hit=await cache.match(request,{ignoreSearch:true});
  if(!hit){const rt=await caches.open(RUNTIME);hit=await rt.match(request,{ignoreSearch:true})}
  if(hit)return hit;
  try{const fresh=await fetch(request);if(fresh&&(fresh.ok||fresh.type==="opaque")){const rt=await caches.open(RUNTIME);rt.put(request,fresh.clone()).catch(function(){})}return fresh}
  catch(e){return new Response("",{status:503,statusText:"offline"})}
}

async function staleExact(request){
  const cache=await caches.open(PRECACHE);
  const hit=await cache.match(request);
  const net=fetch(request).then(function(r){if(r&&r.ok)cache.put(request,r.clone()).catch(function(){});return r}).catch(function(){return null});
  if(hit)return hit;
  const fresh=await net;
  if(fresh)return fresh;
  return new Response("",{status:503,statusText:"offline"});
}

self.addEventListener("fetch",function(event){
  const request=event.request;
  if(request.method!=="GET")return;
  const url=new URL(request.url);
  if(url.origin!==self.location.origin){
    if(/(^|\.)fonts\.(googleapis|gstatic)\.com$/.test(url.hostname)){event.respondWith(cacheFirst(request))}
    return;
  }
  /* quiz.html: دايماً من الشبكة عشان التحديثات توصل من أول فتحة (الكاش fallback أوفلاين) */
  if(/(^|\/)quiz\.html$/.test(url.pathname)){event.respondWith(networkFirst(request,"./quiz.html"));return}
  if(request.mode==="navigate"){
    /* الرئيسية: من الشبكة الأول عشان أي تحديث يوصل من أول فتحة، والكاش fallback أوفلاين.
       شاشة التحميل (3 ثواني) بتغطي وقت الطلب فمفيش إحساس بالبطء. */
    const fb=/\/quiz\.html$/.test(url.pathname)?"./quiz.html":"./index.html";
    event.respondWith(networkFirst(request,fb));
    return;
  }
  if(/(^|\/)(config|plans)\.json$|(^|\/)(install|account|sync|subs)\.js$/.test(url.pathname)){event.respondWith(networkFirst(request));return}
  if(/(^|\/)(app|cen)\.js$/.test(url.pathname)){event.respondWith(staleExact(request));return}
  event.respondWith(cacheFirst(request));
});
