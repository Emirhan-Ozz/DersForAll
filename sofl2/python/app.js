(function () {
  'use strict';
  const PY = window.PY, app = document.getElementById('app');
  const store = {
    get(k, d) { try { const v = localStorage.getItem('mbp2-' + k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem('mbp2-' + k, JSON.stringify(v)); } catch (e) {} }
  };
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const norm = s => String(s).toLowerCase().replace(/ı/g, 'i').replace(/i̇/g, 'i').replace(/ç/g, 'c').replace(/ş/g, 's')
    .replace(/ğ/g, 'g').replace(/ü/g, 'u').replace(/ö/g, 'o').replace(/\s+/g, '');
  const fmt = n => (Math.round(n * 10) / 10).toString().replace('.', ',');
  const LET = 'ABCD';
  const TYPE = { mc: 'Test', fill: 'Boşluk doldurma', code: 'Kod yazma', flow: 'Akış diyagramı' };

  // ---------- Python çalıştırıcı (Web Worker + Pyodide) ----------
  const runner = {
    w: null, ready: null, seq: 0, wait: {},
    start() {
      if (this.ready) return this.ready;
      this.w = new Worker('../../sofl1115/python/pyworker.js');
      this.ready = new Promise((ok, no) => {
        this.w.onmessage = e => {
          const d = e.data;
          if (d.loaded) ok();
          else if (d.failed) no(d.failed);
          else if (d.id !== undefined && this.wait[d.id]) { this.wait[d.id](d); delete this.wait[d.id]; }
        };
        this.w.onerror = () => no('Python yüklenemedi');
      });
      return this.ready;
    },
    async run(code, inputs) {
      await this.start();
      const id = ++this.seq;
      return new Promise(ok => {
        const t = setTimeout(() => { // sonsuz döngü: worker'ı öldür, yenisini kur
          delete this.wait[id]; this.w.terminate(); this.ready = null;
          ok({ out: '', err: 'Zaman aşımı (3 sn): büyük ihtimalle sonsuz döngü. while içinde sayacı değiştirmeyi unuttun mu?' });
        }, 3000);
        this.wait[id] = d => { clearTimeout(t); ok(d); };
        this.w.postMessage({ id, code, inputs });
      });
    }
  };
  const lines = s => s.replace(/\r/g, '').split('\n').map(l => l.replace(/\s+$/, '')).join('\n').replace(/\n+$/, '').split('\n');
  function compare(out, exp) {
    const a = lines(out), b = lines(exp);
    if (a.join('\n') === b.join('\n')) return 'ok';
    if (a.length === b.length && b.every((l, i) => a[i].includes(l))) return 'loose';
    return 'no';
  }

  // ---------- yönlendirme ----------
  function route() {
    const page = location.hash.replace(/^#\/?/, '');
    const [p0, p1] = page.split('/');
    document.querySelectorAll('[data-nav]').forEach(a => a.classList.toggle('on', a.dataset.nav === (p0 === 'ozet' || p0 === 'notlar' ? p0 : 'home')));
    const ex = PY.exams.find(e => e.id === page);
    if (p0 === 'yanlislar') { const wx = wrongExam(); if (wx.q.length) renderExam(wx); else app.innerHTML = '<div class="test-head"><a href="#/" class="back">← Çalışmalar</a><h1>Yanlışlarım</h1></div><section class="card" style="max-width:860px;margin:0 auto">Şu an yanlış listen boş. Çalışmaları çözdükçe yanlış yaptığın sorular burada birikir.</section>'; }
    else if (p0 === 'ozet') { app.innerHTML = Belge.sayfa(window.PYGUIDE || '', { dil: 'py' }); Belge.bagla(app); }
    else if (p0 === 'notlar') renderNotes(p1);
    else if (ex) renderExam(ex);
    else renderHome();
    window.scrollTo(0, 0);
  }
  window.addEventListener('hashchange', route);

  // ---------- Yanlışlarım ----------
  function getWrong() { return store.get('yanlis', {}); }
  function logWrong(id, ok) {
    const w = getWrong();
    if (ok) { if (!(id in w)) return; delete w[id]; } else w[id] = Date.now();
    store.set('yanlis', w);
  }
  function wrongExam() {
    const w = getWrong(), q = [];
    PY.exams.forEach(e => e.q.forEach((x, i) => { const id = e.id + ':' + i; if (id in w) q.push(Object.assign({}, x, { _wid: id })); }));
    return { id: 'yanlislar', title: 'Yanlışlarım', desc: 'Yanlış yaptığın sorular. Doğru cevapladığında listeden düşer.', q };
  }

  function renderHome() {
    const nW = Object.keys(getWrong()).length;
    app.innerHTML = Belge.kapak('MBP1104 Python final çalışma', `Hocanın 10 PDF'inden karışık egzersizler: ${PY.exams.filter(e => !e.points).length} konu çalışması ve ${PY.exams.filter(e => e.points).length} final provası, toplam ${PY.exams.reduce((n, e) => n + e.q.length, 0)} soru. Her çalışmada test, boşluk doldurma ve kod yazma bir arada; provalarda akış diyagramı da var.`) + `
      <div class="callout low">${esc(PY.note)}</div>
      <div class="group-title">Çalışmalar</div><div class="test-grid">${PY.exams.map(e => {
        const best = store.get('best-' + e.id, null);
        return `<a class="test-card${e.points || e.featured ? ' featured' : ''}" href="#/${e.id}"><div class="t">${esc(e.title)}</div><div class="d">${esc(e.desc)}</div>
          <div class="meta"><span class="badge exam">${e.q.length} soru</span>${best !== null ? `<span class="badge best">En iyi: ${fmt(best)} / ${e.q.reduce((n, q) => n + (e.points || PY.points)[q.t], 0)}</span>` : ''}</div></a>`;
      }).join('')}<a class="test-card" href="#/yanlislar"><div class="t">Yanlışlarım</div><div class="d">${nW ? `${nW} soru bekliyor. Doğru cevapladıkça listeden düşer.` : 'Çalışmalarda yanlış yaptığın sorular burada birikir.'}</div></a></div>
      <div class="group-title">Nasıl çalışılır?</div><section class="card"><ul class="basamak">
        <li>Önce <a href="#/notlar">ders notlarını</a> (hocanın 10 PDF'i, örnek ve lab çözümleriyle) ya da tek sayfalık <a href="#/ozet">hızlı özeti</a> oku.</li>
        <li><b>Kod yazma</b> sorularında kodunu yaz, "Çalıştır ve kontrol et"e bas: kodun tarayıcıda gerçek Python ile çalıştırılır ve test girdileriyle denenir. İlk çalıştırmada Python birkaç saniyede yüklenir.</li>
        <li><b>Akış diyagramı</b> sorusunda önce kâğıda tamamını çizmeyi dene, sonra (1)(2)(3) kutularını doldur. Bitirince tam diyagram gösterilir.</li>
        <li><b>Pratik</b> modunda her soru cevaplandığı anda kontrol edilir; <b>Sınav</b> modunda sonda "Bitir ve puanla".</li>
        <li><b>Tek tek</b> düğmesi soruları birer birer gösterir; test sorularını klavyeden <code>A</code>–<code>D</code> ile cevapla, ok tuşlarıyla gez.</li>
      </ul></section>`;
  }

  // ---------- sınav ----------
  function renderExam(ex) {
    const P = ex.points || PY.points;
    const st = { done: false, instant: store.get('instant', false), res: {} }; // res[i] = puan oranı 0..1 (kontrol edildiyse)
    let html = `<div class="test-head"><a href="#/" class="back">← Çalışmalar</a><h1>${esc(ex.title)}</h1><p class="lead">${esc(ex.desc)}</p>
      <div class="info"><div class="seg"><button type="button" data-mod="1">Pratik</button><button type="button" data-mod="">Sınav</button></div><span id="modacik"></span></div></div>
      <div id="result"></div>`;
    ex.q.forEach((q, i) => {
      html += `<div class="q" id="pq${i}"><div class="q-top"><span class="qn">${i + 1}.</span><span class="badge exam">${TYPE[q.t]}</span><span class="badge">${P[q.t]} puan</span></div>
        <div class="q-text">${md(q.q)}</div>${body(q, i)}<div class="fb exp" hidden></div></div>`;
    });
    html += `<div class="progress" id="prog"><span><span class="done" id="cnt"></span> cevaplandı</span><span class="grow"></span>
      <button type="button" class="btn ghost" id="reset">Baştan</button><button type="button" class="btn" id="finish">Bitir ve puanla</button></div>`;
    app.innerHTML = html;

    // olaylar
    ex.q.forEach((q, i) => {
      const el = document.getElementById('pq' + i);
      if (q.t === 'mc') el.querySelectorAll('.opt').forEach(b => b.addEventListener('click', () => {
        if (st.done || (st.instant && st.res[i] !== undefined)) return;
        el.querySelectorAll('.opt').forEach(x => x.classList.toggle('sel', x === b));
        el.dataset.ans = b.dataset.i;
        if (st.instant) grade(i); else { el.dataset.touched = 1; count(); }
      }));
      if (q.t === 'fill' || q.t === 'flow') {
        el.querySelectorAll('input.blank').forEach(inp => {
          inp.addEventListener('input', () => { el.dataset.touched = 1; count(); });
          inp.addEventListener('keydown', e => { if (e.key === 'Enter' && st.instant) grade(i); });
        });
        const chk = el.querySelector('.chk');
        if (chk) chk.addEventListener('click', () => grade(i));
      }
      if (q.t === 'code') {
        const ta = el.querySelector('textarea');
        ta.value = store.get(`code-${q._wid ? q._wid.replace(":", "-") : ex.id + "-" + i}`, '');
        ta.addEventListener('keydown', e => {
          if (e.key === 'Tab') { e.preventDefault(); const s = ta.selectionStart; ta.setRangeText('    ', s, ta.selectionEnd, 'end'); }
        });
        ta.addEventListener('input', () => { store.set(`code-${q._wid ? q._wid.replace(":", "-") : ex.id + "-" + i}`, ta.value); el.dataset.touched = 1; count(); });
        el.querySelector('.run').addEventListener('click', () => grade(i));
        el.querySelector('.showsol').addEventListener('click', () => { el.querySelector('.sol').hidden = false; });
      }
    });
    app.querySelectorAll('[data-mod]').forEach(b => b.addEventListener('click', () => {
      if (st.done) return;
      st.instant = !!b.dataset.mod; store.set('instant', st.instant); syncChk();
    }));
    document.getElementById('finish').addEventListener('click', finish);
    document.getElementById('reset').addEventListener('click', () => { renderExam(ex); window.scrollTo(0, 0); });
    syncChk(); count();

    function syncChk() {
      app.classList.toggle('sinav', !st.instant);
      app.querySelectorAll('.chk').forEach(b => { b.parentNode.hidden = !st.instant; });
      app.querySelectorAll('[data-mod]').forEach(b => b.classList.toggle('on', !!b.dataset.mod === st.instant));
      document.getElementById('modacik').textContent = st.instant ? 'her cevap hemen kontrol edilir' : 'cevaplar sonda puanlanır';
    }
    function count() {
      const n = ex.q.filter((q, i) => document.getElementById('pq' + i).dataset.touched || st.res[i] !== undefined).length;
      document.getElementById('cnt').textContent = `${n} / ${ex.q.length}`;
    }

    async function grade(i) {
      const q = ex.q[i], el = document.getElementById('pq' + i), fb = el.querySelector('.fb');
      let ratio = 0, msg = '';
      if (q.t === 'mc') {
        const a = el.dataset.ans === undefined ? -1 : +el.dataset.ans;
        ratio = a === q.a ? 1 : 0;
        el.querySelectorAll('.opt').forEach(b => {
          const k = +b.dataset.i; b.disabled = true;
          if (k === q.a) b.classList.add('right'); else if (k === a) b.classList.add('wrong');
        });
        msg = ratio ? '' : `${a < 0 ? 'Boş bıraktın.' : 'Yanlış.'} Doğru cevap: <b>${LET[q.a]}</b>.`;
      } else if (q.t === 'fill') {
        const inp = el.querySelector('input.blank'), v = norm(inp.value);
        ratio = q.ans.some(a => norm(a) === v) ? 1 : 0;
        inp.classList.add(ratio ? 'ok' : 'bad'); inp.disabled = true;
        msg = ratio ? '' : `${v ? 'Yanlış.' : 'Boş bıraktın.'} Doğru cevap: <code>${esc(q.ans[0])}</code>${q.ans.length > 1 ? ` (ya da ${q.ans.slice(1).map(a => `<code>${esc(a)}</code>`).join(', ')})` : ''}.`;
      } else if (q.t === 'flow') {
        let ok = 0;
        el.querySelectorAll('input.blank').forEach((inp, k) => {
          const good = q.blanks[k].includes(norm(inp.value));
          if (good) ok++;
          inp.classList.add(good ? 'ok' : 'bad'); inp.disabled = true;
        });
        ratio = ok / q.blanks.length;
        el.querySelector('.full').hidden = false;
        msg = `${ok} / ${q.blanks.length} kutu doğru. Tam diyagram aşağıda.`;
      } else if (q.t === 'code') {
        const code = el.querySelector('textarea').value;
        const box = el.querySelector('.tests');
        if (!code.trim()) { ratio = 0; msg = 'Kod yazmadın.'; box.innerHTML = ''; }
        else {
          box.innerHTML = '<p class="hint">Python yükleniyor ve kodun çalıştırılıyor…</p>';
          try {
            const rows = []; let pass = 0;
            for (const t of q.tests) {
              const r = await runner.run(code, t.inp);
              const c = r.err ? 'no' : compare(r.out, t.out);
              if (c !== 'no') pass++;
              rows.push(`<tr class="${c === 'no' ? 'bad' : 'good'}"><td>${t.inp.length ? esc(t.inp.join(', ')) : '—'}</td>
                <td><pre>${esc(t.out)}</pre></td><td><pre>${esc(r.err ? r.out + (r.out ? '\n' : '') + '⚠ ' + r.err : r.out)}</pre></td>
                <td>${c === 'ok' ? '✓' : c === 'loose' ? '✓*' : '✗'}</td></tr>`);
            }
            ratio = pass / q.tests.length;
            box.innerHTML = `<div class="tbl-wrap"><table class="tt"><tr><th>Girdi</th><th>Beklenen</th><th>Senin çıktın</th><th></th></tr>${rows.join('')}</table></div>
              ${rows.some(r => r.includes('✓*')) ? '<p class="muted small">✓* = değer doğru ama fazladan yazı var (ör. "Toplam: 7"); burada doğru sayıldı.</p>' : ''}`;
            msg = `${pass} / ${q.tests.length} test geçti.`;
          } catch (err) {
            box.innerHTML = `<p class="muted small">Python yüklenemedi (internet bağlantısı gerekli). Çözümü göster ile kendin karşılaştır.</p>`;
            msg = 'Kontrol edilemedi.';
          }
        }
        if (st.done) el.querySelector('.sol').hidden = false;
      }
      st.res[i] = ratio;
      if (!/^(Boş bıraktın|Kod yazmadın|Kontrol edilemedi)/.test(msg) && !(q.t === 'flow' && ![...el.querySelectorAll('input.blank')].some(x => x.value.trim())))
        logWrong(q._wid || (ex.id + ':' + i), ratio === 1);
      fb.hidden = false;
      el.classList.toggle('is-ok', ratio === 1); el.classList.toggle('is-part', ratio > 0 && ratio < 1); el.classList.toggle('is-bad', ratio === 0);
      fb.innerHTML = `<div class="ans ${ratio === 1 ? 'ok' : 'bad'}">${ratio === 1 ? 'Doğru. ' : ''}${msg}</div>${md(q.exp)}`;
      if (q.t === 'code' && ratio < 1) el.querySelector('.sol').hidden = false;
      count();
      if (!st.done) document.dispatchEvent(new Event('change')); // soru haritası yenilensin (kod sorusu geç biter)
      return ratio;
    }

    async function finish() {
      st.done = true;
      const btn = document.getElementById('finish'); btn.disabled = true; btn.textContent = 'Kontrol ediliyor…';
      for (let i = 0; i < ex.q.length; i++) if (st.res[i] === undefined || ex.q[i].t === 'code') await grade(i);
      app.querySelectorAll('textarea, .run, .chk').forEach(x => x.disabled = true);
      let total = 0; const by = {};
      ex.q.forEach((q, i) => { const p = P[q.t] * st.res[i]; total += p; by[q.t] = (by[q.t] || 0) + p; });
      const max = t => ex.q.filter(q => q.t === t).length * P[t];
      const prev = store.get('best-' + ex.id, null);
      if (prev === null || total > prev) store.set('best-' + ex.id, total);
      const tam = ex.q.reduce((n, q) => n + P[q.t], 0);
      document.getElementById('result').innerHTML = `<div class="result"><div class="score">${fmt(total)} <small>/ ${tam}</small></div>
        <div class="rows">${['mc', 'fill', 'code', 'flow'].filter(max).map(t => `<div class="row"><span>${TYPE[t]}</span><span class="bar"><span style="width:${100 * (by[t] || 0) / max(t)}%"></span></span><span class="v">${fmt(by[t] || 0)} / ${max(t)}</span></div>`).join('')}</div>
        <p>Yanlışların altında açıklama ve doğru cevap var.${ex.q.some(q => q.t === 'flow') ? ' Akış diyagramında her kutu ayrı puanlandı.' : ''}</p>
        <div class="actions"><a class="btn ghost" href="#/">Çalışmalara dön</a></div></div>`;
      btn.textContent = 'Puanlandı';
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }


  function renderNotes(id) {
    const N = window.PYNOTES || [];
    const n = N.find(x => x.id === id) || N[0];
    const i = N.indexOf(n), git = k => `<a class="btn${k > i ? '' : ' ghost'}" href="#/notlar/${N[k].id}">${k < i ? '← ' : ''}${esc(N[k].title)}${k > i ? ' →' : ''}</a>`;
    app.innerHTML = Belge.sayfa(n.html, {
      dil: 'py', baslik: esc(n.title), listeAdi: 'Ders notları',
      aciklama: 'Hocanın PDF\'inin konu konu özeti. Örnek kodlar çalıştırılıp çıktıları eklendi; slaytlardaki yazım hataları düzeltilip not düşüldü.',
      liste: N.map(x => ({ ad: esc(x.title), href: '#/notlar/' + x.id, acik: x.id === n.id })),
      ek: n.pdf ? `<a class="btn" href="${n.pdf}" target="_blank" rel="noopener">Orijinal PDF'i aç</a>` : '',
      alt: `<div class="sayfalar">${i > 0 ? git(i - 1) : ''}${i < N.length - 1 ? git(i + 1) : '<a class="btn" href="#/">Çalışmalara geç →</a>'}</div>`
    });
    Belge.bagla(app);
  }

  function md(s) { return esc(s).replace(/`([^`]+)`/g, '<code>$1</code>').replace(/\*\*([^*]+)\*\*/g, '<b>$1</b>'); }

  function body(q, i) {
    if (q.t === 'mc') {
      return (q.code ? Belge.kod(q.code) : '') +
        `<ul class="opts">${q.opts.map((o, k) => `<li><button type="button" class="opt" data-i="${k}"><span class="L">${LET[k]}</span><span>${esc(o)}</span></button></li>`).join('')}</ul>`;
    }
    if (q.t === 'fill') {
      const [a, b] = q.code.split('____');
      return `<div class="codeblock"><pre class="code">${Belge.py(a)}<input class="blank" style="width:12ch" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="boşluk">${Belge.py(b)}</pre></div>
        ${q.inp ? `<p class="hint">Örnek girdi: ${esc(q.inp.join(', '))}</p>` : ''}<div class="q-actions"><button type="button" class="btn chk">Kontrol et</button></div>`;
    }
    if (q.t === 'code') {
      return `<textarea class="open-in codebox" rows="8" spellcheck="false" autocapitalize="off" placeholder="# kodunu buraya yaz (Tab = 4 boşluk)"></textarea>
        <div class="q-actions"><button type="button" class="btn run">▶ Çalıştır ve kontrol et</button><button type="button" class="btn ghost showsol">Çözümü göster</button></div>
        <div class="tests"></div>
        <div class="sol" hidden><span class="hint">Örnek çözüm</span>${Belge.kod(q.sol)}</div>`;
    }
    if (q.t === 'flow') {
      return `<div class="flowwrap">${q.svg}</div>
        <div class="blanks">${q.labels.map((l, k) => `<label><span>(${k + 1}) ${esc(l)}</span><input class="blank" autocomplete="off" autocapitalize="off" spellcheck="false"></label>`).join('')}</div>
        <p class="hint">Boşlukları kutunun içine yazılacak şekilde yaz (ör. <code>x=x+1</code>). Boşluk ve büyük/küçük harf önemli değil.</p>
        <div class="q-actions"><button type="button" class="btn chk">Kontrol et</button></div>
        <details class="full" hidden open><summary>Tam akış diyagramı</summary><div class="flowwrap">${q.svgFull}</div></details>`;
    }
    return '';
  }

  route();
})();
