/* Sudis motoru: giriş sayfası + konu özetleri.
   Yönlendirme: #  (giriş) · #<ders-id> · #<ders-id>/<konu-id> */
(function () {
  'use strict';
  var app = document.getElementById('app');
  var SUBJ = window.SUBJECTS || [];
  var KEY = (window.SITE && window.SITE.storeKey) || 'sudis-okundu';

  /* ---------- yardımcılar ---------- */
  function esc(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }
  function fmt(s) {
    return esc(s)
      .replace(/`([^`]+)`/g, '<code>$1</code>')
      .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
  }
  function load() { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return {}; } }
  function save(d) { try { localStorage.setItem(KEY, JSON.stringify(d)); } catch (e) {} }
  function isRead(sid, tid) { return !!load()[sid + '/' + tid]; }
  function setRead(sid, tid, v) { var d = load(); if (v) d[sid + '/' + tid] = 1; else delete d[sid + '/' + tid]; save(d); }
  function readCount(s) { return s.topics.filter(function (t) { return isRead(s.id, t.id); }).length; }
  function topicNo(t, i) { return t.no == null ? i + 1 : t.no; }
  var SITE_T = (window.SITE && window.SITE.title) || 'Sudis · Çalışma';
  function findSubj(id) { for (var i = 0; i < SUBJ.length; i++) if (SUBJ[i].id === id) return SUBJ[i]; return null; }

  /* ---------- bloklar ---------- */
  function block(b) {
    switch (b.t) {
      case 'p': return '<p>' + fmt(b.text) + '</p>';
      case 'h': return '<h3>' + fmt(b.text) + '</h3>';
      case 'ul': return '<ul>' + b.items.map(function (i) { return '<li>' + fmt(i) + '</li>'; }).join('') + '</ul>';
      case 'ol': return '<ol>' + b.items.map(function (i) { return '<li>' + fmt(i) + '</li>'; }).join('') + '</ol>';
      case 'quote': return '<blockquote>' + fmt(b.text) + '</blockquote>';
      case 'code': return '<div class="codeblock"><pre class="code">' + esc(b.code) + '</pre>' + (b.out ? '<div class="out">' + esc(b.out) + '</div>' : '') + '</div>';
      case 'table':
        return '<div class="tbl-wrap tbl"><table><thead><tr>' + b.head.map(function (h) { return '<th>' + fmt(h) + '</th>'; }).join('') +
          '</tr></thead><tbody>' + b.rows.map(function (r) {
            return '<tr>' + r.map(function (c, i) { return '<td data-l="' + esc(b.head[i] || '') + '">' + fmt(c) + '</td>'; }).join('') + '</tr>';
          }).join('') + '</tbody></table></div>';
      case 'trap': return '<div class="callout trap"><strong class="label">Dikkat</strong>' + fmt(b.text) + '</div>';
      case 'tip': return '<div class="callout tip"><strong class="label">Sınavda</strong>' + fmt(b.text) + '</div>';
      case 'low': return '<div class="callout low"><strong class="label">Not</strong>' + fmt(b.text) + '</div>';
      case 'not': return '<div class="defter"><p class="defter-bas">Ders notun</p>' + b.blocks.map(block).join('') + '</div>';
      case 'ek': return '<div class="callout ek"><span class="ek-bas">Ek bilgi · notta yok</span>' + fmt(b.text) + '</div>';
      case 'soru': return '<details class="soru"><summary><b>Olası soru</b><span>' + fmt(b.q) + '</span></summary><div class="soru-c"><p class="soru-h">Örnek cevap</p>' + b.blocks.map(block).join('') + '</div></details>';
      default: return '';
    }
  }

  window.SudisRender = { block: block, fmt: fmt };

  /* ---------- giriş ---------- */
  function home() {
    document.title = SITE_T;
    app.dataset.subj = '';
    window.scrollTo(0, 0);
    var g = (window.SITE && window.SITE.greeting) || '';
    var cards = SUBJ.map(function (s) {
      var n = readCount(s), tot = s.topics.length;
      return '<a class="test-card" href="#' + s.id + '"><div class="t">' + fmt(s.title) + '</div>' +
        '<div class="kim">' + fmt(s.author) + '</div><div class="d">' + fmt(s.desc) + '</div>' +
        '<div class="noktalar okunan" aria-hidden="true">' + s.topics.map(function (t, i) { return '<i' + (isRead(s.id, t.id) ? ' class="d"' : '') + ' style="--i:' + i + '"></i>'; }).join('') + '</div>' +
        '<div class="meta"><span class="badge exam">' + tot + ' başlık</span><span class="badge' + (n === tot ? ' best' : '') + '">' + (n === tot ? 'Hepsi okundu' : n + ' / ' + tot + ' okundu') + '</span></div></a>';
    }).join('');
    var lead = (window.SITE && window.SITE.lead) || '';
    app.innerHTML =
      '<section class="kapak"><h1>' + fmt(g) + '</h1><p class="lead">' + fmt(lead) + '</p></section>' +
      '<div class="group-title">Dersler</div><div class="home-grid">' + cards + '</div>' +
      (window.AlmancaKitap ? '<div class="group-title">Almanca</div><div class="home-grid">' +
        '<a class="test-card" href="#almanca"><div class="t">Almanca Kitap Özeti</div><div class="kim">Dreyer / Schmitt · Grammatik aktuell</div>' +
        '<div class="d">Kitabın tüm konuları sırasıyla Türkçe özet, mini notlar ve cevap anahtarlı alıştırmalarla.</div>' +
        '<div class="meta"><span class="badge exam">' + window.AlmancaKitap.count() + ' bölüm</span><span class="badge">Teil I–V</span></div></a>' +
        '<a class="test-card" href="#sozluk"><div class="t">Almanca Sözlük</div><div class="kim">Goethe Wortliste · A1, A2, B1</div>' +
        '<div class="d">Listelerdeki tüm kelimeler flashcard olarak; arka yüzde Türkçe anlamı.</div>' +
        '<div class="meta"><span class="badge exam">' + (window.Sozluk ? window.Sozluk.size : 0) + ' kelime</span><span class="badge">Biliyorum / tekrar</span></div></a>' +
        '</div>' : '') +
      (window.SudisQuiz ? window.SudisQuiz.homeSection() : '');
  }

  /* ---------- ders sayfası ---------- */
  function subject(s, focus) {
    document.title = s.title + ' · ' + SITE_T.split(' · ')[0];
    var bag = function (t, i) {
      return '<a href="#' + s.id + '/' + t.id + '" data-t="' + t.id + '" class="' + (isRead(s.id, t.id) ? 'done' : '') + '">' +
        '<span class="num">' + topicNo(t, i) + '</span><span>' + fmt(t.title) + '</span></a>';
    };
    var toc = s.topics.map(bag).join('');
    var traps = (s.traps || []).map(function (x) {
      return '<li>' + fmt(x.t) + ' <a class="go" href="#' + s.id + '/' + x.topic + '">konu →</a></li>';
    }).join('');
    var body = s.topics.map(function (t, i) {
      var r = isRead(s.id, t.id);
      return '<section class="card topic" id="t-' + t.id + '">' +
        '<div class="topic-head"><span class="n">' + topicNo(t, i) + '</span><h2>' + fmt(t.title) + '</h2>' + (t.tag ? '<span class="spacer"></span><span class="badge exam">' + fmt(t.tag) + '</span>' : '') + '</div>' +
        t.blocks.map(block).join('') +
        '<button class="btn ghost read' + (r ? ' on' : '') + '" data-t="' + t.id + '" type="button">' + (r ? '✓ Okundu' : 'Okudum olarak işaretle') + '</button>' +
        '</section>';
    }).join('');
    var idx = SUBJ.indexOf(s);
    var prev = SUBJ[idx - 1], next = SUBJ[idx + 1];

    app.innerHTML =
      '<div class="review"><nav class="toc" aria-label="Başlıklar"><p class="toc-title">Başlıklar</p>' + toc + '</nav>' +
      '<div class="review-main"><nav class="chips" aria-label="Başlıklar">' + toc + '</nav>' +
        '<section class="kapak" id="t-format"><h1>' + fmt(s.title) + '</h1><p class="lead">' + fmt(s.author) + ' · ' + fmt(s.src) + '</p></section>' +
        (traps ? '<section class="card"><div class="topic-head"><h2>Akılda tut</h2></div><p class="topic-src">Sınavdan önce son bakış.</p><ol class="traps-list">' + traps + '</ol></section>' : '') +
        body +
        ((window.PRACTICE || {})[s.id] ? '<a class="test-card featured alis" href="#test/a-' + s.id + '"><div class="t">Bu konunun alıştırmasını çöz →</div><div class="d">' + window.PRACTICE[s.id].length + ' klasik soru, anında puan ve örnek cevap.</div></a>' : '') +
        '<div class="sayfalar">' +
          (prev ? '<a class="btn ghost" href="#' + prev.id + '">← ' + fmt(prev.title) + '</a>' : '') +
          (next ? '<a class="btn" href="#' + next.id + '">' + fmt(next.title) + ' →</a>' : '<a class="btn" href="#">Ana sayfa →</a>') +
        '</div>' +
      '</div></div>';

    app.querySelectorAll('button.read').forEach(function (b) {
      b.addEventListener('click', function () {
        var tid = b.dataset.t, v = !isRead(s.id, tid);
        setRead(s.id, tid, v);
        b.classList.toggle('on', v);
        b.textContent = v ? '✓ Okundu' : 'Okudum olarak işaretle';
        app.querySelectorAll('.toc a[data-t="' + tid + '"], .chips a[data-t="' + tid + '"]').forEach(function (l) { l.classList.toggle('done', v); });
      });
    });

    spy();
    if (focus) {
      var el = document.getElementById('t-' + focus);
      if (el) { el.scrollIntoView(); return; }
    }
    window.scrollTo(0, 0);
  }

  /* aktif başlığı içindekilerde vurgula (telefonda üstteki şeritte) */
  var obs = null;
  function spy() {
    if (obs) obs.disconnect();
    var bag = [].slice.call(app.querySelectorAll('.toc a, .chips a'));
    function isaret(id) {
      bag.forEach(function (a) {
        var on = a.dataset.t === id; if (on === a.classList.contains('active')) return;
        a.classList.toggle('active', on);
        var k = on && a.closest('.chips, .toc'); if (!k) return;
        if (k.classList.contains('chips')) k.scrollTo({ left: a.offsetLeft - 40, behavior: 'smooth' });
        else if (k.scrollHeight > k.clientHeight && (a.offsetTop < k.scrollTop + 30 || a.offsetTop > k.scrollTop + k.clientHeight - 60)) k.scrollTo({ top: a.offsetTop - k.clientHeight / 2 });
      });
    }
    var ilk = app.querySelector('.topic'); if (ilk) isaret(ilk.id.slice(2));
    if (!('IntersectionObserver' in window)) return;
    obs = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) isaret(e.target.id.slice(2)); }); }, { rootMargin: '-20% 0px -70% 0px' });
    app.querySelectorAll('.topic').forEach(function (t) { obs.observe(t); });
  }
  window.SudisSpy = spy;

  /* üst menüde etkin sekme */
  function navOn(p0) {
    var k = p0 && document.querySelector('.tabs a[data-k="' + CSS.escape(p0) + '"]') ? p0 : 'ders';
    document.querySelectorAll('.tabs a').forEach(function (a) { a.classList.toggle('on', a.dataset.k === k); });
  }

  /* ---------- yönlendirme ---------- */
  function route() {
    var h = decodeURIComponent(location.hash.replace(/^#\/?/, ''));
    var parts = h.split('/');
    navOn(parts[0]);
    if (parts[0] === 'test' && window.SudisQuiz) { app.dataset.subj = ''; return window.SudisQuiz.render(app, parts[1]); }
    if (parts[0] === 'almanca' && window.AlmancaKitap) return window.AlmancaKitap.render(app, parts[1]);
    if (parts[0] === 'sozluk' && window.Sozluk) return window.Sozluk.render(app, parts[1]);
    var s = findSubj(parts[0]);
    if (!s) return home();
    // aynı derste başka başlığa geçişte sayfayı yeniden çizme
    if (app.dataset.subj === s.id && parts[1]) {
      var el = document.getElementById('t-' + parts[1]);
      if (el) { el.scrollIntoView({ behavior: 'smooth' }); return; }
    }
    subject(s, parts[1]);
    app.dataset.subj = s.id;
  }
  window.addEventListener('hashchange', function () {
    var p0 = location.hash.replace(/^#\/?/, '').split('/')[0];
    if (!findSubj(p0) && p0 !== 'almanca') app.dataset.subj = '';
    route();
  });

  /* ---------- tema ---------- */
  var tb = document.getElementById('themeBtn');
  function curTheme() {
    return document.documentElement.dataset.theme ||
      (window.matchMedia && matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
  }
  function icon() { if (tb) tb.textContent = '◐'; }
  if (tb) tb.addEventListener('click', function () {
    var nx = curTheme() === 'dark' ? 'light' : 'dark';
    document.documentElement.dataset.theme = nx;
    try { localStorage.setItem('sudis-renk', nx); } catch (e) {}
    icon();
  });
  icon();

  route();
})();
