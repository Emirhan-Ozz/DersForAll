/* Sayfalar arası geçiş: ana sayfadaki kart, açılan dersin kapağına dönüşür; geri dönünce kapak karta iner.
   <head> içinde, tema.css'ten hemen sonra yüklenir (ilk çizimden önce hazır olmalı). Animasyonlar tema.css'te.
   Desteklemeyen tarayıcıda sayfa normal açılır. */
(function () {
  'use strict';
  var kok; try { kok = new URL('./', document.currentScript.src).pathname; } catch (e) { return; }
  var tik = null, isimli = [];

  /* '' = ana sayfa, 'sudis/final/' = alt site, null = bu sitenin dışı */
  function ders(u) {
    var p; try { p = new URL(u, location.href); } catch (e) { return null; }
    if (p.origin !== location.origin || p.pathname.indexOf(kok) !== 0) return null;
    return p.pathname.slice(kok.length).replace(/index\.html$/, '');
  }
  function ekranda(el) {
    if (!el) return false;
    var r = el.getBoundingClientRect();
    return r.width > 0 && r.bottom > 40 && r.top < innerHeight - 40;
  }
  /* bu belgede "karşı" dersle eşleşecek parça */
  function parca(karsi) {
    if (ders(location.href) !== '') { var k = document.querySelector('.kapak, #t-format'); return ekranda(k) ? k : null; }
    var kart = null, uz = 0;
    [].forEach.call(document.querySelectorAll('.ready a.card'), function (k) { var h = k.getAttribute('href'); if (karsi.indexOf(h) === 0 && h.length > uz) { kart = k; uz = h.length; } });
    var a = [tik, kart, kart && document.querySelector('.cd-hero[data-ders="' + kart.dataset.ders + '"]')];
    for (var i = 0; i < a.length; i++) if (ekranda(a[i])) return a[i];
    return null;
  }
  function adla(el) { if (el) { el.style.viewTransitionName = 'kapak'; isimli.push(el); } }
  function temizle() { isimli.forEach(function (e) { e.style.viewTransitionName = ''; }); isimli = []; tik = null; }

  addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href]'); if (!a) return;
    tik = a.closest('a.card') || a.closest('.cd-hero');
  }, true);

  addEventListener('pageswap', function (e) {
    if (!e.viewTransition || !e.activation || !e.activation.entry) return;
    var h = ders(e.activation.entry.url), ben = ders(location.href);
    if (h !== null && (h === '') !== (ben === '')) adla(parca(h));
  });
  addEventListener('pagereveal', function (e) {
    temizle();
    if (!e.viewTransition) return;
    try {
      var a = navigation.activation, h = a && a.from && ders(a.from.url), ben = ders(location.href);
      if (h == null) return;
      e.viewTransition.types.add(ben === '' && h !== '' ? 'geri' : 'ileri');
      if ((h === '') !== (ben === '')) adla(parca(h));
      e.viewTransition.ready.catch(function () { /* atlandı, sayfa yine açılır */ });
      e.viewTransition.finished.then(temizle, temizle);
    } catch (_) { /* geçiş süs, hata sayfayı etkilemesin */ }
  });
  addEventListener('pageshow', function (e) { if (e.persisted) temizle(); });
})();
