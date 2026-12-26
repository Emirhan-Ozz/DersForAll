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
      case 'code': return '<pre><code>' + esc(b.code) + '</code></pre>' + (b.out ? '<pre class="out">' + esc(b.out) + '</pre>' : '');
      case 'table':
        return '<div class="tbl"><table><thead><tr>' + b.head.map(function (h) { return '<th>' + fmt(h) + '</th>'; }).join('') +
          '</tr></thead><tbody>' + b.rows.map(function (r) {
            return '<tr>' + r.map(function (c, i) { return '<td data-l="' + esc(b.head[i] || '') + '">' + fmt(c) + '</td>'; }).join('') + '</tr>';
          }).join('') + '</tbody></table></div>';
      case 'trap': return '<div class="box trap"><b>Dikkat</b>' + fmt(b.text) + '</div>';
      case 'tip': return '<div class="box tip"><b>Sınavda</b>' + fmt(b.text) + '</div>';
      case 'low': return '<div class="box low"><b>Not</b>' + fmt(b.text) + '</div>';
      case 'not': return '<div class="box defter"><b>Ders notun</b>' + b.blocks.map(block).join('') + '</div>';
      case 'ek': return '<div class="box ek"><b>Ek bilgi · notta yok</b>' + fmt(b.text) + '</div>';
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
      var n = readCount(s), tot = s.topics.length, pct = Math.round(n / tot * 100);
      return '<a class="card" href="#' + s.id + '">' +
        '<span class="num">' + s.no + '</span>' +
        '<h2>' + fmt(s.title) + '</h2>' +
        '<p class="auth">' + fmt(s.author) + '</p>' +
        '<p class="desc">' + fmt(s.desc) + '</p>' +
        '<div class="meta"><span>' + tot + ' başlık</span><span>' + n + '/' + tot + ' okundu</span></div>' +
        '<div class="bar"><i style="width:' + pct + '%"></i></div>' +
        '</a>';
    }).join('');
    app.innerHTML =
      '<section class="hero"><h1>' + fmt(g) + '</h1></section>' +
      '<h2 class="sec-h">Dersler</h2><section class="cards">' + cards + '</section>' +
      (window.AlmancaKitap ? '<h2 class="sec-h">Almanca</h2><section class="cards two">' +
        '<a class="card de" href="#almanca"><span class="num">DE</span><h2>Almanca Kitap Özeti</h2><p class="auth">Dreyer / Schmitt · Grammatik aktuell</p>' +
        '<p class="desc">Kitabın tüm konuları sırasıyla Türkçe özet, mini notlar ve cevap anahtarlı alıştırmalarla.</p>' +
        '<div class="meta"><span>' + window.AlmancaKitap.count() + ' bölüm</span><span>Teil I–V</span></div></a>' +
        '<a class="card de" href="#sozluk"><span class="num">Wö</span><h2>Almanca Sözlük</h2><p class="auth">Goethe Wortliste · A1, A2, B1</p>' +
        '<p class="desc">Listelerdeki tüm kelimeler flashcard olarak; arka yüzde Türkçe anlamı.</p>' +
        '<div class="meta"><span>' + (window.Sozluk ? window.Sozluk.size : 0) + ' kelime</span><span>Biliyorum / tekrar</span></div></a>' +
        '</section>' : '') +
      (window.SudisQuiz ? window.SudisQuiz.homeSection() : '');
  }

  /* ---------- ders sayfası ---------- */
  function subject(s, focus) {
    document.title = s.title + ' · ' + SITE_T.split(' · ')[0];
    var toc = s.topics.map(function (t, i) {
      return '<a href="#' + s.id + '/' + t.id + '" data-t="' + t.id + '" class="' + (isRead(s.id, t.id) ? 'done' : '') + '">' +
        '<span class="i">' + topicNo(t, i) + '</span>' + fmt(t.title) + '</a>';
    }).join('');
    var traps = (s.traps || []).map(function (x) {
      return '<li><a href="#' + s.id + '/' + x.topic + '">' + fmt(x.t) + '</a></li>';
    }).join('');
    var body = s.topics.map(function (t, i) {
      var r = isRead(s.id, t.id);
      return '<article class="topic" id="t-' + t.id + '">' +
        (t.tag ? '<p class="ytag">' + fmt(t.tag) + '</p>' : '') +
        '<h2><span class="i">' + topicNo(t, i) + '</span>' + fmt(t.title) + '</h2>' +
        t.blocks.map(block).join('') +
        '<button class="read' + (r ? ' on' : '') + '" data-t="' + t.id + '" type="button">' + (r ? '✓ Okundu' : 'Okudum olarak işaretle') + '</button>' +
        '</article>';
    }).join('');
    var idx = SUBJ.indexOf(s);
    var prev = SUBJ[idx - 1], next = SUBJ[idx + 1];

    app.innerHTML =
      '<div class="crumb"><a href="#">← Ana sayfa</a></div>' +
      '<header class="shead"><span class="num">' + s.no + '</span><div><h1>' + fmt(s.title) + '</h1>' +
      '<p class="auth">' + fmt(s.author) + ' · <span class="src">' + fmt(s.src) + '</span></p></div></header>' +
      '<div class="layout">' +
        '<nav class="toc" aria-label="Başlıklar"><div class="toc-in"><p class="toc-h">Başlıklar</p>' + toc + '</div></nav>' +
        '<div class="content">' +
          (traps ? '<section class="traps"><h2>Akılda tut</h2><ul>' + traps + '</ul></section>' : '') +
          body +
          ((window.PRACTICE || {})[s.id] ? '<a class="card tcard inline" href="#test/a-' + s.id + '"><h2>Bu konunun alıştırmasını çöz →</h2><p class="desc">' + window.PRACTICE[s.id].length + ' klasik soru, anında puan ve örnek cevap.</p></a>' : '') +
          '<div class="pn">' +
            (prev ? '<a href="#' + prev.id + '">← ' + fmt(prev.title) + '</a>' : '<span></span>') +
            (next ? '<a href="#' + next.id + '">' + fmt(next.title) + ' →</a>' : '<a href="#">Ana sayfa →</a>') +
          '</div>' +
        '</div>' +
      '</div>';

    app.querySelectorAll('button.read').forEach(function (b) {
      b.addEventListener('click', function () {
        var tid = b.dataset.t, v = !isRead(s.id, tid);
        setRead(s.id, tid, v);
        b.classList.toggle('on', v);
        b.textContent = v ? '✓ Okundu' : 'Okudum olarak işaretle';
        var l = app.querySelector('.toc a[data-t="' + tid + '"]');
        if (l) l.classList.toggle('done', v);
      });
    });

    spy();
    if (focus) {
      var el = document.getElementById('t-' + focus);
      if (el) { el.scrollIntoView(); return; }
    }
    window.scrollTo(0, 0);
  }

  /* aktif başlığı içindekilerde vurgula */
  var obs = null;
  function spy() {
    if (obs) obs.disconnect();
    if (!('IntersectionObserver' in window)) return;
    obs = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting) return;
        var id = e.target.id.slice(2);
        app.querySelectorAll('.toc a').forEach(function (a) {
          var on = a.dataset.t === id;
          a.classList.toggle('cur', on);
          if (on && window.innerWidth < 900) a.scrollIntoView({ block: 'nearest', inline: 'center' });
        });
      });
    }, { rootMargin: '-20% 0px -70% 0px' });
    app.querySelectorAll('.topic').forEach(function (t) { obs.observe(t); });
  }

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
    try { localStorage.setItem('sudis-tema', nx); } catch (e) {}
    icon();
  });
  icon();

  route();
})();
