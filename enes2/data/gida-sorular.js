/* Gıda Teknolojisi ve Gıda Güvenliği final soruları · Enes
   Konu özetleri data/gida.js içinde (App.gidaKonu). Bu dosya dersi kaydeder.
   mc: ilk şık doğru cevaptır, site karıştırır. iki(): iki boşluklu soru (gerçek sınavda 12 soruda 15 boşluk var). */
(function () {
var Q = App.Q, mc = Q.mc, tf = Q.tf, fill = Q.fill, op = Q.op;

// iki boşluklu soru: a ve b kabul edilen yazılışlar; sirali=true ise yer değiştiremez
function iki(topic, q, a, b, exp, sirali) {
  a = [].concat(a); b = [].concat(b);
  var ans = [a[0] + ', ' + b[0]];
  a.forEach(function (x) { b.forEach(function (y) {
    ans.push(x + ' ' + y, x + ' ve ' + y);
    if (!sirali) ans.push(y + ' ' + x, y + ' ve ' + x);
  }); });
  var o = fill(topic, q, ans, exp); o.iki = true; return o;
}
function muhtemel(o) { o.src = 'Muhtemel klasik'; return o; }

App.course({
  id: 'gida', short: 'Gıda Teknolojisi', title: 'Gıda Teknolojisi ve Gıda Güvenliği',
  desc: 'Süt, et, çay, kahve ve HACCP önde; hocanın söylediği dağılıma göre 3 sınav provası ve PDF ders notu.',
  sinav: 'gida',
  pdf: { href: 'notlar/Gida_Teknolojisi_Final_Notu.pdf', ad: 'PDF ders notu' },
  lead: 'Hocanın söylediği sınav: **15 çoktan seçmeli, 12 boşluk doldurma (15 boşluk), 11 doğru/yanlış, 4 klasik**. Süt teknolojisinden 7, çaydan 3, etten 2-3, kahveden 1, son slayttan (HACCP) 2 soru gelecek; son slaytın biri klasik. **Sorumlu değilsin:** ışınlama, konserve, turşu, şekerleme, soğutma, dondurma. Konular bu önceliğe göre sıralı. !!Kırmızı yazılar!! hocanın slaytta kırmızıyla vurguladığı yerlerdir.',
  format: 'Provalar hocanın söylediği dağılımla kuruldu: **15 test + 12 boşluk sorusu (15 boşluk) + 11 D/Y + 4 klasik**; süt 7, çay 3, et 3, kahve 1, HACCP 2 soru. İki boşluklu sorularda iki cevabı araya **virgül** koyarak yaz. Soru başına puan bilinmediği için puanlama bizim varsayımımız (klasik 3, diğerleri 1). Denemeler **sınav modunda** açılır; **pratik** modunda her soru anında kontrol edilir.',
  traps: [
    { t: '**HACCP adımları sırayla:** akış şeması → tehlike ve risk analizi → CCP → kritik limit → izleme → düzeltici faaliyet → doğrulama → kayıt.', topic: 'ggys' },
    { t: '**LTLT 63 °C 30 dk · HTST 72 °C · UHT 135-150 °C 2-4 sn.** HTST süresi süt slaydında 20 sn, diğer slaytlarda 15 sn.', topic: 'sut' },
    { t: '**Yoğunluk** su hilesini gösterir ama kesin değildir; **donma noktası (−0.5 °C) kesin göstergedir**.', topic: 'sut' },
    { t: '**Filtrasyon** büyük maddeleri, **klarifikasyon** santrifüjle küçük maddeleri ayırır. **Standardizasyon** yağ ayarı, **homojenizasyon** yağ globülü küçültme.', topic: 'sut' },
    { t: 'Yoğurt: L. bulgaricus + S. thermophilus, **43-45 °C**, bitiş **pH 4.6-4.7**. Set tipi ambalajda, karıştırılmış tankta mayalanır.', topic: 'sut-urun' },
    { t: '**Rennet (kimozin) kazeini pıhtılaştırır.** Pıhtı kesilince ayrılan sıvı **PAS**; BOİ yüksek olduğu için çevreye atılamaz.', topic: 'sut-urun' },
    { t: '**Rigor mortis:** ATP biter, kas gevşeyemez, et sertleşir. **Olgunlaştırma:** enzimler proteini parçalar, et yumuşar.', topic: 'et' },
    { t: 'Kesim sonrası pH **7 → 5.5**. Hızlı düşerse soluk, yumuşak, sulu; yetersiz düşerse koyu, sert, kuru et.', topic: 'et' },
    { t: '**Siyah çay:** soldurma → kıvırma → oksidasyon → kurutma. **Yeşil çayda** önce ısı uygulanır, oksidasyon yoktur. Oolong yarı okside, pu-erh fermente.', topic: 'cay' },
    { t: 'PPO enzimi **kateşinleri** teaflavin ve tearubigine çevirir. **TF** parlak altın renk ve burukluk, **TR** kırmızımsı-kahve renk.', topic: 'cay' },
    { t: 'Kahvede **yaş işleme asidik**, **kuru işleme gövdeli ve meyvemsi** tat verir. Kavurma arttıkça klorojenik asit azalır.', topic: 'kahve' },
    { t: '**GMP** "üretim nasıl yapılmalı", **GHP** "hijyen nasıl sağlanmalı". GMP daha geniştir; ikisi de HACCP\'in ön koşuludur.', topic: 'ggys' },
    { t: 'Kritik pH **4.6**: altındaki gıdalar C. botulinum açısından güvenli.', topic: 'fermantasyon' },
    { t: '**Maillard** = amino asit + indirgen şeker + ısı. **Karamelizasyon** = yalnız şeker + ısı.', topic: 'tahil-urun' }
  ],
  rules: {
    sut: 'Filtrasyon büyük, klarifikasyon küçük maddeler. Standardizasyon yağ ayarı, homojenizasyon yağ globülü. LTLT 63 °C 30 dk, HTST 72 °C, UHT 135-150 °C 2-4 sn.',
    'sut-urun': 'Yoğurt: 43-45 °C, pH 4.6-4.7. Set tipi ambalajda, karıştırılmış tankta. Rennet kazeini pıhtılaştırır; PAS ayrılır.',
    ggys: 'Akış şeması → tehlike analizi → CCP → kritik limit → izleme → düzeltici faaliyet → doğrulama → kayıt.',
    et: 'Rigor mortis (ATP biter, sertlik) → pH 7\'den 5.5\'e → olgunlaştırma (enzim, yumuşama). Oksi parlak kırmızı, deoksi mor, met kahverengi.',
    cay: 'Siyah: soldurma, kıvırma, oksidasyon, kurutma. PPO kateşini TF ve TR\'ye çevirir. Yeşil: önce ısı, oksidasyon yok.',
    kahve: 'Yaş işleme asidik, kuru işleme gövdeli ve meyvemsi. Kavurma 180-250 °C.',
    yag: 'Degumming fosfolipit, nötralizasyon serbest yağ asidi, ağartma renk, deodorizasyon koku, winterizasyon mum.',
    cikolata: 'Fermantasyon → kavurma → rafinasyon → konçlama → temperleme (Form 5).',
    katki: 'E100 renk, E200 koruyucu, E300 antioksidan, E400 kıvam ve emülgatör, E500 asitlik ve kabarma, E900 tatlandırıcı.',
    ambalaj: '1 PET, 2 HDPE, 4 LDPE, 5 PP, 6 PS, 7 PA ve EVOH.',
    mevzuat: 'Kanun çerçeve, yönetmelik uygulama, tebliğ ürüne özgü kural.'
  },
  topics: App.gidaKonu,

  bank: [
    /* ---------- süt ---------- */
    mc('sut', 'Sütün ana protein fraksiyonu ve peynirde pıhtılaşmanın temeli olan protein hangisidir?', ['Kazein', 'β-laktoglobulin', 'α-laktalbumin', 'Laktoferrin', 'Serum albümini'], 'Kazein süt proteinlerinin %78-82\'sidir; diğerleri serum (whey) proteinidir.'),
    mc('sut', 'Süte su katıldığının **kesin** göstergesi hangisidir?', ['Donma noktası', 'Yoğunluk', 'Renk', 'Yağ oranı', 'Somatik hücre sayısı'], 'Yoğunluk da değişir ama kesin sonuç vermez. Normal donma noktası ortalama −0.5 °C.'),
    mc('sut', 'Protein, yağ ve kurumadde oranı en yüksek süt hangisidir?', ['Koyun', 'İnek', 'Keçi', 'Kısrak', 'Kadın'], 'Koyun: protein 5.5, yağ 7.4, kurumadde 19.3.'),
    mc('sut', 'Laktoz oranı en yüksek süt hangisidir?', ['Kadın', 'İnek', 'Koyun', 'Keçi', 'Kısrak'], 'Kadın sütü %7.0, kısrak %6.2, inek %4.7.'),
    mc('sut', 'Klarifikasyonu filtrasyondan ayıran özellik hangisidir?', ['Santrifüjle küçük ve çok küçük maddeleri ayırması', 'Yalnız büyük yabancı maddeleri tutması', 'Yağ oranını ayarlaması', 'Yağ globüllerini küçültmesi', 'Patojenleri ısıyla öldürmesi'], 'Hücre parçaları, lökositler, bir kısım bakteri ve çamur ayrılır.'),
    mc('sut', 'Sütün yağ oranının yasal ve teknolojik gerekliliğe göre ayarlanmasına ne denir?', ['Standardizasyon', 'Homojenizasyon', 'Klarifikasyon', 'Pastörizasyon', 'Filtrasyon'], ''),
    mc('sut', 'Homojenizasyonun sonucu **olmayan** hangisidir?', ['Patojenlerin ölmesi', 'Yağ globüllerinin küçülmesi', 'Krema oluşumunun önlenmesi', 'Viskozitenin artması', 'Sütün daha beyaz görünmesi'], 'Homojenizasyon yüksek basınçla yapılan fiziksel bir işlemdir, ısıl işlem değildir.'),
    mc('sut', 'LTLT (düşük sıcaklık uzun süre) pastörizasyon koşulu hangisidir?', ['63 °C, 30 dk', '72 °C, 30 dk', '110-121 °C, 10-20 dk', '135-150 °C, 2-4 sn', '43-45 °C, 4 saat'], ''),
    mc('sut', 'Oda sıcaklığında 3-6 ay saklanabilen, hafif pişmiş tatta süt hangi işlemle elde edilir?', ['UHT', 'LTLT pastörizasyon', 'HTST pastörizasyon', 'Klarifikasyon', 'Standardizasyon'], 'Sterilizasyonda süre 6-12 ay ve tat belirgin pişmiştir.'),
    mc('sut', 'Sütte somatik hücre sayısının 2×10⁵ üzerinde olması neyi düşündürür?', ['Mastitis', 'Su katılması', 'Laktoz intoleransı', 'Yağın alınması', 'Aşırı ısıl işlem'], 'Somatik hücreler lökosit ve meme bezi epitel hücreleridir.'),
    mc('sut', 'Mastitisli sütün etkilerinden biri hangisidir?', ['Kazeinin zor pıhtılaşması ve peynir veriminin düşmesi', 'Peynir veriminin artması', 'Isıl dayanıklılığın artması', 'Raf ömrünün uzaması', 'Laktozun iki katına çıkması'], ''),
    mc('sut', 'Sütte sağım hijyeninin göstergesi olan mikroorganizma grubu hangisidir?', ['Koliform', 'Küf', 'Maya', 'Laktik asit bakterileri', 'Propionibacterium'], ''),
    mc('sut', 'Isıya hassas olup denatüre olan ve yoğurt ile UHT sütte jel yapıya katkı veren proteinler hangileridir?', ['Serum (whey) proteinleri', 'Kazeinler', 'Gluten', 'Miyozin', 'Kolajen'], ''),
    mc('sut-urun', 'Yoğurt üretiminde kullanılan starter kültür hangisidir?', ['Lactobacillus bulgaricus ve Streptococcus thermophilus', 'Saccharomyces cerevisiae ve Acetobacter', 'Propionibacterium ve Candida', 'Aspergillus ve Penicillium', 'Lactococcus lactis ve Kluyveromyces'], ''),
    mc('sut-urun', 'Yoğurt inkübasyonu hangi sıcaklıkta yapılır?', ['43-45 °C', '4-10 °C', '26 °C', '63 °C', '85-95 °C'], '85-95 °C yoğurtta pastörizasyon sıcaklığıdır.'),
    mc('sut-urun', 'Yoğurtta inkübasyon hangi pH\'ta tamamlanır?', ['4.6-4.7', '6.6-6.8', '5.5', '3.0-3.5', '7.0'], '6.6-6.8 taze sütün pH\'ıdır.'),
    mc('sut-urun', 'Set tipi yoğurt için hangisi doğrudur?', ['Fermantasyon ambalajın içinde olur, pıhtı kırılmaz', 'Fermantasyon tankta olur, pıhtı kırılır', 'Starter kültür kullanılmaz', 'Fermantasyondan sonra ambalajlanır', 'İnkübasyon 4 °C\'de yapılır'], 'Tankta mayalanıp karıştırılan tip, karıştırılmış yoğurttur.'),
    mc('sut-urun', 'Peynir üretiminde rennet ne işe yarar?', ['Kazeini pıhtılaştırır', 'Laktozu laktik aside çevirir', 'Yağ globülünü küçültür', 'Patojenleri öldürür', 'Tuz oranını ayarlar'], 'Laktozu laktik aside starter kültür çevirir.'),
    mc('sut-urun', 'Şırdan mayasında bulunan ve pıhtılaşmayı sağlayan enzim hangisidir?', ['Kimozin (rennin)', 'Pektinaz', 'Polifenol oksidaz', 'α-amilaz', 'Lipaz'], ''),
    mc('sut-urun', 'Peynir altı suyunun (PAS) çevreye atılamamasının nedeni nedir?', ['Biyolojik oksijen ihtiyacının (BOİ) yüksek olması', 'Radyoaktif olması', 'Çok sıcak olması', 'Protein içermemesi', 'Ağır metal içermesi'], 'PAS yüksek protein, laktoz ve mineral içerir; değerlendirilir.'),
    mc('sut-urun', 'Kefir kültürü için hangisi doğrudur?', ['Bakteri ve maya birlikte bulunur', 'Yalnız bakteri içerir', 'Yalnız maya içerir', 'Yalnız küf içerir', 'Canlı kültür kullanılmaz'], ''),
    mc('sut-urun', 'Beyaz peynirde salamura koşulu hangisidir?', ['%10-15 tuz, 12-24 saat', '%2-3 tuz, 2 saat', '%30 tuz, 1 hafta', '%0.5 tuz, 4 saat', '%60-65 tuz, 30 dk'], ''),

    iki('sut-urun', 'Yoğurt starter kültürü Lactobacillus ____ ve Streptococcus ____ bakterilerinden oluşur.', ['bulgaricus', 'delbrueckii subsp. bulgaricus', 'delbrueckii'], 'thermophilus', 'İkisi 43-45 °C\'de birlikte gelişir.', true),
    iki('sut', 'Sütün ana proteini ____, karbonhidratı ise ____ dur.', ['kazein', 'kazeinler'], 'laktoz', '', true),
    iki('sut', 'Sütte büyük yabancı maddeler ____ ile, küçük ve çok küçük maddeler ____ ile ayrılır.', 'filtrasyon', 'klarifikasyon', 'Klarifikasyon santrifüjle yapılır.', true),
    iki('sut', 'LTLT pastörizasyonunda süt ____ °C\'de ____ dakika tutulur.', '63', '30', '', true),
    fill('sut', 'Sütte yağ oranının ayarlanmasına ____ denir.', ['standardizasyon'], ''),
    fill('sut', 'Yağ globüllerinin yüksek basınçla küçültülmesine ____ denir.', ['homojenizasyon'], 'Krema oluşumunu önler.'),
    fill('sut', 'Laktozun sindirilememesine laktoz ____ denir.', ['intoleransı', 'intolerans', 'intoleransi'], ''),
    fill('sut', 'Bakteriyel enfeksiyondan kaynaklanan meme dokusu iltihabına ____ denir.', ['mastitis', 'mastit'], ''),
    fill('sut', 'UHT işleminde süt ____ °C\'de 2-4 saniye tutulur.', ['135-150', '135 150'], ''),
    fill('sut', 'Süte su katıldığının kesin göstergesi ____ noktasıdır.', ['donma'], ''),
    fill('sut-urun', 'Yoğurt inkübasyonu ____ °C\'de yapılır.', ['43-45', '43 45'], ''),
    fill('sut-urun', 'Peynir mayasındaki pıhtılaştırıcı enzim ____ dir.', ['kimozin', 'rennin', 'kimozin (rennin)'], 'Şırdan mayasından elde edilir.'),
    fill('sut-urun', 'Peynirde pıhtının kesilmesiyle ayrılan, protein ve laktozca zengin sıvıya ____ denir.', ['peynir altı suyu', 'PAS', 'peyniraltı suyu', 'peynir altı suyu (PAS)'], ''),
    fill('sut-urun', 'Fermantasyonun ambalajın içinde yapıldığı yoğurda ____ tipi yoğurt denir.', ['set', 'sert', 'set (sert)'], ''),
    fill('sut-urun', 'Ayran, yoğurdun ____ ile seyreltilmesiyle veya yoğurt gibi üretilir.', ['su'], ''),

    tf('sut', 'Kazeinler süt proteinlerinin yaklaşık %80\'ini oluşturur.', true, 'Slaytta %78-82.'),
    tf('sut', 'Sütün yoğunluğu, su katılıp katılmadığını kesin olarak gösterir.', false, 'Yoğunluk kesin sonuç vermez; kesin gösterge donma noktasıdır.'),
    tf('sut', 'Sütte yağ oranı arttıkça yoğunluk düşer.', true, ''),
    tf('sut', 'Pastörize süt oda sıcaklığında aylarca saklanabilir.', false, 'Soğuk zincirde 3-7 gün. Oda sıcaklığında aylarca saklanan UHT ve sterilize süttür.'),
    tf('sut', 'Homojenizasyon sütte krema tabakası oluşumunu önler.', true, ''),
    tf('sut', 'Klarifikasyonda santrifüj kullanılır.', true, ''),
    tf('sut', 'Sterilize sütte besin kaybı UHT süte göre daha azdır.', false, 'Sterilizasyonda besin kaybı yoğundur.'),
    tf('sut', 'Yarım yağlı sütün yağ oranı %3.0-3.5\'tir.', false, 'Yarım yağlı %1.5; %3.0-3.5 tam yağlıdır.'),
    tf('sut-urun', 'Karıştırılmış yoğurtta fermantasyon tankta yapılır ve pıhtı kırılır.', true, ''),
    tf('sut-urun', 'Yoğurt sütünde kurumaddenin düşük olması su salmaya yol açar.', true, 'İstenen kurumadde %12-15.'),
    tf('sut-urun', 'Yoğurt gibi üretilen ayranda tuz fermantasyondan önce eklenir.', false, 'Tuz fermantasyondan sonra eklenir.'),
    tf('sut-urun', 'Rennet, laktozu laktik aside dönüştürmek için eklenir.', false, 'Rennet kazeini pıhtılaştırır; laktozu starter kültür dönüştürür.'),
    tf('sut-urun', 'Peynir altı suyu yüksek protein, laktoz ve mineral içerir.', true, ''),
    tf('sut-urun', 'Mozzarella ve kaşar peynirinde termofilik starter kültür kullanılır.', true, 'Mezofilik: Gouda, beyaz peynir.'),

    muhtemel(op('sut', 'Sütte uygulanan ısıl işlemleri (pastörizasyon, UHT, sterilizasyon) sıcaklık-süre, etki ve raf ömrü yönünden karşılaştırınız.', [
      'Pastörizasyon: LTLT 63 °C 30 dk; HTST 72 °C, 15-20 sn', 'Pastörizasyonda patojenler ölür; 3-7 gün, soğuk zincir', 'UHT: 135-150 °C, 2-4 sn; tüm mikroorganizmalar; aseptik ambalaj, 3-6 ay', 'Sterilizasyon: 110-121 °C, 10-20 dk; 6-12 ay', 'Tat ve besin kaybı: pastörizede en az, sterilizede en çok'
    ], '• Pastörizasyon: LTLT 63 °C 30 dk veya HTST 72 °C\'de kısa süre (süt slaydında 20 sn, diğer slaytlarda 15 sn). Patojenler inaktive olur. Tat taze süte yakın, besin kaybı hafiftir. Raf ömrü 3-7 gündür ve soğuk zincir gerekir.\n• UHT: 135-150 °C, 2-4 sn. Tüm mikroorganizmalar hedeflenir. Aseptik ambalajla oda sıcaklığında 3-6 ay dayanır; tat hafif pişmiştir.\n• Sterilizasyon: 110-121 °C, 10-20 dk. Tüm mikroorganizmalar hedeflenir. Raf ömrü 6-12 aydır; tat belirgin pişmiş, besin kaybı yoğundur.')),
    muhtemel(op('sut-urun', 'Yoğurt üretim aşamalarını sırasıyla yazınız; set tipi ile karıştırılmış yoğurdun farkını belirtiniz.', [
      'Standardizasyon ve homojenizasyon; kurumadde %12-15', 'Pastörizasyon 85-95 °C, 5-10 dk', '43-45 °C\'ye soğutma ve starter (L. bulgaricus, S. thermophilus)', 'Fermantasyon; pH 4.6-4.7\'de bitiş, sonra 4-10 °C\'ye soğutma', 'Set: ambalajda, pıhtı kırılmaz; karıştırılmış: tankta, pıhtı kırılır'
    ], '1. Homojenizasyon ve standardizasyon: yağ ve kurumadde ayarlanır (%12-15).\n2. Pastörizasyon: 85-95 °C, 5-10 dk; serum proteinleri denatüre olur, kıvam iyileşir.\n3. 43-45 °C\'ye soğutma.\n4. %2-3 starter kültür ilavesi (Lactobacillus bulgaricus ve Streptococcus thermophilus).\n5. 43-45 °C\'de 2.5-4 saat fermantasyon; pH 4.6-4.7 olunca biter.\n6. 4-10 °C\'ye soğutma, 12-24 saat dinlendirme.\nSet tipinde kültürlü süt ambalaja doldurulur, fermantasyon ambalajda olur ve pıhtı kırılmaz. Karıştırılmış yoğurtta fermantasyon tankta olur; pıhtı soğutma sırasında karıştırılarak kırılır, sonra ambalajlanır.')),
    op('sut-urun', 'Peynir üretim aşamalarını yazınız; starter kültür ve rennetin görevlerini açıklayınız.', [
      'Standardizasyon, pastörizasyon, mayalama sıcaklığına soğutma', 'Starter: laktozu laktik aside çevirir, pH düşer, aroma', 'Rennet (kimozin): kazeini pıhtılaştırır', 'Pıhtı kesme (1-3 cm), karıştırma-ısıtma, PAS ayırma', 'Kalıplama, presleme, tuzlama, olgunlaştırma'
    ], 'Standardizasyon → pastörizasyon → mayalama sıcaklığına soğutma → starter kültür → rennet ilavesi → pıhtının kesilmesi (1-3 cm) → karıştırma ve ısıtma → peynir altı suyunun ayrılması → kalıplama ve gerekirse presleme → tuzlama (salamura %10-15 tuz veya kuru) → olgunlaştırma (4-12 °C, %80-90 nem) → ambalaj.\nStarter kültür laktozu laktik aside çevirir, pH\'ı düşürür ve aroma oluşturur. Rennet, içindeki kimozin enzimiyle kazeini pıhtılaştırır; şırdan mayasından veya mikrobiyal yolla elde edilir.'),
    op('sut', 'Filtrasyon, klarifikasyon, standardizasyon ve homojenizasyonu kısaca tanımlayınız.', [
      'Filtrasyon: büyük yabancı maddeler', 'Klarifikasyon: santrifüjle küçük maddeler', 'Standardizasyon: yağ oranı ayarı', 'Homojenizasyon: yüksek basınçla yağ globülü küçültme, krema önleme'
    ], '• Filtrasyon: sütteki büyük yabancı maddelerin fiziksel filtreyle ayrılması.\n• Klarifikasyon: hücre parçaları, lökosit, bir kısım bakteri ve çamur gibi küçük maddelerin santrifüjle ayrılması.\n• Standardizasyon: yağ oranının yasal ve teknolojik gerekliliğe göre ayarlanması (karıştırarak veya separatörle).\n• Homojenizasyon: sütün yüksek basınçla valflerden geçirilip yağ globüllerinin küçültülmesi. Krema oluşumu önlenir, viskozite artar, süt daha beyaz ve stabil olur.'),

    /* ---------- HACCP ---------- */
    mc('ggys', 'HACCP\'in temel yaklaşımı hangisidir?', ['Sorun ortaya çıkmadan önlemek', 'Yalnız son ürünü analiz etmek', 'Üretim hızını artırmak', 'Şikâyet gelince ürünü toplamak', 'Ambalaj maliyetini düşürmek'], ''),
    mc('ggys', 'HACCP\'te CCP neyi ifade eder?', ['Kritik kontrol noktası', 'Kalite kontrol planı', 'Temizlik kontrol programı', 'Çapraz bulaşma parametresi', 'Kritik ürün paketi'], 'Tehlikenin önlendiği, yok edildiği veya kabul edilebilir düzeye indirildiği aşama.'),
    mc('ggys', 'HACCP adımlarından hangisi diğerlerinden **önce** gelir?', ['Proses akış şemasının belirlenmesi', 'Kritik limitlerin belirlenmesi', 'Düzeltici faaliyetler', 'Doğrulama', 'Kayıt altına alma'], ''),
    mc('ggys', '"Sistem doğru çalışıyor mu?" sorusuna cevap arayan HACCP adımı hangisidir?', ['Doğrulama', 'İzleme', 'Kritik limit', 'Tehlike analizi', 'Akış şeması'], 'Kalibrasyon, denetim, mikrobiyolojik analiz. İzleme ise limitin aşılıp aşılmadığını düzenli kontrol eder.'),
    mc('ggys', 'Pişirmede merkez sıcaklığı limitin altında kalan ürünün yeniden ısıtılması hangi HACCP adımıdır?', ['Düzeltici faaliyet', 'Doğrulama', 'Tehlike analizi', 'Akış şeması', 'Kayıt'], ''),
    mc('ggys', 'Gıda zincirinin tüm halkalarını kapsayan uluslararası gıda güvenliği standardı hangisidir?', ['ISO 22000', 'GMP', 'GHP', 'JECFA', 'Türk Gıda Kodeksi'], ''),
    mc('ggys', '"Hijyen nasıl sağlanmalı?" sorusuna cevap veren ön koşul programı hangisidir?', ['GHP', 'GMP', 'ISO 22000', 'CCP', 'ADI'], 'GMP: "Üretim nasıl yapılmalı?"'),
    mc('ggys', 'Aşağıdakilerden hangisi kimyasal tehlikedir?', ['Pestisit kalıntısı', 'Cam parçası', 'Salmonella', 'Norovirüs', 'Kemik parçası'], ''),
    mc('ggys', 'Pişmiş tavuk örneğinde pişirme için merkez sıcaklığı kritik limiti hangisidir?', ['En az 75 °C', 'En az 45 °C', 'En çok 60 °C', 'En az 100 °C', 'En az 121 °C'], ''),
    mc('ggys', 'Pişmiş tavuk HACCP planında hangisi CCP olarak **alınmamıştır**?', ['Ham madde kabulü', 'Pişirme', 'Soğutma', 'Metal dedektör'], 'CCP 1 pişirme, CCP 2 soğutma, CCP 3 metal dedektör.'),
    iki('ggys', 'HACCP, ____ analizi ve kritik ____ noktaları anlamına gelir.', 'tehlike', 'kontrol', '', true),
    fill('ggys', 'HACCP\'te kritik kontrol noktalarının kısaltması ____ dir.', ['CCP', 'KKN'], ''),
    fill('ggys', 'Bir aşamanın kritik kontrol noktası olup olmadığını belirlemek için karar ____ kullanılır.', ['ağacı', 'ağaci', 'ağacından'], ''),
    fill('ggys', 'Gıda güvenliği yönetim sisteminin uluslararası standardı ISO ____ dir.', ['22000'], ''),
    fill('ggys', 'Kritik limit aşıldığında yapılan işlemlere ____ faaliyet denir.', ['düzeltici'], ''),
    fill('ggys', 'İyi hijyen uygulamalarının kısaltması ____ dir.', ['GHP'], ''),
    fill('ggys', 'Tehlikeli sıcaklık alanı ____ °C arasıdır.', ['5-60', '5 60'], ''),
    tf('ggys', 'HACCP, sorun ortaya çıktıktan sonra uygulanan bir sistemdir.', false, 'Önleyicidir.'),
    tf('ggys', 'GMP ve GHP, HACCP\'in ön koşul programlarıdır.', true, ''),
    tf('ggys', 'GHP, GMP\'den daha geniş kapsamlıdır.', false, 'GMP daha geniştir; GHP onun alt bileşeni gibidir.'),
    tf('ggys', 'Üretimdeki her aşama kritik kontrol noktasıdır.', false, 'Örnek planda ham madde kabulü, depolama ve hazırlık CCP değildir.'),
    tf('ggys', 'Alerjenler kimyasal tehlikeler arasında yer alır.', true, ''),
    tf('ggys', 'Metal parçası biyolojik bir tehlikedir.', false, 'Fiziksel tehlikedir.'),
    muhtemel(op('ggys', 'HACCP nedir? Amacını ve temel adımlarını açıklayınız.', [
      'Açılımı: Tehlike Analizi ve Kritik Kontrol Noktaları', 'Önleyici sistem; amaç tehlikeyi ortaya çıkmadan kontrol etmek', 'Akış şeması, tehlike ve risk analizi', 'CCP belirleme, kritik limit', 'İzleme, düzeltici faaliyet', 'Doğrulama, kayıt'
    ], 'HACCP, Tehlike Analizi ve Kritik Kontrol Noktaları demektir. Gıda güvenliğini sağlamak için kullanılan önleyici bir risk yönetimi sistemidir. Amacı biyolojik, kimyasal ve fiziksel tehlikeleri sorun ortaya çıkmadan önlemek ve tüketici sağlığını korumaktır.\nAdımları:\n1. Proses akış şemasının belirlenmesi\n2. Tehlike ve risk analizi (şiddet ve olasılık)\n3. Kritik kontrol noktalarının (CCP) belirlenmesi (karar ağacı)\n4. Kritik limitlerin belirlenmesi (örnek: tavukta merkez en az 75 °C)\n5. İzleme prosedürü\n6. Düzeltici faaliyetler (yeniden pişirme, ayırma, imha)\n7. Doğrulama (kalibrasyon, denetim, analiz)\n8. Kayıt altına alma')),
    op('ggys', 'GMP ve GHP\'yi karşılaştırınız; HACCP ile ilişkisini yazınız.', [
      'GMP: iyi üretim uygulamaları, "üretim nasıl yapılmalı"', 'GHP: iyi hijyen uygulamaları, "hijyen nasıl sağlanmalı"', 'GMP tesis-ekipman-proses; GHP çalışan-ortam-temizlik', 'GMP daha geniş, GHP alt bileşeni gibi', 'İkisi de HACCP\'in ön koşulu'
    ], 'GMP (iyi üretim uygulamaları) "üretim nasıl yapılmalı?" sorusuna cevap verir; tesis, ekipman ve proses odaklıdır. Örnek: kirli-temiz alan ayrımı, ham madde kabulü, kayıt.\nGHP (iyi hijyen uygulamaları) "hijyen nasıl sağlanmalı?" sorusuna cevap verir; çalışan, ortam ve temizlik odaklıdır. Örnek: el yıkama, koruyucu kıyafet, dezenfeksiyon.\nGMP daha geniş kapsamlıdır, GHP onun alt bileşeni gibidir. İkisi de HACCP\'in ön koşul programıdır.'),
    op('ggys', 'Kritik kontrol noktasını tanımlayınız; pişmiş tavuk üretiminden bir CCP seçip kritik limit, izleme, düzeltici faaliyet ve kaydını yazınız.', [
      'CCP: tehlikenin önlendiği, yok edildiği veya kabul edilebilir düzeye indirildiği aşama', 'Seçim: pişirme (tehlike: Salmonella)', 'Kritik limit: merkez en az 75 °C', 'İzleme: her partiden 2 üründe merkez sıcaklığı', 'Düzeltici faaliyet: tekrar pişirme; kayıt: pişirme sıcaklık formu'
    ], 'CCP, önemli bir tehlikenin önlendiği, ortadan kaldırıldığı veya kabul edilebilir düzeye indirildiği üretim aşamasıdır.\nÖrnek, CCP 1 pişirme. Tehlike: Salmonella. Kritik limit: merkez sıcaklığı en az 75 °C. İzleme: her partiden 2 üründe merkez sıcaklığı ölçülür. Düzeltici faaliyet: tekrar pişirme. Kayıt: pişirme sıcaklık formu.\nDiğer CCP\'ler: soğutma (2 saatte merkez 5 °C altı) ve metal dedektör (ferromanyetik 2.0 mm).'),

    /* ---------- et ---------- */
    mc('et', 'Rigor mortisin (ölüm sertliği) nedeni nedir?', ['ATP\'nin tükenmesi ve kasların gevşeyememesi', 'Yağın oksitlenmesi', 'Kolajenin çözünmesi', 'Miyoglobinin azalması', 'Suyun donması'], 'Kesimden sonra 6-12 saat sürer.'),
    mc('et', 'Kesimden sonra et pH\'ı nasıl değişir?', ['7\'den 5.5\'e düşer', '5.5\'ten 7\'ye çıkar', '7\'den 3\'e düşer', '4.6\'dan 7\'ye çıkar', 'Değişmez'], 'Glikojen laktik aside dönüşür.'),
    mc('et', 'Kesim sonrası pH çok hızlı düşerse et nasıl olur?', ['Soluk, yumuşak ve su salan', 'Koyu, sert ve kuru', 'Mor ve kuru', 'Kahverengi ve sert', 'Değişiklik olmaz'], 'Yetersiz düşerse koyu, sert, kuru olur.'),
    mc('et', 'Ete parlak kırmızı rengi veren miyoglobin formu hangisidir?', ['Oksi-miyoglobin', 'Deoksi-miyoglobin', 'Met-miyoglobin', 'Hemosiyanin', 'Klorofil'], 'Deoksi mor, met kahverengi.'),
    mc('et', 'Etin sertliğini belirleyen doku hangisidir?', ['Bağ dokusu', 'Yağ dokusu', 'Kas dokusu', 'Sinir dokusu', 'Epitel doku'], 'Kolajen ve elastin.'),
    mc('et', 'Olgunlaştırmada etin yumuşamasını sağlayan nedir?', ['Kas içi enzimlerin proteinleri parçalaması', 'Tuzun suyu çekmesi', 'Yağın erimesi', 'pH\'ın 7\'ye çıkması', 'Nitrit ilavesi'], ''),
    mc('et', 'Yaş olgunlaştırma için hangisi doğrudur?', ['Vakum ambalajda, 0-4 °C\'de yapılır', 'Ambalajsız yapılır', 'Yüzeyde kabuk oluşur', 'Oda sıcaklığında yapılır', '70-85 °C\'de yapılır'], 'Ambalajsız olan ve kabuk oluşan yöntem kuru olgunlaştırmadır.'),
    mc('et', 'Geleneksel sucuğu ısıl işlem görmüş sucuktan ayıran hangisidir?', ['Laktik asit bakterileriyle fermantasyon uygulanması', '70-85 °C pastörizasyon', 'Kısa üretim süresi', 'Çiğ tüketiminin risksiz olması', 'Geleneksel aromanın oluşmaması'], ''),
    mc('et', 'Kesim öncesi şiddetli stres et kalitesini neden düşürür?', ['Kas glikojeni tükendiği için', 'Yağ oranı arttığı için', 'Kolajen eridiği için', 'Miyoglobin yok olduğu için', 'Su oranı iki katına çıktığı için'], 'Glikojen azsa yeterli laktik asit oluşmaz, pH yeterince düşmez.'),
    mc('et', 'Üretiminde et emülsiyonu hazırlanan ürün hangisidir?', ['Salam', 'Geleneksel sucuk', 'Pastırma', 'Kıyma', 'Kuşbaşı'], ''),
    fill('et', 'Kesimden sonra ATP\'nin tükenmesiyle oluşan ölüm sertliğine ____ denir.', ['rigor mortis'], ''),
    fill('et', 'Etin rengini temel olarak ____ proteini belirler.', ['miyoglobin'], ''),
    fill('et', 'Kesim sonrası kas glikojeni ____ aside dönüşür ve pH düşer.', ['laktik'], ''),
    fill('et', 'Tazeliğini kaybeden ette oluşan kahverengi pigment ____-miyoglobindir.', ['met'], ''),
    fill('et', 'Bağ dokunun başlıca proteini olan ____ etin sertliğini belirler.', ['kolajen', 'elastin'], ''),
    fill('et', 'Vakum ambalajda yapılan olgunlaştırmaya ____ olgunlaştırma denir.', ['yaş'], ''),
    iki('et', 'Kas liflerinin iki temel proteini ____ ve ____ dir.', 'aktin', 'miyozin', ''),
    iki('et', 'Kesim sonrasında etin pH\'ı ____ değerinden ____ değerine düşer.', '7', '5.5', '', true),
    tf('et', 'Rigor mortis döneminde et işlenmez ve pişirilmez.', true, ''),
    tf('et', 'Kesimden önce hayvana su verilmesi de kesilir.', false, 'Yem 12 saat önce kesilir, su verilmeye devam edilir.'),
    tf('et', 'Oksijensiz ortamda miyoglobin mor renktedir.', true, 'Deoksi-miyoglobin.'),
    tf('et', 'Kuru olgunlaştırmada yüzeyde kabuk oluşur.', true, ''),
    tf('et', 'Isıl işlem görmüş sucukta geleneksel aroma daha belirgindir.', false, 'Isıl işlemde geleneksel aroma oluşmaz veya kaybolur.'),
    tf('et', 'Sucuk, sosis ve salamda ortak olarak tuz, nitrit ve baharat kullanılır.', true, ''),
    tf('et', 'Kesimde kanın yeterince akıtılmaması raf ömrünü uzatır.', false, 'Koyu renk, kötü koku ve kısa raf ömrü olur.'),
    muhtemel(op('et', 'Rigor mortis nedir? Kesim sonrası ette meydana gelen değişimleri açıklayınız.', [
      'Rigor mortis: ATP tükenir, kas gevşeyemez, et sertleşir', '6-12 saat; bu dönemde et işlenmez ve pişirilmez', 'Glikojen laktik aside döner, pH 7\'den 5.5\'e düşer', 'Hızlı düşüş: soluk-yumuşak-sulu; yetersiz: koyu-sert-kuru', 'Olgunlaştırma: enzimler proteini parçalar, et yumuşar, aroma gelişir'
    ], 'Rigor mortis (ölüm sertliği), kesimden sonra ATP\'nin tükenmesiyle kasların gevşeyememesi ve etin sertleşmesidir. 6-12 saat sürer; bu sırada et soğuk depoda bekletilir, işlenmez ve pişirilmez.\npH düşüşü: kas glikojeni laktik aside dönüşür, pH 7\'den 5.5\'e iner. Çok hızlı düşerse et soluk, yumuşak ve sulu; yetersiz düşerse koyu, sert ve kuru olur.\nOlgunlaştırma: 1-14 gün içinde kas içi enzimler aktin ve miyozini parçalar; et yumuşar, tat ve aroma gelişir. Kuru (ambalajsız) veya yaş (vakumlu) yapılabilir.')),
    muhtemel(op('et', 'Geleneksel sucuk ile ısıl işlem görmüş sucuğu karşılaştırınız.', [
      'Geleneksel: laktik asit bakterisiyle fermantasyon; diğerinde isteğe bağlı', 'Isıl işlem görmüş: 70-85 °C', 'Geleneksel güvenlik: pH 4.9-5.3, tuz, baharat', 'Geleneksel aroma oluşur; diğerinde oluşmaz veya kaybolur', 'Geleneksel uzun sürer, çiğ tüketimi riskli; diğeri kısa ve risksiz'
    ], 'Geleneksel sucukta laktik asit bakterileriyle fermantasyon uygulanır, genellikle ısıl işlem yoktur. Güvenlik pH düşüşü (4.9-5.3), tuz ve baharatla sağlanır; birkaç hafta kurutulur. Geleneksel aroma oluşur, üretim uzundur, çiğ tüketimi risklidir.\nIsıl işlem görmüş sucukta fermantasyon isteğe bağlıdır, 70-85 °C\'de pastörizasyon uygulanır. Kurutma hafiftir veya yoktur; üretim kısa, raf ömrü uzundur, çiğ tüketimi risksizdir; ancak geleneksel aroma oluşmaz veya kaybolur.')),
    op('et', 'Kuru ve yaş olgunlaştırmayı karşılaştırınız.', [
      'Olgunlaştırma: enzimler proteini parçalar, et yumuşar', 'Kuru: ambalajsız, 0-4 °C, kontrollü nem ve hava, 7-45 gün', 'Yaş: vakum ambalaj, 0-4 °C, 7-28 gün', 'Kuruda kabuk oluşur, yaşta oluşmaz'
    ], 'Olgunlaştırmada kas içi enzimler proteinleri parçalar; et yumuşar, tat ve aroma gelişir.\n• Kuru olgunlaştırma: et ambalajsız olarak 0-4 °C\'de, kontrollü nem ve hava akımında 7-45 gün bekletilir. Yüzeyde kabuk oluşur.\n• Yaş olgunlaştırma: et vakum ambalajda 0-4 °C\'de 7-28 gün bekletilir. Kabuk oluşmaz.'),

    /* ---------- çay ---------- */
    mc('cay', 'Siyah çay üretim sırası hangisidir?', ['Soldurma, kıvırma, oksidasyon, kurutma', 'Kıvırma, soldurma, kurutma, oksidasyon', 'Soldurma, kurutma', 'Sıcaklık uygulaması, kıvırma, kurutma', 'Oksidasyon, soldurma, kurutma, kıvırma'], 'Soldurma + kurutma beyaz çaydır; sıcaklık + kıvırma + kurutma yeşil çaydır.'),
    mc('cay', 'Yeşil çayda sıcaklık uygulamasıyla başlanmasının sonucu nedir?', ['Oksidasyonun önlenmesi', 'Tearubigin oluşması', 'Fermantasyonun başlaması', 'Nemin artması', 'Kafeinin iki katına çıkması'], 'Isı, oksidasyonu yapan PPO enzimini durdurur.'),
    mc('cay', 'Yarı okside çay hangisidir?', ['Oolong', 'Siyah', 'Yeşil', 'Beyaz', 'Pu-erh'], ''),
    mc('cay', 'Fermente çay olarak sınıflandırılan hangisidir?', ['Pu-erh', 'Yeşil', 'Beyaz', 'Oolong', 'Sarı'], ''),
    mc('cay', 'Çayda kateşinleri teaflavin ve tearubigine dönüştüren enzim hangisidir?', ['Polifenol oksidaz (PPO)', 'Pektinaz', 'Lipaz', 'Kimozin', 'α-amilaz'], ''),
    mc('cay', 'Çaya parlak altın renk ve buruk lezzet veren bileşik hangisidir?', ['Teaflavin', 'Tearubigin', 'Teanin', 'Kafein', 'Klorofil'], 'Tearubigin kırmızımsı-kahve renk verir.'),
    mc('cay', 'Kateşin miktarı en yüksek çay hangisidir?', ['Yeşil', 'Siyah', 'Oolong', 'Pu-erh', 'Hepsi eşit'], 'Oksidasyon olmadığı için kateşin korunur.'),
    mc('cay', 'Siyah çayda oksidasyon koşulu hangisidir?', ['26 °C, %90-95 nem', '95-100 °C, %3-5 nem', '32 °C, %60 nem', '4 °C, %50 nem', '180-250 °C, kuru hava'], '95-100 °C kurutma sıcaklığıdır.'),
    mc('cay', 'Kuru çayın son nemi hangisidir?', ['%3-5', '%10-12', '%50', '%60-65', '%75-80'], ''),
    mc('cay', 'Kaliteli çay için sürgünün hangi kısmı toplanır?', ['2.5 yaprak', 'Yalnız odunsu gövde', '5-6 yaşlı yaprak', 'Kök', 'Yalnız tohum'], 'Genç yaprakta PPO aktivitesi yüksektir.'),
    iki('cay', 'Oksidasyonda kateşinler ____ ve ____ bileşiklerine dönüşür.', ['teaflavin', 'TF', 'teaflavinler'], ['tearubigin', 'TR', 'tearubiginler'], 'Çayın kırmızı rengini verirler.'),
    fill('cay', 'Çay bitkisinin bilimsel adı ____ sinensis\'tir.', ['Camellia'], ''),
    fill('cay', 'Çayda oksidasyondan sorumlu enzim ____ dır.', ['polifenol oksidaz', 'PPO', 'polifenoloksidaz'], ''),
    fill('cay', 'Siyah çay üretiminin ilk aşaması ____ dır.', ['soldurma'], ''),
    fill('cay', 'Çay yılda ____ sürgün döneminde toplanır.', ['3', 'üç'], ''),
    fill('cay', 'Oksidasyona uğratılmadan kurutulan çay ____ çaydır.', ['yeşil'], ''),
    fill('cay', 'Hücre öz suyunun çıkmasını sağlayan çay işleme aşaması ____ dır.', ['kıvırma'], ''),
    tf('cay', 'Siyah ve yeşil çay farklı bitki türlerinden elde edilir.', false, 'İkisi de Camellia sinensis; fark işlemededir.'),
    tf('cay', 'Beyaz çay en az işlem gören çaydır.', true, 'Soldurma ve kurutma.'),
    tf('cay', 'En değerli çay sürgünü eylül-ekim döneminde toplanır.', false, 'En değerlisi mayıs-haziran sürgünüdür.'),
    tf('cay', 'Tearubigin çaya kırmızımsı-kahve renk verir.', true, ''),
    tf('cay', 'Çay sınıfları arasındaki temel fark parçacık boyutudur.', true, ''),
    tf('cay', 'Yaprak yaşlandıkça PPO aktivitesi artar.', false, 'Azalır; bu yüzden genç yaprak toplanır.'),
    tf('cay', 'Teanin çayda bulunan bir amino asittir.', true, ''),
    op('cay', 'Siyah çay üretim aşamalarını ve her aşamada olan değişimi yazınız.', [
      'Soldurma: nem %75-80\'den %60-65\'e', 'Kıvırma: öz su çıkar, PPO ile fenolikler buluşur', 'Oksidasyon: 26 °C, %90-95 nem; kateşin → TF ve TR', 'Kurutma: 95-100 °C; enzim durur, nem %3-5', 'Sınıflandırma: parçacık boyutuna göre'
    ], '1. Soldurma: yaprağın nemi %75-80\'den %60-65\'e indirilir.\n2. Kıvırma: hücre öz suyu çıkar; PPO enzimi ile fenolik maddeler reaksiyona girer, yaprak kararmaya başlar.\n3. Oksidasyon: 26 °C ve %90-95 nemde 30-60 dk; kateşinler teaflavin ve tearubigine dönüşür, renk ve burukluk oluşur.\n4. Kurutma: 95-100 °C, 25-30 dk; enzim inaktive olur, nem %3-5\'e iner, renk siyaha döner, aroma oluşur.\n5. Sınıflandırma: parçacık boyutuna göre 7 sınıf.'),

    /* ---------- kahve ---------- */
    mc('kahve', 'Yaş işlenen kahvenin belirgin özelliği hangisidir?', ['Asidik tatlar', 'Daha gövdeli ve meyvemsi tatlar', 'Tuzlu tat', 'Kafeinsiz olması', 'Kavrulmadan tüketilmesi'], 'Gövdeli ve meyvemsi tat kuru işlemededir.'),
    mc('kahve', 'Kahvenin kavurma sıcaklığı hangi aralıktadır?', ['180-250 °C', '60-80 °C', '95-100 °C', '110-121 °C', '26-32 °C'], ''),
    mc('kahve', 'Kavurma seviyesi arttıkça hangisi azalır?', ['Klorojenik asit', 'Koyu renk', 'Aroma bileşikleri', 'Karamelizasyon ürünleri', 'Maillard ürünleri'], 'Sitrik ve malik asit de azalır.'),
    mc('kahve', 'Kahve bitkisi hangi cinse aittir?', ['Coffea', 'Camellia', 'Theobroma', 'Triticum', 'Olea'], 'Rubiaceae (kökboyasıgiller) familyası.'),
    mc('kahve', 'Kurutulmuş kahve çekirdeğinin nemi hangi aralıktadır?', ['%10-12', '%3-5', '%50', '%60-65', '%25-30'], '%3-5 kuru çayın nemidir.'),
    fill('kahve', 'Kahve meyvesinin su ile fermente edilerek işlenmesine ____ işleme denir.', ['yaş', 'ıslak'], ''),
    fill('kahve', 'Her kahve meyvesinde ____ çekirdek bulunur.', ['2', 'iki'], ''),
    fill('kahve', 'Kahve türlerinden biri Coffea robusta, diğeri Coffea ____ dır.', ['arabica', 'liberica'], ''),
    tf('kahve', 'Kuru işleme kahveye daha gövdeli ve meyvemsi tat verir.', true, ''),
    tf('kahve', 'Kavurmada Maillard ve karamelizasyon reaksiyonları aroma oluşturur.', true, ''),
    tf('kahve', 'Kavurma derecesi arttıkça klorojenik asit artar.', false, 'Azalır.'),
    tf('kahve', 'Espresso için kahve kaba öğütülür.', false, 'İnce öğütülür; kaba öğütme French press içindir.'),

    /* ---------- yağ ---------- */
    mc('yag', 'Yağ rafinasyonunda fosfolipitlerin uzaklaştırıldığı basamak hangisidir?', ['Degumming', 'Nötralizasyon', 'Ağartma', 'Deodorizasyon', 'Winterizasyon'], ''),
    mc('yag', 'Serbest yağ asitlerinin NaOH ile giderildiği basamak hangisidir?', ['Nötralizasyon', 'Degumming', 'Winterizasyon', 'Ağartma', 'Fraksiyonlama'], ''),
    mc('yag', 'Winterizasyonla yağdan ne uzaklaştırılır?', ['Mumlar', 'Renk maddeleri', 'Fosfolipitler', 'Serbest yağ asitleri', 'Uçucu kokular'], 'Mum soğukta bulanıklık yapar; ayçiçek ve mısır yağında önemlidir.'),
    mc('yag', 'Rafinasyon hangi yağda uygulanmadan tüketilebilir?', ['Zeytinyağı', 'Ayçiçek yağı', 'Soya yağı', 'Kanola yağı', 'Mısır yağı'], ''),
    mc('yag', 'Trans yağ oluşma riski olan işlem hangisidir?', ['Hidrojenizasyon', 'İnteresterifikasyon', 'Winterizasyon', 'Degumming', 'Soğuk presleme'], ''),
    mc('yag', 'Yağda birincil oksidasyon ürünlerini gösteren değer hangisidir?', ['Peroksit değeri', 'Anisidin değeri', 'İyot sayısı', 'Sabunlaşma sayısı', 'Asitlik'], 'Anisidin ikincil oksidasyon (aldehit).'),
    mc('yag', 'Natürel sızma zeytinyağında asitlik en çok kaçtır?', ['0.8', '2', '0.3', '1', '20'], 'Natürel birinci 2, rafine 0.3, riviera 1.'),
    fill('yag', 'Yağın doymamışlık derecesini ____ sayısı gösterir.', ['iyot'], ''),
    fill('yag', 'Solvent ekstraksiyonunda çözücü olarak genellikle ____ kullanılır.', ['hekzan', 'heksan'], ''),
    iki('yag', 'Trigliserit yapısı bir ____ ile üç ____ asidinden oluşur.', ['gliserol', 'gliserin'], 'yağ', '', true),
    tf('yag', 'İnteresterifikasyonda trans yağ oluşur.', false, 'Oluşmaz; risk hidrojenizasyondadır.'),
    tf('yag', 'Metal iyonları yağ oksidasyonunda katalizör görevi yapar.', true, ''),
    tf('yag', 'Solvent ekstraksiyonunun yağ verimi yüksektir.', true, ''),
    op('yag', 'Yağ rafinasyonunun basamaklarını ve her basamakta giderilen maddeyi yazınız.', [
      'Degumming: fosfolipitler', 'Nötralizasyon: serbest yağ asitleri (NaOH)', 'Ağartma: renk maddeleri ve metaller', 'Deodorizasyon: uçucu tat ve koku (180-260 °C, vakum)', 'Winterizasyon: mumlar'
    ], '• Degumming: fosfolipitler su veya asitle çöktürülür.\n• Nötralizasyon: serbest yağ asitleri NaOH ile sabunlaştırılıp ayrılır.\n• Ağartma: renk maddeleri ve metaller toprak veya aktif karbonla tutulur.\n• Deodorizasyon: uçucu tat ve koku maddeleri 180-260 °C\'de vakumla uzaklaştırılır.\n• Winterizasyon: mumlar soğutularak ayrılır; ayçiçek ve mısır yağında önemlidir.'),

    /* ---------- çikolata ---------- */
    mc('cikolata', 'Temperlemenin amacı nedir?', ['Kararlı kakao yağı kristali (Form 5) oluşturmak', 'Kakao çekirdeğini kavurmak', 'Nemi artırmak', 'Şekeri eritip karamelize etmek', 'Kabuğu ayırmak'], 'Parlak yüzey ve uygun erime sağlar.'),
    mc('cikolata', 'Konçlama hangi amaçla yapılır?', ['Lezzet, aroma ve akış özelliğini geliştirmek', 'Çekirdeği fermente etmek', 'Mikropları öldürmek', 'Çikolatayı kalıplamak', 'Kakao yağını ayırmak'], ''),
    mc('cikolata', 'Yanlış temperleme ve sıcaklık dalgalanması hangi kusura yol açar?', ['Yağ çiçeklenmesi', 'Şeker çiçeklenmesi', 'Rigor mortis', 'Bombaj', 'Serum ayrılması'], 'Şeker çiçeklenmesinin nedeni nemdir.'),
    mc('cikolata', 'Beyaz çikolatada bulunan kakao bileşeni hangisidir?', ['Kakao yağı', 'Kakao tozu', 'Kakao kitlesi', 'Kakao kabuğu', 'Hiçbiri'], ''),
    fill('cikolata', 'Çikolatada nem nedeniyle oluşan beyazlamaya ____ çiçeklenmesi denir.', ['şeker'], ''),
    fill('cikolata', 'Çikolatada ardışık ısıtma-soğutma-ısıtma işlemine ____ denir.', ['temperleme', 'temperlemek'], ''),
    tf('cikolata', 'Kakao fermantasyonunda aroma öncülleri oluşur.', true, ''),
    tf('cikolata', 'Rafinasyonda parçacık boyutu 15-30 µm\'ye indirilir.', true, ''),
    tf('cikolata', 'Kakao yağının istenen kararlı kristali Form 1\'dir.', false, 'Form 5 (βV).'),

    /* ---------- katkı ---------- */
    mc('katki', 'E200-299 aralığı hangi katkı grubudur?', ['Koruyucular', 'Renklendiriciler', 'Antioksidanlar', 'Tatlandırıcılar', 'Kıvam artırıcılar'], ''),
    mc('katki', 'Oksidasyonu geciktiren katkı grubu hangisidir?', ['Antioksidanlar (E300-399)', 'Koruyucular (E200-299)', 'Renklendiriciler (E100-199)', 'Kıvam artırıcılar (E400-499)', 'Tatlandırıcılar (E900+)'], ''),
    mc('katki', 'ADI neyi ifade eder?', ['Kabul edilebilir günlük alım miktarı', 'Ambalaj dayanım indeksi', 'Asitlik derecesi', 'Alerjen düzey işareti', 'Aroma değer ölçüsü'], 'mg/kg vücut ağırlığı/gün.'),
    mc('katki', 'Sorbik asidin ADI değeri 11 mg/kg ise 70 kg birey günde en çok ne kadar alabilir?', ['770 mg', '77 mg', '700 mg', '110 mg', '6.4 mg'], '11 × 70 = 770 mg/gün.'),
    mc('katki', 'E300 kodlu katkı hangisidir?', ['Askorbik asit', 'Sorbik asit', 'Tartrazin', 'Aspartam', 'Ksantan gam'], ''),
    fill('katki', 'E100-199 arasındaki katkılar ____ grubudur.', ['renklendirici', 'renklendiriciler', 'boya'], ''),
    fill('katki', 'Katkı maddeleri için kabul edilebilir günlük alım miktarının kısaltması ____ dır.', ['ADI'], ''),
    tf('katki', 'E kodu taşıyan bütün katkı maddeleri zararlıdır.', false, 'E kodu, değerlendirilmiş ve izin verilmiş katkıyı gösterir; etki miktara bağlıdır.'),
    tf('katki', 'Kullanımı izinli bir katkı maddesi her gıdada kullanılabilir.', false, 'İzin gıdaya göre verilir.'),
    tf('katki', 'Katkı maddelerinin güvenliği yeniden değerlendirilebilir.', true, ''),
    op('katki', 'Gıda katkı maddesini tanımlayınız; E kodu gruplarını görev ve örnekleriyle yazınız.', [
      'Tanım: teknolojik işlev için katılan, tek başına tüketilmeyen madde', 'E100 renklendirici, E200 koruyucu', 'E300 antioksidan, E400 emülgatör-kıvam artırıcı', 'E500 asitlik-kabarma, E900 tatlandırıcı', 'En az birkaç örnek (E100 kurkimin, E200 sorbik asit, E300 askorbik asit)'
    ], 'Katkı maddesi, üretim, işleme, ambalajlama veya depolamada teknolojik bir işlev için katılan ve normalde tek başına gıda olarak tüketilmeyen maddedir.\n• E100-199 renklendirici: kurkimin E100, tartrazin E102\n• E200-299 koruyucu: sorbik asit E200, benzoik asit E210, nitrit E249-250\n• E300-399 antioksidan: askorbik asit E300, BHA E320, BHT E321\n• E400-499 emülgatör, stabilizatör, kıvam artırıcı: pektin E440, ksantan E415\n• E500-599 asitlik düzenleyici, kabartıcı, topaklanma önleyici\n• E900 ve üzeri tatlandırıcı: aspartam E951, sukraloz E955'),

    /* ---------- ambalaj ---------- */
    mc('ambalaj', 'Gıdayla doğrudan temas eden ambalaj hangisidir?', ['Birincil ambalaj', 'İkincil ambalaj', 'Üçüncül ambalaj', 'Palet', 'Koli'], ''),
    mc('ambalaj', 'Gazlı içecek şişelerinde CO2 bariyeri nedeniyle tercih edilen plastik hangisidir?', ['PET', 'LDPE', 'PP', 'PS', 'HDPE'], 'Geri dönüşüm kodu 1.'),
    mc('ambalaj', 'Yoğurt ve margarin kaplarında kullanılan, erime sıcaklığı yüksek plastik hangisidir?', ['PP', 'PET', 'LDPE', 'EVOH', 'EPS'], 'PP 160-170 °C\'de erir, geri dönüşüm kodu 5.'),
    mc('ambalaj', 'Oksijen bariyeri çok yüksek olduğu için et ve peynirin vakumlu ambalajında kullanılan hangisidir?', ['PA ve EVOH', 'LDPE', 'PS', 'Karton', 'HDPE'], ''),
    mc('ambalaj', 'Metal ambalajın cama göre dezavantajı hangisidir?', ['Korozyon', 'Kırılma riski', 'Işık geçirmesi', 'Gaz geçirmesi', 'Her zaman daha ağır olması'], ''),
    fill('ambalaj', 'Geri dönüşüm kodu 1 olan plastik ____ dir.', ['PET', 'polietilen tereftalat'], ''),
    fill('ambalaj', 'Birden fazla birincil ambalajı bir arada tutan ambalaja ____ ambalaj denir.', ['ikincil'], 'Örnek: meyve suyu kolisi.'),
    tf('ambalaj', 'Streçlenmiş palet üçüncül ambalajdır.', true, ''),
    tf('ambalaj', 'Tetrapak tek katmanlı bir ambalajdır.', false, 'Polietilen, alüminyum folyo ve karton içeren çok katmanlı ambalajdır.'),
    tf('ambalaj', 'EVOH\'un oksijen bariyeri nemle düşer.', true, ''),

    /* ---------- mevzuat ---------- */
    mc('mevzuat', 'Belirli bir ürüne özgü teknik kuralları belirleyen düzenleme hangisidir?', ['Tebliğ', 'Kanun', 'Yönetmelik', 'Anayasa', 'Etiket'], ''),
    mc('mevzuat', 'Türk Gıda Kodeksi hangi kurum tarafından hazırlanır?', ['Tarım ve Orman Bakanlığı', 'Ticaret Bakanlığı', 'Sağlık Bakanlığı', 'TSE', 'EFSA'], ''),
    mc('mevzuat', '5996 sayılı Kanun hangisidir?', ['Veteriner Hizmetleri, Bitki Sağlığı, Gıda ve Yem Kanunu', 'Tüketicinin Korunması Kanunu', 'Çevre Kanunu', 'İş Kanunu', 'Türk Ticaret Kanunu'], ''),
    fill('mevzuat', 'Etiketteki TETT, ____ edilen tüketim tarihi demektir.', ['tavsiye'], ''),
    fill('mevzuat', 'Gıda ve yemle ilgili temel kanunun numarası ____ dır.', ['5996'], ''),
    tf('mevzuat', 'Yönetmelik, kanunun nasıl uygulanacağını belirler.', true, ''),
    tf('mevzuat', 'STT, tavsiye edilen tüketim tarihi demektir.', false, 'STT son tüketim tarihi, TETT tavsiye edilen tüketim tarihidir.'),
    tf('mevzuat', 'Resmî denetimler yalnız önceden haber verilerek yapılır.', false, 'Planlı veya plansız olabilir.'),

    /* ---------- 1-7. hafta: yeni iki boşluklu ve ek sorular ---------- */
    iki('tahil-urun', 'Gluten, ____ ve ____ proteinlerinden oluşur.', 'gliadin', 'glutenin', 'Gliadin akışkanlık, glutenin elastikiyet verir.'),
    iki('tahil-urun', 'Maillard reaksiyonu ____ asitler ile indirgen ____ arasında, yüksek ısıda olur.', 'amino', ['şekerler', 'şeker'], '', true),
    iki('kurutma', 'Su aktivitesi, gıdadaki suyun buhar basıncının aynı ____ değerindeki ____ suyun buhar basıncına oranıdır.', 'sıcaklık', 'saf', '', true),
    iki('isil', 'Pastörizasyonla tamamen ölmesi gereken iki bakteri Mycobacterium ____ ve Coxiella ____ dir.', 'tuberculosis', 'burnetii', 'Verem ve Q humması etkenleri.', true),
    iki('map', 'MAP\'ta inert dolgu gazı ____, bakteri ve küfü baskılayan gaz ____ tir.', ['azot', 'N2'], ['karbondioksit', 'CO2'], '', true),
    iki('meyve-sebze', 'Durultma, ____ ve ____ işlemlerinden oluşur.', 'depektinizasyon', 'berraklaştırma', ''),
    fill('map', 'Havanın boşaltılıp yerine başka gaz verilmediği paketlemeye ____ paketleme denir.', ['vakum', 'vakumlu'], ''),
    tf('map', 'Pasif MAP\'ta atmosferi ürünün kendi metabolizması oluşturur.', true, 'Meyve ve sebzede kullanılır.'),
    tf('map', 'Anaerobik mikroorganizmalar için oksijen zehirlidir.', true, ''),
    tf('meyve-sebze', 'LM pektin jel oluşturmak için kalsiyuma ihtiyaç duyar.', true, ''),
    tf('kurutma', 'Nem içeriği ile su aktivitesi aynı kavramdır.', false, 'İlişkilidir ama farklıdır; aw serbest suyu gösterir.'),
    muhtemel(op('fermantasyon', 'Fermantasyon nedir? Gıdayı nasıl korur? Türlerini mikroorganizma ve ürün örnekleriyle yazınız.', [
      'Tanım: mikroorganizma faaliyetiyle yeni bileşik oluşan biyolojik proses', 'Koruma: düşük pH (kritik 4.6), alkol, organik asit, besin rekabeti', 'Laktik: Lactobacillus, yoğurt', 'Alkol: S. cerevisiae, ekmek-bira-şarap', 'Asetik: Acetobacter, sirke; propiyonik: Propionibacterium, peynir', 'Karma: maya + bakteri, kefir'
    ], 'Fermantasyon, mikroorganizma faaliyetiyle besin maddelerinin kimyasal olarak değiştiği ve yeni bileşiklerin oluştuğu biyolojik prosestir.\nKoruma: pH düşer (4.6\'nın altı C. botulinum açısından güvenli), alkol ve organik asitler oluşur, mikroorganizmalar besin için yarışır. Organik asit ve alkol birlikte geniş spektrumlu etki yapar.\nTürleri:\n• Laktik asit: Lactobacillus; yoğurt, salam\n• Alkol: Saccharomyces cerevisiae; ekmek, bira, şarap\n• Asetik asit: Acetobacter; sirke\n• Propiyonik asit: Propionibacterium; bazı peynirler\n• Karma: maya + bakteri; kefir, kombucha, ekşi maya ekmeği')),
    op('fermantasyon', 'Fermantasyonun gıdada yol açtığı değişimleri, avantajlarını ve dikkat edilmesi gerekenleri yazınız.', [
      'Sonuç: pH düşer, alkol ve organik asit oluşur, tat-aroma-yapı değişir', 'Raf ömrü uzar, katkı gerekmez', 'Sindirilebilirlik ve probiyotik artar', 'Lektin, laktoz, alerjen gibi maddeler parçalanır', 'Dikkat: hijyen, yabancı mikroorganizma, sıcaklık-süre kontrolü'
    ], 'Fermantasyon sırasında pH düşer, alkol ve organik asitler oluşur, faydalı mikroorganizmalar çoğalır; tat, aroma ve yapı değişir.\nAvantajları: katkı maddesi gerektirmez, raf ömrünü uzatır, sindirilebilirliği ve probiyotikleri artırır; lektin, laktoz ve alerjen gibi zararlı maddeleri parçalar.\nDikkat edilecekler: hijyen, C. botulinum gibi yabancı mikroorganizmaların gelişmesi, sıcaklık ve süre kontrolü.'),

    /* ---------- 1-7. hafta: vize dersindeki kapsam içi sorular ---------- */
    mc('bilesim', 'Yağların sağladığı enerji 1 gramda kaç kcal\'dir?', ['9', '4', '7', '2', '0'], 'KH ve protein 4, yağ 9 kcal/g; vitamin enerji vermez.'),
    mc('bilesim', 'Aşağıdakilerden hangisi enerji vermez?', ['Vitaminler', 'Karbonhidratlar', 'Proteinler', 'Yağlar', 'Nişasta'], 'Vitaminler büyüme, bağışıklık, enerji üretiminde rol oynar ama enerji vermez.'),
    mc('bilesim', 'Aşağıdakilerden hangisi disakkarittir?', ['Laktoz', 'Glikoz', 'Fruktoz', 'Galaktoz', 'Nişasta'], 'Disakkarit: sakkaroz, laktoz, maltoz.'),
    mc('bilesim', 'Suda çözünen ve vücutta depolanmayan vitaminler hangileridir?', ['C ve B grubu', 'A ve D', 'E ve K', 'A, D, E, K', 'Sadece A'], 'Yağda çözünenler ADEK.'),
    mc('bilesim', 'Oda sıcaklığında katı olan yağlar genellikle hangisidir?', ['Doymuş (hayvansal) yağlar', 'MUFA', 'PUFA', 'Omega 3', 'Omega 9'], 'Doymamışlar oda sıcaklığında sıvıdır.'),
    mc('bozulma', 'Gıda bozulmasının sonuçları olarak slaytta hangi üç kayıp vurgulanır?', ['Sağlık, kalite ve ekonomik kayıp', 'Renk, koku ve tat kaybı', 'Su, yağ ve protein kaybı', 'Enerji, zaman ve iş kaybı', 'Vitamin, mineral ve lif kaybı'], ''),
    mc('bozulma', 'Patojen bakteriler için minimum su aktivitesi hangi aralıktadır?', ['0.91-0.95', '0.80', '0.75', '0.60', '0.30'], 'Küf 0.80, halofilik bakteri 0.75, ozmofilik maya 0.60.'),
    mc('bozulma', 'En düşük su aktivitesinde gelişebilen mikroorganizma grubu hangisidir?', ['Ozmofilik maya (0.60)', 'Küf (0.80)', 'Halofilik bakteri (0.75)', 'Patojen bakteri (0.91)', 'Termofilik bakteri'], ''),
    mc('bozulma', 'Polifenol oksidaz (PPO) enziminin gıdada yol açtığı değişim hangisidir?', ['Renk değişimi, kararma', 'Acılaşma', 'Yumuşama ve bulanıklık', 'Tatlılık değişimi', 'Asitlik artışı'], 'Lipaz acılaşma, pektinaz yumuşama-bulanıklık, amilaz tatlılık.'),
    mc('bozulma', 'Meyvede yumuşama, meyve suyunda çökelti ve bulanıklığa yol açan enzim hangisidir?', ['Pektinaz', 'Lipaz', 'Proteaz', 'Laktaz', 'PPO'], ''),
    mc('bozulma', 'Yağ asitlerine parçalanma ve acılaşmaya yol açan enzim hangisidir?', ['Lipaz', 'Amilaz', 'Pektinaz', 'PPO', 'Laktaz'], ''),
    mc('bozulma', 'Yağ asitlerinin oksijenle tepkimesi sonucu ransidite (acılaşma) oluşması hangi bozulmadır?', ['Oksidasyon', 'Maillard', 'Karamelizasyon', 'Pigment bozulması', 'Fermantasyon'], ''),
    mc('bozulma', 'Mikotoksin oluşumu ve renk bozulması hangi mikroorganizma grubuyla ilişkilidir?', ['Küf', 'Maya', 'Bakteri', 'Virüs', 'Parazit'], 'Maya: alkol, asit, gaz; bakteri: asidik tat, gaz, toksin, şişme.'),
    mc('kurutma', 'Su aktivitesi nasıl tanımlanır?', ['Gıdadaki suyun buhar basıncının aynı sıcaklıktaki saf suyun buhar basıncına oranı', 'Gıdadaki toplam su miktarı', 'Saf suyun buhar basıncının gıdadaki suya oranı', 'Gıdanın nem yüzdesi', 'Gıdadaki bağlı suyun oranı'], ''),
    mc('kurutma', 'Su aktivitesi en düşük gıda hangisidir?', ['Bisküvi', 'Bal', 'Kuru meyve', 'Ekmek', 'Peynir'], 'Bisküvi 0.30-0.50; bal 0.55; kuru meyve 0.60-0.70.'),
    mc('kurutma', 'Balın su aktivitesi yaklaşık kaçtır?', ['0.55', '0.98', '0.95', '0.30', '0.80'], 'Bal nem %17-20, aw 0.55.'),
    mc('kurutma', 'Hangi kurutma yönteminde üst kalite (renk, bileşim) elde edilir ancak enerji ve kurulum maliyeti çok yüksektir?', ['Dondurarak kurutma', 'Güneşte kurutma', 'Tambur kurutma', 'Sıcak hava akımı', 'Vakumlu kurutma'], 'Isıya hassas gıdalar için.'),
    mc('kurutma', 'Sıvı gıdalardan toz ürün elde etmek için kullanılan kurutma yöntemi hangisidir?', ['Sprey kurutma', 'Güneşte kurutma', 'Tambur kurutma', 'Vakumlu kurutma', 'Radyasyonla kurutma'], ''),
    mc('kurutma', 'Yüksek sıcaklık ve yüzeyle doğrudan temas nedeniyle besin kaybı yüksek olan kurutma yöntemi hangisidir?', ['Tambur kurutma', 'Dondurarak kurutma', 'Vakumlu kurutma', 'Güneşte kurutma', 'Sprey kurutma'], 'Isıya dayanıklı ürünlere uygulanır.'),
    mc('kurutma', 'Gelişimin yavaşlatılması yoluyla etki eden muhafaza yöntemi hangisidir?', ['MAP', 'Ambalajlama', 'Aseptik çalışma', 'Yüksek sıcaklık', 'Dekontaminasyon'], 'Yavaşlatma: düşük sıcaklık, aw düşürme, MAP, asitlik, katkı. Öldürme: yüksek sıcaklık. Bulaşmayı önleme: aseptik çalışma, ambalaj, dekontaminasyon.'),
    mc('kurutma', 'Daha düşük sıcaklıkta ve daha hızlı kuruma sağlayan yöntem hangisidir?', ['Vakumlu kurutma', 'Güneşte kurutma', 'Tambur kurutma', 'Sıcak hava akımı', 'Sprey kurutma'], ''),
    mc('isil', 'Pastörizasyon için hangisi **yanlıştır**?', ['Bütün mikroorganizmalar yok edilir', 'Patojenlerin tümü inhibe edilir', 'Bozucuların büyük bölümü inhibe edilir', 'Raf ömrü uzar', 'Genellikle 60-80 °C uygulanır'], 'Pastörizasyonda bütün mikroorganizmalar yok edilmez.'),
    mc('isil', '2. hafta slaydına göre sütte HTST pastörizasyon koşulu hangisidir?', ['72 °C, 15 sn', '63 °C, 30 dk', '135-150 °C, 2-4 sn', '121 °C, 15 dk', '85-90 °C, 3-5 dk'], 'LTLT 63 °C 30 dk; UHT 135-150 °C 2-4 sn. Süt slaydında (8. hafta) süre 20 sn yazıyor.'),
    mc('isil', 'Pastörizasyonla tamamen öldürülmesi gereken spor oluşturmayan patojenler hangileridir?', ['Mycobacterium tuberculosis ve Coxiella burnetii', 'Clostridium botulinum ve Bacillus', 'Streptococcus ve Lactobacillus', 'Saccharomyces ve Candida', 'Aspergillus ve Penicillium'], ''),
    mc('isil', 'Pastörizasyondan sonra canlı kalan, yüksek sıcaklıkta gelişemeyen ama sıcaklık düşünce tekrar üreyebilen bakteriler hangileridir?', ['Termodurik (Streptococcus, Lactobacillus)', 'Termofilik (Bacillus, Clostridium)', 'Patojenler', 'Halofilikler', 'Ozmofilikler'], 'Termofilikler yüksek sıcaklıkta üremeye devam eder.'),
    mc('isil', 'Sterilizasyon için hangisi doğrudur?', ['Soğuk zincirde depolama şartı yoktur', '60-80 °C\'de uygulanır', 'Patojenlerin sadece bir kısmı ölür', 'Raf ömrü pastörize üründen kısadır', 'Ticari sterilizasyon mutlak sterilite sağlar'], 'Sterilizasyon >100 °C; ticari sterilizasyon mutlak sterilite sağlamaz.'),
    mc('isil', 'UHT işleminin koşulu hangisidir?', ['135-150 °C, 2-4 sn', '72 °C, 15 sn', '63 °C, 30 dk', '100 °C, 30 dk', '60-80 °C, 30 dk'], 'Borusal sistem, ani soğutma, aseptik ambalaj.'),
    mc('isil', 'Isıl işlemin hücreye en önemli etkisi hangisidir?', ['Hücre zarının bozulması', 'DNA\'nın çoğalması', 'Spor oluşumunun artması', 'Su aktivitesinin artması', 'Hücre duvarının kalınlaşması'], 'Lipitler akışkanlaşır, içerik dışarı çıkar, zar proteinleri denatüre olur.'),
    mc('isil', 'Ticari sterilizasyon için hangisi doğrudur?', ['Vejetatif ve spor formdaki bozulma sebebi tüm mikroorganizmalar inhibe edilir, ancak mutlak sterilite sağlanmaz', 'Sadece patojenler ölür', 'Mutlak sterilite sağlanır', '60-80 °C uygulanır', 'Sporlar etkilenmez'], ''),
    mc('fermantasyon', 'Düşük asitli gıdalarda kritik pH değeri kaçtır?', ['4.6', '7.0', '3.0', '5.5', '6.5'], 'pH < 4.6 güvenli.'),
    mc('fermantasyon', 'Sirke üretiminde rol alan mikroorganizma hangisidir?', ['Acetobacter spp.', 'Lactobacillus spp.', 'Saccharomyces cerevisiae', 'Propionibacterium spp.', 'Aspergillus'], ''),
    mc('fermantasyon', 'Ekmek, bira ve şarap hangi fermantasyon türüyle üretilir?', ['Alkol (etanol) fermantasyonu', 'Laktik asit fermantasyonu', 'Asetik asit fermantasyonu', 'Propiyonik asit fermantasyonu', 'Karma fermantasyon'], 'Saccharomyces cerevisiae.'),
    mc('fermantasyon', 'Bazı spesifik peynirlerde laktik asidi besin olarak kullanan mikroorganizma hangisidir?', ['Propionibacterium spp.', 'Acetobacter spp.', 'Lactobacillus spp.', 'Saccharomyces cerevisiae', 'Candida'], ''),
    mc('fermantasyon', 'Kefir ve kombucha hangi fermantasyon türüne örnektir?', ['Karma (maya + bakteri)', 'Laktik asit', 'Alkol', 'Asetik asit', 'Propiyonik asit'], 'Ekşi maya ekmeği ve zeytin de karma.'),
    mc('fermantasyon', 'Tüm mikroorganizmalar için öldürücü alkol oranı hangisidir?', ['%18\'in üzeri', '%5\'in altı', '%5-10', '%10-15', '%2'], ''),
    mc('fermantasyon', 'En geniş pH aralığında gelişebilen mikroorganizma grubu hangisidir?', ['Küfler (2.0-11.0)', 'Bakteriler (4.6-9.0)', 'Mayalar (3.0-8.5)', 'Patojenler', 'Termofilikler'], ''),
    mc('fermantasyon', 'Fermantasyonun koruma mekanizmaları arasında hangisi **yoktur**?', ['Yüksek pH', 'Alkol üretimi', 'Organik asitler', 'Besin için yarışma', 'Düşük pH'], 'Koruma düşük pH ile sağlanır.'),
    mc('map', 'MAP\'ta bakteri ve küflerin çoğalmasını önleyen gaz hangisidir?', ['Karbondioksit', 'Azot', 'Oksijen', 'Argon', 'Hidrojen'], 'Azot inert dolgu, oksijen canlılık ve et rengi için.'),
    mc('map', 'MAP\'ta reaksiyonlara girmeyen, hacmi doldurmak için kullanılan inert gaz hangisidir?', ['Azot', 'Karbondioksit', 'Oksijen', 'Etilen', 'Ozon'], ''),
    mc('map', 'Taze kırmızı et MAP\'ında oksijen oranının yüksek (%70-80) tutulmasının nedeni nedir?', ['Et renginin korunması', 'Bakterileri öldürmek', 'Hacmi doldurmak', 'Asitliği artırmak', 'Yağ oksidasyonunu önlemek'], 'Oksijen et ürünlerinde rengin korunması için gereklidir.'),
    mc('map', 'Ürünün kendi metabolik aktivitesiyle ambalaj içinde modifiye atmosfer oluşan yöntem hangisidir?', ['Pasif MAP', 'Aktif MAP', 'Vakum ambalaj', 'Aseptik ambalaj', 'Hermetik kapama'], 'Genellikle canlı meyve-sebzelerde.'),
    mc('map', 'Cips ambalajında kullanılan gaz bileşimi hangisidir?', ['%100 azot', '%100 oksijen', '%70 O2 + %30 CO2', '%50 CO2 + %50 O2', '%100 CO2'], ''),
    mc('meyve-sebze', 'Meyve nektarındaki meyve oranı hangisidir?', ['%25-50', '%100', '<%10', '%60-65', '%80-92'], 'Meyve suyu %100, meyveli içecek <%10.'),
    mc('meyve-sebze', 'Posa ve lif açısından yoğun ürünlerde (şeftali, kayısı) kullanılan, mekanik-kimyasal-enzimatik yöntemleri birleştiren işlem hangisidir?', ['Ekstraksiyon', 'Presleme', 'Filtrasyon', 'Pastörizasyon', 'Konsantrasyon'], 'Presleme sadece fiziksel (elma, üzüm, narenciye).'),
    mc('meyve-sebze', 'Durultma (klarifikasyon) hangi işlemlerden oluşur?', ['Depektinizasyon + berraklaştırma', 'Presleme + filtrasyon', 'Pastörizasyon + soğutma', 'Ekstraksiyon + konsantrasyon', 'Fermantasyon + süzme'], ''),
    mc('meyve-sebze', 'Berraklaştırmada kullanılan pozitif yüklü yardımcı madde hangisidir?', ['Jelatin', 'Bentonit', 'Kizelzol', 'Pektin', 'Sitrik asit'], 'Jelatin (+), bentonit (−), kizelzol (−).'),
    mc('meyve-sebze', 'Reçel ile marmelat arasındaki temel fark nedir?', ['Meyve parçacıklarının iriliği', 'Şeker oranı', 'Pişirme sıcaklığı', 'Kullanılan pektin türü', 'Ambalaj tipi'], 'Marmelatta meyve parçacığı bulunmaz.'),
    mc('meyve-sebze', 'Geleneksel reçel üretiminde genellikle kullanılan şeker oranı hangisidir?', ['%60-65', '%25-50', '%10', '%3-8', '%100'], 'Kaynatma ~105 °C, uygun °Bx\'e kadar.'),
    mc('meyve-sebze', 'HMF oluşumuna yol açan koşullar hangileridir?', ['Basit şekerler + asidik ortam + ısı', 'Amino asit + yağ + soğuk', 'Protein + oksijen + ışık', 'Nişasta + su + düşük sıcaklık', 'Pektin + kalsiyum'], 'Kanserojen-toksik; düşük sıcaklıkta reçel üretimi gerekir.'),
    mc('meyve-sebze', 'Kalsiyum iyonlarıyla "yumurta kutusu (egg-box)" modeline göre jel oluşturan pektinler hangileridir?', ['LM ve LMA pektinler', 'HM pektinler', 'Sadece HM pektin', 'Nişasta', 'Jelatin'], 'HM pektin şeker ve asitle hidrojen bağı üzerinden jelleşir.'),
    mc('meyve-sebze', 'Sert ve kırılgan jel veren, geleneksel reçelde kullanılan pektin hangisidir?', ['Yüksek metoksilli (HM) pektin', 'Düşük metoksilli (LM) pektin', 'Amide (LMA) pektin', 'Kalsiyum pektat', 'Depektinize pektin'], ''),
    mc('meyve-sebze', 'Salça üretiminde 85-90 °C, 3-5 dk ısıl işlemin amacı hangi enzimin inaktivasyonudur?', ['Pektinaz', 'Lipaz', 'Amilaz', 'Laktaz', 'Proteaz'], ''),
    mc('meyve-sebze', 'Salçada vakum altında konsantrasyon hangi koşullarda yapılır?', ['60-70 °C, 30-36 °Bx\'e kadar', '105 °C, %60-65 şeker', '135-150 °C, 2-4 sn', '85-90 °C, 3-5 dk', '200-250 °C'], ''),
    mc('meyve-sebze', 'Solunum hızı yüksek olduğu için bileşimi hızlı bozulan ürünlere örnek hangisidir?', ['Muz, brokoli, çilek, marul', 'Patates, soğan', 'Ceviz, fındık', 'Un, şeker', 'Kuru baklagil'], ''),
    mc('meyve-sebze', 'Yapraklı sebzelerde su kaybına bağlı fizyolojik bozulma hangisidir?', ['Solma', 'Yumuşama', 'Kararma', 'Bombe', 'Jelleşme'], 'Yumuşama hücre duvarı parçalanmasıdır.'),
    mc('tahil-urun', 'Tahılların karbonhidrat oranı yaklaşık ne kadardır?', ['%65-75', '%8-12', '%1-3', '%30-40', '%90'], 'Protein %8-12, yağ %1-3, lif-kül %1-2.'),
    mc('tahil-urun', 'Buğday için ideal depolama nem oranı hangisidir?', ['%12-14', '%18-20', '%5-8', '%25', '%30-35'], '%14\'ün üzeri küf ve mikotoksin riski.'),
    mc('tahil-urun', 'Tane sertliği için hangisi doğrudur?', ['Sert taneler öğütmede daha çok irmik verir', 'Düşük protein sert tane yapar', 'Yüksek nem sert tane yapar', 'Yumuşak tane irmik verir', 'Sertlik öğütmeyi etkilemez'], 'Yüksek protein ve düşük nem → sert.'),
    mc('tahil-urun', 'Bisküvi ve kek için uygun buğday hangisidir?', ['Yumuşak buğday', 'Sert buğday', 'Sert ekmeklik buğday', 'Durum buğdayı', 'Orta sert buğday'], 'Sert buğday makarna ve irmik.'),
    mc('tahil-urun', 'Nişastanın jelleşmesi hangi sıcaklık aralığında gerçekleşir?', ['60-80 °C', '0-4 °C', '105 °C', '200-250 °C', '121 °C'], ''),
    mc('tahil-urun', 'Çölyak hastaları için hangisi doğrudur?', ['Tamamen glutensiz beslenmelidir', 'Az miktarda gluten tüketebilir', 'Sadece makarna yememelidir', 'Laktoz tüketmemelidir', 'Nişasta tüketmemelidir'], 'Gluten villusları tahrip eder.'),
    mc('tahil-urun', 'Yüksek falling number değeri neyi ifade eder?', ['Düşük α-amilaz aktivitesi ve ekmek üretimine uygunluğu', 'Yüksek enzim aktivitesi', 'Düşük protein', 'Yüksek su absorpsiyonu', 'İnce partikül boyutu'], ''),
    mc('tahil-urun', 'Hamurun uzama ve dayanıklılığını gösteren test hangisidir?', ['Extensograf', 'Farinograf', 'Falling number', 'Granülometri', 'Asetat testi'], 'Farinograf: su absorpsiyonu ve karışma özellikleri.'),
    mc('tahil-urun', 'Unun su absorpsiyon kapasitesini ve hamurun karıştırma özelliklerini ölçen test hangisidir?', ['Farinograf', 'Extensograf', 'Falling number', 'Granülometri', 'Bin tane ağırlığı'], ''),
    mc('tahil-urun', 'Modern (valsli) öğütme için hangisi doğrudur?', ['Beyaz un ve yüksek verim, ancak düşük besin içeriği', 'Tam tahıl unu üretir', 'Kepek una geçer', 'Düşük kapasitelidir', 'Besin değeri taş değirmenden yüksektir'], ''),
    mc('tahil-urun', 'Makarna üretimi için hangisi **yanlıştır**?', ['Mayalama-fermantasyon aşaması vardır', 'Triticum durum kullanılır', 'Ekstrüzyonla şekil verilir', 'Kurutma aşaması vardır', 'Bazen yumurta eklenir'], 'Makarnada mayalama-fermantasyon yoktur.'),
    mc('tahil-urun', 'Mısır unu ile ekmekte (yalnız mısır unu) kabarmayı ne sağlar?', ['Karbonat veya kabartma tozu', 'Maya', 'Gluten', 'Laktik asit bakterisi', 'Pektin'], 'Maya sadece buğday unu eklenirse kullanılabilir.'),
    mc('tahil-urun', 'Ekmek pişirme sıcaklığı hangisidir?', ['200-250 °C', '180-200 °C', '105 °C', '60-80 °C', '135-150 °C'], 'Mısır ekmeği 180-200 °C.'),
    mc('tahil-urun', 'Maillard reaksiyonu ile karamelizasyonun farkı nedir?', ['Maillard\'da amino asit ve indirgen şeker birlikte; karamelizasyonda sadece şeker ve ısı', 'Karamelizasyonda amino asit gerekir', 'Maillard soğukta olur', 'Karamelizasyon kanserojen ürün oluşturmaz, Maillard renk oluşturmaz', 'İkisi aynı reaksiyondur'], ''),
    mc('tahil-urun', 'Maillard reaksiyonunun ileri ürünlerinden kanserojen olabilenlere örnek hangisidir?', ['Heterosiklik aminler', 'Gluten', 'Amilopektin', 'Pektin', 'Laktik asit'], 'Aşırı pişirmeden kaçınılmalıdır.'),
    mc('tahil-urun', 'Un üretiminde ruşeymin ayrılmasının nedeni nedir?', ['Yağ bozulmasıyla kalite düşüşü', 'Nişasta içermesi', 'Gluten içermemesi', 'Kepeğin parçası olması', 'Su aktivitesini artırması'], 'Ruşeym yağ, E vitamini ve antioksidan içerir.'),
    tf('bilesim', 'Proteinler 1 gramda 9 kcal enerji sağlar.', false, 'Protein 4, yağ 9 kcal/g.'),
    tf('bilesim', 'Hayvansal proteinler tam protein olarak kabul edilir.', true, ''),
    tf('bozulma', 'Su aktivitesi Maillard ve oksidasyon gibi kimyasal reaksiyonları etkiler.', true, ''),
    tf('bozulma', 'Küflerin gelişebildiği minimum su aktivitesi 0.95\'tir.', false, 'Küf 0.80; patojen bakteri 0.91-0.95.'),
    tf('bozulma', 'Mayalar alkol, asit ve gaz oluşturarak ekşi-alkollü tada neden olur.', true, ''),
    tf('kurutma', 'Yüksek su aktivitesi mikrobiyal faaliyetin daha hızlı olmasına yol açar.', true, ''),
    tf('kurutma', 'Güneşte kurutma iklimden bağımsız ve hijyeniktir.', false, 'Güneşte kurutma iklime bağlı ve hijyen riski taşır; sıcak hava akımı iklimden bağımsızdır.'),
    tf('kurutma', 'Radyasyonla (infrared/mikrodalga) kurutmada hassas kontrol gerekir, aksi halde ürün yanabilir.', true, ''),
    tf('isil', 'Pastörizasyonda patojen mikroorganizmalar yok edilir.', true, ''),
    tf('isil', 'Sterilize ürünler soğuk zincirde depolanmak zorundadır.', false, 'Sterilizasyonda soğuk zincir şartı yoktur.'),
    tf('isil', 'Termofilik bakteriler (Bacillus, Clostridium) yüksek sıcaklıkta üremeye devam eder.', true, ''),
    tf('isil', 'Ticari sterilizasyon ile gıdalarda mutlak sterilizasyon sağlanır.', false, 'Mutlak sterilizasyon sağlanmaz.'),
    tf('fermantasyon', 'pH değeri 4.6\'nın altında olan gıdalar güvenli kabul edilir.', true, ''),
    tf('fermantasyon', 'Asetik asit fermantasyonu Lactobacillus ile yapılır.', false, 'Asetik: Acetobacter; laktik: Lactobacillus.'),
    tf('fermantasyon', 'Yoğurt, turşu ve salam laktik asit fermantasyonu ürünleridir.', true, ''),
    tf('fermantasyon', '%5\'in altındaki alkolün mikroorganizmalar üzerine etkisi önemsizdir.', true, ''),
    tf('map', 'MAP\'ta oksijen tamamen uzaklaştırılır.', false, 'Tamamen uzaklaştırılmaz; az miktarda bırakılır.'),
    tf('meyve-sebze', 'Meyve suyuna su ve şeker ilave edilir.', false, 'Meyve suyu %100\'dür, ilave yok; nektarda su ve şeker ilave edilir.'),
    tf('meyve-sebze', 'HM pektin jelleşmesi için yüksek şeker ve asidik ortam gerekir.', true, ''),
    tf('meyve-sebze', 'LMA pektin yumuşak, esnek ve ısıya dayanıklı jel oluşturur.', true, ''),
    tf('tahil-urun', 'Gluten her tahılda bulunur.', false, 'Her tahılda bulunmaz.'),
    tf('tahil-urun', 'Taş değirmenlerde kabuk ve kepek kısmen una geçer ve tam tahıl unu elde edilir.', true, ''),
    tf('tahil-urun', 'Maillard reaksiyonu bir karamelizasyon reaksiyonudur.', false, 'Karamelizasyon değildir; karamelizasyonda sadece şeker ve ısı.'),
    tf('tahil-urun', 'Ekmek üretiminde Triticum aestivum unu kullanılır.', true, 'Makarnada Triticum durum.'),
    fill('bilesim', 'Yağda çözünen vitaminler ____ vitaminleridir.', ['ADEK', 'A D E K', 'A, D, E, K'], ''),
    fill('bilesim', 'Yağlar 1 gramda ____ kcal enerji sağlar.', ['9'], ''),
    fill('bozulma', 'Polifenollerde renk değişimi ve kararmaya yol açan enzim ____ dır.', ['polifenol oksidaz', 'PPO'], ''),
    fill('bozulma', 'Ozmofilik mayaların gelişebildiği minimum aw değeri ____ dır.', ['0.60', '0,60', '0.6', '0,6'], ''),
    fill('bozulma', 'Gıdalarda yağ asidi + oksijen tepkimesiyle oluşan acılaşmaya ____ denir.', ['ransidite', 'ransidite/acılaşma'], ''),
    fill('kurutma', 'Su aktivitesi, gıdadaki suyun buhar basıncının aynı sıcaklıktaki ____ suyun buhar basıncına oranıdır.', ['saf'], ''),
    fill('kurutma', 'Sıvı gıdalardan toz ürün elde edilen kurutma yöntemi ____ kurutmadır.', ['sprey', 'püskürtmeli'], ''),
    fill('isil', 'Süt pastörizasyonunda LTLT yöntemi ____ °C\'de 30 dakikadır.', ['63'], ''),
    fill('isil', 'UHT işlemi 135-150 °C\'de ____ saniye uygulanır.', ['2-4', '2 - 4', '2 4'], ''),
    fill('fermantasyon', 'Düşük asitli gıdalarda kritik pH değeri ____ dır.', ['4.6', '4,6'], ''),
    fill('fermantasyon', 'Ekmek, bira ve şarapta rol alan maya Saccharomyces ____ dir.', ['cerevisiae'], ''),
    fill('fermantasyon', 'Sirke üretiminde ____ spp. rol alır.', ['Acetobacter'], ''),
    fill('meyve-sebze', 'Meyveli içeceklerde meyve oranı %____ \'un altındadır.', ['10'], ''),
    fill('meyve-sebze', 'Reçel ve marmelatta jel, pektin ve şeker karışımının pH ____ arasında ısıyla oluşturduğu yapıdır.', ['3.0-3.5', '3-3.5', '3,0-3,5', '3 3.5'], ''),
    fill('meyve-sebze', 'HMF\'nin açılımı 5-Hidroksi Metil ____ dır.', ['Furfural'], ''),
    fill('meyve-sebze', 'Salça vakum altında 60-70 °C\'de ____ °Bx\'e kadar konsantre edilir.', ['30-36', '30 - 36', '30 36'], ''),
    fill('tahil-urun', 'Nişasta amiloz ve ____ gruplarından oluşur.', ['amilopektin'], ''),
    fill('tahil-urun', 'Undaki α-amilaz aktivitesinin göstergesi ____ testidir.', ['falling number', 'düşme sayısı'], ''),
    fill('tahil-urun', 'Makarna üretiminde Triticum ____ kullanılır.', ['durum'], ''),
    fill('tahil-urun', 'Makarnaya son şekil ____ makineleriyle verilir.', ['ekstrüzyon'], ''),
    op('bozulma', 'Gıda bozulmasının nedenlerini sınıflandırıp her birine örnek veriniz.', [
      'Fiziksel: sıcaklık, RH-aw, ışık, darbe', 'Kimyasal enzimatik: PPO, lipaz, proteaz, amilaz, pektinaz, laktaz', 'Kimyasal enzimatik olmayan: Maillard, karamelizasyon, oksidasyon, pigment bozulması', 'Mikrobiyal: bakteri, maya, küf (etkileriyle)'
    ], 'Bozulma nedenleri fiziksel → kimyasal → mikrobiyal olarak sıralanır.\n• Fiziksel: sıcaklık, bağıl nem-su aktivitesi, ışık, darbe.\n• Kimyasal – enzimatik: PPO (kararma), lipaz (acılaşma), proteaz (koku-doku bozulması), amilaz (tatlılık), pektinaz (yumuşama, bulanıklık), laktaz (asitlik). Enzimatik olmayan: Maillard, karamelizasyon, oksidasyon (ransidite), pigment bozulması.\n• Mikrobiyal: bakteri (asidik tat, gaz, toksin, şişme, koku), maya (alkol, asit, gaz), küf (mikotoksin, renk bozulması).'),
    op('isil', 'Pastörizasyon ve sterilizasyonu karşılaştırınız.', [
      'Pastörizasyon: 60-80 °C, ılımlı; patojenler ölür, bütün mikroorganizmalar ölmez', 'Süt: 72 °C 15 sn veya 63 °C 30 dk; M. tuberculosis ve C. burnetii ölmeli', 'Sterilizasyon: >100 °C, tüm mikroorganizmalar hedeflenir; daha uzun raf ömrü, soğuk zincir yok', 'Ticari sterilizasyon mutlak değildir; C. botulinum sporları hedef', 'UHT 135-150 °C 2-4 sn'
    ], 'Pastörizasyon ılımlı ısıl işlemdir (genellikle 60-80 °C, 30 dk\'ya kadar); patojenlerin tümü ve bozucuların büyük bölümü inhibe edilir, ancak bütün mikroorganizmalar yok edilmez. Sütte 72 °C 15 sn (HTST) veya 63 °C 30 dk (LTLT); Mycobacterium tuberculosis ve Coxiella burnetii tamamen ölmelidir. Termodurik ve termofilik bakteriler canlı kalabilir.\nSterilizasyon 100 °C\'nin üzerinde uygulanır, tüm mikroorganizmaların inhibisyonu hedeflenir; raf ömrü daha uzundur, soğuk zincir gerekmez. Ticari sterilizasyon mutlak sterilite sağlamaz ama bozulma sebebi vejetatif ve spor formlar inhibe edilir; özellikle Clostridium botulinum ve sporları. UHT: 135-150 °C, 2-4 sn.'),
    op('map', 'MAP\'ı tanımlayınız; kullanılan gazları ve aktif/pasif MAP\'ı açıklayınız.', [
      'Depolama atmosferi değiştirilerek sızdırmaz ambalajda depolama', 'Azot: inert, hacim doldurma', 'CO2: bakteri ve küf baskılama; O2: az, canlı ürün ve et rengi', 'Aktif MAP: vakum + istenen gaz; meyve-sebze dışı', 'Pasif MAP: gaz değiştirilmez, ürün metabolizmasıyla oluşur; meyve-sebze'
    ], 'MAP, gıdaların depolama atmosferinin bileşimi değiştirilerek sızdırmaz ambalajda depolanmasıdır; mikroorganizma faaliyetlerini ve reaksiyonları yavaşlatır/sonlandırır.\nGazlar: azot (inert, hacmi doldurur, reaksiyona girmez), karbondioksit (bakteri ve küf çoğalmasını önler), oksijen (tamamen uzaklaştırılmaz; canlı gıdalar ve et renginin korunması için az miktarda).\nAktif MAP: genellikle meyve-sebze dışı; gıda ambalaja konur, vakumla gazlar boşaltılır, istenen gaz verilir, sızdırmaz kapatılır. Pasif MAP: genellikle meyve-sebze; gaz bileşimi değiştirilmez, ürünün metabolik aktivitesiyle modifiye atmosfer oluşur (1-2 saatten güne kadar).'),
    op('meyve-sebze', 'Pektin türlerini (HM, LM, LMA) jelleşme mekanizmalarıyla karşılaştırınız.', [
      'Metoksilasyon derecesi (CH3) jelleşmeyi etkiler', 'HM: yüksek şeker (%55-65) + asit; OH grupları H bağı; >80 °C; sert, kırılgan; geleneksel reçel', 'LM: Ca²⁺ köprüleri, şeker gerekmez; 60-80 °C; yumuşak; diyet reçel', 'LMA: daha az Ca; 70-75 °C; yumuşak, esnek, ısıya dayanıklı; diyet reçel', 'Ca ile jel = yumurta kutusu (egg-box) modeli'
    ], 'Jelleşmeyi pektin kaynağı ve metoksilasyon derecesi (CH3) etkiler.\n• HM (yüksek metoksilli): yüksek şeker (%55-65) ve asidik ortam gerekir; şekerler suyu bağlar, pektinler arası OH grupları hidrojen bağıyla jel yapar; >80 °C, ısıtmayla başlar soğumayla tamamlanır; sert, kırılgan jel; geleneksel reçel.\n• LM (düşük metoksilli): şeker gerekmez (tat için eklenir); Ca²⁺ köprüleri (yumurta kutusu modeli); 60-80 °C; daha yumuşak jel; diyet reçel.\n• LMA (amide): daha az kalsiyumla Ca²⁺ köprüleri; 70-75 °C; yumuşak, esnek, ısıya dayanıklı jel; diyet reçel.'),
    op('tahil-urun', 'Un kalite analizlerini (granülometri, gluten, falling number, farinograf, extensograf) açıklayınız.', [
      'Granülometri: partikül boyutu; ince un pastacılık ve ekmeğe uygun', 'Protein (gluten) + asetat: protein içeriği-kalitesi, elastikiyet, hacim, kullanım amacı', 'Falling number: α-amilaz aktivitesi; yüksek değer = düşük enzim = ekmeğe uygun', 'Farinograf: su absorpsiyonu, karışma süresi, dayanıklılık, viskozite', 'Extensograf: hamurun uzama ve dayanıklılığı, ekmek performansı'
    ], '• Granülometri: partikül boyutu testi; ince unlar pastacılık ve ekmeğe uygundur.\n• Protein (gluten) + asetat testi: protein içeriği ve kalitesi; elastikiyet ve hacmi etkiler; hangi amaca uygun olduğunu belirler.\n• Falling number: undaki α-amilaz aktivitesinin göstergesi; nişastanın ne düzeyde şekere parçalanacağını gösterir. Yüksek değer düşük enzim aktivitesi ve ekmeğe uygunluk demektir.\n• Farinograf: su absorpsiyon kapasitesi, hamurun karışma özellikleri ve viskozite; karıştırma süresi ve dayanıklılık.\n• Extensograf: un ve glutenin ekmek yapımındaki performansı; hamurun uzama ve dayanıklılığı.'),
    op('tahil-urun', 'Maillard reaksiyonunu açıklayınız ve karamelizasyondan farkını belirtiniz.', [
      'Amino asit + indirgen şeker + yüksek ısı', 'Karamelizasyon değildir: orada sadece şeker + ısı', 'Kahverengi renk ve karakteristik aroma (ekmek, kavrulmuş et, kahve)', 'Lisin vb. besin kaybı', 'İleri ürünler (heterosiklik aminler) kanserojen olabilir → aşırı pişirmeden kaçın'
    ], 'Maillard reaksiyonu amino asitler ile indirgen şekerlerin yüksek ısıda etkileşmesiyle oluşur. Karamelizasyon değildir; karamelizasyonda sadece şekerler ve ısı vardır. Sonuçları: kahverengi renk oluşumu; ürüne özgü aroma (ekmek, kavrulmuş et, kavrulmuş kahve, tatlılar, yanık dondurma); lisin gibi besin kayıpları. Bazı ileri reaksiyon ürünleri (heterosiklik aminler vb.) kanserojen olabilir; aşırı pişirmeden kaçınılmalıdır.')
  ]
});
})();
