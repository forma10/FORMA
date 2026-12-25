/* FORMA — شريط تثبيت التطبيق (PWA) */
(function () {
  'use strict';
  try {
    if (window.__formaInstallBanner) return;
    window.__formaInstallBanner = true;

    var KEY_DISMISS = 'forma_install_dismissed';
    var KEY_DONE = 'forma_installed';
    var HIDE_MS = 30 * 24 * 60 * 60 * 1000;
    var deferred = null;
    var shown = false;
    var autoT = null, prompted = false, gatePadded = null, gateT = null;
    var el = null;

    function ls(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
    function lsSet(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }

    function standalone() {
      return (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches) || window.navigator.standalone === true;
    }
    function iosBrowser() {
      var ua = navigator.userAgent || '';
      var isIos = /iPad|iPhone|iPod/.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
      if (!isIos) return '';
      if (/CriOS|EdgiOS|FxiOS|OPiOS|GSA|Mercury|DuckDuckGo/.test(ua)) return 'other';
      return 'safari';
    }
    function ios() {
      var ua = navigator.userAgent || '';
      return /iPad|iPhone|iPod/.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
    }
    function muted() {
      return !!ls(KEY_DONE);
    }
    function gateOpen() {
      var g = document.getElementById('gate');
      if (!g) return false;
      var s = window.getComputedStyle(g);
      return s.display !== 'none' && s.visibility !== 'hidden';
    }

    var CSS = [
      '#pwaB{position:fixed;left:10px;right:10px;bottom:calc(84px + env(safe-area-inset-bottom,0px));z-index:20;display:flex;align-items:center;gap:10px;padding:12px;border-radius:16px;border:1px solid #33334a;background:linear-gradient(120deg,rgba(225,29,46,.20),rgba(43,107,255,.20)),#101019;box-shadow:0 12px 30px #000c,inset 0 0 0 1px #ffffff0d;color:#f3f3f6;font-family:Cairo,sans-serif;transform:translateY(150%);opacity:0;transition:transform .35s ease,opacity .35s ease;pointer-events:none}',
      '#pwaB.on{transform:translateY(0);opacity:1;pointer-events:auto}',
      '#pwaB.pw-gate{bottom:calc(14px + env(safe-area-inset-bottom,0px))}',
      '#pwaB .pw-cp{flex:0 0 auto;border:0;border-radius:12px;padding:11px 12px;background:linear-gradient(120deg,#e11d2e,#2b6bff);color:#fff;font-family:Cairo,sans-serif;font-size:13px;font-weight:700;cursor:pointer}',
      '#pwaB .pw-ico{width:44px;height:44px;border-radius:11px;flex:0 0 auto;display:block}',
      '#pwaB .pw-t{flex:1 1 auto;min-width:0;line-height:1.4}',
      '#pwaB .pw-t b{display:block;font-size:14px;font-weight:900;color:#fff}',
      '#pwaB .pw-t span{display:block;font-size:12px;color:#bcbccf;margin-top:2px}',
      '#pwaB .pw-go{flex:0 0 auto;border:0;border-radius:12px;padding:10px 16px;font:inherit;font-weight:900;color:#fff;background:linear-gradient(90deg,#e11d2e,#2b6bff);cursor:pointer}',
      '#pwaB .pw-go:active{transform:scale(.97)}',
      '#pwaB .pw-x{flex:0 0 auto;width:30px;height:30px;border-radius:50%;border:1px solid #3a3a52;background:#0b0b12;color:#cfcfe0;font-size:14px;line-height:1;cursor:pointer;padding:0}',
      '#pwaB .pw-sh{flex:0 0 auto;width:40px;height:40px;border-radius:12px;display:flex;align-items:center;justify-content:center;background:#1b1b2b;border:1px solid #33334a;font-size:19px}',
      '@media (max-width:360px){#pwaB .pw-go{padding:9px 12px;font-size:13px}#pwaB .pw-t b{font-size:13px}}'
    ].join('');

    function injectCSS() {
      if (document.getElementById('pwaS')) return;
      var s = document.createElement('style');
      s.id = 'pwaS';
      s.textContent = CSS;
      (document.head || document.documentElement).appendChild(s);
    }

    function build(mode) {
      injectCSS();
      var b = document.createElement('div');
      b.id = 'pwaB';
      b.setAttribute('dir', 'rtl');
      b.setAttribute('role', 'dialog');
      b.setAttribute('aria-label', 'تثبيت فورمة');
      if (mode === 'ios') {
        b.innerHTML = '<img class="pw-ico" src="icon-192.png?v=3" alt="">' +
          '<div class="pw-t"><b>ثبّت فورمة على موبايلك</b><span>دوس على زر المشاركة ⬆️ تحت، وبعدين اختار «إضافة إلى الشاشة الرئيسية»</span></div>' +
          '<div class="pw-sh" aria-hidden="true">⬆️</div>' +
          '<button class="pw-x" type="button" aria-label="إغلاق">✕</button>';
      } else if (mode === 'installed') {
        b.innerHTML = '<img class="pw-ico" src="icon-192.png?v=3" alt="">' +
          '<div class="pw-t"><b>فورمة متثبتة على موبايلك</b><span>افتحها من الشاشة الرئيسية. ولو عايز تثبتها تاني، شيلها الأول من هناك</span></div>' +
          '<button class="pw-x" type="button" aria-label="إغلاق">✕</button>';
      } else if (mode === 'iosx') {
        b.innerHTML = '<img class="pw-ico" src="icon-192.png?v=3" alt="">' +
          '<div class="pw-t"><b>ثبّت فورمة على موبايلك</b><span>التثبيت على الآيفون من سفاري بس. انسخ اللينك وافتحه في سفاري، وبعدين زرار المشاركة ⬆️ و«إضافة إلى الشاشة الرئيسية»</span></div>' +
          '<button class="pw-cp" type="button">انسخ اللينك</button>' +
          '<button class="pw-x" type="button" aria-label="إغلاق">✕</button>';
      } else {
        b.innerHTML = '<img class="pw-ico" src="icon-192.png?v=3" alt="">' +
          '<div class="pw-t"><b>ثبّت فورمة على موبايلك</b><span>تفتح من غير متصفح، وتشتغل من غير نت</span></div>' +
          '<button class="pw-go" type="button">تثبيت</button>' +
          '<button class="pw-x" type="button" aria-label="إغلاق">✕</button>';
      }
      var go = b.querySelector('.pw-go');
      if (go) go.addEventListener('click', function () { startInstall(); });
      var cp = b.querySelector('.pw-cp');
      if (cp) cp.addEventListener('click', function () { copyLink(cp); });
      var x = b.querySelector('.pw-x');
      if (x) x.addEventListener('click', function () { dismiss(); });
      document.body.appendChild(b);
      window.requestAnimationFrame(function () { b.classList.add('on'); });
      b.style.zIndex = '310';
      gateT = window.setInterval(syncGate, 400);
      syncGate();
      return b;
    }

    function startInstall() {
      prompted = true;
      window.clearTimeout(autoT);
      if (window.bkExport) {
        try { window.bkExport({ install: true }); return; } catch (e) {}
      }
      promptInstall();
    }

    function copyLink(btn) {
      var link = location.href;
      var done = function () { try { btn.textContent = 'اتنسخ'; } catch (e) {} };
      try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(link).then(done, function () {});
          return;
        }
      } catch (e) {}
      try {
        var ta = document.createElement('textarea');
        ta.value = link;
        ta.setAttribute('readonly', '');
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        document.body.removeChild(ta);
        done();
      } catch (e) {}
    }

    function sheetOpen() {
      try {
        var sh = document.getElementById('sh');
        return !!(sh && sh.className.indexOf('show') > -1);
      } catch (e) { return false; }
    }

    function syncGate() {
      if (!el) return;
      if (sheetOpen()) {
        el.style.display = 'none';
        return;
      }
      if (el.style.display === 'none') el.style.display = '';
      var open = gateOpen();
      if (open) {
        el.style.zIndex = '310';
        if (el.className.indexOf('pw-gate') < 0) el.classList.add('pw-gate');
        var g = document.getElementById('gate');
        if (g && !gatePadded) { g.style.paddingBottom = '170px'; gatePadded = g; }
      } else if (gatePadded) {
        try { gatePadded.style.paddingBottom = ''; } catch (e) {}
        gatePadded = null;
        el.classList.remove('pw-gate');
        el.style.zIndex = '20';
      }
    }

    function menuHelp() {
      hide();
      var sh = document.getElementById('sh');
      if (!sh) return;
      sh.className = 'sheet show';
      sh.style.zIndex = '400';
      sh.innerHTML = '<h2>تثبيت فورمة</h2>' +
        '<p class="note">لو فورمة متثبتة عندك خلاص: هتلاقيها في الشاشة الرئيسية، وكروم مش بيعرض زرار التثبيت تاني وهي متثبتة.</p>' +
        '<p class="note">لو مش متثبتة: دوس على التلات نقط اللي فوق على اليمين في كروم، واختار «تثبيت التطبيق» أو «إضافة إلى الشاشة الرئيسية».</p>' +
        '<p class="note">بعد التثبيت افتح فورمة من الشاشة الرئيسية. ولو بياناتك مش موجودة، دوس «استيراد» والصق الكود اللي اتنسخ لك.</p>' +
        '<button class="btn" onclick="window.formaInstallClose()">تمام</button>';
    }
    window.formaInstallClose = function () {
      var sh = document.getElementById('sh');
      if (sh) { sh.className = 'sheet'; sh.style.zIndex = ''; }
    };

    function promptInstall() {
      prompted = true;
      window.clearTimeout(autoT);
      if (!deferred || typeof deferred.prompt !== 'function') { menuHelp(); return; }
      var ev = deferred;
      deferred = null;
      try { ev.prompt(); } catch (e) { hide(); return; }
      var choice = ev.userChoice;
      if (choice && typeof choice.then === 'function') {
        choice.then(function (c) {
          if (c && c.outcome === 'accepted') { lsSet(KEY_DONE, '1'); }
          else { /* اتقفل: مش بنقفل الرسالة خلاص، بترجع تاني المرة الجاية */ }
          hide();
        }).catch(function () { hide(); });
      } else {
        hide();
      }
    }

    function hide() {
      window.clearTimeout(autoT);
      window.clearInterval(gateT);
      if (gatePadded) { try { gatePadded.style.paddingBottom = ''; } catch (e) {} gatePadded = null; }
      if (!el) return;
      el.classList.remove('on');
      var node = el;
      el = null;
      window.setTimeout(function () {
        if (node && node.parentNode) node.parentNode.removeChild(node);
      }, 400);
    }

    function dismiss() {
      hide();
    }

    function show(mode) {
      if (shown || standalone()) return;
      var m = mode || (iosBrowser() === 'safari' ? 'ios' : (iosBrowser() === 'other' ? 'iosx' : 'chrome'));
      if (!mode && muted()) m = 'installed';
      if (!m) return;
      el = build(m);
      if (gateOpen()) {
        el.style.zIndex = '310';
        el.classList.add('pw-gate');
        var g = document.getElementById('gate');
        if (g) { g.style.paddingBottom = '170px'; gatePadded = g; }
      }
      shown = true;
    }

    window.addEventListener('beforeinstallprompt', function (e) {
      try { e.preventDefault(); } catch (err) {}
      if (iosBrowser()) return;
      deferred = e;
      if (!shown) show(muted() ? 'installed' : 'chrome');
    });

    window.addEventListener('appinstalled', function () {
      lsSet(KEY_DONE, '1');
      hide();
    });

    window.formaInstallGo = promptInstall;

    window.formaInstall = {
      show: function (m) { shown = false; show(m || (ios() ? 'ios' : 'chrome')); },
      hide: function () { hide(); },
      menuHelp: function () { menuHelp(); },
      reset: function () {
        try { localStorage.removeItem(KEY_DISMISS); localStorage.removeItem(KEY_DONE); } catch (e) {}
        shown = false;
      },
      state: function () {
        return { shown: shown, standalone: standalone(), ios: ios(), muted: muted(), hasPrompt: !!deferred, gateOpen: gateOpen() };
      }
    };

    function tick() {
      if (shown || standalone()) return;
      show(muted() ? 'installed' : 'chrome');
    }

    function start() {
      try { localStorage.removeItem(KEY_DISMISS); } catch (e) {}
      if (standalone()) return;
      var ib = iosBrowser();
      if (muted()) { window.setTimeout(function () { show('installed'); }, 1200); return; }
      if (ib === 'safari') window.setTimeout(function () { show('ios'); }, 1200);
      else if (ib === 'other') window.setTimeout(function () { show('iosx'); }, 1200);
      else window.setTimeout(tick, 900);
    }

    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', start);
    } else {
      start();
    }
  } catch (e) {}
})();
