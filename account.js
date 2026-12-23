/* FORMA - حفظ الجلسة + النسخة الاحتياطية */
(function () {
  'use strict';
  var MAXA = 34560000;
  function ckAttr() { return ';path=/;max-age=' + MAXA + ';SameSite=Lax' + (location.protocol === 'https:' ? ';Secure' : ''); }
  function b64e(s) { return btoa(unescape(encodeURIComponent(s))); }
  function b64d(s) { return decodeURIComponent(escape(atob(s))); }
  function ckGet() {
    try {
      var m = document.cookie.match(/(?:^|;\s*)forma_s=([^;]*)/);
      if (!m) return null;
      return JSON.parse(b64d(decodeURIComponent(m[1])));
    } catch (e) { return null; }
  }
  function ckSet(o) { try { document.cookie = 'forma_s=' + encodeURIComponent(b64e(JSON.stringify(o))) + ckAttr(); } catch (e) {} }
  function ckDel() { try { document.cookie = 'forma_s=;path=/;max-age=0;SameSite=Lax' + (location.protocol === 'https:' ? ';Secure' : ''); } catch (e) {} }
  function snap() {
    try {
      var a = JSON.parse(localStorage.getItem('forma_auth') || 'null');
      if (!a || !a.user || a.dev) return null;
      var o = { u: a.user }, r = null;
      try { r = JSON.parse(localStorage.getItem('forma_sub_' + a.user) || 'null'); } catch (e) {}
      if (r) {
        if (r.iss != null) o.iss = r.iss;
        if (r.mins != null) o.mins = r.mins;
        if (r.days != null) o.days = r.days;
        if (r.start != null) o.start = r.start;
        if (r.end != null) o.end = r.end;
      }
      return o;
    } catch (e) { return null; }
  }
  var si = Storage.prototype.setItem, ri = Storage.prototype.removeItem, busy = false;
  function sync() {
    if (busy) return;
    busy = true;
    try { var s = snap(); if (s) ckSet(s); } catch (e) {}
    busy = false;
  }
  try {
    Storage.prototype.setItem = function (k, v) {
      var out = si.call(this, k, v);
      try { if (this === localStorage && (k === 'forma_auth' || k.indexOf('forma_sub_') === 0)) sync(); } catch (e) {}
      return out;
    };
    Storage.prototype.removeItem = function (k) {
      var out = ri.call(this, k);
      try { if (this === localStorage && k === 'forma_auth') ckDel(); } catch (e) {}
      return out;
    };
  } catch (e) {}
  try {
    if (!localStorage.getItem('forma_auth')) {
      var c = ckGet();
      if (c && c.u) {
        try {
          if (!localStorage.getItem('forma_sub_' + c.u) && (c.mins != null || c.days != null || c.end != null)) {
            var rs = { iss: c.iss, start: c.start };
            if (c.mins != null) rs.mins = c.mins;
            if (c.days != null) rs.days = c.days;
            if (c.end != null) rs.end = c.end;
            si.call(localStorage, 'forma_sub_' + c.u, JSON.stringify(rs));
          }
        } catch (e) {}
        si.call(localStorage, 'forma_auth', JSON.stringify({ user: c.u }));
      }
    } else { sync(); }
  } catch (e) {}
  function dump() {
    var o = {};
    for (var i = 0; i < localStorage.length; i++) {
      var k = localStorage.key(i);
      if (k && k.indexOf('forma') === 0) o[k] = localStorage.getItem(k);
    }
    return { app: 'FORMA', v: 1, at: new Date().toISOString(), keys: o };
  }
  function msg(id, txt) { var e = document.getElementById(id); if (e) e.textContent = txt; }
  function isIosUa() {
    var ua = navigator.userAgent || '';
    return /iPad|iPhone|iPod/.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  }
  window.bkExport = function (opts) {
    var inst = !!(opts && opts.install);
    var sh = document.getElementById('sh'), code = '', n = 0;
    try { var d = dump(); n = Object.keys(d.keys).length; code = 'FORMA1:' + b64e(JSON.stringify(d)); } catch (e) {}
    sh.className = 'sheet show';
    sh.style.zIndex = inst ? '400' : '';
    sh.innerHTML = '<h2>💾 خد نسخة قبل التثبيت</h2>' +
      (inst
        ? '<p class="note">التطبيق اللي هيتثبت بيبدأ فاضي من غير بياناتك. النسخة دي بترجع كل حاجة: اسمك وبياناتك والاستريك والنقط والخطط والسجل.</p>' +
          (isIosUa()
            ? '<p class="note">١) الملف بيحاول ينزل لوحده دلوقتي في Files ← Downloads. بعد التثبيت افتح التطبيق ← «استيراد» ← اختار الملف.</p>' +
              '<p class="note">٢) لو الملف ماظهرش عندك: دوس «تنزيل ملف نسخة» تحت، أو انسخ الكود.</p>' +
              '<p class="note">٣) ولو لسه مفيش: نفس النسخة موجودة في الموقع نفسه، من ⚙️ الإعدادات ← «تصدير بياناتي»، وانسخ الكود من هناك.</p>'
            : '<p class="note">الملف بينزل لوحده على الموبايل دلوقتي في التنزيلات. بعد التثبيت افتح التطبيق ← «استيراد» ← اختار الملف.</p>')
        : '<p class="note">الكود ده فيه كل حاجة على الجهاز: بياناتك، الاستريك، النقط، الخطط، سجل التمارين، الميه والأكل. احتفظ بيه في مكان آمن، ولو ثبّت التطبيق على الآيفون الصقه هناك في «استيراد».</p>') +
      '<p class="note">عدد العناصر: ' + n + '</p>' +
      '<textarea id="bkT" dir="ltr" readonly style="width:100%;height:110px;font-size:11px;background:#0b0b13;color:#cfcfe0;border:1px solid #2a2a3d;border-radius:12px;padding:8px"></textarea>' +
      '<button class="btn s" onclick="bkCopy()">📋 نسخ الكود</button>' +
      '<button class="btn s" onclick="bkFile()">⬇️ تنزيل ملف نسخة</button>' +
      '<p class="note" id="bkM"></p>' +
      (inst
        ? '<button class="btn" onclick="bkInstallNow()">كمّل التثبيت</button>' +
          '<button class="btn s" onclick="bkInstallNow()">تثبيت من غير نسخة</button>'
        : '<button class="btn s" onclick="bkCloseSheet()">إغلاق</button>');
    document.getElementById('bkT').value = code;
    window.setTimeout(function () {
      try { if (inst) window.bkFile(); } catch (e) {}
      try {
        if (navigator.clipboard && navigator.clipboard.writeText && code) {
          navigator.clipboard.writeText(code).then(function () {
            msg('bkM', inst ? 'الملف نزل، والكود اتنسخ كمان. التطبيق هيلاقيه لوحده بعد التثبيت.' : 'الكود اتنسخ على الحافظة.');
          }, function () {});
        }
      } catch (e) {}
    }, 500);
  };
  window.bkCopy = function () {
    var t = document.getElementById('bkT');
    if (!t) return;
    t.removeAttribute('readonly');
    t.select();
    t.setSelectionRange(0, t.value.length);
    var ok = false;
    try { ok = document.execCommand('copy'); } catch (e) {}
    t.setAttribute('readonly', 'readonly');
    if (!ok && navigator.clipboard) {
      navigator.clipboard.writeText(t.value).then(function () { msg('bkM', '✅ اتنسخ'); }, function () { msg('bkM', 'اختار الكود بإيدك وانسخه'); });
      return;
    }
    msg('bkM', ok ? '✅ اتنسخ، ابعته لنفسك واحفظه' : 'اختار الكود بإيدك وانسخه');
  };
  window.bkFile = function () {
    try {
      var b = new Blob([JSON.stringify(dump())], { type: 'application/json' });
      var a = document.createElement('a'), d = new Date();
      a.href = URL.createObjectURL(b);
      a.download = 'forma-backup-' + d.getFullYear() + String(d.getMonth() + 1).padStart(2, '0') + String(d.getDate()).padStart(2, '0') + '.json';
      document.body.appendChild(a); a.click();
      setTimeout(function () { URL.revokeObjectURL(a.href); if (a.parentNode) a.parentNode.removeChild(a); }, 1500);
      msg('bkM', '✅ نزل الملف');
    } catch (e) { msg('bkM', 'ماعرفتش أنزل الملف، استخدم زرار النسخ'); }
  };
  window.bkImport = function (opts) {
    var first = !!(opts && opts.firstRun);
    var sh = document.getElementById('sh');
    var brw = isIosUa() ? 'سفاري' : 'كروم';
    sh.className = 'sheet show';
    sh.style.zIndex = first ? '400' : '';
    sh.innerHTML = '<h2>📥 استيراد نسختي</h2>' +
      '<p class="note">هيستبدل بيانات الجهاز ده بالنسخة القديمة.</p>' +
      '<div style="border:1px solid #3f5d8c;background:linear-gradient(160deg,#132542,#0a1526);border-radius:15px;padding:12px 14px;margin:10px 0 14px">' +
        '<b style="display:block;color:#8ec3ff;font-size:15px;margin-bottom:9px">مش معاك الكود؟ هاته كده:</b>' +
        '<p class="note" style="margin:0 0 7px;line-height:1.95">١) افتح فورمة من <b style="color:#fff">' + brw + '</b> على نفس الموبايل.</p>' +
        '<p class="note" style="margin:0 0 7px;line-height:1.95">٢) دوس <b style="color:#fff">⚙️ الإعدادات</b>.</p>' +
        '<p class="note" style="margin:0 0 7px;line-height:1.95">٣) دوس <b style="color:#fff">«تصدير بياناتي»</b>.</p>' +
        '<p class="note" style="margin:0 0 7px;line-height:1.95">٤) دوس <b style="color:#fff">«نسخ الكود»</b>.</p>' +
        '<p class="note" style="margin:0;line-height:1.95">٥) ارجع هنا، والصق الكود في الصندوق اللي تحت.</p>' +
      '</div>' +
      '<label>الصق الكود هنا</label>' +
      '<textarea id="bkI" dir="ltr" placeholder="FORMA1:..." style="width:100%;height:104px;font-size:11px;background:#0b0b13;color:#cfcfe0;border:1px solid #2a2a3d;border-radius:12px;padding:8px"></textarea>' +
      '<button class="btn" onclick="bkDoImport()">✅ استيراد واستخدام النسخة</button>' +
      '<div id="bkFound" style="display:none;margin:10px 0 2px"><p class="note" style="color:#8fe3a8;margin:0 0 8px">لقيت نسختك في الحافظة، أستخدمها؟</p>' +
      '<button class="btn" style="margin-top:0" onclick="bkUseClip()">استخدم النسخة</button></div>' +
      '<p class="note" style="margin:16px 0 6px">ولو معاك ملف النسخة، اختاره من هنا بدل ما تلصق:</p>' +
      '<input type="file" id="bkF" accept=".json,.txt,application/json" style="display:none">' +
      '<button class="btn s" onclick="document.getElementById(\'bkF\').click()">📂 اختار ملف النسخة</button>' +
      '<p class="note" id="bkFn"></p>' +
      '<p class="note" id="bkM2"></p>' +
      (first
        ? '<button class="btn s" onclick="bkSkipImport()">ابدأ من جديد</button>'
        : '<button class="btn s" onclick="bkExport()">رجوع للتصدير</button>' +
          '<button class="btn s" onclick="bkCloseSheet()">إلغاء</button>');
    window.setTimeout(function () { window.bkReadClip(true); }, 350);
    var f = document.getElementById('bkF');
    if (f) f.onchange = function () {
      var fl = this.files && this.files[0];
      if (!fl) return;
      var rd = new FileReader();
      rd.onload = function () {
        var txt = String(rd.result || '');
        document.getElementById('bkI').value = txt;
        msg('bkFn', fl.name);
        var res = applyBackup(txt);
        if (res.n) {
          msg('bkM2', '✅ استوردت النسخة، جاري إعادة التشغيل...');
          sync();
          window.setTimeout(function () { location.reload(); }, 500);
        } else {
          msg('bkM2', importMsg(res.reason));
        }
      };
      rd.readAsText(fl);
    };
  };
  function cleanCode(raw) {
    return String(raw == null ? '' : raw).replace(/[\u200b-\u200f\u202a-\u202e\u2066-\u2069\ufeff\u00ad]/g, '');
  }
  function looksBackup(t) {
    var s = cleanCode(t);
    return s.toUpperCase().indexOf('FORMA1:') >= 0 || s.indexOf('"app":"FORMA"') >= 0 || s.indexOf('"app": "FORMA"') >= 0;
  }
  function decodeB64(x) {
    var s = String(x).replace(/\s+/g, '').replace(/-/g, '+').replace(/_/g, '/').replace(/[^A-Za-z0-9+/=]/g, '').replace(/=+$/, '');
    if (!s) return null;
    while (s.length % 4) s += '=';
    try { return decodeURIComponent(escape(atob(s))); } catch (e) {}
    try {
      var bin = atob(s), u = new Uint8Array(bin.length);
      for (var i = 0; i < bin.length; i++) u[i] = bin.charCodeAt(i);
      return new TextDecoder('utf-8').decode(u);
    } catch (e) {}
    return null;
  }
  function findJson(raw) {
    var s = String(raw || '').replace(/^\s+|\s+$/g, '');
    if (!s) return null;
    var i = s.indexOf('{'), j = s.lastIndexOf('}');
    if (i < 0 || j <= i) return null;
    try { return JSON.parse(s.slice(i, j + 1)); } catch (e) { return null; }
  }
  function parseBackup(raw) {
    var s = cleanCode(raw);
    if (!s.replace(/\s+/g, '')) return { ok: false, reason: 'empty' };
    var idx = s.toUpperCase().indexOf('FORMA1:');
    var payload = idx >= 0 ? s.slice(idx + 7) : s;
    var txt = decodeB64(payload);
    if (txt) { var o1 = findJson(txt); if (o1 && o1.keys && typeof o1.keys === 'object') return { ok: true, obj: o1 }; }
    var o2 = findJson(s);
    if (o2 && o2.keys && typeof o2.keys === 'object') return { ok: true, obj: o2 };
    if (o2) return { ok: false, reason: 'nokeys' };
    if (idx >= 0) return { ok: false, reason: 'cut' };
    return { ok: false, reason: 'foreign' };
  }
  function importMsg(r) {
    if (r === 'cut') return '❌ الكود ناقص، انسخه كله من الأول';
    if (r === 'nokeys') return '❌ النسخة دي مفيهاش بيانات فورمة';
    if (r === 'nowrite') return '❌ مساحة الجهاز مليانة، امسح حاجة وجرب تاني';
    return '❌ الكود مش من فورمة، اتأكد إنك نسخته كامل';
  }
  function applyBackup(raw) {
    var p = parseBackup(raw);
    if (!p.ok) return { n: 0, skipped: 0, reason: p.reason };
    var keys = p.obj.keys, n = 0, skipped = 0;
    for (var k in keys) {
      if (!Object.prototype.hasOwnProperty.call(keys, k)) continue;
      if (k.indexOf('forma') !== 0) continue;
      var v = keys[k];
      if (typeof v !== 'string') { try { v = JSON.stringify(v); } catch (e) { continue; } }
      try { si.call(localStorage, k, v); n++; } catch (e) { skipped++; }
    }
    return { n: n, skipped: skipped, reason: n ? 'ok' : 'nowrite' };
  }
  window.bkDoImport = function () {
    var raw = document.getElementById('bkI').value || '';
    if (!cleanCode(raw).replace(/\s+/g, '')) { msg('bkM2', 'مفيش كود في الصندوق، الصق الكود الأول'); return; }
    var res = applyBackup(raw);
    if (!res.n) { msg('bkM2', importMsg(res.reason)); return; }
    msg('bkM2', '✅ جاري إعادة التشغيل...');
    sync();
    setTimeout(function () { location.reload(); }, 600);
  };
  window.bkAutoRestore = function (fallback) {
    var go = function () { try { fallback(); } catch (e) {} };
    try {
      if (!navigator.clipboard || !navigator.clipboard.readText) { go(); return; }
      navigator.clipboard.readText().then(function (t) {
        t = String(t || '').trim();
        if (!looksBackup(t)) { go(); return; }
        if (!applyBackup(t).n) { go(); return; }
        sync();
        setTimeout(function () { location.reload(); }, 500);
      }, function () { go(); });
    } catch (e) { go(); }
  };
  window.__bkClip = '';
  window.bkReadClip = function (silent) {
    try {
      if (!navigator.clipboard || !navigator.clipboard.readText) { if (!silent) msg('bkM2', 'المتصفح مش بيسمح بالقراءة، الصق الكود بإيدك'); return; }
      navigator.clipboard.readText().then(function (t) {
        t = String(t || '').trim();
        if (!looksBackup(t)) {
          if (!silent) msg('bkM2', 'مفيش نسخة في الحافظة');
          return;
        }
        window.__bkClip = t;
        var box = document.getElementById('bkFound');
        if (box) box.style.display = 'block';
        if (!silent) msg('bkM2', 'لقيتها');
      }, function () {
        if (!silent) msg('bkM2', 'المتصفح رفض القراءة، الصق الكود بإيدك أو اختار الملف');
      });
    } catch (e) {
      if (!silent) msg('bkM2', 'مش متاح، الصق الكود بإيدك');
    }
  };
  window.bkPasteGo = function () {
    try {
      if (!navigator.clipboard || !navigator.clipboard.readText) { msg('bkM2', 'المتصفح مش بيسمح بالقراءة، الصق الكود بإيدك'); return; }
      navigator.clipboard.readText().then(function (t) {
        t = String(t || '').trim();
        if (!looksBackup(t)) { msg('bkM2', 'مفيش نسخة في الحافظة، الصق الكود بإيدك'); return; }
        var ta = document.getElementById('bkI');
        if (ta) ta.value = t;
        var res = applyBackup(t);
        if (!res.n) { msg('bkM2', importMsg(res.reason)); return; }
        msg('bkM2', '✅ لقيتها، جاري إعادة التشغيل...');
        sync();
        window.setTimeout(function () { location.reload(); }, 600);
      }, function () { msg('bkM2', 'المتصفح رفض القراءة، الصق الكود بإيدك أو اختار الملف'); });
    } catch (e) { msg('bkM2', 'مش متاح، الصق الكود بإيدك'); }
  };
  window.bkUseClip = function () {
    var t = window.__bkClip || '';
    var ta = document.getElementById('bkI');
    if (ta && t) ta.value = t;
    window.bkDoImport();
  };
  window.bkCloseSheet = function () {
    var sh = document.getElementById('sh');
    if (sh) { sh.className = 'sheet'; sh.style.zIndex = ''; }
  };
  window.bkInstallNow = function () {
    window.bkCloseSheet();
    if (window.formaInstallGo) { try { window.formaInstallGo(); } catch (e) {} }
  };
  window.bkSkipImport = function () {
    try { localStorage.setItem('forma_import_skip', '1'); } catch (e) {}
    window.bkCloseSheet();
    try { if (window.formaRestoreDone) window.formaRestoreDone(); } catch (e) {}
  };
  /* سؤال النسخة القديمة بقى جوه التطبيق بعد تسجيل الدخول (app.js -> restoreAsk) */
})();
