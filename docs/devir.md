# Devir notu

## Şu anki durum (26.12.2026)
- **Dal:** `main`; yarım kalan iş yok. Yayında: https://emirhan-ozz.github.io/DersForAll/
- **Son biten:** Ana sayfa ve bütün alt siteler EncoristDers'in tasarımına geçti. Sude'nin iki sitesi (`sudis/`, `sudis/final/`) krem zemin `#FBFDD8` ve lacivert vurgu `#051F75` kullanır.
- **Ondan önce:** `sudis/final/` Sude'nin final sitesi (AD307 Edebiyat Kuram ve Yöntemler) ve `sofl2/` Mustafa'nın final sitesi (26.12.2026).
- **Sıradaki:** `muzik/` için testler; şimdilik yalnız anlatım var, Test sekmesi "yakında" gösteriyor. Derslere göre sonra eklenecek.
- **Karar bekleyen:** yok.

## Bilinmesi gerekenler
- Sitenin görünen adı DersDolabı; repo adı ve adresler DersForAll olarak kalır.
- Bütün siteler ortak tasarımı kullanır; sitenin kendi rengi ve motifi vardır, sol üstte Geri ve Ana sayfa düğmeleri durur. Ayrıntı aşağıda, "Tasarım" bölümünde. Klasör listesi `README.md` dosyasında.
- Alan girişleri `gate.js` ile açılır; yeni alt site eklenince oraya da kaydı eklenir. Şifreler açık hâlde repoya yazılmaz.
- `mbp193/` içindeki `content.js`, `questions.js` ve `kod-data.js` üretilen dosyalardır: `mbp193/tools/build.py`.
- `enes2/`, EnesDers motorunu kullanır; içerik `enes2/data/yem.js` dosyasında.
- `sofl2/`, `sofl1115/` sitesinin stil dosyasını, Python çalıştırıcısını (`pyworker.js`) ve 4 ders PDF'ini ortak kullanır; oradaki değişiklik burayı da etkiler.
- `sofl2/assets/data.js`, `sofl2/python/data.js` ve `notes.js` üretilen dosyalardır. Kaynak ve betikler `sofl2/build/`: İngilizce `make.py`, Python `make_py.py`, ses kayıtları `make_audio.py` (`edge-tts` ve `imageio-ffmpeg` ister, internete bağlanır).
- Python finalinin gerçek soru dağılımı bilinmiyor; `sofl2/python/` içindeki puanlar varsayım.
- `sudis/final/`, `sudis/` sitesinin motorunu ve stil dosyasını kullanır; içerik `sudis/final/content.js`. `not` blokları Sude'nin kendi notudur, bilgisi değiştirilmez; notta olmayan bilgi `ek` bloğuna yazılır.
- Müzik sitesinin yapısı ve blok türleri: `muzik/README.md`.

## Tasarım
Kaynak: EncoristDers deposu. Ortak dosyalar kökte durur, her sayfa hepsini yükler:

| Dosya | İşi |
| --- | --- |
| `tema.css` | Renkler, yazı tipleri, açık/koyu tema, her sitenin tonu (`--h`, `--h2`) ve motifi (`--art`) |
| `ders.css` | Kart, konu, soru, sonuç, tablo, kod kutusu; sonunda DersDolabı'na özel ekler |
| `canli.css`, `canli.js` | Soru haritası, Liste / Tek tek, klavyeyle cevaplama, Kendini sına, sonuç sayacı |
| `pano.js` | Kapaklardaki ve kartlardaki noktalı motif |
| `gecis.js`, `gezin.js` | Sayfa geçişi, Geri ve Ana sayfa düğmeleri |

- Renk için sayfada `<html data-ders="kod">` yazılır; kodlar `tema.css` içinde. Aynı kişinin siteleri aynı tonu, ayrı motifi kullanır.
- Sude'nin renkleri tondan türetilmez, `tema.css` içindeki "Sude'nin renkleri" bölümünde elle yazılıdır. Gece görünümünde aynı iki renk yer değiştirir.
- Siteye özel stil yalnız gerekiyorsa yazılır ve tema değişkenlerini kullanır: `muzik/assets/muzik.css`, `piano/assets/style.css`, `sofl1115/assets/style.css` (SoFL siteleri ortak), `sudis/assets/style.css` (iki Sude sitesi ortak).
- `sofl1115/assets/belge.js`, SoFL ders notu ve rehber metinlerini kapak, içindekiler ve kartlara böler.
- `canli.js` sayfadaki `#app`, `.kapak`, `.test-card`, `.q`, `.opt`, `#prog` ve `#result` adlarına bakar; motorlarda bu adlar korunmalı.

Yeni site eklerken: `tema.css` listesine kod, `gate.js` kaydı, ana sayfada kart (`data-ders`, `data-kisi`, `data-kisa`), "İçerik" panelinde satır ve alttaki kısayol kutusu (`.ql[data-site]`). Sayfa iskeleti için en yakın sitenin `index.html` dosyasını kopyala. Ortak dosya değişince `?v=` değerlerini bütün `index.html` dosyalarında artır.
