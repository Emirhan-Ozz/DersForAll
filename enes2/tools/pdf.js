/* Gıda Teknolojisi PDF notunu sitenin verisinden üretir (Chrome gerekir).
   Kullanım, repo kökünden: node enes2/tools/pdf.js
   Çıktı: enes2/notlar/Gida_Teknolojisi_Final_Notu.pdf. data/gida.js ya da gida-sorular.js değişince yeniden çalıştır. */
const fs = require('fs'), path = require('path'), vm = require('vm'), os = require('os'), { execFileSync } = require('child_process');
const K = path.join(__dirname, '..');
const w = { localStorage: { getItem() { return null; }, setItem() {} }, console, document: {} };
w.window = w; vm.createContext(w);
['assets/app.js', 'data/gida.js', 'data/gida-sorular.js'].forEach(f => vm.runInContext(fs.readFileSync(path.join(K, f), 'utf8'), w, f));
const c = w.App._all[0];

const esc = s => String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const rich = s => esc(s).replace(/!!(.+?)!!/g, '<span class="k">$1</span>').replace(/\*\*([^*]+)\*\*/g, '<b>$1</b>').replace(/\n/g, '<br>');
const li = a => a.map(x => '<li>' + rich(x) + '</li>').join('');
function block(b) {
  if (b.t === 'p') return '<p>' + rich(b.text) + '</p>';
  if (b.t === 'h') return '<h3>' + rich(b.text) + '</h3>';
  if (b.t === 'ul' || b.t === 'ol') return '<' + b.t + '>' + li(b.items) + '</' + b.t + '>';
  if (b.t === 'table') return '<table><thead><tr>' + b.head.map(x => '<th>' + rich(x) + '</th>').join('') + '</tr></thead><tbody>' +
    b.rows.map(r => '<tr>' + r.map(x => '<td>' + rich(x) + '</td>').join('') + '</tr>').join('') + '</tbody></table>';
  return '<div class="kutu ' + b.t + '"><b>' + { trap: 'Dikkat', tip: 'Sınavda', note: 'Not' }[b.t] + ':</b> ' + rich(b.text) + '</div>';
}
const klasik = c.exams.find(e => e.id === 'muhtemel').questions, prova = c.exams.find(e => e.id === 'prova1').questions;
const digerKlasik = c.bank.filter(q => q.type === 'open' && !klasik.includes(q));
const H = 'ABCDE';
const soru = (q, i) => '<li value="' + (i + 1) + '">' + rich(q.q.replace(/_{3,}/g, '............')) +
  (q.type === 'mc' ? '<div class="sik">' + q.opts.map((o, k) => '<span>' + H[k] + ') ' + rich(o) + '</span>').join('') + '</div>' : q.type === 'tf' ? ' <b>( &nbsp; )</b>' : '') + '</li>';
const cevap = q => q.type === 'mc' ? H[q.a] : q.type === 'tf' ? (q.ans ? 'D' : 'Y') : q.ans[0];
const bol = (t, ad) => { const l = prova.filter(q => q.type === t); return '<h3>' + ad + '</h3><ol class="s">' + l.map(q => soru(q, prova.indexOf(q))).join('') + '</ol>'; };

