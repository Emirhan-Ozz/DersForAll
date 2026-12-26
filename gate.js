/* DersDolabı şifre kapısı (eski adı DersForAll; localStorage anahtarı dfa: aynı kaldı).
   - Kökte (ana menü): kartlara ve hızlı erişim linklerine tıklanınca şifre ekranı açar.
   - Alt sitelerde (<head> içinde ilk script olarak): şifre girilmemişse ana menüye geri yollar.
   Şifreler burada açık durmaz; yalnızca SHA-256 özetleri tutulur.
   Not: Statik sitede bu bir kapıdır, kasa değildir (repo public). */
(function () {
  'use strict';
  var SITES = {
    'enesders':       { who: 'Enes',      h: 'f390e8a333b5bceceb73abf268ee274aeb5f8c745d9bc8dc4dd34465651704a2' },
    'enes2':          { who: 'Enes',      h: '78d27d1e7fce35ba556efe60cd3e73373f8ce780f55fbca4e8ac7d95220ffd7b' },
    'sofl1115':       { who: 'Mustağfi',  h: '755b536c155e6f3a089e981ee912bd87565e997c73673cc56b5459b761bbe474' },
    'sofl2':          { who: 'Mustağfi',  h: 'cfd76826b9a7ddee532c2e604e54adf26c81489d2b99f393554bb6e6df2423f6' },
    'sudis':          { who: 'Sudiş',     h: 'f72c7526cdac104a94025fcd13a328278a4724cc9a2ad4ef14100ee00682cad2' },
    'starter-python': { who: 'Özge Abla', h: '9945d4b12a1f7ca4b510464ee918f15da6251c26b416a05335d2f6d473fad090' },
    'mbp193':         { who: 'Hako',      h: '881cb2670dc25b1a1c2f7fff3504b25df6eb044e3474ad740423084f3ec12ad2' },
    'muzik':          { who: 'Umutcan',   h: '10ea962bd3635b6b573f5292909e80f18f79841ffab41d40e32e848cc4dd16c0' },
    'piano':          { who: 'Emirhan',   h: '11737e643cb716628c09033de0a4199137d3bf2e33790997a9b16d67af0bd55b' }
  };
  var KEY = 'dfa:unlock:';
  var ROOT = (function () { try { return new URL('./', document.currentScript.src).href; } catch (e) { return null; } })();

  function stored(id) { try { return localStorage.getItem(KEY + id); } catch (e) { return null; } }
  function unlocked(id) { return !SITES[id] || stored(id) === SITES[id].h; }
  function siteOf(href) {
    if (!ROOT) return '';
    var u = new URL(href, location.href).href;
    if (u.indexOf(ROOT) !== 0) return '';
    return u.slice(ROOT.length).split(/[\/?#]/)[0];
  }

  /* ---------- alt site: koruma ---------- */
  var here = siteOf(location.href);
  if (here && SITES[here]) {
    if (!unlocked(here)) {
      document.documentElement.style.visibility = 'hidden';
      location.replace(ROOT + '?kilit=' + encodeURIComponent(here) + '&git=' + encodeURIComponent(location.href.slice(ROOT.length)));
    }
    return;
  }

  /* ---------- ana menü: şifre ekranı ---------- */
  function sha(text) {
    if (!(window.crypto && crypto.subtle)) return Promise.reject(new Error('nocrypto'));
    return crypto.subtle.digest('SHA-256', new TextEncoder().encode(text)).then(function (b) {
      return [].map.call(new Uint8Array(b), function (x) { return ('0' + x.toString(16)).slice(-2); }).join('');
    });
  }

  /* renkler tema.css'ten: pencere, açılan kartın data-ders tonunu alır */
  var css = '' +
    '.gate{position:fixed; inset:0; z-index:100; display:grid; place-items:center; padding:20px; background:rgba(8,10,14,.6);' +
    ' -webkit-backdrop-filter:blur(7px); backdrop-filter:blur(7px); opacity:0; transition:opacity .22s}' +
    '.gate[hidden]{display:none}.gate.on{opacity:1}' +
    '.gate-box{width:min(430px,100%); overflow:hidden; border-radius:30px; background:var(--surface); color:var(--text); box-shadow:0 24px 70px rgba(0,0,0,.4);' +
    ' transform:translateY(14px) scale(.975); transition:transform .3s cubic-bezier(.34,1.4,.55,1)}' +
    '.gate.on .gate-box{transform:none}' +
    '.gate-ust{position:relative; padding:28px 30px 24px; background:radial-gradient(120% 150% at 100% 0%,var(--kapak-2),transparent 62%),var(--kapak)}' +
    '.gate-ust::after{content:""; position:absolute; top:20px; right:24px; width:92px; height:92px; background:var(--accent); opacity:.6; -webkit-mask:var(--art) center/contain no-repeat; mask:var(--art) center/contain no-repeat}' +
    '.gate-kim{display:block; margin-bottom:34px; font:500 1rem/1.4 var(--mono); color:var(--accent)}' +
    '.gate-box h2{margin:0; max-width:calc(100% - 104px); font:700 1.85rem/1.08 var(--display); letter-spacing:-.014em}' +
    '.gate-alt{padding:22px 30px 26px}' +
    '.gate-alt p{margin:0 0 14px; color:var(--muted); font-size:1rem; line-height:1.5}' +
    '.gate-in{width:100%; padding:13px 16px; border:2px solid var(--border); border-radius:14px; background:var(--bg); color:var(--text); font:500 1.05rem/1.4 var(--font); outline:none; transition:border-color .2s, box-shadow .2s}' +
    '.gate-in:focus{border-color:var(--accent); box-shadow:0 0 0 4px color-mix(in oklab,var(--accent) 20%,transparent)}' +
    '.gate-box.bad .gate-in{border-color:var(--bad); box-shadow:0 0 0 4px var(--bad-soft)}' +
    '.gate-err{min-height:1.5em; margin:7px 3px 0; color:var(--bad); font-size:.92rem; font-weight:600}' +
    '.gate-row{display:flex; gap:10px; margin-top:8px}' +
    '.gate-row button{flex:1; padding:12px 16px; border:0; border-radius:14px; background:var(--surface-2); color:var(--text); font:600 1rem/1.4 var(--font); cursor:pointer; transition:background .15s, transform .18s cubic-bezier(.3,1.6,.5,1)}' +
    '.gate-row button:hover{background:var(--accent-soft)}.gate-row button:active{transform:scale(.97)}' +
    '.gate-row .gate-ok{background:var(--accent); color:var(--on-accent)}' +
    '.gate-row .gate-ok:hover{background:color-mix(in oklab,var(--accent) 84%,var(--text))}' +
    '.gate-row button:disabled{opacity:.6; cursor:wait}' +
    '@keyframes gate-shake{20%,60%{transform:translateX(-7px)}40%,80%{transform:translateX(7px)}}' +
    '.gate-box.shake{animation:gate-shake .38s}' +
    '@media (max-width:480px){.gate-ust{padding:22px 22px 20px}.gate-alt{padding:18px 22px 22px}}' +
    '@media (prefers-reduced-motion: reduce){.gate,.gate-box{transition:none}.gate-box.shake{animation:none}}';

  var el, box, input, err, okBtn, cur = null, lastFocus = null;

  function build() {
    var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
    el = document.createElement('div'); el.className = 'gate'; el.hidden = true;
    el.innerHTML =
      '<form class="gate-box" role="dialog" aria-modal="true" aria-labelledby="gate-t" novalidate>' +
      '<div class="gate-ust"><span class="gate-kim"></span><h2 id="gate-t"></h2></div>' +
      '<div class="gate-alt"><p>Bu alan <b class="gate-who"></b> için. Devam etmek için şifreni gir.</p>' +
      '<label class="sr" for="gate-in" style="position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)">Şifre</label>' +
      '<input class="gate-in" id="gate-in" type="password" autocomplete="current-password" placeholder="Şifre" required>' +
      '<div class="gate-err" role="alert" aria-live="assertive"></div>' +
      '<div class="gate-row"><button type="button" class="gate-x">Vazgeç</button><button type="submit" class="gate-ok">Giriş yap</button></div></div>' +
      '</form>';
    document.body.appendChild(el);
    box = el.querySelector('.gate-box'); input = el.querySelector('.gate-in'); err = el.querySelector('.gate-err'); okBtn = el.querySelector('.gate-ok');
    el.querySelector('.gate-x').addEventListener('click', close);
    el.addEventListener('mousedown', function (e) { if (e.target === el) close(); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !el.hidden) close(); });
    input.addEventListener('input', function () { box.classList.remove('bad'); err.textContent = ''; });
    box.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!cur) return;
      var id = cur.id, pw = input.value.trim();
      if (!pw) { fail('Lütfen şifreni yaz.'); return; }
      okBtn.disabled = true;
      sha('dfa:' + id + ':' + pw).then(function (h) {
        okBtn.disabled = false;
        if (h === SITES[id].h) {
          try { localStorage.setItem(KEY + id, h); } catch (x) {}
          location.href = cur.href;
        } else fail('Hatalı şifre, lütfen tekrar deneyiniz.');
      }, function () { okBtn.disabled = false; fail('Tarayıcı şifreyi kontrol edemedi. Siteyi https üzerinden aç.'); });
    });
  }

  function fail(msg) {
    err.textContent = msg; box.classList.add('bad'); box.classList.remove('shake'); void box.offsetWidth; box.classList.add('shake');
    input.select();
  }

  function open(id, href, themeFrom) {
    if (!el) build();
    cur = { id: id, href: href };
    var ad = themeFrom && themeFrom.querySelector('.front h2');
    if (themeFrom && themeFrom.dataset.ders) box.dataset.ders = themeFrom.dataset.ders; else box.removeAttribute('data-ders');
    el.querySelector('#gate-t').textContent = ad ? ad.firstChild.nodeValue.trim() : 'Çalışma alanı kilitli';
    el.querySelector('.gate-kim').textContent = SITES[id].who;
    el.querySelector('.gate-who').textContent = SITES[id].who;
    input.value = ''; err.textContent = ''; box.classList.remove('bad');
    lastFocus = document.activeElement;
    el.hidden = false; void el.offsetWidth; el.classList.add('on');
    setTimeout(function () { input.focus(); }, 30);
  }

  function close() {
    if (!el || el.hidden) return;
    el.classList.remove('on'); cur = null;
    setTimeout(function () { el.hidden = true; }, 200);
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }

  /* adrese en yakın kart: sudis/final/… ikinci kartı, sudis/… ilkini bulur */
  function cardFor(id, href) {
    var yol = String(href || '').replace(ROOT, ''), en = null;
    [].forEach.call(document.querySelectorAll('a.card[href^="' + id + '/"]'), function (k) {
      var h = k.getAttribute('href'); if (!en || (yol.indexOf(h) === 0 && h.length > en.getAttribute('href').length)) en = k;
    });
    return en;
  }

  document.addEventListener('click', function (e) {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    var a = e.target.closest && e.target.closest('a[href]');
    if (!a) return;
    var id = siteOf(a.href);
    if (!id || unlocked(id)) return;
    e.preventDefault();
    open(id, a.href, a.classList.contains('card') ? a : cardFor(id, a.href));
  });

  /* alt siteden geri yollandıysa şifre ekranını hemen aç */
  function fromRedirect() {
    var q = new URLSearchParams(location.search), id = q.get('kilit');
    if (!id || !SITES[id]) return;
    var next = q.get('git') || (id + '/');
    if (siteOf(ROOT + next) !== id) next = id + '/';
    history.replaceState(null, '', location.pathname + location.hash);
    if (unlocked(id)) { location.replace(ROOT + next); return; }
    open(id, ROOT + next, cardFor(id, next));
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', fromRedirect); else fromRedirect();

  window.DFAGate = { open: open, lock: function (id) { try { localStorage.removeItem(KEY + id); } catch (e) {} } };
})();
