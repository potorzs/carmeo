/* Carmeo – moving app screens (2026-12-25). Muted, stops off-screen, honours reduced motion and data saving. */
(function () {
  'use strict';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var still = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var save = navigator.connection && navigator.connection.saveData;
  var quiet = still || save;
  var PAUSE = 'M7 4h4v16H7zM14 4h4v16h-4z', PLAY = 'M7 4l13 8-13 8z';
  var watch = function (el, fn) {
    if (!('IntersectionObserver' in window)) { fn(true); return; }
    new IntersectionObserver(function (e) { fn(e[e.length - 1].isIntersecting); }, { threshold: .25 }).observe(el);
  };
  var paintBtn = function (btn, paused) {
    btn.querySelector('span').textContent = paused ? btn.getAttribute('data-play') : btn.getAttribute('data-pause');
    btn.querySelector('path').setAttribute('d', paused ? PLAY : PAUSE);
  };

  // Feature pages: one clip in a phone
  $$('.clipbox').forEach(function (box) {
    var v = $('video', box), btn = $('.play', box), paused = quiet, seen = false;
    var run = function () {
      if (paused || !seen) return;
      if (!v.getAttribute('src')) v.src = v.getAttribute('data-src');
      var p = v.play();
      if (p) p.catch(function (e) { if (e.name === 'NotAllowedError') { paused = true; paintBtn(btn, paused); } });
    };
    v.muted = true;
    var show = function () { v.classList.add('on'); };
    // shown only when its first picture is really there, the still stays until then
    v.addEventListener('playing', function () { if (v.requestVideoFrameCallback) v.requestVideoFrameCallback(show); else show(); });
    btn.addEventListener('click', function () { paused = !paused; paintBtn(btn, paused); if (paused) v.pause(); else run(); });
    paintBtn(btn, paused);
    watch(box, function (x) { seen = x; if (x) run(); else v.pause(); });
  });

  // Home page: the tour
  var tabs = $$('.tabs2 button'), clip = $('#clip'), img = $('#still'), play = $('#play');
  if (tabs.length && clip) {
    var by = {}, keys = tabs.map(function (b) { by[b.getAttribute('data-k')] = b; return b.getAttribute('data-k'); });
    var k = keys[0], auto = !quiet, stop = quiet, timer = 0, vis = false, list = $('.tabs2'), day = $$('.day button');
    clip.muted = true;
    var bar = function (x) { by[k].querySelector('i').style.transform = 'scaleX(' + x + ')'; };
    var load = function () { clip.src = by[k].getAttribute('data-clip'); clip.setAttribute('data-k', k); };
    var start = function () {
      if (stop || !vis) return;
      if (clip.getAttribute('data-k') !== k) load();
      var p = clip.play();
      if (p) p.catch(function (e) { if (e.name === 'NotAllowedError') { stop = true; paintBtn(play, stop); } });
    };
    var go = function (n, user) {
      clearTimeout(timer); k = n; if (user) auto = false;
      tabs.forEach(function (b) {
        var on = b === by[n];
        b.setAttribute('aria-selected', on ? 'true' : 'false'); b.tabIndex = on ? 0 : -1;
        b.querySelector('i').style.transform = 'scaleX(0)';
        if (on) list.scrollLeft += b.getBoundingClientRect().left - list.getBoundingClientRect().left - (list.clientWidth - b.offsetWidth) / 2;
      });
      $$('.cap').forEach(function (c) { c.hidden = c.getAttribute('data-c') !== n; });
      clip.pause(); clip.classList.remove('on'); clip.setAttribute('data-k', '');
      img.src = by[n].getAttribute('data-poster');
      img.alt = $('.cap[data-c="' + n + '"] p').textContent;
      if (user && !still) stop = false;
      paintBtn(play, stop); start();
    };
    var next = function () { return keys[(keys.indexOf(k) + 1) % keys.length]; };
    clip.addEventListener('playing', function () { clip.classList.add('on'); });
    clip.addEventListener('timeupdate', function () {
      if (!clip.duration || clip.getAttribute('data-k') !== k) return;
      bar(clip.currentTime / clip.duration);
      if (k !== 'replay') return;
      var n = 0;
      day.forEach(function (b, i) { if (clip.currentTime >= +b.getAttribute('data-s') - .02) n = i; });
      day.forEach(function (b, i) { b.classList.toggle('on', i === n); });
    });
    clip.addEventListener('ended', function () {
      bar(1);
      timer = setTimeout(function () {
        if (stop || !vis) return;
        if (auto) go(next()); else { clip.currentTime = 0; start(); }
      }, 1400);
    });
    day.forEach(function (b) {
      b.addEventListener('click', function () {
        auto = false; clearTimeout(timer);
        var t = +b.getAttribute('data-s'), jump = function () { clip.currentTime = t; clip.classList.add('on'); };
        if (clip.getAttribute('data-k') !== k) load();
        if (clip.readyState) jump(); else { clip.addEventListener('loadedmetadata', jump, { once: true }); clip.load(); }
        if (!still) stop = false;
        paintBtn(play, stop); start();
        if (innerWidth < 761) b.parentNode.scrollIntoView({ block: 'end', behavior: still ? 'auto' : 'smooth' });
      });
    });
    tabs.forEach(function (b) {
      b.addEventListener('click', function () {
        go(b.getAttribute('data-k'), true);
        if (innerWidth < 761 && $('.ph .phone').getBoundingClientRect().bottom > innerHeight) list.scrollIntoView({ behavior: still ? 'auto' : 'smooth' });
      });
    });
    list.addEventListener('keydown', function (e) {
      var i = keys.indexOf(k), n = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: keys.length - 1 }[e.key];
      if (n === undefined) return;
      e.preventDefault(); n = keys[(n + keys.length) % keys.length];
      go(n, true); by[n].focus({ preventScroll: true });
    });
    play.addEventListener('click', function () {
      stop = !stop; paintBtn(play, stop);
      if (stop) { clearTimeout(timer); clip.pause(); } else { if (clip.ended) clip.currentTime = 0; start(); }
    });
    go(k);
    watch($('.ph .phone'), function (x) {
      vis = x;
      if (!x) { clearTimeout(timer); clip.pause(); return; }
      if (clip.ended && !stop) clip.currentTime = 0;
      start();
    });
  }

  // Home page: themes
  var look = $('#look'), sw = $$('.sw button'), dl = $$('.dl2 button');
  if (look && sw.length) {
    var t = sw[0], m = 'dark';
    var paint = function () {
      look.src = t.getAttribute('data-' + m);
      sw.forEach(function (b) { b.setAttribute('aria-pressed', b === t ? 'true' : 'false'); });
      dl.forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-m') === m ? 'true' : 'false'); });
    };
    sw.forEach(function (b) { b.addEventListener('click', function () { t = b; paint(); }); });
    dl.forEach(function (b) { b.addEventListener('click', function () { m = b.getAttribute('data-m'); paint(); }); });
  }
})();
