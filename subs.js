/* FORMA — الاشتراكات: حضور وزوار + كشف الإيقاف + لوحة اشتراكات العملاء */
(function () {
  'use strict';
  var API = 'https://script.google.com/macros/s/AKfycbxjVhFFvzhGOf8qqcz71r31WiSlNuinAGaEIPwXLbIfLr5iI6DL-mhSESrv-9NKqwpQHQ/exec';
  var TOKEN = 'f4f62be897bc98524835a77725673935';
  var SALT = 'forma-sync-2026';
  var ADM = 'forma_adm_k';
  var st = { v: null, at: 0, u: '' };
  var lastBeat = 0, lastSig = '', lastSub = 0, gone = 0, susShown = 0, lastAuth = '', GONE = 0, goneShown = 0;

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
  function uid(u) { return 'u' + hx(SALT + '|' + u); }
  function ls(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function jp(s) { try { return JSON.parse(s); } catch (e) { return null; } }
  function authObj() { return jp(ls('forma_auth') || 'null'); }
  function authUser() { var a = authObj(); return a && a.user && !a.dev ? String(a.user).toLowerCase() : ''; }
  function devOn() { var a = authObj(); return !!(a && a.dev); }
  function device() { var d = ls('forma_did'); try { var p = JSON.parse(d); if (typeof p === 'string') d = p; } catch (e) {} return d && d.length === 8 ? d : ''; }
  var PAGE = (function () {
    try {
      var p = sessionStorage.getItem('forma_pid');
      if (!p || p.length < 6) { p = Math.random().toString(36).slice(2, 8); sessionStorage.setItem('forma_pid', p); }
      return p;
    } catch (e) { return Math.random().toString(36).slice(2, 8); }
  })();
  function esc(x) { return String(x == null ? '' : x).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }

  var seq = 0;
  function get(params, ok, fail, ms) {
    var name = '__formaSub' + (++seq);
    var s = document.createElement('script'), done = false;
    var to = setTimeout(function () { fin(); if (fail) fail(); }, ms || 8000);
    function fin() {
      if (done) return; done = true; clearTimeout(to);
      try { window[name] = function () {}; } catch (e) {}
      if (s.parentNode) s.parentNode.removeChild(s);
    }
    window[name] = function (d) { fin(); if (ok) ok(d); };
    s.onerror = function () { fin(); if (fail) fail(); };
    var q = [];
    for (var k in params) q.push(k + '=' + encodeURIComponent(params[k]));
    s.src = API + '?' + q.join('&') + '&cb=' + name + '&n=' + Date.now();
    document.head.appendChild(s);
  }
  function post(obj) {
    try {
      fetch(API, {
        method: 'POST', mode: 'no-cors', cache: 'no-store',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(obj)
      }).then(function () {}, function () {});
    } catch (e) {}
  }

  /* ============ حالة الاشتراك من الشيت ============ */
  function blocked() { return (st.v === 'off' || st.v === 'gone') && st.u && st.u === authUser(); }

  function check(force, cb) {
    var u = authUser();
    if (!u) { if (cb) cb(null); return; }
    if (!force && st.u === u && st.v !== null && Date.now() - st.at < 120000) { if (cb) cb(st.v); return; }
    get({ op: 'stat', t: TOKEN, u: uid(u) }, function (d) {
      var v = d && d.ok ? (d.st === 'off' ? 'off' : (d.st === 'gone' ? 'gone' : 'on')) : null;
      if (v) st = { v: v, at: Date.now(), u: u };
      if (cb) cb(v);
    }, function () { if (cb) cb(null); }, 6000);
  }

  /* البوابة: هل العميل موقوف؟ لو مفيش رد بنعدّيه */
  function gate(cb) {
    var u = authUser();
    if (!u) { cb(false); return; }
    if (blocked()) { cb(true); return; }
    var done = false;
    var t = setTimeout(function () { if (!done) { done = true; cb(false); } }, 2500);
    check(true, function (v) {
      if (done) return;
      done = true; clearTimeout(t);
      cb(v === 'off');
    });
  }

  function hideSp() {
    var sp = document.getElementById('sp');
    if (sp) { sp.classList.add('out'); sp.style.display = 'none'; }
  }

  function suspended() {
    if (st.v === 'gone') { kickGone(); return; }
    susShown = 1;
    hideSp();
    var g = document.getElementById('gate');
    if (!g) { g = document.createElement('div'); g.id = 'gate'; document.body.appendChild(g); }
    g.style.display = 'flex';
    g.innerHTML = '<div class="card" style="text-align:center;max-width:460px;margin:auto">' +
      '<div style="font-size:54px">⛔</div>' +
      '<h2>اشتراكك موقوف</h2>' +
      '<p>اشتراكك متوقف دلوقتي. كلم المطور وهو يرجّعه.</p>' +
      '<p class="note">بياناتك كلها محفوظة زي ما هي، وأول ما الاشتراك يرجع هتدخل عادي.</p>' +
      '<button class="btn" onclick="FORMA_SUBS.support()">📨 كلم المطور</button></div>';
  }

  /* ============ حساب اتحذف خلاص ============ */
  function wipeAll(u) {
    var ks = ['forma_auth', 'forma', 'forma_progress', 'forma_meal_diary', 'forma_water', 'forma_workout_log',
      'forma_meal_ticks', 'forma_meal_times', 'forma_nf_sw'];
    if (u) { ks.push('forma_sub_' + u); ks.push('forma_st_' + u); }
    for (var i = 0; i < ks.length; i++) { try { localStorage.removeItem(ks[i]); } catch (e) {} }
    try { sessionStorage.removeItem('forma_pid'); } catch (e) {}
  }

  function kickGone() {
    if (!GONE) {
      GONE = 1;
      wipeAll(authUser());
    }
    goneShown = 1;
    susShown = 1;
    hideSp();
    var g = document.getElementById('gate');
    if (!g) { g = document.createElement('div'); g.id = 'gate'; document.body.appendChild(g); }
    try { g.className = ''; } catch (e) {}
    g.style.display = 'flex';
    g.innerHTML = '<div class="card" style="text-align:center;max-width:460px;margin:auto">' +
      '<div style="font-size:54px">🗑</div>' +
      '<h2>الحساب ده اتحذف</h2>' +
      '<p>الحساب بتاعك اتحذف خلاص ومبقاش موجود على فورمة.</p>' +
      '<p class="note">تقدر تعمل حساب جديد من الأول — اسم جديد وباسورد جديد.</p>' +
      '<button class="btn" onclick="FORMA_SUBS.newAcct()">🆕 اعمل حساب جديد</button></div>';
  }

  function newAcct() {
    try { if (window.logout) { logout(); return; } } catch (e) {}
    location.reload();
  }

  /* ============ الحضور والزوار ============ */
  function beat(visit) {
    if (GONE || devOn()) return;
    var d = device();
    if (!d) return;
    var u = authUser();
    post({ op: 'beat', t: TOKEN, d: d, u: u ? uid(u) : '', v: visit ? 1 : 0, p: PAGE });
    lastBeat = Date.now();
    gone = 0;
  }

  /* إشارة خروج: أول ما الصفحة تتقفل أو تخرج من الشاشة، الجهاز يشيل نفسه من «متصلين دلوقتي» */
  function bye() {
    if (gone || devOn()) return;
    var d = device();
    if (!d) return;
    gone = 1;
    lastBeat = 0;
    var body = JSON.stringify({ op: 'bye', t: TOKEN, d: d, p: PAGE });
    try {
      if (navigator.sendBeacon && navigator.sendBeacon(API, new Blob([body], { type: 'text/plain;charset=utf-8' }))) return;
    } catch (e) {}
    try {
      fetch(API, {
        method: 'POST', mode: 'no-cors', keepalive: true, cache: 'no-store',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: body
      }).then(function () {}, function () {});
    } catch (e) {}
  }

  function pushSub() {
    if (GONE) return;
    var u = authUser();
    if (!u) return;
    var r = jp(ls('forma_sub_' + u) || 'null');
    if (!r) return;
    var start = +r.start || 0, mins = +r.mins || 0, end = +r.end || 0;
    if (mins <= 0 && +r.days > 0) mins = (+r.days) * 1440;
    if (!end && start > 0 && mins > 0) end = start + mins * 60000;
    if (mins <= 0 && end <= 0) return;
    var sig = u + '|' + start + '|' + mins + '|' + end;
    if (sig === lastSig && Date.now() - lastSub < 600000) return;
    lastSig = sig; lastSub = Date.now();
    post({ op: 'sub', t: TOKEN, u: uid(u), user: u, start: start, mins: mins, end: end });
  }

  function tick() {
    if (GONE) return;
    if (blocked()) { suspended(); return; }
    if (document.visibilityState !== 'visible') return;
    if (Date.now() - lastBeat < 40000) return;
    beat(false);
    check(false, null);
    pushSub();
  }

  /* ============ لوحة اشتراكات العملاء ============ */
  function fmt(ms) {
    if (!ms) return '—';
    var d = new Date(ms);
    return d.getDate() + '/' + (d.getMonth() + 1) + '/' + d.getFullYear();
  }
  function gset(html, panel) {
    var g = document.getElementById('gate');
    if (!g) { g = document.createElement('div'); g.id = 'gate'; document.body.appendChild(g); }
    try { g.className = panel ? 'panel' : ''; } catch (e) {}
    g.style.display = 'flex';
    g.innerHTML = html;
  }
  function admKey() { return ls(ADM) || ''; }
  function nDays(n) {
    if (n === 1) return 'يوم واحد';
    if (n === 2) return 'يومين';
    if (n >= 3 && n <= 10) return n + ' أيام';
    return n + ' يوم';
  }
  function leftTxt(days) {
    if (days === null || days === undefined) return '—';
    if (days > 0) return nDays(days);
    if (days === 0) return 'بينتهي النهاردة';
    if (days === -1) return 'خلص إمبارح';
    return 'خلص من ' + nDays(Math.abs(days));
  }

  function askKey() {
    gset('<div class="card" style="max-width:420px;margin:auto"><h2 style="text-align:center">🔑 كود اللوحة</h2>' +
      '<p class="note">اكتب كود لوحة الاشتراكات. هيتحفظ على الجهاز ده ومش هيتطلب تاني.</p>' +
      '<input id="admK" dir="ltr" autocapitalize="characters" autocorrect="off" spellcheck="false" placeholder="XXXX-XXXX-XXXX">' +
      '<button class="btn" onclick="FORMA_SUBS.keyGo()">دخول</button>' +
      '<p class="lgmsg" id="admM"></p>' +
      '<button class="btn s" onclick="FORMA_SUBS.back()">رجوع</button></div>');
  }

  function keyGo() {
    var el = document.getElementById('admK');
    var k = String(el ? el.value : '').toUpperCase().replace(/[^A-Z0-9]/g, '');
    if (!k) { var m = document.getElementById('admM'); if (m) m.textContent = 'اكتب الكود'; return; }
    var m2 = document.getElementById('admM');
    if (m2) m2.textContent = 'بجرّب…';
    get({ op: 'admin', k: k }, function (d) {
      if (!d || !d.ok) { var m = document.getElementById('admM'); if (m) m.textContent = '❌ الكود غلط'; return; }
      try { localStorage.setItem(ADM, k); } catch (e) {}
      render(d);
    }, function () {
      var m = document.getElementById('admM'); if (m) m.textContent = '❌ مفيش اتصال، جرب تاني';
    }, 15000);
  }

  function dash() {
    if (!admKey()) { askKey(); return; }
    gset('<div class="card"><h2 style="text-align:center">📊 اشتراكات العملاء</h2><p class="note" style="text-align:center">بجيب الأرقام…</p></div>', 1);
    load();
  }

  function load() {
    var k = admKey();
    if (!k) { askKey(); return; }
    get({ op: 'admin', k: k }, function (d) {
      if (!d || !d.ok) { askKey(); return; }
      render(d);
    }, function () {
      gset('<div class="card"><h2 style="text-align:center">📊 اشتراكات العملاء</h2>' +
        '<p class="note" style="text-align:center">مفيش اتصال بالسيرفر.</p>' +
        '<button class="btn" onclick="FORMA_SUBS.reload()">🔄 جرب تاني</button>' +
        '<button class="btn s" onclick="FORMA_SUBS.back()">رجوع</button></div>', 1);
    }, 15000);
  }

  var LBL = { on: 'شغال', exp: 'خلص', sus: 'موقوف', none: 'مفيش بيانات' };
  var CLR = { on: '#22c55e', exp: '#fb923c', sus: '#f87171', none: '#94a3b8' };

  function style() {
    if (document.getElementById('pcls')) return;
    var s = document.createElement('style');
    s.id = 'pcls';
    s.textContent =
      '.panel .pcl-h{display:flex;align-items:flex-start;justify-content:space-between;gap:10px}' +
      '.panel .pcl-h .pcl-n{flex:1;min-width:0;margin-bottom:7px}' +
      '.panel .pck{flex:0 0 auto;display:flex;align-items:center;padding:0 0 2px 4px;cursor:pointer}' +
      '.panel .pck input{width:22px;height:22px;margin:0;accent-color:#e11d2e;cursor:pointer}' +
      '.panel .pwrap{width:100%;max-width:680px;margin:0 auto;display:flex;flex-direction:column;align-items:stretch}' +
      '.panel .pwrap .card{width:100%;max-width:100%;margin:0 0 12px}' +
      '.panel .pstick{position:sticky;top:0;z-index:30;display:flex;align-items:center;gap:8px;padding:8px;margin:0 0 10px;border:1px solid #33334a;border-radius:14px;background:rgba(10,11,20,.93);-webkit-backdrop-filter:blur(10px);backdrop-filter:blur(10px);box-shadow:0 10px 24px #000a}' +
      '.panel .pstick .pbtn{flex:0 0 auto;padding:10px 12px;white-space:nowrap}' +
      '.panel .pstick .pbtn.del{flex:1 1 auto;min-width:0}' +
      '.panel .pbtn.del{border-color:#7f1d1d;background:#2a0b0b;color:#fca5a5}' +
      '.panel .pbtn.del[disabled]{opacity:.4;cursor:default}' +
      '.panel .pcl.sel{border-color:#e11d2e!important;background:#1a0a0e!important}' +
      '.panel .pbig{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;margin:8px 0 12px}' +
      '.panel .pbig>div{background:#0b0b12;border:1px solid #26263a;border-radius:13px;padding:10px 4px;text-align:center}' +
      '.panel .pbig b{display:block;font-size:20px;line-height:1.2;color:#fff}' +
      '.panel .pbig span{display:block;font-size:10.5px;color:#9a9ab0;margin-top:3px}' +
      '.panel .pdet{margin:4px 0 0}' +
      '.panel .prow{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:8px 0;border-bottom:1px solid #1d1d2b;font-size:13px}' +
      '.panel .prow:last-child{border-bottom:0}' +
      '.panel .prow span{color:#9a9ab0;flex:0 0 auto}' +
      '.panel .prow b{color:#fff;font-weight:800;text-align:left;word-break:break-word}' +
      '.panel .psec{font-size:11.5px;font-weight:800;color:#8b8ba8;margin:14px 0 2px;text-align:right;direction:rtl}' +
      '.panel .pcl{cursor:pointer}' +
      '.panel .pcl:active{transform:scale(.995)}' +
      '.panel .pdl{max-height:170px;overflow:auto;margin:10px 0;border:1px solid #26263a;border-radius:12px;padding:7px 10px;background:#0b0b12;font-size:12.5px;color:#e6e6f0;text-align:left}' +
      '.panel .pdl div{padding:3px 0;border-bottom:1px solid #1d1d2b;word-break:break-word}' +
      '.panel .pdl div:last-child{border-bottom:0}';
    document.head.appendChild(s);
  }

  var SEL = {}, NAMES = {}, CL = {};
  function selIds() { var a = [], u; for (u in SEL) if (SEL[u]) a.push(u); return a; }
  function pick() {
    SEL = {};
    var boxes = document.querySelectorAll('.panel input.pdel'), i;
    for (i = 0; i < boxes.length; i++) {
      if (boxes[i].checked) SEL[boxes[i].getAttribute('data-u')] = 1;
      var row = boxes[i].parentNode;
      while (row && row.className && row.className.indexOf('pcl') < 0) row = row.parentNode;
      if (row) { if (boxes[i].checked) row.classList.add('sel'); else row.classList.remove('sel'); }
    }
    var n = selIds().length;
    var b = document.getElementById('pdelBtn');
    if (b) { b.disabled = !n; b.textContent = n ? '🗑 احذف (' + n + ')' : '🗑 احذف المحددين'; }
  }

  function stamp(x) {
    if (!x) return 0;
    var n = (typeof x === 'number') ? x : Date.parse(x);
    if (!n || isNaN(n)) n = +x;
    if (!n || isNaN(n)) return 0;
    if (n < 1e11) n = n * 1000;
    return n;
  }
  function ago(x) {
    var t = stamp(x);
    if (!t) return '';
    var m = Math.floor((Date.now() - t) / 60000);
    if (m < 0) m = 0;
    if (m < 3) return 'متصل دلوقتي';
    if (m < 60) return 'من ' + m + ' دقيقة';
    var h = Math.floor(m / 60);
    if (h < 24) return 'من ' + h + ' ساعة';
    var d = Math.floor(h / 24);
    if (d === 1) return 'امبارح';
    if (d < 30) return 'من ' + d + ' يوم';
    return fmt(t);
  }

  function render(d) {
    style();
    SEL = {};
    var cs = d.clients || [], list = '', i;
    NAMES = {}; CL = {};
    for (i = 0; i < cs.length; i++) {
      var c = cs[i];
      NAMES[c.uid] = c.user || '';
      CL[c.uid] = c;
      var btn = c.state === 'none' ? '' :
        (c.state === 'sus'
          ? '<button class="pbtn on" onclick="event.stopPropagation();FORMA_SUBS.susp(\'' + esc(c.uid) + '\',0)">▶️ رجّعه</button>'
          : '<button class="pbtn off" onclick="event.stopPropagation();FORMA_SUBS.susp(\'' + esc(c.uid) + '\',1)">⛔ وقفه</button>');
      var seen = ago(c.lastSeen);
      list += '<div class="pcl" onclick="FORMA_SUBS.client(\'' + esc(c.uid) + '\')">' +
        '<div class="pcl-h">' +
        '<div class="pcl-n">' + esc(c.user || '—') + '</div>' +
        '<label class="pck" onclick="event.stopPropagation()"><input type="checkbox" class="pdel" data-u="' + esc(c.uid) + '" onchange="FORMA_SUBS.pick()"></label>' +
        '</div>' +
        '<div class="pcl-d"><span>ينتهي في: <b>' + fmt(c.end) + '</b></span>' +
        '<span>فاضل: <b>' + leftTxt(c.days) + '</b></span>' +
        (seen ? '<span>آخر ظهور: <b>' + esc(seen) + '</b></span>' : '') + '</div>' +
        '<div class="pcl-s"><b style="color:' + (CLR[c.state] || '#94a3b8') + '">' + (LBL[c.state] || '—') + '</b>' + btn + '</div></div>';
    }
    if (!list) list = '<p class="pempty">لسه مفيش عملاء متسجلين</p>';
    var upd = new Date(d.now || Date.now());
    var ST = [['online', 'متصلين دلوقتي', '#60a5fa'], ['visitorsToday', 'زوار النهاردة', '#a78bfa'],
      ['visitorsAll', 'زوار ككل', '#c084fc'], ['opensToday', 'فتحات النهاردة', '#38bdf8'],
      ['opensAll', 'فتحات ككل', '#7dd3fc'], ['active', 'مشتركين شغالين', '#4ade80'],
      ['expired', 'خلصوا', '#fb923c'], ['suspended', 'موقوفين', '#f87171']];
    var cells = '';
    for (i = 0; i < ST.length; i++) {
      cells += '<div><b style="color:' + ST[i][2] + '">' + (d[ST[i][0]] || 0) + '</b><span>' + ST[i][1] + '</span></div>';
    }
    var bar = '<div class="pstick">' +
      '<button class="pbtn" onclick="FORMA_SUBS.back()">↩︎ رجوع</button>' +
      (cs.length ? '<button class="pbtn del" id="pdelBtn" disabled onclick="FORMA_SUBS.askDel()">🗑 احذف المحددين</button>' : '') +
      '<button class="pbtn" onclick="FORMA_SUBS.reload()" title="تحديث الأرقام">🔄</button></div>';
    gset('<div class="pwrap">' + bar +
      '<div class="card">' +
      '<h2 style="text-align:center;margin:0 0 3px">📊 اشتراكات العملاء</h2>' +
      '<p class="note" style="text-align:center;margin:0">آخر تحديث ' + upd.getHours() + ':' + ('0' + upd.getMinutes()).slice(-2) +
      ' · إجمالي العملاء ' + (d.totalClients || 0) + '</p>' +
      '<div class="pst">' + cells + '</div>' +
      list +
      '</div></div>', 1);
  }

  function askDel() {
    var ids = selIds();
    if (!ids.length) { load(); return; }
    var rows = '', i, nm;
    for (i = 0; i < ids.length; i++) { nm = NAMES[ids[i]] || ''; rows += '<div>' + esc(nm || ids[i]) + '</div>'; }
    gset('<div class="card" style="max-width:460px;margin:auto"><h2 style="text-align:center">🗑 حذف حسابات</h2>' +
      '<p class="note" style="text-align:center">هتحذف <b style="color:#fff">' + ids.length + '</b> حساب نهائي:</p>' +
      '<div class="pdl">' + rows + '</div>' +
      '<p class="note" style="text-align:center;color:#fca5a5">الحذف نهائي. البيانات والمزامنة بتاعتهم بتتشال ومش هينفع ترجعهم.</p>' +
      '<button class="btn" style="background:linear-gradient(100deg,#e11d2e,#8b0f1c)!important;border-color:#ffffff40!important" onclick="FORMA_SUBS.doDel()">🗑 احذف نهائي</button>' +
      '<button class="btn s" onclick="FORMA_SUBS.cancelDel()">إلغاء</button></div>');
  }

  function cancelDel() { load(); }

  function doDel() {
    var k = admKey();
    if (!k) { askKey(); return; }
    var ids = selIds();
    if (!ids.length) { load(); return; }
    var n = ids.length;
    gset('<div class="card" style="text-align:center;max-width:420px;margin:auto"><h2>🗑 بحذف ' + n + ' حساب…</h2><p class="note">استنى شوية…</p></div>');
    get({ op: 'del', k: k, u: ids.join(',') }, function (d) {
      if (d && d.ok) {
        SEL = {};
        gset('<div class="card" style="text-align:center;max-width:420px;margin:auto"><h2>✅ اتحذف ' + (d.n || n) + ' حساب</h2><p class="note">بحدث اللستة…</p></div>');
        setTimeout(load, 1300);
      } else {
        gset('<div class="card" style="text-align:center;max-width:420px;margin:auto"><h2>❌ الحذف متمّش</h2>' +
          '<p class="note">السيرفر رفض الطلب. جرب تاني، ولو فضل كده قولي.</p>' +
          '<button class="btn" onclick="FORMA_SUBS.reload()">🔄 جرب تاني</button>' +
          '<button class="btn s" onclick="FORMA_SUBS.back()">رجوع</button></div>');
      }
    }, function () {
      gset('<div class="card" style="text-align:center;max-width:420px;margin:auto"><h2>❌ مفيش اتصال</h2>' +
        '<p class="note">الحذف متمّش. جرب تاني.</p>' +
        '<button class="btn" onclick="FORMA_SUBS.reload()">🔄 جرب تاني</button>' +
        '<button class="btn s" onclick="FORMA_SUBS.back()">رجوع</button></div>');
    }, 20000);
  }

  function susp(id, on) {
    var k = admKey();
    if (!k || !id) return;
    gset('<div class="card" style="text-align:center;max-width:420px;margin:auto"><h2>' + (on ? '⛔ بوقف الاشتراك…' : '▶️ برجّع الاشتراك…') + '</h2></div>');
    post({ op: 'susp', k: k, u: id, on: on ? 1 : 0 });
    setTimeout(function () { load(); }, 1800);
  }

  var GOAL = { cut: 'تنشيف / نزول وزن', bulk: 'تضخيم', keep: 'ثبات ولياقة' };
  var LV = { beg: 'مبتدئ', mid: 'متوسط', adv: 'متقدم' };
  var ACT = { '1.2': 'قليل', '1.375': 'خفيف', '1.55': 'متوسط', '1.725': 'عالي' };
  var CLS = { low: 'محدودة', mid: 'متوسطة', hi: 'مرتفعة' };
  var SX = { m: 'ذكر', f: 'أنثى' };

  function dt(ms) {
    ms = stamp(ms);
    if (!ms) return '—';
    var d = new Date(ms), h = d.getHours(), ap = h < 12 ? 'ص' : 'م', hh = h % 12;
    if (!hh) hh = 12;
    return d.getDate() + '/' + (d.getMonth() + 1) + '/' + d.getFullYear() + ' · ' + hh + ':' + ('0' + d.getMinutes()).slice(-2) + ' ' + ap;
  }
  function prow(l, v) {
    if (v === '' || v === null || v === undefined || v === '—' || v === 0 && l !== 'السن') return '';
    return '<div class="prow"><span>' + l + '</span><b>' + esc(v) + '</b></div>';
  }

  function client(uid) {
    var k = admKey();
    if (!k) { askKey(); return; }
    var c = CL[uid] || {};
    var backB = '<button class="pbtn" onclick="FORMA_SUBS.reload()">↩︎ رجوع</button>';
    gset('<div class="pwrap"><div class="pstick">' + backB +
      '<button class="pbtn" onclick="FORMA_SUBS.client(\'' + esc(uid) + '\')" title="تحديث">🔄</button></div>' +
      '<div class="card"><h2 style="text-align:center;margin:0 0 3px">' + esc(c.user || 'عميل') + '</h2>' +
      '<p class="note" style="text-align:center">بجيب بياناته…</p></div></div>', 1);
    get({ op: 'client', k: k, u: uid }, function (d) {
      if (!d || !d.ok) {
        gset('<div class="pwrap"><div class="pstick">' + backB + '</div>' +
          '<div class="card"><h2 style="text-align:center">مفيش بيانات</h2>' +
          '<p class="note" style="text-align:center">السيرفر مرجّعش حاجة للعميل ده.</p></div></div>', 1);
        return;
      }
      detail(uid, d);
    }, function () {
      gset('<div class="pwrap"><div class="pstick">' + backB + '</div>' +
        '<div class="card"><h2 style="text-align:center">❌ مفيش اتصال</h2>' +
        '<p class="note" style="text-align:center">مقدرتش أجيب بيانات العميل.</p>' +
        '<button class="btn" onclick="FORMA_SUBS.client(\'' + esc(uid) + '\')">🔄 جرب تاني</button></div></div>', 1);
    }, 25000);
  }

  function detail(uid, d) {
    var c = CL[uid] || {};
    var it = d.items || {};
    var prof = jp((it['forma'] || {}).v) || {};
    var stk = '', kk;
    for (kk in it) if (kk.indexOf('forma_st_') === 0) stk = kk;
    var st = stk ? (jp(it[stk].v) || {}) : null;
    var prog = jp((it['forma_progress'] || {}).v) || [];
    var wlog = jp((it['forma_workout_log'] || {}).v) || [];
    var meals = jp((it['forma_meal_diary'] || {}).v) || [];
    var seen = Math.max(stamp(c.lastSeen), stamp(d.lastSeen));
    var sub = d.sub || null;
    var name = prof.n || c.user || '';
    var stName = LBL[c.state] || '—';
    var stClr = CLR[c.state] || '#94a3b8';

    var big = '<div class="pbig">' +
      '<div><b>' + esc(prof.a || '—') + '</b><span>السن</span></div>' +
      '<div><b>' + esc(prof.h || '—') + '</b><span>الطول (سم)</span></div>' +
      '<div><b>' + esc(prof.w || '—') + '</b><span>الوزن (كجم)</span></div></div>';

    var lastW = '';
    for (var pi = prog.length - 1; pi >= 0; pi--) { if (prog[pi] && prog[pi].weight) { lastW = prog[pi].weight + ' كجم · ' + (prog[pi].date || ''); break; } }
    var lastT = wlog.length ? ((wlog[0].day || '') + ' · ' + (wlog[0].name || '')) : '';
    var stDays = (st && st.days) ? Object.keys(st.days).length : 0;

    var body =
      '<div class="psec">بياناته</div>' +
      prow('الاسم', name) +
      prow('الهدف', GOAL[prof.goal] || prof.goal) +
      prow('المستوى', LV[prof.lv] || prof.lv) +
      prow('أيام التمرين', prof.days ? prof.days + ' أيام/أسبوع' : '') +
      prow('النشاط اليومي', ACT[String(prof.act)] || prof.act) +
      prow('الجنس', SX[prof.sx] || prof.sx) +
      prow('الطبقة الاقتصادية', CLS[prof.cl] || prof.cl) +
      '<div class="psec">الاشتراك</div>' +
      prow('الحالة', stName) +
      prow('بدأ في', sub && sub.start ? dt(sub.start) : '') +
      prow('ينتهي في', sub && sub.end ? dt(sub.end) : '') +
      prow('فاضل', leftTxt(c.days)) +
      '<div class="psec">آخر ظهور ونشاطه</div>' +
      prow('آخر ظهور', seen ? dt(seen) + ' (' + ago(seen) + ')' : 'مفيش نبضة مسجلة') +
      prow('آخر تحديث بيانات', (it['forma'] || {}).t ? dt(it['forma'].t) : '') +
      prow('آخر وزن مسجل', lastW) +
      prow('أيام مسجلة', stDays || '') +
      prow('تمارين مسجلة', wlog.length ? wlog.length : '') +
      prow('آخر تمرين', lastT) +
      prow('وجبات مسجلة', meals.length ? meals.length : '') +
      '<p class="note" style="margin-top:12px;text-align:center;direction:ltr;font-size:11px;opacity:.7">' + esc(uid) + '</p>';

    var act = c.state === 'sus'
      ? '<button class="pbtn on" onclick="FORMA_SUBS.susp(\'' + esc(uid) + '\',0)">▶️ رجّعه</button>'
      : (c.state === 'none' ? '' : '<button class="pbtn off" onclick="FORMA_SUBS.susp(\'' + esc(uid) + '\',1)">⛔ وقفه</button>');

    gset('<div class="pwrap"><div class="pstick">' +
      '<button class="pbtn" onclick="FORMA_SUBS.reload()">↩︎ رجوع</button>' +
      act +
      '<button class="pbtn del" onclick="FORMA_SUBS.askDel1(\'' + esc(uid) + '\')">🗑 احذفه</button>' +
      '<button class="pbtn" onclick="FORMA_SUBS.client(\'' + esc(uid) + '\')" title="تحديث">🔄</button></div>' +
      '<div class="card">' +
      '<h2 style="text-align:center;margin:0 0 3px">' + esc(name || 'عميل') + '</h2>' +
      '<p class="note" style="text-align:center;margin:0"><b style="color:' + stClr + '">' + stName + '</b>' +
      (seen ? ' · آخر ظهور ' + esc(ago(seen)) : '') + '</p>' +
      big + body +
      '</div></div>', 1);
  }

  function askDel1(uid) {
    if (!uid) return;
    SEL = {}; SEL[uid] = 1;
    askDel();
  }

  function back() {
    if (window.devMenu) { try { devMenu(); return; } catch (e) {} }
    location.reload();
  }

  window.FORMA_SUBS = {
    gate: gate, blocked: blocked, suspended: suspended, check: check,
    dash: dash, reload: load, keyGo: keyGo, susp: susp, back: back,
    pick: pick, askDel: askDel, doDel: doDel, cancelDel: cancelDel,
    client: client, askDel1: askDel1, newAcct: newAcct,
    support: function () { try { if (window.support) support(); } catch (e) {} },
    logout: function () { try { if (window.logout) logout(); } catch (e) { location.reload(); } }
  };
  window.subDash = dash;

  function watchSusp() {
    if (GONE) return;
    var u = authUser();
    if (u && u !== lastAuth) {
      lastAuth = u;
      check(true, function (v) { if (v === 'off' || v === 'gone') suspended(); });
      return;
    }
    if (!u) lastAuth = '';
    if (blocked()) {
      var g = document.getElementById('gate');
      if (!susShown || !g || g.style.display === 'none') suspended();
    }
  }

  function init() {
    if (devOn()) return;
    try{window.addEventListener('load',function(){setTimeout(function(){beat(true)},2500)});if(document.readyState==='complete')setTimeout(function(){beat(true)},2500)}catch(e){}
    setTimeout(pushSub, 1500);
    setTimeout(function () { check(false, null); }, 900);
    setInterval(tick, 45000);
    document.addEventListener('visibilitychange', function () {
      if (document.visibilityState === 'visible') tick();
      else bye();
    });
    window.addEventListener('pagehide', bye);
    window.addEventListener('beforeunload', bye);
    window.addEventListener('pageshow', function (e) { if (e && e.persisted) beat(false); });
    /* الإيقاف: أي دخول بحساب جديد يتفحص على طول، والشاشة مش بتتشال بأي حال */
    lastAuth = authUser();
    setInterval(watchSusp, 1000);
    setInterval(function () {
      if (!susShown) return;
      check(true, function (v) { if (v && v !== 'off' && v !== 'gone') { susShown = 0; location.reload(); } });
    }, 60000);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