const html = `<!DOCTYPE html><html lang="tr"><head><meta charset="utf-8"><title>Gıda Teknolojisi ve Gıda Güvenliği · Final Notu</title><style>
@page { size: A4; margin: 14mm 14mm 15mm; @bottom-left { content: "GIDA 299 · Final notu"; font: 8pt "Segoe UI"; color: #667; } @bottom-right { content: counter(page) " / " counter(pages); font: 8pt "Segoe UI"; color: #667; } }
* { box-sizing: border-box; } body { font: 10pt/1.42 "Segoe UI", sans-serif; color: #1b2430; margin: 0; }
h1 { font-size: 22pt; line-height: 1.15; margin: 0 0 4pt; color: #17325c; } h2 { font-size: 14pt; margin: 16pt 0 2pt; padding-bottom: 3pt; border-bottom: 1.5pt solid #2f5fa8; color: #17325c; break-after: avoid; }
h3 { font-size: 11pt; margin: 9pt 0 3pt; color: #2f5fa8; break-after: avoid; } p { margin: 4pt 0; } ul, ol { margin: 4pt 0; padding-left: 16pt; } li { margin: 2pt 0; }
.src { color: #667; font-size: 8.5pt; margin: 0 0 5pt; break-after: avoid; } .k { color: #b3202a; font-weight: 600; }
table { width: 100%; border-collapse: collapse; margin: 5pt 0; font-size: 9pt; line-height: 1.32; } th { background: #e6edf8; text-align: left; } th, td { border: .6pt solid #b9c5d8; padding: 2.5pt 5pt; vertical-align: top; } table, tr, .kutu, .kl { break-inside: avoid; } thead { display: table-header-group; }
.kutu { margin: 5pt 0; padding: 5pt 8pt; border-radius: 4pt; background: #eef2f8; } .trap { background: #fdecec; } .tip { background: #e9f5ec; }
.yeni { break-before: page; } .kl { margin: 7pt 0; } .kl .q { font-weight: 700; } .etiket { font-size: 8pt; color: #b3202a; font-weight: 600; }
.s > li { break-inside: avoid; margin: 5pt 0; } .sik { display: flex; flex-wrap: wrap; gap: 1pt 14pt; } .cev { columns: 3; font-size: 9pt; } .cev div { break-inside: avoid; }
</style></head><body>
<h1>Gıda Teknolojisi ve Gıda Güvenliği</h1><p class="src">GIDA 299 · Final çalışma notu · Hocanın 1-14. hafta slaytlarından (12. hafta elimizde yok)</p>
<table><thead><tr><th>Soru tipi</th><th>Sayı</th><th>Konu ağırlığı (hocanın söylediği)</th></tr></thead><tbody>
<tr><td>Çoktan seçmeli</td><td>15</td><td rowspan="4"><b>Süt 7</b> · <b>Çay 3</b> · <b>Et 2-3</b> · <b>Son slayt (HACCP) 2</b>, biri klasik · <b>Kahve 1</b> · kalanı diğer haftalar. Klasiklerden biri "4. slayttan" gelebilir.</td></tr>
<tr><td>Boşluk doldurma</td><td>12 (15 boşluk)</td></tr><tr><td>Doğru / yanlış</td><td>11</td></tr><tr><td>Klasik</td><td>4</td></tr></tbody></table>
<div class="kutu trap"><b>Sorumlu değilsin:</b> ışınlama, konserve, turşu, şekerleme, soğutma, dondurma.</div>
<p><span class="k">Kırmızı yazılar</span> hocanın slaytta kırmızıyla vurguladığı yerlerdir. <b>Kalın yazılar</b> bizim vurgumuz. Konular sınavdaki ağırlığa göre sıralı.</p>
<h2>Son bakış: en çok karıştırılanlar</h2><ol>${li(c.traps.map(t => t.t))}</ol>
${c.topics.map((t, i) => '<section' + (i === 0 ? ' class="yeni"' : '') + '><h2>' + (i + 1) + '. ' + esc(t.title) + '</h2><p class="src">' + esc(t.src) + '</p>' + t.blocks.map(block).join('') + '</section>').join('')}
<h2 class="yeni">Muhtemel klasikler ve örnek cevaplar</h2><p class="src">Hocanın ağırlık verdiği konulardan bizim seçtiğimiz sorular; kesin çıkacak diye bir bilgi yok.</p>
${klasik.map((q, i) => '<div class="kl"><div class="q">' + (i + 1) + '. ' + rich(q.q) + '</div>' + rich(q.model) + '</div>').join('')}
<h2>Diğer klasikler</h2>${digerKlasik.map((q, i) => '<div class="kl"><div class="q">' + (klasik.length + i + 1) + '. ' + rich(q.q) + '</div>' + rich(q.model) + '</div>').join('')}
<h2 class="yeni">Deneme sınavı</h2><p class="src">Hocanın söylediği dağılımla: 15 test, 12 boşluk sorusu (15 boşluk), 11 doğru/yanlış, 4 klasik. Sitede "Sınav provası 1".</p>
${bol('mc', 'A. Çoktan seçmeli')}${bol('fill', 'B. Boşluk doldurma')}${bol('tf', 'C. Doğru / yanlış')}${bol('open', 'D. Klasik')}
<h2 class="yeni">Cevap anahtarı</h2><div class="cev">${prova.map((q, i) => q.type === 'open' ? '' : '<div><b>' + (i + 1) + '.</b> ' + rich(cevap(q)) + '</div>').join('')}</div>
<p>Klasiklerin cevapları "klasikler" bölümündedir.</p>
</body></html>`;

const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'gida-')), h = path.join(tmp, 'not.html'), out = path.join(K, 'notlar', 'Gida_Teknolojisi_Final_Notu.pdf');
fs.writeFileSync(h, html);
const chrome = process.env.CHROME || 'C:/Program Files/Google/Chrome/Application/chrome.exe';
execFileSync(chrome, ['--headless=new', '--disable-gpu', '--user-data-dir=' + path.join(tmp, 'p'), '--no-pdf-header-footer', '--print-to-pdf=' + out, 'file:///' + h.replace(/\\/g, '/')], { stdio: 'ignore', timeout: 90000 });
try { fs.rmSync(tmp, { recursive: true, force: true }); } catch (e) { /* Chrome dosyayı tutuyorsa kalsın */ }
console.log(out, Math.round(fs.statSync(out).size / 1024) + ' KB');
