/* Gıda Teknolojisi ve Gıda Güvenliği (GIDA 299) final · Enes
   Kaynak: hocanın 1-14. hafta slaytları (12. hafta elimizde yok) ve hocanın verdiği sınav bilgileri.
   Kapsam dışı (hoca söyledi): ışınlama, konserve, turşu, şekerleme, soğutma, dondurma.
   !!metin!! = hocanın slaytta kırmızı yazdığı yer. **metin** = bizim vurgumuz.
   Sorular: data/gida-sorular.js. PDF notu bu iki dosyadan üretilir: tools/pdf.js */
(function () {
App.gidaKonu = [
  /* ===================== SÜT ===================== */
  { id: 'sut', title: 'Süt: bileşim, kalite ve temel işlemler', kisa: 'Süt', src: '8. hafta · süt teknolojisinden toplam 7 soru', blocks: [
    { t: 'p', text: '**Süt:** memelilerin meme bezlerinde üretilen, yavrunun beslenmesi için gereken besinleri içeren beyaz sıvı. Hayvanın türü ve ırkı, beslenme, mevsim, yaş, hastalık ve sağım tekniği bileşimi değiştirir.' },
    { t: 'table', head: ['Besin (%)', 'İnek', 'Kısrak', 'Keçi', 'Koyun', 'Kadın'], rows: [
      ['!!Protein!!', '3.4', '2.5', '3.2', '**5.5**', '1.0'], ['Yağ', '3.7', '1.9', '4.5', '**7.4**', '3.8'], ['Laktoz', '4.7', '6.2', '4.1', '4.8', '**7.0**'],
      ['Kül', '0.7', '0.5', '0.8', '1.0', '0.2'], ['Kurumadde', '12.6', '11.2', '13.2', '**19.3**', '12.4']
    ] },
    { t: 'tip', text: 'Protein, yağ ve kurumadde en çok **koyun** sütünde; laktoz en çok, protein en az **kadın** sütünde.' },
    { t: 'h', text: 'Laktoz ve proteinler' },
    { t: 'ul', items: [
      '!!Laktoz!!: sütün karbonhidratı. !!Fermantasyonla laktik aside!! dönüşür. Sindirilemezse !!laktoz intoleransı!!.',
      '!!Kazeinler (%78-82): ana protein fraksiyonu.!! Miseller halinde bulunur, kalsiyum ve fosfatla kolloidal yapı kurar. **Peynirde pıhtılaşmanın temelidir.** Türleri: αs1, αs2, β, κ.',
      '!!Serum (whey) proteinleri!!: **ısıya hassastır**, denatüre olur. Yoğurt ve UHT sütte jel yapıya katkı verir. β-laktoglobulin, α-laktalbumin, serum albümini, immünoglobulinler, laktoferrin.'
    ] },
    { t: 'h', text: 'Fiziksel özellikler' },
    { t: 'table', head: ['Özellik', 'Değer', 'Ne işe yarar?'], rows: [
      ['!!Yoğunluk!!', '1.028-1.034 g/mL', 'Yağ artarsa yoğunluk düşer. !!Hile tespitinde!! kullanılır (su katılması) ama **kesin sonuç vermez**'],
      ['Donma noktası', 'ortalama −0.5 °C', '!!Hile tespiti:!! su eklendiğinin **kesin göstergesi**'],
      ['Asitlik', 'laktik asit cinsinden %0.13-0.18; pH 6.6-6.8', 'Tazelik'],
      ['Renk', 'beyaz-krem', 'Yağ, kazein ve riboflavin (B2) belirler']
    ] },
    { t: 'h', text: 'Mikrobiyoloji ve kalite analizi' },
    { t: 'ul', items: [
      'Doğal mikroflora: laktik asit bakterileri, !!koliform grubu!!, mikrokoklar, maya ve küf. !!Koliform sağım hijyenini!! gösterir; toplam yükü depolama sıcaklığı ve taşıma etkiler.',
      '**Fiziksel analiz:** yoğunluk (laktodansimetre), kurumadde, donma noktası. **Kimyasal:** yağ (Gerber santrifüjü), protein, asitlik. **Mikrobiyolojik:** toplam bakteri, koliform, somatik hücre.',
      '!!Somatik hücre: süte geçen vücut hücreleri!! (lökositler ve meme bezi epitel hücreleri). **2×10⁵ üzeri** mastitis ihtimali.',
      '**Mastitis:** !!meme dokusu iltihabı!!, sebebi !!bakteriyel enfeksiyon!!. Kazein zor pıhtılaşır, peynir altı suyu yeterince ayrılmaz, peynir verimi ve raf ömrü düşer, ısıl dayanıklılık azalır. Çözüm antibiyotik, sorun **antibiyotik kalıntısı**.'
    ] },
    { t: 'h', text: 'Süt işlemenin temel adımları' },
    { t: 'table', head: ['İşlem', 'Ne yapar?', 'Ayrıntı'], rows: [
      ['!!Filtrasyon!!', '!!Büyük!! yabancı maddeleri ayırır', 'Fiziksel filtre: sağımda, çiftlik tankında, toplama merkezinde, fabrika girişinde'],
      ['!!Klarifikasyon!!', '!!Küçük ve çok küçük!! maddeleri ayırır', '**Santrifüj**; hücre parçaları, lökositler, bakteriler (kısmen), çamur. Pastörizasyondan önce'],
      ['!!Standardizasyon!!', '!!Yağ ayarı!!', 'Yağ oranı yasal ve teknolojik gerekliliğe göre ayarlanır. Manuel (farklı yağlı sütleri karıştırma) ya da **separatör** (yağ ayrılır, uygun oranda geri eklenir)'],
      ['!!Homojenizasyon!!', '!!Yağ globüllerini küçültür!!', '**Yüksek basınçla** valflerden geçirilir (türbülans, kavitasyon, kesme). Krema oluşmaz, viskozite artar, süt daha beyaz ve stabil olur']
    ] },
    { t: 'p', text: 'Yağ oranları: tam yağlı **%3.0-3.5**, yarım yağlı **%1.5**, yağsız **%0.5\'ten az**.' },
    { t: 'h', text: 'Isıl işlemler: en çok karıştırılan tablo' },
    { t: 'table', head: ['', 'Pastörizasyon', 'UHT', 'Sterilizasyon'], rows: [
      ['Koşul', '!!LTLT: 63 °C, 30 dk!! · !!HTST: 72 °C, 20 sn!!', '!!135-150 °C, 2-4 sn!!', '110-121 °C, 10-20 dk'],
      ['Etki', '!!Patojenlerin inaktivasyonu!!', '!!Tüm mikroorganizmalar!!', 'Tüm mikroorganizmalar'],
      ['Raf ömrü', '3-7 gün', '3-6 ay', '6-12 ay'], ['Tat', 'Taze süt tadı', 'Hafif pişmiş', 'Belirgin pişmiş / karamel'],
      ['Besin kaybı', 'Hafif', 'Hafif / orta', 'Yoğun'], ['Saklama', '**Soğuk zincir**', 'Aseptik ambalaj, oda sıcaklığı', 'Aseptik ambalaj, oda sıcaklığı']
    ] },
    { t: 'trap', text: 'HTST süresi slaytlarda farklı: **süt slaydında (8. hafta) 72 °C, 20 sn**; ısıl işlem (2. hafta) ve HACCP (14. hafta) slaytlarında **72 °C, 15 sn**. Fırsatın varsa hocaya sor. Soramazsan süt sorusunda süt slaydını, HACCP sorusunda 15 saniyeyi yaz.' },
    { t: 'p', text: '**İçme sütü akışı:** toplama → soğutma (4-6 °C) → analiz ve kabul (mikrobiyoloji, asitlik, pH, yağ, antibiyotik) → filtrasyon / klarifikasyon → standardizasyon → homojenizasyon → ısıl işlem → aseptik dolum → depolama → dağıtım.' }
  ] },
  { id: 'sut-urun', title: 'Süt ürünleri: yoğurt, ayran, kefir, peynir', kisa: 'Yoğurt ve peynir', src: '8. hafta · süt teknolojisinden toplam 7 soru', blocks: [
    { t: 'h', text: 'Yoğurt üretimi' },
    { t: 'ol', items: [
      'Homojenizasyon ve standardizasyon: yağ oranı ve !!kurumadde!! ayarı (**%12-15**; süzme yoğurtta %20-23). Az kurumadde sulu yapı, kırılgan pıhtı ve su salma yapar. Konsantre etme, süt tozu veya ultrafiltrasyonla artırılır.',
      'Pastörizasyon: **85-95 °C, 5-10 dk**. Serum proteinleri denatüre olur, kıvam ve jel iyileşir.',
      'Soğutma: **43-45 °C** (bakterilerin inkübasyon sıcaklığı).',
      'Starter kültür (%2-3): !!Lactobacillus delbrueckii subsp. bulgaricus!! ve !!Streptococcus thermophilus!!.',
      'Dolum ve fermantasyon (43-45 °C, 2.5-4 saat). !!pH 4.6-4.7 olunca inkübasyon tamamdır.!!',
      'Soğutma 4-10 °C (mikrobiyal faaliyet ve asitlik yavaşlar), soğuk depoda 12-24 saat dinlendirme, dağıtım.'
    ] },
    { t: 'table', head: ['', '!!Set tipi (sert)!!', '!!Karıştırılmış (süzme / çırpılmış)!!'], rows: [
      ['İnkübasyon yeri', '**Ambalajın içinde**', '**Tankta**'], ['Pıhtı', 'Kapta oluşur, **kırılmaz**', 'Soğutma sırasında karıştırılarak **kırılır**'], ['Dolum', 'Kültürlü süt önce ambalaja konur', 'Kıvam ayarından sonra ambalajlanır']
    ] },
    { t: 'note', text: 'HACCP slaydındaki yoğurt örneğinde pastörizasyon 85 °C, 30 sn yazıyor. Yoğurt üretimi sorulursa 8. haftadaki 85-95 °C, 5-10 dk esas alınır.' },
    { t: 'h', text: 'Ayran ve kefir' },
    { t: 'ul', items: [
      '!!1. yöntem: yoğurt + su ile seyreltme!!, karıştırma, tuz, homojenizasyon, ambalaj.',
      '!!2. yöntem: yoğurt gibi üretim!!; kurumadde **%5.5-7**, tuz fermantasyondan **sonra** eklenir.',
      '**Kefir kültürü bakteri + mayadır.** Bakteri: Lactobacillus kefiri, Lactococcus lactis, Leuconostoc, Acetobacter. Maya: Kluyveromyces marxianus, Saccharomyces cerevisiae.'
    ] },
    { t: 'h', text: 'Peynir üretimi' },
    { t: 'ol', items: [
      'Standardizasyon → pastörizasyon (HTST) → mayalama sıcaklığına soğutma.',
      'Starter kültür (%2-3): laktozu laktik aside çevirir, pH düşer, aroma oluşur. **Mezofilik:** Gouda, beyaz peynir. **Termofilik:** mozzarella, kaşar. **Karışım:** çedar, yarı sert peynirler.',
      '!!Mayalama (rennet ilavesi):!! amaç **kazeini pıhtılaştırmak**. !!Şırdan mayası!!: süt emen buzağı, oğlak, kuzu midesinden; **kimozin (rennin)** içerir. !!Mikrobiyal rennet!!: mikroorganizmalar üretir.',
      'Pıhtının (teleme) kesilmesi: 1-3 cm; amaç **peynir altı suyunu (PAS)** ayırmak.',
      'Karıştırma ve ısıtma: nem ve sertlik ayarlanır. Beyaz peynir hafif karıştırma, mozzarella ısıtma + yoğurma, kaşar haşlama, çedar **cheddaring**.',
      'PAS ayırma → kalıplama → presleme (isteğe bağlı; sert ve yarı sert peynirler).',
      'Tuzlama: salamura (%10-15 tuz, 12-24 saat) veya kuru tuzlama (çedar).',
      'Olgunlaştırma: 4-12 °C, %80-90 nem; aroma gelişir, protein ve yağ parçalanır → ambalaj.'
    ] },
    { t: 'tip', text: '!!PAS (peynir altı suyu):!! !!yüksek protein, laktoz ve mineral!! içerir. !!Çevreye atılamaz: BOİ yüksektir, kirletir.!! Sporcu içeceği, protein tozu, bebek ve diyet ürünleri, bisküvi-ekmek, hayvan yemi ve fermantasyonda kullanılır.' }
  ] },
  /* ===================== GGYS / HACCP ===================== */
  { id: 'ggys', title: 'Gıda güvenliği: GGYS, GMP, GHP ve HACCP', kisa: 'HACCP', src: '14. hafta (son slayt) · 2 soru, 1\'i klasik', blocks: [
    { t: 'ul', items: [
      '**GGYS (Gıda Güvenliği Yönetim Sistemi):** gıdanın üretimden tüketime her aşamada !!sağlığa uygun, güvenli ve kaliteli!! olmasını sağlayan sistematik yönetim yaklaşımı. **Amaç:** tehlikeleri kontrol altına almak, riski azaltmak, tüketici sağlığını korumak.',
      '!!ISO 22000!!: gıda zincirinin tüm halkalarında gıda güvenliğini sağlayan **uluslararası standart**.',
      '**Kimler uygular?** Üretim tesisleri, ambalaj ve lojistik, restoran-otel-yemekhane, market zincirleri, yem üreticileri.',
      '**Bileşenleri:** izlenebilirlik, eğitim ve sürekli iyileştirme, !!GMP!!, !!GHP!!, !!HACCP!!.'
    ] },
    { t: 'table', head: ['!!GMP (iyi üretim uygulamaları)!!', '!!GHP (iyi hijyen uygulamaları)!!'], rows: [
      ['!!"Üretim nasıl yapılmalı?"!!', '!!"Hijyen nasıl sağlanmalı?"!!'], ['Üretim süreçlerini düzenler', 'Hijyen kurallarını düzenler'], ['Tesis, ekipman, proses odaklı', 'Çalışan, ortam, temizlik odaklı'],
      ['**Daha geniş kapsamlı**', 'GMP\'nin **alt bileşeni** gibidir'], ['HACCP ön koşul programı', 'HACCP ön koşul programı'],
      ['Örnek: kirli-temiz alan ayrımı, ekipman uygunluğu, ham madde kabulü, depolama koşulları, kayıt', 'Örnek: el yıkama, koruyucu kıyafet, çapraz bulaşmayı önleme, dezenfeksiyon, su kalitesi, atık yönetimi']
    ] },
    { t: 'h', text: 'Gıda kaynaklı tehlikeler' },
    { t: 'table', head: ['Biyolojik', 'Kimyasal', 'Fiziksel'], rows: [
      ['Bakteri (Salmonella, Listeria monocytogenes, E. coli O157:H7), virüs (norovirüs, Hepatit A), parazit (Giardia, Trichinella, Toxoplasma), küf (aflatoksin yapan Aspergillus), deniz ürünü toksinleri', 'Pestisit ve veteriner ilaç kalıntısı, ağır metal (kurşun, cıva, arsenik), temizlik kimyasalı, yanlış / aşırı katkı, ambalajdan migrasyon, **alerjenler**', 'Cam, metal, taş, plastik, odun, saç, kemik, ambalaj parçası']
    ] },
    { t: 'h', text: 'HACCP' },
    { t: 'p', text: '!!HACCP: Hazard Analysis Critical Control Point = Tehlike Analizi ve Kritik Kontrol Noktaları.!! Gıda güvenliği için dünya çapında kullanılan **önleyici** risk yönetimi sistemi. Temeli !!sorun ortaya çıkmadan önleme!!. Günümüzde ISO 22000\'in alt bileşenidir.' },
    { t: 'table', head: ['Sıra', 'Temel adım', 'Açıklama'], rows: [
      ['1', '!!Proses akış şemasının belirlenmesi!!', 'Ham maddeden sevkiyata bütün adımlar yazılır'],
      ['2', '!!Tehlike analizi ve risk analizi!!', 'Biyolojik, kimyasal, fiziksel tehlikeler; **şiddet** ve **olasılık**'],
      ['3', '!!Kritik kontrol noktalarının (CCP) belirlenmesi!!', '**Karar ağacı** kullanılır'],
      ['4', '!!Kritik limitlerin belirlenmesi!!', 'Her CCP için ölçülebilir sınır'],
      ['5', '!!İzleme prosedürü!!', 'Limit aşılıyor mu, düzenli kontrol (her partide iç sıcaklık, saatlik depo sıcaklığı, dedektör testi, pH)'],
      ['6', '!!Düzeltici faaliyetler!!', 'Limit aşılınca yapılacaklar: yeniden ısıtma, ürünü ayırma, test, imha'],
      ['7', '!!Doğrulama faaliyetleri!!', '!!Sistem doğru çalışıyor mu?!! Kalibrasyon, denetim, mikrobiyolojik analiz, geri çağırma tatbikatı'],
      ['8', '!!Kayıt altına alma!!', '!!Tüm bilgiler sistemli kaydedilir:!! üretim, sıcaklık, temizlik, kalibrasyon, eğitim, tedarikçi']
    ] },
    { t: 'note', text: 'Slayttaki ayrı bir şemada aynı süreç 12 kutuyla çizilmiş: HACCP ekibi, ürün tanımı, hedef kitle, akış şeması ve yerinde kontrolünden sonra **7 prensip** (tehlike analizinden kayda kadar). Klasikte yukarıdaki 8 adımı yaz.' },
    { t: 'ul', items: [
      '**CCP (kritik kontrol noktası):** !!önemli bir tehlikenin önlendiği, ortadan kaldırıldığı veya kabul edilebilir limite indirildiği!! üretim aşaması. Örnek: pişirme, soğutma, dondurma, metal dedektör, pastörizasyon, sterilizasyon, alerjen bulaşmasını önleyen adımlar.',
      '**Şiddet:** yüksek (C. botulinum, E. coli O157:H7) · orta (Brucella, Campylobacter) · düşük (Bacillus, S. aureus, histamin).'
    ] },
    { t: 'table', head: ['Kritik limit', 'Değer'], rows: [
      ['Tavuk pişirme (merkez)', 'en az **75 °C**'], ['Kıyma ürünleri (merkez)', '**72 °C**'], ['Pastörizasyon (HTST)', '**72 °C, 15 sn**'], ['Soğutma hızı', '**2 saatte** merkez **≤ 5 °C**'], ['Metal dedektör', 'ferromanyetik **2.0 mm**, paslanmaz çelik **3.5 mm**'], ['Fermente ürün pH', '**≤ 4.6**'], ['Tehlikeli sıcaklık alanı', '**5-60 °C**']
    ] },
    { t: 'h', text: 'Örnek plan: hazır tüketim pişmiş tavuk' },
    { t: 'table', head: ['', 'CCP 1: Pişirme', 'CCP 2: Soğutma', 'CCP 3: Metal dedektör'], rows: [
      ['Tehlike', 'Salmonella', 'Mikrobiyal üreme', 'Metal parça'], ['Kritik limit', '≥ 75 °C', '2 saatte merkez < 5 °C', 'ferromanyetik < 2.0 mm'], ['İzleme', 'Her partiden 2 üründe merkez sıcaklığı', 'Başlangıç / bitiş kaydı', 'Parti başı, ortası, sonu test parçası'],
      ['Düzeltici faaliyet', 'Tekrar pişirme', 'Mikrobiyolojik test, imha', 'Üretimi durdur, kalibre et, tekrar test, imha'], ['Kayıt', 'Pişirme sıcaklık formu', 'Zaman / sıcaklık çizelgesi', 'Dedektör formu']
    ] },
    { t: 'ul', items: [
      'Aynı planda ham madde kabulü, depolama, hazırlık ve nakliye **CCP değildir**.',
      'Slaytta kırmızı kutuya alınan adımlar. **Yoğurt:** pastörizasyon, fermantasyon, ambalajlama. **Patates cipsi:** dilimleme, kızartma, baharatlama ve tatlandırma, ambalajlama.'
    ] }
  ] },
  /* ===================== ET ===================== */
  { id: 'et', title: 'Et ve ürünleri teknolojisi', kisa: 'Et', src: '9-10. hafta · 2-3 soru', blocks: [
    { t: 'table', head: ['Doku', 'Özellik'], rows: [['!!Kas dokusu!!', 'Etin ana yapısı; **aktin ve miyozin** proteinleri'], ['!!Bağ dokusu!!', 'Kolajen, elastin; **etin sertliğini** belirler'], ['!!Yağ dokusu!!', 'Lezzet, sululuk ve aroma']] },
    { t: 'p', text: 'Bileşim: su %65-80, !!protein!! kırmızı ette **%16-22**, beyaz ette **%18-23**; karbonhidrat %1\'in altında; mineraller ve B grubu vitaminler.' },
    { t: 'h', text: 'Et rengi' },
    { t: 'table', head: ['!!Miyoglobin!! formu', 'Ortam', 'Renk'], rows: [['Deoksi-miyoglobin', 'Oksijensiz', '**Mor**'], ['Oksi-miyoglobin', 'Oksijenli', '**Parlak kırmızı**'], ['Met-miyoglobin', 'Oksidasyon, tazelik kaybı', '**Kahverengi**']] },
    { t: 'ul', items: [
      '!!Oksijen, pH, sıcaklık, ışık, yağ oksidasyonu ve depolama süresi!! rengi etkiler.',
      '**Kırmızı kas** (boyun, kürek): çok miyoglobin, çok yağ; düşük sıcaklıkta uzun pişirme. **Beyaz kas** (sırt, but): az miyoglobin, az yağ; hızlı pişirme.'
    ] },
    { t: 'h', text: 'Kesim öncesi ve kesim' },
    { t: 'ul', items: [
      '!!Kötü muamele → şiddetli stres → glikojen tüketimi → düşük kalite.!! Bu yüzden kesimden önce 12-24 saat dinlendirme.',
      'Yem 12 saat önce kesilir, **su verilmeye devam eder** (boş mide = hijyen). Sersemletme: elektrik, kafaya darbe, CO2.',
      'Kan yeterince akıtılmazsa: koyu renk, kötü koku, düşük raf ömrü. Karkas yıkanır ve 0-4 °C\'de bekletilir.'
    ] },
    { t: 'h', text: 'Kesim sonrası değişimler (muhtemel klasik)' },
    { t: 'ol', items: [
      '!!Rigor mortis (ölüm sertliği):!! kesimden sonra **ATP tükenir**, kaslar gevşeyemez, et sertleşir. **6-12 saat** sürer; et soğuk depoda asılı bekletilir. !!Bu dönemde et işlenmez ve pişirilmez.!!',
      '**pH düşüşü (7 → 5.5):** glikojen **laktik aside** dönüşür. Hızı kaliteyi belirler. **Çok hızlı** düşerse soluk, yumuşak, su salan et; **yetersiz** düşerse koyu, sert, kuru et (sebep: kesim öncesi stres, glikojen eksikliği).',
      '**Olgunlaştırma (1-14 gün):** kas içi **enzimler** protein zincirlerini (aktin, miyozin) parçalar, et **yumuşar**, tat ve aroma gelişir.'
    ] },
    { t: 'table', head: ['', 'Kuru olgunlaştırma', 'Yaş olgunlaştırma'], rows: [['Ambalaj', '**Ambalajsız**', '**Vakum ambalaj**'], ['Koşul', '0-4 °C, kontrollü nem ve hava akımı', '0-4 °C'], ['Süre', '**7-45 gün**', '**7-28 gün**'], ['Yüzey', 'Kabuk oluşur', 'Kabuk oluşmaz']] },
    { t: 'h', text: 'Sucuk, sosis, salam' },
    { t: 'table', head: ['Adım', 'Sucuk', 'Sosis', 'Salam'], rows: [
      ['Ham madde', 'Yüksek kaliteli et + %20-30 yağ', 'Et + %20-30 yağ', 'Et + %20-30 yağ'], ['Kıyma ve baharat', 'Var', 'Var', 'Var'], ['Dolum', 'Genellikle **doğal bağırsak**', 'Sentetik / doğal kılıf', '**Emülsiyon** yapılır, sonra dolum'],
      ['İşlem', '!!Fermantasyon!! (oda sıcaklığı, pH düşer)', '**Pişirme veya tütsüleme**', 'Hafif fermantasyon, tütsüleme ve pişirme'], ['Son', 'Kurutma ve olgunlaştırma (2-3 hafta), vakum', 'Soğutma, vakum, paket', 'Olgunlaştırma, paket']
    ] },
    { t: 'p', text: 'Ortak: **tuz, nitrit, baharat**. Kıyma **0-4 °C**\'de yapılır (mikrobiyal güvenlik, homojen karışım).' },
    { t: 'table', head: ['', 'Geleneksel sucuk', 'Isıl işlem görmüş sucuk'], rows: [
      ['Fermantasyon', '!!Uygulanır!! (laktik asit bakterisi)', 'İsteğe bağlı'], ['Isıl işlem', 'Genellikle yok', '**70-85 °C** pastörizasyon'], ['Güvenlik', 'pH düşüşü (**4.9-5.3**), tuz, baharat', 'Isıl işlem'], ['Kurutma', 'Birkaç hafta', 'Hafif veya hiç'],
      ['Aroma', '!!Geleneksel aroma ve tat!!', '!!Oluşmaz / kaybolur!!'], ['Çiğ tüketim', 'Riskli', '!!Risksiz!!'], ['Üretim süresi', '!!Uzun!!', '!!Kısa!!'], ['Raf ömrü', 'Kısa / orta', 'Uzun']
    ] }
  ] },
  /* ===================== ÇAY ===================== */
  { id: 'cay', title: 'Çay teknolojisi', kisa: 'Çay', src: '11. hafta · 3 soru', blocks: [
    { t: 'p', text: '!!Camellia sinensis!!: çok yıllık bitki (ekonomik ömrü 50-100 yıl); 10-30 °C, düzenli ve bol yağış ister. Aynı yapraktan **işleme farkıyla** farklı çaylar elde edilir.' },
    { t: 'table', head: ['Özellik', 'Siyah', 'Beyaz', 'Yeşil', 'Oolong'], rows: [
      ['Yaprak', 'Olgun', 'Genç tomurcuk ve yaprak', 'Genç ve olgun', 'Olgun'], ['Oksidasyon', '**Yüksek**', 'Çok az', 'Çok az', '**Kısmi**'], ['Kateşin', '**Az**', 'Yüksek', '**Çok yüksek**', 'Orta'],
      ['!!Teaflavin!!', 'Belirgin', 'Çok az', 'Çok az', 'Orta'], ['!!Tearubigin!!', 'Yüksek', 'Çok az', 'Çok az', 'Değişken'], ['Dem rengi', 'Koyu kırmızı / kahverengi', 'Açık sarı', 'Sarı / yeşil', 'Sarı / kehribar'],
      ['Tat', 'Güçlü, buruk', 'Hafif, yumuşak', 'Bitkisel, hafif buruk', 'Çiçeksi, meyvemsi'], ['Burukluk', 'Orta-yüksek', 'Az', 'Orta', 'Değişken']
    ] },
    { t: 'table', head: ['Çay', 'Kısaca', 'İşlem sırası'], rows: [
      ['!!Siyah!!', '!!Okside çay!!', 'Soldurma → kıvırma → oksidasyon → kurutma'], ['!!Yeşil!!', '!!Oksidasyona uğratılmadan kurutma!!', '**Sıcaklık uygulaması** → kıvırma → kurutma'], ['Beyaz', 'En az işlem', 'Soldurma → kurutma'],
      ['Oolong', 'Yarı okside', 'Soldurma → kıvırma → **kısa süreli** oksidasyon → kurutma'], ['Sarı', '', 'Sıcaklık uygulaması → kıvırma → 1. kurutma → oksidasyon → 2. kurutma'], ['Pu-erh', '**Fermente**', 'Sıcaklık uygulaması → kıvırma → 1. kurutma → **fermantasyon** → 2. kurutma']
    ] },
    { t: 'h', text: 'Bileşim' },
    { t: 'ul', items: [
      '!!Polifenoller!! (%20-35): en önemli bileşen, antioksidan. !!Kateşinler!!: polifenol, yeşil çayda yüksek (EGCG vb.).',
      '**Kafein** (%2-5): sinir sistemi uyarıcısı. **Teanin:** amino asit. **Tanenler:** burukluk, ağızda kuruluk. **Uçucu yağlar:** çaya özgü aroma.'
    ] },
    { t: 'h', text: 'Hasat' },
    { t: 'ul', items: [
      '!!3 sürgün dönemi:!! mayıs-haziran (!!en değerli sürgün!!; en taze, aromatik, antioksidan), temmuz-ağustos (daha buruk, koyu), eylül-ekim (yüksek tanen).',
      '!!2.5 yaprak!! toplanır: !!yüksek PPO aktivitesi!!, aroma, antioksidan. Odunsu alt kısım alınmaz. Yaprak yaşlandıkça PPO aktivitesi azalır.'
    ] },
    { t: 'h', text: 'Siyah çay üretimi (sayılar slaytla aynı)' },
    { t: 'table', head: ['Aşama', 'Koşul', 'Ne olur?'], rows: [
      ['1. Soldurma', 'Nem **%75-80 → %60-65**; yapay soldurma 32±2 °C, hava akımı', 'Kısmi kurutma'],
      ['2. Kıvırma', 'Orthodoks, Rotorvan, CTC', 'Hücre öz suyu çıkar; !!PPO enzimi ile fenolik maddeler reaksiyona girer!!; yaprak kararmaya başlar'],
      ['3. Oksidasyon', '**26 °C, %90-95 nem, 30-60 dk** hava akımı', 'PPO + O2: !!kateşinler teaflavin (TF) ve tearubigine (TR)!! dönüşür'],
      ['4. Kurutma', '**95-100 °C, 25-30 dk**; nem **%50 → %3-5**', 'Enzim inaktive olur, mikrobiyal güvenlik, renk siyaha döner, şeker karamelize olur, aroma oluşur'],
      ['5. Sınıflandırma', '7 sınıf; 1-2-3 imalat kırığı, 4-7 kırıcıdan', 'Fark **parçacık boyutudur**, kalite farkı önemli değil; 7 numara daha tozlu']
    ] },
    { t: 'tip', text: '!!TF ve TR çayın bilinen kırmızı rengini verir.!! **TF:** parlak altın renk ve **buruk** lezzet. **TR:** **kırmızımsı-kahve** renk.' }
  ] },
  /* ===================== KAHVE ===================== */
  { id: 'kahve', title: 'Kahve teknolojisi', kisa: 'Kahve', src: '11. hafta · 1 soru', blocks: [
    { t: 'ul', items: [
      'Kökboyasıgiller (**Rubiaceae**) familyası, **Coffea** cinsi. Türler: !!Coffea arabica!!, !!Coffea robusta!! (canephora), Coffea liberica.',
      'Bol yağış, **18-24 °C**, don olmayan tropik bölge; yaklaşık **5 yılda** meyve verir.',
      '**Çiğ çekirdek:** kurutulmuş tohum. **Kavrulmuş çekirdek:** çiğ çekirdeğin tekniğine uygun kavrulmuşu.'
    ] },
    { t: 'p', text: '**Üretim:** hasat (elle hasat seçici, daha kaliteli) → !!meyve etinin ayrılması (her meyvede 2 çekirdek)!! → kurutma (**%10-12 nem**) → kabuk soyma → sınıflandırma → paketleme → !!kavurma ve soğutma!! (**180-250 °C**) → öğütme → demleme.' },
    { t: 'table', head: ['', '!!Yaş işleme!!', '!!Kuru işleme!!'], rows: [['Yöntem', '!!Su ile fermente!!', 'Meyveyle birlikte kurutma (genel bilgi)'], ['Tat', '!!Asidik tatlar!!', '!!Daha gövdeli, meyvemsi!!']] },
    { t: 'note', text: 'Slaytta kuru işlemenin yalnız tadı yazıyor; yöntemini genel bilgiyle ekledik.' },
    { t: 'h', text: 'Kavurmanın etkisi' },
    { t: 'ul', items: [
      'Reaksiyonlar **100 °C üzerinde** başlar. Aroma: **karamelizasyon, Maillard**, aldehit, keton, esterler.',
      'Kavurma arttıkça **klorojenik, sitrik ve malik asit düşer**; asetik ve formik asit **önce artar sonra düşer**.',
      'Öğütme inceliği demlemeye göre: French press kaba, espresso ince, Türk kahvesi (ibrik) çok ince.'
    ] }
  ] },
  /* ===================== 4-5. HAFTA ===================== */
  { id: 'fermantasyon', title: 'Fermantasyon', kisa: 'Fermantasyon', src: '4-5. hafta · "4. slayttan klasik" buradan gelebilir', blocks: [
    { t: 'note', text: 'Hoca klasiklerden birinin **4. slayttan** gelebileceğini söylemiş. Dosya sırasında 4. slayt "4-5. hafta": fermantasyon, konserve, MAP, ışınlama. Konserve ve ışınlama kapsam dışı olduğu için geriye **fermantasyon ve MAP** kalıyor. Bu bizim yorumumuz.' },
    { t: 'ul', items: [
      '**Fermantasyon (mayalama):** mikroorganizma faaliyetiyle besin maddelerinin kimyasal olarak değiştiği ve yeni bileşiklerin oluştuğu **biyolojik** proses.',
      '**Sonuçları:** pH düşer, alkol ve organik asit oluşur, faydalı mikroorganizma artar, tat-aroma-yapı değişir.',
      '**Avantajları:** katkı gerektirmez, sindirilebilirlik artar, zararlı maddeler (lektin, laktoz, alerjen) parçalanır, probiyotik artar, raf ömrü uzar.',
      '**Dikkat:** hijyen, yabancı mikroorganizma (C. botulinum), sıcaklık-süre kontrolü.'
    ] },
    { t: 'table', head: ['Tür', 'Mikroorganizma', 'Besini', 'Ürün'], rows: [
      ['Laktik asit', '**Lactobacillus**', 'Laktoz, glikoz, fruktoz, maltoz, sakkaroz', 'Yoğurt, turşu, salam'], ['Alkol (etanol)', '**Saccharomyces cerevisiae**', 'Glikoz, fruktoz, sakkaroz', 'Ekmek, bira, şarap'], ['Asetik asit', '**Acetobacter**', 'Şeker, alkol', 'Sirke'],
      ['Propiyonik asit', '**Propionibacterium**', 'Laktik asit', 'Bazı peynirler'], ['Karma', '**Maya + bakteri**', 'Şekerler, lifler', 'Kefir, kombucha, ekşi maya ekmeği, zeytin']
    ] },
    { t: 'h', text: 'Koruma mekanizması' },
    { t: 'ul', items: [
      '**Düşük pH:** !!düşük asitli gıdalarda kritik pH 4.6; pH < 4.6 güvenli!! (C. botulinum).',
      '**Alkol**, **organik asitler** (hücre zarını ve hücre içini bozar), **besin için yarışma**.',
      '!!Organik asit ve alkolün birlikte etkisi geniş spektrumlu antimikrobiyaldir.!!'
    ] },
    { t: 'table', head: ['Mikroorganizma', 'Geliştiği pH', 'En iyi pH'], rows: [['Bakteri', '4.6-9.0', '6.5-7.5'], ['Maya', '3.0-8.5', '4.5-6.5'], ['Küf', '**2.0-11.0**', '6.5-7.0']] },
    { t: 'table', head: ['Alkol (%)', 'Etki'], rows: [['< 5', 'Önemsiz'], ['5-10', 'Bazı bakteri ve mayalar yavaşlar'], ['10-15', 'Çoğu bakteri önlenir'], ['**> 18**', 'Tüm mikroorganizmalar için **öldürücü**']] }
  ] },
  { id: 'map', title: 'Modifiye atmosfer paketleme (MAP) ve vakum', kisa: 'MAP', src: '4-5. hafta', blocks: [
    { t: 'ul', items: [
      '**MAP:** depolama atmosferinin bileşimi değiştirilerek **sızdırmaz** ambalajda saklama. Mikroorganizma faaliyetini ve reaksiyonları yavaşlatır veya durdurur.',
      '**Azot:** inert, hacmi doldurur. **CO2:** bakteri ve küfün çoğalmasını önler. **O2:** !!tamamen uzaklaştırılmaz!!; canlılığı süren gıdalar ve **et rengi** için gerekir.',
      '**Vakum paketleme:** hava boşaltılır, **başka gaz verilmez**.'
    ] },
    { t: 'table', head: ['', 'Aktif MAP', 'Pasif MAP'], rows: [['Ürün', 'Genellikle meyve-sebze **dışı**', 'Meyve-sebze (canlı)'], ['Nasıl?', 'Vakumla gaz boşaltılır, istenen gaz verilir, kapatılır', 'Gaz değiştirilmez; ürünün **kendi metabolizması** atmosferi oluşturur (1-2 saat ile gün arası)']] },
    { t: 'table', head: ['Gıda', 'N2 %', 'O2 %', 'CO2 %'], rows: [
      ['Meyve-sebze', '80-92', '5-10', '3-10'], ['Taze kırmızı et', '0-5', '**70-80**', '20-30'], ['Et ürünleri', '50-100', '0-30', '20-50'], ['Kümes hayvanları', '20-40', '0-30', '40-60'], ['Süt ürünleri / hazır yemek', '60-70', '-', '30-40'], ['Deniz ürünleri', '40-60', '-', '40-60'], ['Cips', '**100**', '-', '-']
    ] },
    { t: 'table', head: ['Mikroorganizma', 'Oksijen'], rows: [['Aerobik', '!!O2 ihtiyacı var!!'], ['Anaerobik', '!!O2 ihtiyacı yok!!, oksijen zehirli'], ['Fakültatif', 'Varsa kullanır, yoksa anaerobik yaşar'], ['Mikroaerofil', 'Düşük oksijen ister'], ['Aerotolerant', 'Kullanmaz, zarar da görmez']] },
    { t: 'p', text: 'Oksijen varlığında: **lipit oksidasyonu**, enzimatik reaksiyonlar (PPO), vitamin kaybı.' }
  ] },
  /* ===================== 1-2. HAFTA ===================== */
  { id: 'isil', title: 'Isıl işlem: pastörizasyon ve sterilizasyon', kisa: 'Isıl işlem', src: '2. hafta', blocks: [
    { t: 'p', text: '**Amaç:** gıda bileşenlerini koruyarak !!mikrobiyal yükü düşürmek ve patojenleri elimine etmek!! için !!uygun sıcaklık-süre!! uygulamak. Gereken ısı !!mikroorganizmanın türüne, vejetatif / spor formda oluşuna ve pH gibi çevresel faktörlere!! bağlıdır.' },
    { t: 'ul', items: [
      'İnaktivasyon: !!proteinlerin denatürasyonu ve enzimlerin inaktivasyonu!!. En önemli etki **hücre zarının bozulmasıdır**. DNA/RNA bağları kırılır, ribozom bozulur.',
      'Proteinlerin dördüncül yapısı 50-60 °C üzerinde bozulur.'
    ] },
    { t: 'table', head: ['', '!!Pastörizasyon!!', '!!Sterilizasyon!!'], rows: [
      ['Sıcaklık', 'Genellikle 60-80 °C, 30 dk\'ya kadar (ılımlı)', '!!100 °C\'den yüksek!!'], ['Etki', '!!Patojenlerin tümü, bozucuların büyük bölümü!!. Bütün mikroorganizmalar !!yok edilmez!!', '!!Tüm mikroorganizmalar!! hedeflenir'],
      ['Raf ömrü', 'Kısa; **soğuk zincir** gerekir', '!!Daha uzun!!; soğuk zincir şart değil'], ['Örnek', 'Süt, meyve suyu, bira, yumurta', 'UHT süt, et ürünleri']
    ] },
    { t: 'ul', items: [
      'Süt pastörizasyonu (kodeks, 2. hafta slaydı): **72 °C 15 sn** veya **63 °C 30 dk**.',
      'Sütte tamamen ölmesi gerekenler: !!Mycobacterium tuberculosis (verem)!! ve !!Coxiella burnetii (Q humması)!!.',
      '**Termodurik** (Streptococcus, Lactobacillus): yüksek sıcaklıkta canlı kalır ama **gelişemez**. **Termofilik** (Bacillus, Clostridium): yüksek sıcaklıkta **üremeye devam eder**.',
      '**Kuru sterilizasyon** (175 °C, 1 saat): !!gıdalarda uygulanmaz!!; indikatör !!Bacillus subtilis subsp. niger!!. **Yaş sterilizasyon** (buhar, 120-135 °C): indikatör !!Bacillus stearothermophilus!!.',
      '!!Ticari sterilizasyon mutlak sterilizasyon sağlamaz;!! bozulma sebebi olan !!vejetatif ve spor!! formdakiler inhibe edilir. Kalanlar raf ömrü boyunca sorun çıkarmaz.',
      '**UHT:** !!135-150 °C, 2-4 sn!!; borusal sistem, ani soğutma, aseptik ambalaj.'
    ] }
  ] },
  { id: 'kurutma', title: 'Muhafaza yöntemleri, su aktivitesi ve kurutma', kisa: 'aw ve kurutma', src: '2. hafta', blocks: [
    { t: 'table', head: ['Fiziksel', 'Kimyasal', 'Biyolojik'], rows: [['Kurutma, ısıl işlem, vakumlama, soğutma', 'Tuzlama, sirke ilavesi, katkı maddesi', 'Fermantasyon, bakteriyosin, probiyotik kültür']] },
    { t: 'table', head: ['Mikroorganizmaya etkisi', 'Yöntem'], rows: [['Öldürme', 'Yüksek sıcaklık'], ['Gelişimi yavaşlatma', 'Düşük sıcaklık, aw düşürme, MAP, asitliği artırma, katkı'], ['Bulaşmayı önleme', 'Aseptik çalışma, ambalajlama, dekontaminasyon']] },
    { t: 'ul', items: [
      '**Su aktivitesi (aw):** gıdadaki **serbest suyun** göstergesi. aw = gıdadaki suyun buhar basıncı ÷ !!aynı sıcaklıktaki!! saf suyun buhar basıncı.',
      '!!Nem içeriğiyle ilişkilidir ama farklı kavramlardır.!! Nem toplam suyu, aw mikroorganizmanın **kullanabildiği** suyu anlatır. Nem azaldıkça aw azalır.',
      '!!Yüksek aw reaksiyonları ve mikrobiyal faaliyeti hızlandırır.!!',
      '**Kurutmanın esası:** !!suyu, mikroorganizma ve reaksiyonlar için gerekli seviyenin altına indirmek.!!'
    ] },
    { t: 'table', head: ['Gıda', 'Nem %', 'aw'], rows: [['Taze et', '65-75', '0.98'], ['Süt', '87', '0.98'], ['Peynir', '50', '0.95'], ['Ekmek', '35-45', '0.95'], ['Kuru meyve', '15-25', '0.60-0.70'], ['Bal', '17-20', '**0.55**'], ['Bisküvi', '2-5', '**0.30-0.50**']] },
    { t: 'p', text: '**Ön işlemler:** temizleme, ayıklama-sınıflandırma, soyma-doğrama, **haşlama** (enzim inaktivasyonu, renk korunur), kükürtleme / tuzlu su, süzme.' },
    { t: 'table', head: ['Kurutma', 'Özellik'], rows: [
      ['Güneşte', 'Ucuz, uzun, iklime bağlı; !!hijyen riski, çevreden bulaşma!!'], ['Sıcak hava', 'Kısa, kontrollü, hijyenik; yüksek enerji, besin kaybı'], ['Vakumlu', 'Düşük sıcaklık, hızlı kuruma'], ['Tambur', 'Yüzeyle doğrudan temas, yüksek sıcaklık, **yüksek besin kaybı**'],
      ['Sprey', '**Sıvı** gıdadan **toz** ürün'], ['Dondurarak', '**En kaliteli** ürün; uzun, **en pahalı**'], ['Radyasyon', 'İnfrared / mikrodalga; kısa, hassas kontrol ister']
    ] }
  ] },
  { id: 'bozulma', title: 'Gıdalarda bozulma', kisa: 'Bozulma', src: '1. hafta', blocks: [
    { t: 'p', text: '**Bozulma:** gıdanın tüketilemeyecek hale gelmesi; renk, tat, koku ve yapıda istenmeyen değişim. Sonuç: **sağlık, kalite ve ekonomik kayıp**.' },
    { t: 'table', head: ['!!Fiziksel!!', '!!Kimyasal!!', '!!Mikrobiyal!!'], rows: [['Sıcaklık, nem ve aw, ışık, darbe', 'Enzimatik ve enzimatik olmayan reaksiyonlar', 'Bakteri, maya, küf']] },
    { t: 'table', head: ['Enzim', 'Hedefi', 'Sonuç'], rows: [['PPO (polifenol oksidaz)', 'Polifenoller', 'Kararma'], ['Lipaz', 'Yağ', 'Acılaşma'], ['Proteaz', 'Protein', 'Koku ve doku bozulması'], ['Amilaz', 'Nişasta', 'Tatlılık değişimi'], ['Pektinaz', 'Pektin', 'Yumuşama, bulanıklık'], ['Laktaz', 'Laktoz', 'Asitlik artışı']] },
    { t: 'ul', items: [
      '**Enzimatik olmayan:** Maillard (indirgen şeker + amino asit + ısı), karamelizasyon (şeker + ısı), oksidasyon (yağ asidi + O2 → ransidite), pigment bozulması (asitle renk değişimi).',
      '**Enzimi önleme:** ısıl işlem, asitlik, soğuk, atmosferi değiştirme, antioksidan.',
      '**Bakteri:** ekşi tat, gaz, şişme, toksin. **Maya:** alkol, asit, gaz. **Küf:** mikotoksin, renk bozulması.',
      'Mikrobiyal faaliyet için tehlikeli aralık **5-60 °C**.'
    ] },
    { t: 'table', head: ['Mikroorganizma', 'En düşük aw'], rows: [['Patojen bakteri', '0.91-0.95'], ['Küf', '0.80'], ['Halofilik bakteri', '0.75'], ['Ozmofilik maya', '**0.60**']] },
    { t: 'note', text: 'Peynirin su aktivitesi 1. hafta slaydında 0.90, 2. haftada 0.95 yazıyor.' }
  ] },
  { id: 'bilesim', title: 'Gıdaların bileşimi', kisa: 'Bileşim', src: '1. hafta', blocks: [
    { t: 'table', head: ['Bileşen', 'Enerji', 'Bilinecekler'], rows: [
      ['Karbonhidrat', '4 kcal/g', 'C, H, O. Monosakkarit: glikoz, fruktoz, galaktoz. Disakkarit: sakkaroz, laktoz, maltoz. Polisakkarit: nişasta, glikojen, selüloz'],
      ['Protein', '4 kcal/g', 'C, H, O, **N** (bazılarında S). 11 + 9 esansiyel amino asit. Hayvansal protein **tam protein**'],
      ['Yağ', '**9 kcal/g**', 'ADEK emilimi, hormon, yalıtım. Doymamış: sıvı (MUFA, PUFA). Doymuş: katı'],
      ['Vitamin', '**Vermez**', 'Yağda çözünen **ADEK**; suda çözünen **B ve C** (depolanmaz)'],
      ['Mineral', '**Vermez**', 'İnorganik. Makro: günde 100 mg\'dan fazla, mikro: 100 mg\'dan az'],
      ['Lif', '**Vermez**', 'Karbonhidrat grubu, sindirilmez. Çözünür: jel (yulaf, elma). Çözünmez: bağırsağı hızlandırır (kepek)']
    ] },
    { t: 'table', head: ['Eksikliği', 'Sonuç'], rows: [['Demir', 'Kansızlık'], ['İyot', 'Guatr'], ['Kalsiyum', 'Kemik erimesi, raşitizm'], ['Potasyum', 'Kas krampı'], ['Flor', 'Diş çürüğü']] },
    { t: 'p', text: '**K** pıhtılaşma · **C** demir emilimi · **B9** (folik asit) DNA ve gebelik · **B12** yalnız hayvansal gıdada · **A** görme · **D** kemik · **E** antioksidan.' }
  ] },
  /* ===================== 6-7. HAFTA ===================== */
  { id: 'meyve-sebze', title: 'Meyve suyu, reçel, marmelat ve salça', kisa: 'Meyve-sebze', src: '6. hafta (turşu hariç)', blocks: [
    { t: 'ul', items: [
      '**Solunum** hızı yüksek ürün çabuk bozulur (muz, brokoli, çilek, marul). **Etilen:** olgunlaşma hormonu; üretenler elma, muz, avokado, domates, kivi.',
      'Fizyolojik bozulma: **solma** (su kaybı), **yumuşama** (hücre duvarı), renk değişimi, aroma kaybı.'
    ] },
    { t: 'table', head: ['Ürün', 'Meyve oranı', 'Su ve şeker'], rows: [['Meyve suyu', '**%100**', 'Eklenmez'], ['Nektar', '**%25-50**', 'Eklenir'], ['Meyveli içecek', '**< %10**', 'Eklenir; aroma ve katkı da']] },
    { t: 'ul', items: [
      '**Presleme:** yalnız fiziksel (elma, üzüm, narenciye). **Ekstraksiyon:** mekanik + kimyasal + enzimatik; posalı meyvelerde (şeftali, kayısı), verim yüksek.',
      '**Durultma (klarifikasyon) = depektinizasyon + berraklaştırma.** Pektolitik ve amilotik enzimler; jelatin (+), bentonit (−), kizelzol (−). Filtrasyondan daha ileri ayırır.',
      '**Reçel:** meyve parçaları iri. **Marmelat:** meyve ezmesi, parça yok. Pişirme: %60-65 şeker, ~105 °C, pH 3.0-3.5.',
      '!!HMF riski!! (5-hidroksimetilfurfural): **basit şeker + asit + ısı**. !!Bal, reçel!!, karamelize ürün, ekmek kabuğu. Kanserojen; bu yüzden !!düşük sıcaklıkta reçel üretimi!! gerekir (vakumlu kazan).'
    ] },
    { t: 'table', head: ['!!Pektin!!', '!!Jel mekanizması!!', '!!Şeker!!', 'Sıcaklık', 'Jel', 'Reçel'], rows: [
      ['!!Yüksek metoksilli (HM)!!', '!!Asit + şeker!! (hidrojen bağı)', '!!Yüksek, %55-65!!', '> 80 °C', 'Sert, kırılgan', 'Geleneksel'],
      ['!!Düşük metoksilli (LM)!!', '!!Ca²⁺ köprüleri!! (yumurta kutusu)', '!!Yok!! (tat için)', '60-80 °C', 'Daha yumuşak', 'Diyet'],
      ['!!Amide pektin (LMA)!!', '!!Ca²⁺ köprüleri, daha az kalsiyum!!', '!!Yok!! (tat için)', '70-75 °C', 'Yumuşak, esnek, ısıya dayanıklı', 'Diyet']
    ] },
    { t: 'ul', items: [
      '**Salça:** domates veya kırmızı biber püresinin suyu buharlaştırılır. !!Isıl işlem 85-90 °C, 3-5 dk!!: !!pektinaz!! inaktive olur, kıvam ve renk korunur. Sonra **vakumda 60-70 °C**\'de **30-36 °Bx**\'e kadar.',
      'Salçada kalite: renk, kıvam, serum ayrılması, siyah-kırmızı benek, kaba lif, küf sayısı.'
    ] }
  ] },
  { id: 'tahil-urun', title: 'Tahıl teknolojisi: nişasta, gluten, un, ekmek, Maillard', kisa: 'Tahıl', src: '7. hafta', blocks: [
    { t: 'ul', items: [
      'Tane: **kepek** (lif, mineral, B vitamini), **endosperm** (nişasta, protein), **ruşeym** (yağ, enzim). !!Karbonhidrat!! **%65-75**, protein %8-12.',
      '**Bin tane ağırlığı** ve **hektolitre ağırlığı** !!yüksekse tane dolgun ve kalitelidir!!. Sert tane: yüksek protein, düşük nem, **irmik**. Yumuşak tane: ince un.',
      'Depolama nemi **%12-14**; %14 üstünde küf ve mikotoksin. !!Silo: büyük miktar, uzun süreli depolama.!!'
    ] },
    { t: 'h', text: 'Nişasta ve gluten' },
    { t: 'ul', items: [
      'Nişasta bir !!karbonhidrattır!!, !!amiloz ve amilopektinden!! oluşur. **Jelleşme 60-80 °C** ve su ile: amiloz çözünür, **dallanmış amilopektin** suyu tutup viskoziteyi artırır.',
      '**Gluten = gliadin + glutenin**; bitkisel bir !!protein!!. Mayalanma gazını tutup hamuru kabartır, !!esneklik ve elastikiyet!! verir. **Gliadin akışkanlık, glutenin elastikiyet** kazandırır.',
      '!!Her tahılda bulunmaz:!! buğday (yüksek), çavdar (orta), arpa (düşük). Yulaf, mısır, pirinç, karabuğdayda yok.',
      '!!Çölyak!!: bağırsak villusları zarar görür; hastalar !!tamamen glutensiz!! beslenmeli. !!Gluten hassasiyetinde!! tüketimi sınırlamak yeter.'
    ] },
    { t: 'h', text: 'Un ve analizleri' },
    { t: 'ul', items: [
      '**Taş değirmen:** !!kepek kısmen una geçer, tam tahıl unu, yüksek besin değeri, düşük kapasite!!. **Valsli (modern):** !!beyaz un, yüksek verim, daha düşük besin!!.',
      '!!Triticum aestivum: ekmeklik.!! !!Triticum durum: makarnalık.!!'
    ] },
    { t: 'table', head: ['Test', 'Neyi gösterir?'], rows: [['Granülometri', 'Parçacık boyutu'], ['!!Protein (gluten) + asetat!!', '!!Protein içeriği ve kalitesi!!'], ['!!Falling number!!', '!!α-amilaz aktivitesi. Yüksek değer = düşük enzim = ekmeğe uygun!!'], ['!!Farinograf!!', '!!Su absorpsiyonu, karışma özelliği, viskozite!!'], ['!!Extensograf!!', '!!Hamurun uzama ve dayanıklılığı!!']] },
    { t: 'h', text: 'Ekmek, mısır ekmeği, makarna' },
    { t: 'table', head: ['', 'Ekmek', 'Mısır ekmeği', 'Makarna'], rows: [
      ['Un', '!!T. aestivum!!', 'Mısır unu', '!!T. durum!!'], ['Kabarma', '!!Maya (S. cerevisiae), CO2!!', '!!Kabartma ajanı!!', 'Yok'], ['Fermantasyon', 'Var', '!!Yalnız buğday unu eklenirse!!', '!!Yok!!'], ['Son işlem', 'Pişirme 200-250 °C', 'Pişirme 180-200 °C', 'Ekstrüzyon ve kurutma']
    ] },
    { t: 'h', text: 'Maillard reaksiyonu' },
    { t: 'ul', items: [
      '!!Amino asit + indirgen şeker + yüksek ısı.!! !!Karamelizasyon değildir!! (o yalnız şeker + ısı).',
      '!!Kahverengi renk ve karakteristik aroma!! (ekmek, kavrulmuş et, kahve). Besin kaybı olur. !!İleri ürünleri kanserojen olabilir!! (heterosiklik aminler); !!aşırı pişirmeden kaçınılır!!.'
    ] },
    { t: 'note', text: 'Slayttaki tam buğday tablosunda kabuk ~%85, endosperm ~%15 yazıyor. Genel bilgiye göre oranlar bunun tersidir (tanenin çoğu endospermdir). Sayı sorulursa hocaya sor.' }
  ] },
  /* ===================== YAĞ, ÇİKOLATA ===================== */
  { id: 'yag', title: 'Yağ teknolojisi', kisa: 'Yağ', src: '9-10. hafta', blocks: [
    { t: 'ul', items: [
      '!!Yağ: trigliserit yapı!! = gliserol + 3 yağ asidi.',
      '**Mekanik presleme** (soğuk / sıcak): zeytin, ayçiçek, susam. **Solvent ekstraksiyonu** (hekzan): ayçiçek, soya, kanola; !!yüksek verim!!.'
    ] },
    { t: 'table', head: ['İstenmeyen madde', 'Zararı'], rows: [['!!Serbest yağ asitleri!!', 'Asitlik artar, tat bozulur, oksidasyon hızlanır'], ['!!Fosfolipitler (gumlar)!!', 'Bulanıklık, ısıtınca köpürme, çökelti'], ['!!Tat ve koku maddeleri!!', 'Acı, yanık tat'], ['!!Metal iyonları!!', 'Oksidasyonda **katalizör**'], ['!!Mumlar!!', '**Soğukta bulanıklaşma**, tortu']] },
    { t: 'h', text: 'Rafinasyon (ham yağ rafine edilir, !!zeytinyağı hariç!!)' },
    { t: 'table', head: ['Basamak', 'Ne giderilir?', 'Nasıl?'], rows: [['!!Degumming!!', 'Fosfolipitler', 'Su veya asitle çöktürme'], ['!!Nötralizasyon!!', 'Serbest yağ asitleri', '**NaOH** ile sabunlaştırma'], ['!!Ağartma!!', 'Renk maddeleri, metaller', 'Toprak, aktif karbon'], ['!!Deodorizasyon!!', 'Uçucu tat ve koku', '180-260 °C + vakum'], ['!!Winterizasyon!!', 'Mumlar', 'Ayçiçek ve mısır yağında önemli']] },
    { t: 'ul', items: [
      '**Hidrojenizasyon:** H2 ile sıvı yağ yarı katı olur; stabilite artar ama **trans yağ riski** var. **İnteresterifikasyon:** yağ asitlerinin yeri değişir, **trans yağ oluşmaz**. **Fraksiyonlama:** kontrollü soğutmayla katı-sıvı ayrımı.',
      'Kalite: !!asitlik!! (serbest yağ asidi), !!peroksit!! (**birincil** oksidasyon), anisidin (**ikincil** oksidasyon, aldehit), totoks (toplam), **iyot sayısı** (doymamışlık), sabunlaşma sayısı (zincir uzunluğu; yüksekse kısa zincir).',
      'Zeytinyağı asitliği (en çok): **natürel sızma 0.8**, natürel birinci 2, rafine 0.3, riviera 1. Peroksit hepsinde en çok 20.',
      'Koruma: antioksidan (BHT, BHA, tokoferol), koyu ambalaj, azot, soğuk depo.'
    ] },
    { t: 'note', text: 'Sabun slaydında NaCl ve KCl yazıyor. Kimyasal olarak katı sabun **NaOH**, sıvı sabun **KOH** ile yapılır; yan ürün gliserindir.' }
  ] },
  { id: 'cikolata', title: 'Çikolata teknolojisi', kisa: 'Çikolata', src: '11. hafta (şekerleme hariç)', blocks: [
    { t: 'p', text: 'Kakao çekirdeği → !!fermantasyon!! → kurutma → !!kavurma!! → kabuk ayırma → öğütme ve formülasyon → rafinasyon → !!konçlama!! → !!temperleme!! → kalıplama → soğutma → paketleme.' },
    { t: 'table', head: ['İşlem', 'Amaç', 'Bilinecekler'], rows: [
      ['!!Fermantasyon!!', 'Aroma öncülleri', 'Maya, laktik ve asetik asit bakterileri'], ['Kurutma', 'Nem ve aw düşer', '%6-8 nem'], ['!!Kavurma!!', 'Aroma ve renk', '110-150 °C; !!Maillard!!, karamelizasyon'], ['Rafinasyon', 'Pürüzsüz doku', '**15-30 µm** parçacık'],
      ['!!Konçlama!!', 'Lezzet, aroma, akış', 'Karıştırma + sabit sıcaklık; nem ve istenmeyen aroma uzaklaşır'], ['!!Temperleme!!', 'Kararlı yağ kristali', '!!Isıtma-soğutma-ısıtma!!; **βV (Form 5)**; parlak yüzey, 33-34 °C\'de erir']
    ] },
    { t: 'table', head: ['Temperleme (°C)', 'Bitter', 'Sütlü', 'Beyaz'], rows: [['1. Eritme', '45-50', '40-45', '40-45'], ['2. Soğutma', '27-28', '26-27', '25-26'], ['3. Yeniden ısıtma', '31-32', '29-30', '28-29']] },
    { t: 'ul', items: [
      '!!Yağ çiçeklenmesi!!: yanlış temperleme ve sıcaklık dalgalanması sonucu **yağ göçü**. !!Şeker çiçeklenmesi!!: **nem** yoğuşup buharlaşınca şeker yeniden kristalleşir.',
      '**Beyaz çikolata:** kakao **yağı**, şeker, süt bileşenleri (kakao kitlesi yok).'
    ] }
  ] },
  /* ===================== 13. HAFTA ===================== */
  { id: 'katki', title: 'Gıda katkı maddeleri ve E kodları', kisa: 'Katkı', src: '13. hafta', blocks: [
    { t: 'p', text: '**Katkı maddesi:** üretim, işleme, ambalajlama veya depolamada **teknolojik işlev** için katılan, normalde tek başına gıda olarak tüketilmeyen madde.' },
    { t: 'table', head: ['Grup', 'E kodu', 'Görevi', 'Örnek'], rows: [
      ['Renklendirici', '**E100-199**', 'Renk', 'Kurkimin E100, tartrazin E102, karoten E160a'], ['Koruyucu', '**E200-299**', 'Mikrobiyal gelişimi baskılar', 'Sorbik asit E200-203, benzoik asit E210-213, sülfit E220-228, nitrit E249-250'], ['Antioksidan', '**E300-399**', 'Oksidasyonu geciktirir', 'Askorbik asit E300, tokoferol E306-309, BHA E320, BHT E321'],
      ['Emülgatör, stabilizatör, kıvam artırıcı, jelleştirici', '**E400-499**', 'Emülsiyon, kararlılık, viskozite, jel', 'E471, karragenan E407, ksantan E415, guar E412, pektin E440, agar E406'], ['Diğer', '**E500-599**', 'Asitlik, kabarma, topaklanma', ''], ['Tatlandırıcı', '**E900+**', 'Tatlılık', 'Aspartam E951, sukraloz E955, ksilitol E967']
    ] },
    { t: 'trap', text: 'Gruplamanın istisnaları var: **lesitin E322** emülgatördür, **sorbitol E420** tatlandırıcıdır.' },
    { t: 'ul', items: [
      '**ADI:** kabul edilebilir günlük alım (mg/kg vücut ağırlığı/gün). Sorbik asit ADI = 11 → 70 kg birey için **11 × 70 = 770 mg/gün**. Değerlendirenler: **JECFA** (FAO/WHO), **EFSA**. Her katkının ADI\'si olmak zorunda değil (tokoferol, C vitamini).',
      '"Kesin zararlıdır" **yanlış**. Etki !!miktara!!, süreye ve bireysel duyarlılığa bağlıdır. Doğal olan da zararlı olabilir. İzinli katkı **her gıdada kullanılamaz**. Güvenlik yeniden değerlendirilebilir.',
      'Etikette katkının **genel grubu** ile **adı veya E kodu** yazılır.'
    ] },
    { t: 'table', head: ['Katkı', 'İzinli', 'Yasak'], rows: [['Askorbik asit (E300)', 'Buğday unu üretimi', 'Ekmeğe doğrudan ekleme'], ['Kıvam artırıcı', 'İzinli soslar', 'Çiğ döner karışımı'], ['Emülgatör', 'Dondurma, fırıncılık', '**Fermente sucuk**'], ['Renklendirici', 'Şekerleme, içecek', 'Pastırma kaplaması, bazı yöresel helvalar'], ['Sinameki gam (E427)', 'İzinli gıdalar', 'Isıl işlem görmüş et ürünleri']] }
  ] },
  { id: 'ambalaj', title: 'Gıda ambalajları', kisa: 'Ambalaj', src: '13. hafta', blocks: [
    { t: 'p', text: '**İşlevleri:** koruma · taşıma ve depolama · raf ömrünü destekleme · bilgilendirme · pazarlama ve kullanım kolaylığı.' },
    { t: 'table', head: ['Ambalaj', 'Tanım', 'Örnek'], rows: [['Birincil', 'Gıdayla **doğrudan temas** eder', 'Meyve suyu kutusu'], ['İkincil', 'Birincilleri bir arada tutar', 'Koli'], ['Üçüncül', 'Toplu taşıma', 'Streçli palet']] },
    { t: 'table', head: ['', 'Cam', 'Metal'], rows: [['Gaz ve nem bariyeri', 'Çok yüksek', 'Çok yüksek'], ['Işık bariyeri', 'Renge bağlı', 'Çok yüksek'], ['Kırılma', 'Yüksek', 'Düşük'], ['Korozyon', 'Yok', '**Yüksek**']] },
    { t: 'table', head: ['Plastik', 'Kod', 'Özellik', 'Kullanım'], rows: [
      ['**PET**', '1', 'Şeffaf, hafif, **CO2 ve O2 bariyeri iyi**, ısıya dayanıksız', 'Su, gazlı içecek, yağ şişesi'], ['**HDPE**', '2', 'Sert, kimyasala dayanıklı, nem bariyeri iyi', 'Süt şişesi, bidon'], ['**LDPE**', '4', 'Esnek, yumuşak, O2 bariyeri düşük', 'Ekmek poşeti'], ['**PP**', '5', 'Erime 160-170 °C, **soğukta kırılgan**', 'Yoğurt, margarin, hazır yemek kabı'],
      ['**PS**', '6', 'GPPS şeffaf-sert, HIPS darbeye dayanıklı, EPS köpük', 'Kap, tepsi'], ['**PA, EVOH**', '7', '**Çok yüksek O2 bariyeri**; nemle bariyer düşer', 'Vakumlu ambalaj, et, peynir']
    ] },
    { t: 'p', text: '**Tetrapak:** çok katmanlı (polietilen, alüminyum folyo, karton); farklı malzemelerin olumlu özelliklerini birleştirir.' }
  ] },
  { id: 'mevzuat', title: 'Gıda mevzuatı ve etiket', kisa: 'Mevzuat', src: '13. hafta', blocks: [
    { t: 'ul', items: [
      '**Gıda mevzuatı:** üretimden tüketiciye bütün aşamalarda uyulacak yasal kurallar. **Amaç:** tüketici sağlığı, taklit ve tağşişi önleme, kalite, doğru bilgilendirme, ticarette ortak kural.',
      '**Kanun** temel çerçeveyi, **yönetmelik** kanunun nasıl uygulanacağını, **tebliğ** belirli bir ürünün teknik kurallarını belirler.',
      '**5996 sayılı Kanun:** Veteriner Hizmetleri, Bitki Sağlığı, Gıda ve Yem Kanunu. **Türk Gıda Kodeksi** bu kanun kapsamında **Tarım ve Orman Bakanlığı** tarafından hazırlanır.',
      'Listede !!17 yönetmelik, 88 tebliğ, 4 katalog / kılavuz!! var. Tebliğ örneği: Bal 2020/7, Zeytinyağı 2017/26, Ekmek 2012/2.',
      '**İşletmenin sorumlulukları:** kayıt ve onay, hijyen, HACCP, **izlenebilirlik**, geri çekme.',
      '**Etikette:** ad ve içindekiler, alerjen, net miktar, tarih, saklama koşulu, işletmeci adı-adresi, beslenme bildirimi.',
      '**STT:** son tüketim tarihi. **TETT:** tavsiye edilen tüketim tarihi.',
      '**Aykırılıkta:** arzın engellenmesi, geri çekme / toplatma, imha, idari para cezası. Denetim planlı veya plansız olabilir.'
    ] }
  ] }
];
})();
