# Devir notu

## Şu anki durum (26.12.2026)
- **Dal:** `main`; yarım kalan iş yok. Yayında: https://emirhan-ozz.github.io/DersForAll/
- **Son biten:** `sofl2/` Mustafa'nın final sitesi: SoFL 1115 (hocanın örnek finali ve 2 sesli deneme finali) ve MBP1104 Python (6 konu çalışması, 2 final provası, 134 soru, 10 ders notu).
- **Ondan önce:** `enes2/` Yem Bilgisi final sitesi (konu özetleri, vaka rehberi, boşluk ve vaka soruları, silaj hesabı); kart adı "Final Çalışma" (19.12.2026).
- **Sıradaki:** `muzik/` için testler; şimdilik yalnız anlatım var, Test sekmesi "yakında" gösteriyor. Derslere göre sonra eklenecek.
- **Karar bekleyen:** yok.

## Bilinmesi gerekenler
- Sitenin görünen adı DersDolabı; repo adı ve adresler DersForAll olarak kalır.
- Her alt site kendi temasını korur ve ana menüye dönüş tuşu vardır. Klasör listesi `README.md` dosyasında.
- Alan girişleri `gate.js` ile açılır; yeni alt site eklenince oraya da kaydı eklenir. Şifreler açık hâlde repoya yazılmaz.
- `mbp193/` içindeki `content.js`, `questions.js` ve `kod-data.js` üretilen dosyalardır: `mbp193/tools/build.py`.
- `enes2/`, EnesDers motorunu kullanır; içerik `enes2/data/yem.js` dosyasında.
- `sofl2/`, `sofl1115/` sitesinin stil dosyasını, Python çalıştırıcısını (`pyworker.js`) ve 4 ders PDF'ini ortak kullanır; oradaki değişiklik burayı da etkiler.
- `sofl2/assets/data.js`, `sofl2/python/data.js` ve `notes.js` üretilen dosyalardır. Kaynak ve betikler `sofl2/build/`: İngilizce `make.py`, Python `make_py.py`, ses kayıtları `make_audio.py` (`edge-tts` ve `imageio-ffmpeg` ister, internete bağlanır).
- Python finalinin gerçek soru dağılımı bilinmiyor; `sofl2/python/` içindeki puanlar varsayım.
- `sudis/final/`, `sudis/` sitesinin motorunu ve stil dosyasını kullanır; içerik `sudis/final/content.js`. `not` blokları Sude'nin kendi notudur, bilgisi değiştirilmez; notta olmayan bilgi `ek` bloğuna yazılır.
- Müzik sitesinin yapısı ve blok türleri: `muzik/README.md`.
