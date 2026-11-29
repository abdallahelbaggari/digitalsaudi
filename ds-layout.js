/* DigitalSaudi layout: a calmer arrangement of the existing screens. Nothing here adds or removes a feature. */
(function () {
  'use strict';
  var $ = function (id) { return document.getElementById(id); };
  function secOf(el) { var p = el && el.previousElementSibling; return p && p.tagName === 'H2' ? p : null; }
  function moveAfter(ref, els) { els.forEach(function (e) { if (e && ref) { ref.after(e); ref = e; } }); return ref; }
  function home() {
    var h = $('tab-home'), qa = $('quickActions'), dir = $('dsDir'); if (!h || !qa || !dir || h.getAttribute('data-dl')) return;
    h.setAttribute('data-dl', '1');
    qa.classList.add('dl-card');
    var strip = h.querySelector('.now-strip'); if (strip) strip.classList.add('dl-2');
    var ayah = $('dailyAyah'), ev = $('homeEvents'), news = $('homeNews'), promo = $('whyPromo'), fy = $('forYou'), daily = $('dsDaily');
    // services, today, ayah, coming up, news, for you, your day, premium
    var ref = moveAfter(dir, [secOf(strip), strip, secOf(ayah), ayah, secOf(ev), ev, secOf(news), news, promo, secOf(fy), fy]);
    var dh = $('dsDailyH'); moveAfter(ref, [dh, daily]);
  }
  function profile() {
    var p = $('tab-profile'); if (!p) return;
    var groups = [], cur = null;
    Array.prototype.forEach.call(p.children, function (c) {
      if (c.classList && c.classList.contains('row')) { if (!cur) { cur = []; groups.push(cur); } cur.push(c); } else cur = null;
    });
    groups.forEach(function (g) {
      var prev = g[0].previousElementSibling, w;
      if (prev && prev.classList.contains('dl-g')) w = prev; else { w = document.createElement('div'); w.className = 'dl-g'; g[0].before(w); }
      g.forEach(function (r) { w.appendChild(r); });
    });
    var auth = $('profAuthBtn'), foot = p.querySelector('footer.legal');
    if (auth && foot && auth.nextElementSibling !== foot) { foot.before(auth); auth.classList.add('dl-end'); }
    if (foot && !foot.getAttribute('data-dl')) { var c = foot.querySelector('.notr'); if (c) { foot.innerHTML = ''; foot.appendChild(c); foot.setAttribute('data-dl', '1'); } }
  }
  function run() { try { home(); } catch (e) {} try { profile(); } catch (e) {} }
  function start() { run(); var n = 0, t = setInterval(function () { run(); if (++n > 40) clearInterval(t); }, 300); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { setTimeout(start, 300); }); else setTimeout(start, 300);
})();
