/* Carmeo website – small enhancements; the pages work without JavaScript too. */
(function () {
  'use strict';

  // Light / dark theme (2026-12-05): <head> already set html[data-theme] (stored choice, else the device setting).
  // The button stores the choice in this browser only (localStorage "theme"); without a stored choice the page
  // follows the device when it changes (e.g. automatic dark mode in the evening).
  var root = document.documentElement;
  var tbtn = document.querySelector('.themebtn');
  var tmeta = document.querySelector('meta[name="theme-color"]');
  var setTheme = function (t) {
    root.setAttribute('data-theme', t);
    if (tbtn) tbtn.setAttribute('aria-pressed', t === 'light' ? 'true' : 'false');
    if (tmeta) tmeta.setAttribute('content', t === 'light' ? '#BFEAEF' : '#0A3A45');
  };
  setTheme(root.getAttribute('data-theme') === 'light' ? 'light' : 'dark');
  if (tbtn) {
    tbtn.addEventListener('click', function () {
      var t = root.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
      setTheme(t);
      try { localStorage.setItem('theme', t); } catch (e) { /* private mode: only for this page view */ }
    });
  }
  if (window.matchMedia) {
    var mq = window.matchMedia('(prefers-color-scheme: light)');
    var follow = function () {
      var saved = null;
      try { saved = localStorage.getItem('theme'); } catch (e) { /* ignore */ }
      if (saved !== 'light' && saved !== 'dark') setTheme(mq.matches ? 'light' : 'dark');
    };
    if (mq.addEventListener) mq.addEventListener('change', follow); else if (mq.addListener) mq.addListener(follow);
  }

  // Mobile menu
  var btn = document.querySelector('.menu-btn');
  var nav = document.getElementById('nav');
  if (btn && nav) {
    btn.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    nav.addEventListener('click', function (e) {
      if (e.target.closest('a')) {
        nav.classList.remove('open');
        btn.setAttribute('aria-expanded', 'false');
      }
    });
  }

  // Language drop-down (every width since 2026-11-30): close on an outside tap or Escape, and not open together with the menu
  var dd = document.querySelector('.langdd');
  if (dd) {
    // pointerdown, not click: iOS Safari sends no click to the document for a tap on plain text
    document.addEventListener('pointerdown', function (e) {
      if (dd.open && !dd.contains(e.target)) dd.open = false;
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && dd.open) { dd.open = false; dd.querySelector('summary').focus(); }
    });
    dd.addEventListener('toggle', function () {
      if (dd.open && nav && nav.classList.contains('open')) {
        nav.classList.remove('open');
        if (btn) btn.setAttribute('aria-expanded', 'false');
      }
    });
    if (btn) btn.addEventListener('click', function () { dd.open = false; });
  }

  // Hero phone: switch between app screens
  var tabs = document.querySelector('.tabs');
  var shot = document.getElementById('hero-shot');
  if (tabs && shot) {
    tabs.hidden = false;
    tabs.addEventListener('click', function (e) {
      var b = e.target.closest('button[data-src]');
      if (!b) return;
      shot.src = b.getAttribute('data-src');
      shot.alt = b.getAttribute('data-alt') || '';
      tabs.querySelectorAll('button').forEach(function (x) {
        x.setAttribute('aria-pressed', x === b ? 'true' : 'false');
      });
    });
    // fetch the other screens once the page is idle, so switching is instant
    var warm = function () {
      tabs.querySelectorAll('button[data-src]').forEach(function (b) {
        var i = new Image();
        i.src = b.getAttribute('data-src');
      });
    };
    if ('requestIdleCallback' in window) requestIdleCallback(warm); else setTimeout(warm, 1500);
  }
  // Store buttons (2026-12-08): on a phone „Get the app” goes straight to that phone's store. <head> set os-ios / os-android
  // from the user agent – read here in the browser, nothing is sent; on a computer the button stays a link to the badges (#get).
  var os = root.classList.contains('os-ios') ? 'ios' : root.classList.contains('os-android') ? 'android' : '';
  if (os) {
    document.querySelectorAll('a[data-' + os + ']').forEach(function (a) {
      a.href = a.getAttribute('data-' + os);
      a.rel = 'noopener';
    });
  }

  // Language suggestion (2026-12-08): when the browser's first language the site has (navigator.languages – the phone's or the
  // computer's own setting; de-CH → de) is not this page's, a small bar offers that language, in that language. Never a redirect.
  // It stays away after ✕ or once a language was chosen by hand (localStorage, this browser only – nothing is sent).
  var store = function (k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { return null; } };
  if (dd) {
    dd.addEventListener('click', function (e) {
      var a = e.target.closest('a[lang]');
      if (a) store('lang', a.getAttribute('lang'));
    });
  }
  var hintData = document.getElementById('lang-hints');
  if (hintData && dd && !store('lang') && store('langHint') !== 'off') {
    var H = {};
    try { H = JSON.parse(hintData.textContent); } catch (e) { /* ignore */ }
    var prefs = navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language || ''];
    var want = null;
    for (var i = 0; i < prefs.length; i++) {
      var code = String(prefs[i]).toLowerCase().split('-')[0];
      if (code === 'pt') code = 'pt-PT';
      if (H[code]) { want = code; break; }
    }
    var link = want && want !== root.lang ? dd.querySelector('a[hreflang="' + want + '"]') : null;
    if (link) {
      var h = H[want];
      var bar = document.createElement('div');
      bar.className = 'langhint';
      bar.setAttribute('lang', want);
      // 2026-12-11 (UI/UX review 2, point 1): a thin bar above the header – the card at the bottom covered the hero phone
      bar.innerHTML = '<div class="wrap"><span class="g"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">' +
        '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/></svg></span><p></p><a class="go"></a><button type="button" class="x">' +
        '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button></div>';
      bar.querySelector('p').textContent = h.hint;
      var go = bar.querySelector('a');
      go.innerHTML = '<span></span><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 5l7 7-7 7"/></svg>';
      go.querySelector('span').textContent = h.btn;
      go.href = link.getAttribute('href');
      go.setAttribute('hreflang', want);
      go.addEventListener('click', function () { store('lang', want); });
      var fit = function () { root.style.setProperty('--hint', bar.isConnected ? bar.offsetHeight + 'px' : '0px'); };
      var x = bar.querySelector('.x');
      x.setAttribute('aria-label', h.close);
      x.addEventListener('click', function () { store('langHint', 'off'); bar.remove(); fit(); });
      var head = document.querySelector('.site-header');
      document.body.insertBefore(bar, head || document.body.firstChild);
      fit();
      window.addEventListener('resize', fit);
    }
  }

  // What's new (2026-12-08): the older versions sit in a closed „Earlier versions” – a link to one of them (#v1-9-2) opens it
  var older = document.getElementById('earlier');
  if (older) {
    var openFor = function () {
      var id = decodeURIComponent(location.hash.slice(1));
      var el = id && document.getElementById(id);
      if (el && older.contains(el) && el !== older) { older.open = true; el.scrollIntoView(); }
    };
    openFor();
    window.addEventListener('hashchange', openFor);
  }
})();
