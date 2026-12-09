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
      var r = JSON.parse(localStorage.getItem('forma_sub_' + a.user) || 'null');
      if (!r || !a.exp) return null;
      return { u: a.user, iss: r.iss, mins: r.mins, start: r.start, exp: a.exp };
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
      if (c && c.u && c.exp && c.exp * 1000 > Date.now()) {
        if (!localStorage.getItem('forma_sub_' + c.u)) si.call(localStorage, 'forma_sub_' + c.u, JSON.stringify({ iss: c.iss, mins: c.mins, start: c.start }));
        si.call(localStorage, 'forma_auth', JSON.stringify({ user: c.u, exp: c.exp }));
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
    sh.className = 'sheet show';
    sh.style.zIndex = first ? '400' : '';
    sh.innerHTML = '<h2>📥 استيراد نسخة</h2>' +
      '<p class="note">الصق الكود اللي صدّرته من الجهاز التاني، أو اختار ملف النسخة. الاستيراد بيستبدل بيانات الجهاز ده بالنسخة.</p>' +
      (first && isIosUa()
        ? '<p class="note">مش معاك الكود؟ هاته من الموقع: افتح فورمة من سفاري ← ⚙️ الإعدادات ← «تصدير بياناتي» ← «نسخ الكود»، وارجع هنا والصقه. ولو نزّلت ملف النسخة: Files ← Downloads ← «اختار ملف النسخة» تحت.</p>'
        : '') +
      '<textarea id="bkI" dir="ltr" placeholder="FORMA1:..." style="width:100%;height:110px;font-size:11px;background:#0b0b13;color:#cfcfe0;border:1px solid #2a2a3d;border-radius:12px;padding:8px"></textarea>' +
      '<input type="file" id="bkF" accept=".json,.txt,application/json" style="display:none">' +
      '<button class="btn s" onclick="document.getElementById(\'bkF\').click()">اختار ملف النسخة (بيستورد لوحده)</button>' +
      '<p class="note" id="bkFn"></p>' +
      '<button class="btn" onclick="bkDoImport()">استيراد واستخدام النسخة</button>' +
      '<div id="bkFound" style="display:none"><p class="note" style="color:#8fe3a8">لقيت نسختك في الحافظة، أستخدمها؟</p>' +
      '<button class="btn" onclick="bkUseClip()">استخدم النسخة</button></div>' +
      (first
        ? '<button class="btn" onclick="bkPasteGo()">📋 الصق نسختي واسترجعها</button>'
        : '<button class="btn s" onclick="bkReadClip()">📋 الصق من الحافظة</button>') +
      '<p class="note" id="bkM2"></p>' +
      (first
        ? '<button class="btn s" onclick="bkSkipImport()">تخطي دلوقتي</button>'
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
        if (applyBackup(txt)) {
          msg('bkM2', '✅ استوردت النسخة، جاري إعادة التشغيل...');
          sync();
          window.setTimeout(function () { location.reload(); }, 500);
        } else {
          msg('bkM2', '❌ الملف مش نسخة فورمة، الصق الكود بإيدك');
        }
      };
      rd.readAsText(fl);
    };
  };
  function applyBackup(raw) {
    var obj = null;
    try {
      if (raw.indexOf('FORMA1:') === 0) obj = JSON.parse(b64d(raw.slice(7).trim()));
      else obj = JSON.parse(raw);
    } catch (e) { obj = null; }
    if (!obj || !obj.keys || typeof obj.keys !== 'object') return 0;
    var n = 0;
    try {
      for (var k in obj.keys) {
        if (!Object.prototype.hasOwnProperty.call(obj.keys, k)) continue;
        if (k.indexOf('forma') !== 0) continue;
        si.call(localStorage, k, obj.keys[k]);
        n++;
      }
    } catch (e) { return 0; }
    return n;
  }
  window.bkDoImport = function () {
    var raw = (document.getElementById('bkI').value || '').trim();
    if (!raw) { msg('bkM2', 'الصق الكود أو اختار الملف الأول'); return; }
    if (!applyBackup(raw)) { msg('bkM2', '❌ الكود مش سليم'); return; }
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
        if (t.indexOf('FORMA1:') !== 0 && t.indexOf('{"app":"FORMA"') !== 0) { go(); return; }
        if (!applyBackup(t)) { go(); return; }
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
        if (t.indexOf('FORMA1:') !== 0 && t.indexOf('{"app":"FORMA"') !== 0) {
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
        if (t.indexOf('FORMA1:') !== 0 && t.indexOf('{"app":"FORMA"') !== 0) { msg('bkM2', 'مفيش نسخة في الحافظة، الصق الكود بإيدك'); return; }
        var ta = document.getElementById('bkI');
        if (ta) ta.value = t;
        if (!applyBackup(t)) { msg('bkM2', '❌ الكود مش سليم'); return; }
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
  };
  function standaloneMode() {
    try {
      return (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches) || navigator.standalone === true;
    } catch (e) { return false; }
  }
  function noLocalData() {
    try { return !localStorage.getItem('forma') && !localStorage.getItem('forma_auth'); } catch (e) { return false; }
  }
  try {
    if (standaloneMode() && noLocalData() && !localStorage.getItem('forma_import_skip')) {
      window.setTimeout(function () {
        try {
          if (!window.bkImport) return;
          window.bkAutoRestore(function () {
            try {
              var sh = document.getElementById('sh');
              if (!sh) return;
              if (sh.className.indexOf('show') > -1) return;
              window.bkImport({ firstRun: true });
            } catch (e) {}
          });
        } catch (e) {}
      }, 1400);
    }
  } catch (e) {}
})();
