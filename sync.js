/* FORMA — مزامنة البيانات بين الأجهزة (تلقائي، من غير أي إعداد للمستخدم) */
(function () {
  'use strict';

  var API = 'https://script.google.com/macros/s/AKfycbxjVhFFvzhGOf8qqcz71r31WiSlNuinAGaEIPwXLbIfLr5iI6DL-mhSESrv-9NKqwpQHQ/exec';
  var TOK = 'f4f62be897bc98524835a77725673935';
  var SALT = 'forma-sync-2026';
  /* المفاتيح اللي بتتزامن: بيانات المستخدم بس — من غير إعدادات الجهاز ولا مفاتيح الـAI ولا الصور */
  var BASE = ['forma', 'forma_progress', 'forma_water', 'forma_meal_diary',
    'forma_meal_ticks', 'forma_meal_times', 'forma_workout_log', 'forma_nf_sw'];
  var MT = 'forma_sync_t';

  var applying = false, busy = false, again = false, timer = 0, lastPull = 0, seq = 0;
  var firstRun = false;
  var firstT = 0;

  function raw(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function put(k, v) { try { localStorage.setItem(k, v); return true; } catch (e) { return false; } }
  function jp(s) { if (s === null || s === undefined || s === '') return null; try { return JSON.parse(s); } catch (e) { return null; } }

  function hx(s) {
    var h1 = 0x9e3779b9, h2 = 0x85ebca6b;
    for (var i = 0; i < s.length; i++) {
      var c = s.charCodeAt(i);
      h1 = Math.imul(h1 ^ c, 2654435761);
      h2 = Math.imul(h2 ^ c, 1597334677);
    }
    h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909);
    h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909);
    return ('00000000' + (h1 >>> 0).toString(16)).slice(-8) + ('00000000' + (h2 >>> 0).toString(16)).slice(-8);
  }

  function userNow() {
    var a = jp(raw('forma_auth'));
    return a && a.user ? String(a.user).toLowerCase() : '';
  }
  function uid(u) { return 'u' + hx(SALT + '|' + u); }
  function keyList(u) { return BASE.concat(['forma_st_' + u]); }
  function isSynced(k, u) {
    if (!u || !k) return false;
    return k === 'forma_st_' + u || BASE.indexOf(k) >= 0;
  }

  function times() { var o = jp(raw(MT)); return o && typeof o === 'object' ? o : {}; }
  function touch(k, t) {
    var o = times();
    o[k] = t || Date.now();
    put(MT, JSON.stringify(o));
  }
  function localT(k) {
    var o = times();
    if (o[k] !== undefined) return o[k];
    return firstRun ? firstT : 0;
  }

  /* ================= الدمج ================= */
  function isObj(x) { return !!x && typeof x === 'object' && !Array.isArray(x); }
  function eq(a, b) { return JSON.stringify(a) === JSON.stringify(b); }

  function mergeProfile(a, b, ta, tb) {
    var nw = tb > ta ? b : a, od = tb > ta ? a : b, out = {}, f, v;
    if (isObj(od)) for (f in od) out[f] = od[f];
    if (isObj(nw)) for (f in nw) {
      v = nw[f];
      if (v !== '' && v !== null && v !== undefined) out[f] = v;
      else if (!(f in out)) out[f] = v;
    }
    return out;
  }

  function mergeStreak(a, b) {
    a = isObj(a) ? a : {}; b = isObj(b) ? b : {};
    var A = isObj(a.days) ? a.days : {}, B = isObj(b.days) ? b.days : {};
    var out = { days: {}, cups: [] }, k, i, seen = {};
    for (k in A) seen[k] = 1;
    for (k in B) seen[k] = 1;
    for (k in seen) {
      var x = isObj(A[k]) ? A[k] : {}, y = isObj(B[k]) ? B[k] : {}, z = {}, m = [];
      z.w = Math.max(+x.w || 0, +y.w || 0);
      z.t = Math.max(+x.t || 0, +y.t || 0);
      z.s = (x.s ? 1 : 0) | (y.s ? 1 : 0);
      z.g = Math.max(+x.g || 0, +y.g || 0);
      for (i = 0; i < 4; i++) m[i] = ((x.m && x.m[i]) ? 1 : 0) | ((y.m && y.m[i]) ? 1 : 0);
      z.m = m;
      out.days[k] = z;
    }
    var cups = {}, all = (Array.isArray(a.cups) ? a.cups : []).concat(Array.isArray(b.cups) ? b.cups : []);
    all.forEach(function (c) {
      if (!c || !c.m) return;
      var p = cups[c.m];
      if (!p || (+c.tier || 0) > (+p.tier || 0)) cups[c.m] = c;
    });
    out.cups = Object.keys(cups).map(function (m2) { return cups[m2]; });
    return out;
  }

  function mergeNumDict(a, b) {
    a = isObj(a) ? a : {}; b = isObj(b) ? b : {};
    var out = {}, k;
    for (k in a) out[k] = +a[k] || 0;
    for (k in b) out[k] = Math.max(+out[k] || 0, +b[k] || 0);
    return out;
  }

  function mergeDeep(a, b, ta, tb) {
    if (!isObj(a) || !isObj(b)) return tb >= ta ? b : a;
    var out = {}, k;
    for (k in a) out[k] = a[k];
    for (k in b) {
      if (!(k in out)) { out[k] = b[k]; continue; }
      var x = out[k], y = b[k];
      if (eq(x, y)) continue;
(function () {
  'use strict';

  var API = 'https://script.google.com/macros/s/AKfycbxjVhFFvzhGOf8qqcz71r31WiSlNuinAGaEIPwXLbIfLr5iI6DL-mhSESrv-9NKqwpQHQ/exec';
  var TOK = 'f4f62be897bc98524835a77725673935';
  var SALT = 'forma-sync-2026';
  /* المفاتيح اللي بتتزامن: بيانات المستخدم بس — من غير إعدادات الجهاز ولا مفاتيح الـAI ولا الصور */
  var BASE = ['forma', 'forma_progress', 'forma_water', 'forma_meal_diary',
    'forma_meal_ticks', 'forma_meal_times', 'forma_workout_log', 'forma_nf_sw'];
  var MT = 'forma_sync_t';

  var applying = false, busy = false, again = false, timer = 0, lastPull = 0, seq = 0;
  var firstRun = false;
  var firstT = 0;

  function raw(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function put(k, v) { try { localStorage.setItem(k, v); return true; } catch (e) { return false; } }
  function jp(s) { if (s === null || s === undefined || s === '') return null; try { return JSON.parse(s); } catch (e) { return null; } }

  function hx(s) {
    var h1 = 0x9e3779b9, h2 = 0x85ebca6b;
    for (var i = 0; i < s.length; i++) {
      var c = s.charCodeAt(i);
      h1 = Math.imul(h1 ^ c, 2654435761);
      h2 = Math.imul(h2 ^ c, 1597334677);
    }
    h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909);
    h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909);
    return ('00000000' + (h1 >>> 0).toString(16)).slice(-8) + ('00000000' + (h2 >>> 0).toString(16)).slice(-8);
  }

  function userNow() {
    var a = jp(raw('forma_auth'));
    return a && a.user ? String(a.user).toLowerCase() : '';
  }
  function uid(u) { return 'u' + hx(SALT + '|' + u); }
  function keyList(u) { return BASE.concat(['forma_st_' + u]); }
  function isSynced(k, u) {
    if (!u || !k) return false;
    return k === 'forma_st_' + u || BASE.indexOf(k) >= 0;
  }

  function times() { var o = jp(raw(MT)); return o && typeof o === 'object' ? o : {}; }
  function touch(k, t) {
    var o = times();
    o[k] = t || Date.now();
    put(MT, JSON.stringify(o));
  }
  function localT(k) {
    var o = times();
    if (o[k] !== undefined) return o[k];
    return firstRun ? firstT : 0;
  }

  /* ================= الدمج ================= */
  function isObj(x) { return !!x && typeof x === 'object' && !Array.isArray(x); }
  function eq(a, b) { return JSON.stringify(a) === JSON.stringify(b); }

  function mergeProfile(a, b, ta, tb) {
    var nw = tb > ta ? b : a, od = tb > ta ? a : b, out = {}, f, v;
    if (isObj(od)) for (f in od) out[f] = od[f];
    if (isObj(nw)) for (f in nw) {
      v = nw[f];
      if (v !== '' && v !== null && v !== undefined) out[f] = v;
      else if (!(f in out)) out[f] = v;
    }
    return out;
  }

  function mergeStreak(a, b) {
    a = isObj(a) ? a : {}; b = isObj(b) ? b : {};
    var A = isObj(a.days) ? a.days : {}, B = isObj(b.days) ? b.days : {};
    var out = { days: {}, cups: [] }, k, i, seen = {};
    for (k in A) seen[k] = 1;
    for (k in B) seen[k] = 1;
    for (k in seen) {
      var x = isObj(A[k]) ? A[k] : {}, y = isObj(B[k]) ? B[k] : {}, z = {}, m = [];
      z.w = Math.max(+x.w || 0, +y.w || 0);
      z.t = Math.max(+x.t || 0, +y.t || 0);
      z.s = (x.s ? 1 : 0) | (y.s ? 1 : 0);
      z.g = Math.max(+x.g || 0, +y.g || 0);
      for (i = 0; i < 4; i++) m[i] = ((x.m && x.m[i]) ? 1 : 0) | ((y.m && y.m[i]) ? 1 : 0);
      z.m = m;
      out.days[k] = z;
    }
    var cups = {}, all = (Array.isArray(a.cups) ? a.cups : []).concat(Array.isArray(b.cups) ? b.cups : []);
    all.forEach(function (c) {
      if (!c || !c.m) return;
      var p = cups[c.m];
      if (!p || (+c.tier || 0) > (+p.tier || 0)) cups[c.m] = c;
    });
    out.cups = Object.keys(cups).map(function (m2) { return cups[m2]; });
    return out;
  }

  function mergeNumDict(a, b) {
    a = isObj(a) ? a : {}; b = isObj(b) ? b : {};
    var out = {}, k;
    for (k in a) out[k] = +a[k] || 0;
    for (k in b) out[k] = Math.max(+out[k] || 0, +b[k] || 0);
    return out;
  }

  function mergeDeep(a, b, ta, tb) {
    if (!isObj(a) || !isObj(b)) return tb >= ta ? b : a;
    var out = {}, k;
    for (k in a) out[k] = a[k];
    for (k in b) {
      if (!(k in out)) { out[k] = b[k]; continue; }
      var x = out[k], y = b[k];
      if (eq(x, y)) continue;
      if (isObj(x) && isObj(y)) out[k] = mergeDeep(x, y, ta, tb);
      else if (typeof x === 'number' && typeof y === 'number') out[k] = Math.max(x, y);
      else out[k] = tb >= ta ? y : x;
    }
    return out;
  }

  function mergeById(a, b, ta, tb) {
    a = Array.isArray(a) ? a : []; b = Array.isArray(b) ? b : [];
    var map = {}, order = [];
    function key(o) { return (o && o.id != null) ? 'i' + o.id : 'j' + JSON.stringify(o); }
    function add(list, newer) {
      list.forEach(function (o) {
        var k = key(o);
        if (!(k in map)) { map[k] = o; order.push(k); }
        else if (newer) map[k] = o;
      });
    }
    var nw = tb >= ta ? b : a, od = tb >= ta ? a : b;
    add(od, false); add(nw, true);
    var out = order.map(function (k) { return map[k]; });
    var nums = out.length > 1 && out.every(function (o) { return o && typeof o.id === 'number'; });
    if (nums) out.sort(function (x, y) { return y.id - x.id; });
    return out;
  }

  function mergeKey(k, a, b, ta, tb) {
    if (a === null || a === undefined) return (b === null || b === undefined) ? null : b;
    if (b === null || b === undefined) return a;
    if (k === 'forma') return mergeProfile(a, b, ta, tb);
    if (k.indexOf('forma_st_') === 0) return mergeStreak(a, b);
    if (k === 'forma_water') return mergeNumDict(a, b);
    if (k === 'forma_progress' || k === 'forma_meal_diary' || k === 'forma_workout_log') return mergeById(a, b, ta, tb);
    if (k === 'forma_meal_ticks' || k === 'forma_nf_sw') return mergeDeep(a, b, ta, tb);
    return tb > ta ? b : a;
  }

  /* ================= تطبيق اللي جاي من السحابة ================= */
  function applyMem(k, v) {
    if (v === null) v = (k === 'forma' || k.indexOf('forma_st_') === 0) ? null : (Array.isArray(jp(raw(k))) ? [] : {});
    try {
      if (k === 'forma') { if (typeof P !== 'undefined') P = v; }
      else if (k === 'forma_progress') { if (typeof formaLogs !== 'undefined') formaLogs = v; }
      else if (k === 'forma_meal_diary') { if (typeof formaMeals !== 'undefined') formaMeals = v; }
      else if (k === 'forma_water') { if (typeof formaWater !== 'undefined') formaWater = v; }
      else if (k === 'forma_workout_log') { if (typeof formaWorkout !== 'undefined') formaWorkout = v; }
      else if (k === 'forma_meal_ticks') { if (typeof formaTicks !== 'undefined') formaTicks = v; }
      else if (k === 'forma_meal_times') { if (typeof formaMT !== 'undefined') formaMT = v; }
      else if (k === 'forma_nf_sw') { if (typeof NF_SW !== 'undefined') NF_SW = v; }
      else if (k.indexOf('forma_st_') === 0) { if (typeof ST !== 'undefined') ST = null; }
    } catch (e) {}
  }

  function redraw(gotProfile) {
    try {
      if (typeof P !== 'undefined' && P && typeof render === 'function') { try { render(); } catch (e) {} }
    } catch (e) {}
    if (!gotProfile) return;
    /* جهاز جديد لسه على شاشة «استورد نسختك»: البيانات نزلت، يخش على طول */
    try {
      var g = document.getElementById('gate');
      if (g && g.style.display !== 'none' && /نسخة قديمة|استيراد نسختي/.test(g.textContent || '') && typeof enter === 'function') enter();
    } catch (e) {}
  }

  function mergeAll(u, remote) {
    var keys = keyList(u), push = {}, applied = {}, gotProfile = false, i, k;
    var seen = {};
    for (i = 0; i < keys.length; i++) seen[keys[i]] = 1;
    for (k in remote) seen[k] = 1;
    for (k in seen) {
      if (!isSynced(k, u)) continue;
      var localRaw = raw(k);
      var r = remote[k];
      var localVal = jp(localRaw);
      var remoteVal = r ? jp(r.v) : null;
      var lt = localT(k), rt = r ? (+r.t || 0) : 0;
      var merged, str;
      if (localRaw === null && !r) continue;
      merged = mergeKey(k, localVal, remoteVal, lt, rt);
      str = JSON.stringify(merged);
      if (str !== (r ? r.v : null)) push[k] = { v: str, t: Date.now() };
      if (str !== localRaw) {
        applying = true;
        if (put(k, str)) { touch(k, Math.max(lt, rt) || Date.now()); applied[k] = 1; }
        applying = false;
        applyMem(k, merged);
        if (k === 'forma') gotProfile = true;
      }
    }
    return { push: push, got: gotProfile };
  }

  /* ================= النت ================= */
  function pull(u, ok, fail) {
    var name = '__formaSync' + (++seq);
    var s = document.createElement('script'), done = false;
    var to = setTimeout(function () { fin(); fail && fail(); }, 15000);
    function fin() {
      if (done) return; done = true;
      clearTimeout(to);
      try { delete window[name]; } catch (e) { window[name] = null; }
      if (s.parentNode) s.parentNode.removeChild(s);
    }
    window[name] = function (d) { fin(); ok(d); };
    s.onerror = function () { fin(); fail && fail(); };
    s.src = API + '?op=pull&t=' + encodeURIComponent(TOK) + '&u=' + encodeURIComponent(uid(u)) + '&cb=' + name + '&n=' + Date.now();
    document.head.appendChild(s);
  }

  function push(u, items, done) {
    var ks = items ? Object.keys(items) : [];
    if (!ks.length) { done && done(); return; }
    var body;
    try { body = JSON.stringify({ op: 'push', t: TOK, u: uid(u), items: items }); } catch (e) { done && done(); return; }
    try {
      fetch(API, {
        method: 'POST', mode: 'no-cors', cache: 'no-store',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: body
      }).then(function () { done && done(); }, function () { done && done(); });
    } catch (e) { done && done(); }
  }

  function sync(force) {
    var u = userNow();
    if (!u) return;
    if (typeof navigator !== 'undefined' && navigator.onLine === false) return;
    if (busy) { again = true; return; }
    if (!force && Date.now() - lastPull < 12000) return;
    busy = true;
    lastPull = Date.now();
    pull(u, function (d) {
      var out = null;
      try { out = d && d.ok ? mergeAll(u, d.items || {}) : null; } catch (e) { out = null; }
      if (out) redraw(out.got);
      push(u, out ? out.push : null, function () {
        busy = false;
        if (again) { again = false; setTimeout(function () { sync(true); }, 400); }
      });
    }, function () {
      busy = false;
      setTimeout(function () { if (!busy) sync(true); }, 45000);
    });
  }

  function later(ms) {
    clearTimeout(timer);
    timer = setTimeout(function () { sync(true); }, ms || 1800);
  }

  /* ================= متابعة أي تغيير في البيانات ================= */
  try {
    var set0 = Storage.prototype.setItem, rem0 = Storage.prototype.removeItem;
    Storage.prototype.setItem = function (k, v) {
      var r = set0.call(this, k, v);
      try {
        if (this === localStorage && !applying) {
          if (k === 'forma_auth') later(600);
          else if (isSynced(k, userNow())) { touch(k); later(1800); }
        }
      } catch (e) {}
      return r;
    };
    Storage.prototype.removeItem = function (k) {
      var r = rem0.call(this, k);
      try {
        if (this === localStorage && !applying) {
          if (k === 'forma_auth') later(600);
          else if (isSynced(k, userNow())) { touch(k); later(1800); }
        }
      } catch (e) {}
      return r;
    };
  } catch (e) {}

  firstRun = !raw(MT);
  firstT = Date.now();

  window.addEventListener('online', function () { sync(true); });
  document.addEventListener('visibilitychange', function () {
    if (document.visibilityState === 'visible' && Date.now() - lastPull > 20000) sync(true);
  });
  setInterval(function () {
    if (document.visibilityState === 'visible') sync(false);
  }, 90000);

  if (userNow()) setTimeout(function () { sync(true); }, 700);
  window.__formaSync = function () { sync(true); };
})();
