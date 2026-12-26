/* Mustafa'nın dört sayfasının ortak parçaları (sofl1115, sofl1115/python, sofl2, sofl2/python).
   Belge.kapak(baslik, aciklama, ek)  → sayfa kapağı
   Belge.sayfa(html, secenek)         → düz rehber/not html'ini kapak + içindekiler + konu kartlarına çevirir
   Belge.py(kod)                      → Python kodunu renklendirir (kaçışlı html döner)
   Belge.kod(kod, cikti)              → kod kutusu */
(function () {
  'use strict';
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var SOZ = /^(?:and|as|break|class|continue|def|del|elif|else|except|finally|for|from|global|if|import|in|is|lambda|not|or|pass|raise|return|try|while|with|True|False|None)$/;
  function py(kod) {
    return String(kod).replace(/(#[^\n]*)|("""[\s\S]*?"""|'''[\s\S]*?'''|"(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*')|\b(\d+(?:\.\d+)?)\b|([A-Za-z_ÇĞİÖŞÜçğıöşü][\wÇĞİÖŞÜçğıöşü]*)(?=(\s*\()?)|[&<>]/g, function (m, c, s, n, w, p) {
      if (c) return '<span class="c">' + esc(c) + '</span>';
      if (s) return '<span class="s">' + esc(s) + '</span>';
      if (n) return '<span class="n">' + n + '</span>';
      if (w) return SOZ.test(w) ? '<span class="k">' + w + '</span>' : p ? '<span class="f">' + w + '</span>' : w;
      return esc(m);
    });
  }
  function kod(k, cikti) { return '<div class="codeblock"><pre class="code">' + py(k) + '</pre>' + (cikti ? '<div class="out"><span class="lbl">Çıktı</span>' + esc(cikti) + '</div>' : '') + '</div>'; }
  function kapak(baslik, aciklama, ek) { return '<section class="kapak"><h1>' + baslik + '</h1><p class="lead">' + (aciklama || '') + '</p>' + (ek || '') + '</section>'; }

  /* eski işaretlemeyi ortak bileşenlere çevir */
  function duzelt(d, dil) {
    var her = function (s, f) { Array.prototype.slice.call(d.querySelectorAll(s)).forEach(f); };
    her('.outlbl', function (e) {
      var o = e.nextElementSibling, k = e.previousElementSibling, yeni = document.createElement('div');
      if (!o || !o.matches('pre.out')) return;
      yeni.className = 'out'; yeni.innerHTML = '<span class="lbl">' + e.innerHTML + '</span>' + o.innerHTML;
      if (k && k.matches('pre.code')) { var kutu = document.createElement('div'); kutu.className = 'codeblock'; k.replaceWith(kutu); kutu.appendChild(k); kutu.appendChild(yeni); }
      else { e.before(yeni); yeni.classList.add('tek'); }
      o.remove(); e.remove();
    });
    her('pre.code', function (p) {
      if (!p.parentNode.classList.contains('codeblock')) { var kutu = document.createElement('div'); kutu.className = 'codeblock'; p.replaceWith(kutu); kutu.appendChild(p); }
      if (dil === 'py') p.innerHTML = py(p.textContent);
    });
    her('table', function (t) { if (!t.parentNode.classList.contains('tbl-wrap')) { var w = document.createElement('div'); w.className = 'tbl-wrap'; t.replaceWith(w); w.appendChild(t); } });
    her('.box', function (b) { var tuzak = b.classList.contains('trap'); b.className = 'callout ' + (tuzak ? 'trap' : 'tip'); var ilk = b.firstElementChild; if (ilk && ilk.tagName === 'B' && b.firstChild === ilk) ilk.className = 'label'; });
    her('.ruleset', function (b) { b.className = 'callout note'; });
    /* kalın sözcükler "Kendini sına"da kapanır */
    her('p b, li b', function (b) { if (b.classList.contains('label') || b.closest('.callout') || !b.closest('p, li')) return; var s = document.createElement('strong'); s.innerHTML = b.innerHTML; b.replaceWith(s); });
  }
  /* secenek: { liste: [{ad, href, acik}], listeAdi, ek, alt, dil, no } */
  function sayfa(html, o) {
    o = o || {};
    var d = document.createElement('div'); d.innerHTML = html; duzelt(d, o.dil);
    var h1 = d.querySelector('h1'), lead = d.querySelector('.lead'), baslik = o.baslik || (h1 ? h1.innerHTML : ''), acik = o.aciklama || (lead ? lead.innerHTML : '');
    if (h1) h1.remove(); if (lead) lead.remove();
    var bolum = [], simdi = null;
    Array.prototype.slice.call(d.childNodes).forEach(function (n) {
      if (n.nodeType === 1 && n.tagName === 'H2') { simdi = { t: n.innerHTML, k: [] }; bolum.push(simdi); return; }
      if (!simdi) { if (n.nodeType === 3 && !n.nodeValue.trim()) return; simdi = { t: '', k: [] }; bolum.push(simdi); }
      simdi.k.push(n);
    });
    var numarali = bolum.length && /^\d+\.\s/.test(bolum[0].t), sira = 0;
    var ana = bolum.map(function (b, i) {
      var g = document.createElement('div'); b.k.forEach(function (n) { g.appendChild(n); });
      var m = /^(\d+)\.\s+(.*)$/.exec(b.t); b.no = m ? m[1] : numarali ? '' : (b.t ? ++sira : ''); b.ad = m ? m[2] : b.t; b.id = 'b-' + i;
      return '<section class="card topic" id="' + b.id + '">' + (b.t ? '<div class="topic-head">' + (b.no ? '<span class="n">' + b.no + '</span>' : '') + '<h2>' + b.ad + '</h2></div>' : '') + g.innerHTML + '</section>';
    }).join('');
    var ic = bolum.filter(function (b) { return b.t; }).map(function (b) { return '<a href="#" data-bolum="' + b.id + '"><span class="num">' + (b.no || '·') + '</span><span>' + b.ad + '</span></a>'; }).join('');
    var toc, serit;
    if (o.liste) {
      toc = '<p class="toc-title">' + o.listeAdi + '</p>' + o.liste.map(function (x, i) { return '<a href="' + x.href + '"' + (x.acik ? ' class="active" aria-current="page"' : '') + '><span class="num">' + (i + 1) + '</span><span>' + x.ad + '</span></a>' + (x.acik ? '<div class="toc-alt">' + ic + '</div>' : ''); }).join('');
      serit = o.liste.map(function (x) { return '<a href="' + x.href + '"' + (x.acik ? ' class="active"' : '') + '>' + x.ad + '</a>'; }).join('');
    } else { toc = '<p class="toc-title">İçindekiler</p>' + ic; serit = ic.replace(/<span class="num">[^<]*<\/span>/g, ''); }
    return '<div class="review"><nav class="toc" aria-label="İçindekiler">' + toc + '</nav><div class="review-main"><nav class="chips" aria-label="Bölümler">' + serit + '</nav>' +
      '<section class="kapak" id="t-giris"><h1>' + baslik + '</h1><p class="lead">' + acik + '</p>' + (o.ek || '') + '</section>' + ana + (o.alt || '') + '</div></div>';
  }
  /* sayfa() çıktısı #app'e konduktan sonra: bölüm bağlantıları ve okunan bölümün işareti */
  function bagla(app) {
    var az = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches, alt = !!app.querySelector('.toc-alt'), sinif = alt ? 'simdi' : 'active';
    var bag = Array.prototype.slice.call(app.querySelectorAll('[data-bolum]')), kilit = 0;
    function isaret(id) { bag.forEach(function (a) { var y = a.dataset.bolum === id; if (a.classList.contains(sinif) === y) return; a.classList.toggle(sinif, y); var k = a.closest('.chips'); if (y && k && k.scrollWidth > k.clientWidth) k.scrollTo({ left: a.offsetLeft - 40, behavior: az ? 'auto' : 'smooth' }); }); }
    bag.forEach(function (a) { a.addEventListener('click', function (e) { e.preventDefault(); var s = document.getElementById(a.dataset.bolum); kilit = Date.now() + 800; isaret(a.dataset.bolum); s.scrollIntoView({ behavior: az ? 'auto' : 'smooth', block: 'start' }); }); });
    var ack = app.querySelector('.chips a.active'); if (ack && alt) ack.parentNode.scrollLeft = ack.offsetLeft - 40;
    if (bag.length) isaret(bag[0].dataset.bolum);
    if (!window.IntersectionObserver) return;
    var g = new IntersectionObserver(function (es) { if (Date.now() < kilit) return; es.forEach(function (e) { if (e.isIntersecting) isaret(e.target.id); }); }, { rootMargin: '-22% 0px -70% 0px' });
    app.querySelectorAll('.review-main > .topic').forEach(function (s) { g.observe(s); });
  }
  window.Belge = { kapak: kapak, sayfa: sayfa, bagla: bagla, py: py, kod: kod };
})();
