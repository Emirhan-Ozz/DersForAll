// "Hızlı özet" sekmesi (final; hocanın 10 PDF'inden)
window.PYGUIDE = `
<h1>Hızlı özet</h1>
<p class="lead">Sınavdan önce son bakış. Ayrıntı ve çalışan örnekler <a href="#/notlar">ders notlarında</a>.</p>

<h2>1. Koleksiyonlar tek tabloda</h2>
<table class="format">
  <tr><th>Tür</th><th>Yazılış</th><th>Boş hâli</th><th>İndeks</th><th>Değişir mi?</th><th>Tekrar</th></tr>
  <tr><td>Liste</td><td><code>[1, 2]</code></td><td><code>[]</code></td><td>Var</td><td>Evet</td><td>Olur</td></tr>
  <tr><td>Demet</td><td><code>(1, 2)</code></td><td><code>()</code></td><td>Var</td><td><b>Hayır</b></td><td>Olur</td></tr>
  <tr><td>Küme</td><td><code>{1, 2}</code></td><td><code>set()</code></td><td><b>Yok</b></td><td>Eklenir / çıkarılır</td><td><b>Olmaz</b></td></tr>
  <tr><td>Sözlük</td><td><code>{"a": 1}</code></td><td><code>{}</code></td><td>Anahtarla</td><td>Evet</td><td>Anahtar <b>olmaz</b></td></tr>
</table>

<h2>2. Ekleme ve silme: hangisinde ne var?</h2>
<table class="format">
  <tr><th></th><th>Ekle</th><th>Çok eleman ekle</th><th>Sil</th></tr>
  <tr><td>Liste</td><td><code>append(x)</code>, <code>insert(i, x)</code></td><td><code>extend(...)</code></td><td><code>remove(değer)</code>, <code>pop(sıra)</code>, <code>del l[i]</code></td></tr>
  <tr><td>Demet</td><td><code>d += (x,)</code></td><td><code>d1 + d2</code></td><td>Yok: <code>list()</code> → değiştir → <code>tuple()</code></td></tr>
  <tr><td>Küme</td><td><code>add(x)</code></td><td><code>update(...)</code></td><td><code>remove(x)</code> (yoksa hata), <code>discard(x)</code> (hata yok)</td></tr>
  <tr><td>Sözlük</td><td><code>s[k] = v</code></td><td><code>update(...)</code></td><td><code>pop(k)</code>, <code>del s[k]</code></td></tr>
</table>
<p class="small muted"><code>clear()</code> içini boşaltır, <code>del x</code> değişkenin kendisini siler.</p>

<h2>3. Liste</h2>
<ul>
  <li><code>len(l)</code> boy, <code>l.count(x)</code> kaç tane, <code>l.index(x)</code> ilk sırası.</li>
  <li>Dilim <code>l[başlangıç:bitiş:adım]</code>: bitiş <b>dahil değil</b>. <code>l[-1]</code> son eleman.</li>
  <li><code>sort()</code> küçükten büyüğe; büyükten küçüğe için ardından <code>reverse()</code>.</li>
  <li><code>b = a</code> kopya değildir, aynı listedir. Kopya: <code>a.copy()</code>.</li>
</ul>

<h2>4. Küme işlemleri</h2>
<table class="format">
  <tr><th>Metot</th><th>Örnek: a={1,2,3}, b={3,4}</th></tr>
  <tr><td><code>a.union(b)</code></td><td><code>{1, 2, 3, 4}</code></td></tr>
  <tr><td><code>a.intersection(b)</code></td><td><code>{3}</code></td></tr>
  <tr><td><code>a.difference(b)</code></td><td><code>{1, 2}</code></td></tr>
  <tr><td><code>a.isdisjoint(b)</code></td><td><code>False</code> (ortak eleman var)</td></tr>
  <tr><td><code>{1, 2}.issubset(a)</code></td><td><code>True</code></td></tr>
</table>

<h2>5. Sözlük</h2>
<ul>
  <li><code>keys()</code> anahtarlar, <code>values()</code> değerler, <code>items()</code> ikisi birden: <code>for k, v in s.items():</code></li>
  <li><code>s[k]</code> anahtar yoksa hata verir; <code>s.get(k, "yok")</code> vermez.</li>
  <li><code>setdefault(k, v)</code> anahtar yoksa sözlüğe <b>ekler</b>.</li>
  <li>Kütüphaneler: <b>TensorFlow</b> = Google, makine öğrenimi. <b>NumPy</b> = vektör ve matris, hızlı diziler.</li>
</ul>

<h2>6. Döngüler</h2>
<table class="format">
  <tr><th>for</th><th>while</th></tr>
  <tr><td><code>for i in range(1, 6):</code> → 1, 2, 3, 4, 5</td><td><code>while i &lt;= 5:</code> sayacı sen başlatır, sen artırırsın</td></tr>
  <tr><td><code>range(10, 0, -3)</code> → 10, 7, 4, 1</td><td><code>while True:</code> çıkış için <code>break</code> şart</td></tr>
</table>
<ul>
  <li><code>break</code> döngüyü bitirir, <code>continue</code> sadece o turu atlar.</li>
  <li><code>while ... else</code>: döngü <code>break</code> olmadan biterse else çalışır.</li>
  <li>Toplam <code>0</code>'dan, çarpım <code>1</code>'den başlar.</li>
</ul>

<h2>7. Fonksiyonlar</h2>
<table class="format">
  <tr><th>Yazılış</th><th>Çağırma</th><th>Ne olur?</th></tr>
  <tr><td><code style="white-space:nowrap">def f(a, b):</code></td><td><code style="white-space:nowrap">f(3, 4)</code></td><td>Eksik gönderirsen TypeError</td></tr>
  <tr><td><code style="white-space:nowrap">def f(a=6, b=8):</code></td><td><code style="white-space:nowrap">f()</code>, <code style="white-space:nowrap">f(4)</code></td><td>Gönderilmeyen, varsayılanı kullanır</td></tr>
  <tr><td><code style="white-space:nowrap">def f(a, b):</code></td><td><code style="white-space:nowrap">f(b=4, a=3)</code></td><td>Anahtarla gönderince sıra önemsiz</td></tr>
  <tr><td><code style="white-space:nowrap">def f(*a):</code></td><td><code style="white-space:nowrap">f(1, 2, 3)</code></td><td><code>a</code> bir <b>demet</b></td></tr>
  <tr><td><code style="white-space:nowrap">def f(**a):</code></td><td><code style="white-space:nowrap">f(ad="Ece")</code></td><td><code>a</code> bir <b>sözlük</b></td></tr>
</table>
<ul>
  <li><code>def</code> tanımlar, <code>f()</code> çağırır. Çağırmazsan içindeki kod çalışmaz.</li>
  <li><code>return</code> değeri geri verir ve fonksiyonu bitirir; ekrana yazmaz. <code>return</code> yoksa sonuç <code>None</code>.</li>
  <li>Gövde boş kalacaksa <code>pass</code>.</li>
  <li>Özyineli (recursive) fonksiyon kendini çağırır; <b>durma koşulu</b> şart.</li>
</ul>

<h2>8. Vizeden kalanlar</h2>
<ul>
  <li><code>input()</code> metin verir: sayı için <code>int(input())</code> ya da <code>float(input())</code>.</li>
  <li><code>/</code> her zaman float, <code>//</code> tam bölüm, <code>%</code> kalan, <code>**</code> üs.</li>
  <li><code>if</code> / <code>elif</code> / <code>else</code>: satır sonunda <code>:</code>, altı içeriden. <code>else</code> koşul almaz.</li>
  <li>Akış diyagramı: elips başla/bitir, paralelkenar giriş, dikdörtgen işlem, eşkenar dörtgen karar (E / H), dalgalı kutu yazdırma.</li>
</ul>

<h2>Sık yapılan hatalar</h2>
<table class="format">
  <tr><th>Yanlış</th><th>Doğru</th></tr>
  <tr><td><code>x = ("elma")</code> (str olur)</td><td><code>x = ("elma",)</code></td></tr>
  <tr><td><code>kume = {}</code> (sözlük olur)</td><td><code>kume = set()</code></td></tr>
  <tr><td><code>kume.append(3)</code></td><td><code>kume.add(3)</code></td></tr>
  <tr><td><code>liste.append([3, 4])</code> (iç içe liste olur)</td><td><code>liste.extend([3, 4])</code></td></tr>
  <tr><td><code>yeni = liste.sort()</code> (None olur)</td><td><code>liste.sort()</code> yaz, sonra listeyi kullan</td></tr>
  <tr><td><code>demet[0] = 5</code></td><td>Önce <code>list(demet)</code></td></tr>
  <tr><td><code>def topla(a, b)</code></td><td><code>def topla(a, b):</code></td></tr>
  <tr><td>Fonksiyonda <code>print(a + b)</code>, dışarıda <code>print(topla(3, 4))</code> (altına None da yazar)</td><td>Fonksiyonda <code>return a + b</code></td></tr>
  <tr><td><code>kume[0]</code></td><td><code>for x in kume:</code> ya da <code>x in kume</code></td></tr>
</table>
`;
