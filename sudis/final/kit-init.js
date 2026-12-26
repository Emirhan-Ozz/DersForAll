(function () {
  var B = StudyKit.blocks;
  function flat(bs) {
    return bs.map(function (b) { return b.blocks ? (b.q ? b.q + ' ' : '') + flat(b.blocks) : B([b]); }).join(' ');
  }
  StudyKit.init({
    index: function () {
      var out = [];
      (window.SUBJECTS || []).forEach(function (s) {
        out.push({ k: 'Ders', t: s.title, s: s.desc, h: '#' + s.id, w: -3 });
        s.topics.forEach(function (t) { out.push({ k: t.tag || 'Konu', t: t.title, s: flat(t.blocks), h: '#' + s.id + '/' + t.id, w: -2 }); });
        (s.traps || []).forEach(function (x) { out.push({ k: 'Akılda tut', t: x.t, s: s.title, h: '#' + s.id + '/' + x.topic, w: -1 }); });
      });
      return out;
    }
  });
})();
