/* DigitalSaudi opening screen: logo, name and tagline while the app loads. Once per session. */
(function () {
  'use strict';
  try { if (window.top !== window) return; if (sessionStorage.getItem('ds_bsp') === '1') return; sessionStorage.setItem('ds_bsp', '1'); } catch (e) { return; }
  var C = {"name": "DigitalSaudi", "tag": "Your Saudi Digital Companion", "logo": "/icon.svg", "accent": "#0B7A4B", "ink": "#0B2A1C", "glow": "rgba(11,122,75,.6)", "font": "'DM Sans',Poppins,system-ui,sans-serif", "nameFont": "Poppins,'DM Sans',system-ui,sans-serif", "min": 1300, "max": 3200, "langKey": "ds_lang", "tags": {"en": "Your Saudi Digital Companion", "ar": "\u0631\u0641\u064a\u0642\u0643 \u0627\u0644\u0631\u0642\u0645\u064a \u0641\u064a \u0627\u0644\u0633\u0639\u0648\u062f\u064a\u0629", "ur": "\u0633\u0639\u0648\u062f\u06cc \u0639\u0631\u0628 \u0645\u06cc\u06ba \u0622\u067e \u06a9\u0627 \u0688\u06cc\u062c\u06cc\u0679\u0644 \u0633\u0627\u062a\u06be\u06cc", "id": "Pendamping digital Anda di Saudi", "ha": "Abokinka na zamani a Saudiyya", "fr": "Votre compagnon num\u00e9rique en Arabie saoudite"}}, t0 = Date.now(), done = false;
  window.BSP = { active: true };
  var L = ''; try { var r = localStorage.getItem(C.langKey) || ''; try { L = JSON.parse(r); } catch (e) { L = r; } } catch (e) {}
  if (!C.tags[L]) { var nl = String((navigator.languages && navigator.languages[0]) || navigator.language || '').slice(0, 2).toLowerCase(); L = C.tags[nl] ? nl : 'en'; }
  var TAG = C.tags[L] || C.tag, RTL = L === 'ar' || L === 'ur';
  var css = '#bsp{position:fixed;inset:0;z-index:2147483600;background:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;font-family:' + C.font + ';transition:opacity .45s ease,visibility .45s;padding:24px}' +
    '#bsp.out{opacity:0;visibility:hidden}' +
    '#bsp img{width:112px;height:112px;border-radius:30px;box-shadow:0 18px 40px -16px ' + C.glow + ';animation:bspIn .6s cubic-bezier(.2,.8,.2,1) both}' +
    '#bsp b{display:block;margin-top:22px;font:700 36px/1.1 ' + C.nameFont + ';color:' + C.ink + ';letter-spacing:.005em;animation:bspIn .6s .08s cubic-bezier(.2,.8,.2,1) both}' +
    '#bsp span{display:block;margin-top:8px;font-size:15.5px;font-weight:600;letter-spacing:.02em;color:' + C.accent + ';animation:bspIn .6s .16s cubic-bezier(.2,.8,.2,1) both}' +
    '#bsp i{position:absolute;bottom:calc(88px + env(safe-area-inset-bottom));display:flex;gap:8px}' +
    '#bsp i u{width:8px;height:8px;border-radius:50%;background:' + C.accent + ';opacity:.3;animation:bspD 1s ease-in-out infinite}' +
    '#bsp i u:nth-child(2){animation-delay:.15s}#bsp i u:nth-child(3){animation-delay:.3s}' +
    '#bsp small{position:absolute;bottom:calc(30px + env(safe-area-inset-bottom));font-size:12.5px;font-weight:600;letter-spacing:.04em;color:#7A8A82}' +
    '@keyframes bspIn{from{opacity:0;transform:translateY(10px) scale(.98)}to{opacity:1;transform:none}}' +
    '@keyframes bspD{0%,100%{opacity:.25;transform:scale(.85)}50%{opacity:1;transform:scale(1)}}' +
    '@media (prefers-reduced-motion:reduce){#bsp img,#bsp b,#bsp span,#bsp i u{animation:none}}';
  var st = document.createElement('style'); st.id = 'bsp-css'; st.textContent = css;
  var el = document.createElement('div'); el.id = 'bsp'; el.setAttribute('aria-hidden', 'true'); el.className = 'notranslate'; el.setAttribute('data-noi18n', '');
  el.innerHTML = '<img src="' + C.logo + '" alt=""><b>' + C.name + '</b><span dir="' + (RTL ? 'rtl' : 'ltr') + '">' + TAG + '</span><i><u></u><u></u><u></u></i><small>© 2026 ' + C.name + '</small>';
  function mount() { (document.head || document.documentElement).appendChild(st); document.body.appendChild(el); }
  if (document.body) mount(); else document.addEventListener('DOMContentLoaded', mount);
  function hide() {
    if (done) return; done = true; el.classList.add('out'); window.BSP.active = false;
    try { window.dispatchEvent(new Event('bsp:done')); } catch (e) {}
    setTimeout(function () { if (el.parentNode) el.parentNode.removeChild(el); if (st.parentNode) st.parentNode.removeChild(st); }, 500);
  }
  function ready() { setTimeout(hide, Math.max(0, C.min - (Date.now() - t0))); }
  if (document.readyState === 'complete') ready(); else window.addEventListener('load', ready);
  setTimeout(hide, C.max);
  el.addEventListener('click', function () { if (Date.now() - t0 > 600) hide(); });
})();
