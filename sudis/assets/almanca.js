/* Almanca Kitap Özeti: veri yardımcıları (K) + görüntüleyici.
   Yönlendirme: #almanca · #almanca/<bölüm-id> */
(function () {
  'use strict';
  var PARTS = [];
  window.K = {
    part: function (id, title, desc, secs) { PARTS.push({ id: id, title: title, desc: desc, secs: secs }); },
    sec: function (id, no, title, page, blocks) { return { id: id, no: no, title: title, page: page, blocks: blocks }; },
    p: function (t) { return { t: 'p', text: t }; },
    ul: function (a) { return { t: 'ul', items: a }; },
    tb: function (h, r) { return { t: 'table', head: h, rows: r }; },
    ex: function (r) { return { t: 'ex', rows: r }; },
    note: function (t) { return { t: 'note', text: t }; },
    trap: function (t) { return { t: 'trap', text: t }; },
    ue: function (instr, items) { return { t: 'ue', instr: instr, items: items }; }
  };

  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  function fmt(s) {
    return esc(s)
      .replace(/`([^`]+)`/g, '<code>$1</code>')
      .replace(/~~([^~]+)~~/g, '<s>$1</s>')
      .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
      .replace(/\*([^*\n]+?)\*/g, '<em>$1</em>');
  }
  var ueN = 0;
  function block(b) {
    switch (b.t) {
      case 'p': return '<p>' + fmt(b.text) + '</p>';
      case 'ul': return '<ul>' + b.items.map(function (i) { return '<li>' + fmt(i) + '</li>'; }).join('') + '</ul>';
      case 'table':
        return '<div class="tbl-wrap"><table><thead><tr>' + b.head.map(function (h) { return '<th>' + fmt(h) + '</th>'; }).join('') +
          '</tr></thead><tbody>' + b.rows.map(function (r) {
            return '<tr>' + r.map(function (c, i) { return '<td data-l="' + esc(b.head[i] || '') + '">' + fmt(c) + '</td>'; }).join('') + '</tr>';
          }).join('') + '</tbody></table></div>';
      case 'ex':
        return '<dl class="ex">' + b.rows.map(function (r) { return '<div><dt>' + fmt(r[0]) + '</dt><dd>' + fmt(r[1]) + '</dd></div>'; }).join('') + '</dl>';
      case 'note': return '<div class="callout tip"><strong class="label">Mini not</strong>' + fmt(b.text) + '</div>';
      case 'trap': return '<div class="callout trap"><strong class="label">Dikkat</strong>' + fmt(b.text) + '</div>';
      case 'ue':
        ueN++;
        return '<section class="ue"><div class="ue-h"><span class="badge exam">Alıştırma</span><p>' + fmt(b.instr) + '</p>' +
          '<button type="button" class="btn ghost small ue-all">Tüm cevapları göster</button></div><ol>' +
          b.items.map(function (it) {
            return '<li><span class="ue-q">' + fmt(it[0]) + '</span><button type="button" class="btn ghost small ans" aria-expanded="false">Cevap</button>' +
              '<span class="a">' + fmt(it[1]) + '</span></li>';
          }).join('') + '</ol></section>';
      default: return '';
    }
  }

  var built = null;
  function build() {
    if (built) return built;
    var toc = '', body = '';
    PARTS.forEach(function (p) {
      toc += '<p class="toc-title">' + esc(p.title) + '</p>' + p.secs.map(function (s) {
        return '<a href="#almanca/' + s.id + '" data-t="' + s.id + '"><span class="num">' + esc(s.no) + '</span><span>' + fmt(s.title) + '</span></a>';
      }).join('');
      body += '<div class="partsep" id="p-' + p.id + '"><span>' + esc(p.title) + '</span><h2>' + fmt(p.desc) + '</h2></div>' +
        p.secs.map(function (s) {
          return '<section class="card topic" id="t-' + s.id + '"><div class="topic-head"><span class="n">' + esc(s.no) + '</span><h2>' + fmt(s.title) +
            '</h2><span class="spacer"></span><span class="badge">s. ' + s.page + '</span></div>' + s.blocks.map(block).join('') + '</section>';
        }).join('');
    });
    var n = PARTS.reduce(function (a, p) { return a + p.secs.length; }, 0);
    built = { toc: toc, body: body, n: n };
    return built;
  }

  function render(app, focus) {
    document.title = 'Almanca Kitap Özeti · Sudis';
    if (app.dataset.subj === 'almanca' && focus) {
      var el0 = document.getElementById('t-' + focus);
      if (el0) { el0.scrollIntoView({ behavior: 'smooth' }); return; }
    }
    var b = build();
    app.dataset.subj = 'almanca';
    app.innerHTML =
      '<div class="review"><nav class="toc" aria-label="Bölümler">' + b.toc + '</nav>' +
      '<div class="review-main"><nav class="chips" aria-label="Bölümler">' + b.toc.replace(/<p class="toc-title">.*?<\/p>/g, '') + '</nav>' +
        '<section class="kapak" id="t-format"><h1>Almanca Kitap Özeti</h1><p class="lead">Dreyer / Schmitt · Lehr- und Übungsbuch der deutschen Grammatik – aktuell. Konular kitabın sırasını izler, her başlığın yanında kitaptaki sayfa numarası var. ' +
        'Bölüm sonlarındaki alıştırmaları önce kendin çöz, sonra <b>Cevap</b> düğmesiyle kontrol et.</p></section>' +
        b.body +
        '<div class="sayfalar"><a class="btn ghost" href="#">← Ana sayfa</a><a class="btn" href="#sozluk">Almanca Sözlük →</a></div>' +
      '</div></div>';

    app.querySelectorAll('.ue').forEach(function (u) {
      var all = u.querySelector('.ue-all');
      function sync() {
        var open = u.querySelectorAll('li.open').length, tot = u.querySelectorAll('li').length;
        all.textContent = open === tot ? 'Cevapları gizle' : 'Tüm cevapları göster';
      }
      u.querySelectorAll('.ans').forEach(function (btn) {
        btn.addEventListener('click', function () {
          var li = btn.parentNode, v = !li.classList.contains('open');
          li.classList.toggle('open', v); btn.setAttribute('aria-expanded', v); btn.textContent = v ? 'Gizle' : 'Cevap';
          sync();
        });
      });
      all.addEventListener('click', function () {
        var lis = u.querySelectorAll('li'), v = u.querySelectorAll('li.open').length !== lis.length;
        lis.forEach(function (li) {
          li.classList.toggle('open', v);
          var btn = li.querySelector('.ans'); btn.setAttribute('aria-expanded', v); btn.textContent = v ? 'Gizle' : 'Cevap';
        });
        sync();
      });
    });

    window.SudisSpy();
    if (focus) {
      var el = document.getElementById('t-' + focus);
      if (el) { el.scrollIntoView(); return; }
    }
    window.scrollTo(0, 0);
  }

  window.AlmancaKitap = { render: render, parts: PARTS, count: function () { return build().n; } };
})();
