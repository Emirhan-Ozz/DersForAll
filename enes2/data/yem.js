/* Yem Bilgisi · Enes
   Kaynak: Enes'in defter notları (3 sayfa) + yem_bilgisi_notu.pdf (22 sayfa).
   Vaka rehberindeki hastalıkların bir kısmı notlarda yok; hoca araştırmamızı istediği için genel bilgiyle eklendi ve öyle işaretlendi. */
(function () {
var Q = App.Q, fill = Q.fill, op = Q.op;
function vk(t, q, pts, model) { var o = op(t, q, pts, model); o.vaka = true; return o; }
function hs(t, q, pts, model) { var o = op(t, q, pts, model); o.hesap = true; return o; }

App.course({
  id: 'yem', short: 'Yem Bilgisi', title: 'Yem Bilgisi',
  desc: 'Kaba ve kesif yemler, silaj, dane yemler, yan ürünler, antibesleme faktörleri ve beslenme hastalıkları.',
  lead: "Kaynak: defter notları ve yem bilgisi PDF'i. Sınavda **boşluk doldurma** (en yüksek, en düşük, en iyi gibi belirgin özellikler) ve **klasik** soru var. Klasikte bir beslenme hastalığının öyküsü verilip \"yemle ne yaparsak sorun çözülür?\" diye sorulacak. Bu yüzden ayrıca bir **Vaka rehberi** hazırlandı. Oradaki hastalıkların bir kısmı notlarda yok ve genel bilgiyle eklendi (yanında \"notta yok\" yazar).",
  format: "Sınav formatı: **boşluk doldurma + klasik (vaka)**. Puan dağılımı bilinmediği için provalarda **varsayım** olarak 15 boşluk + 3 vaka kullanıldı. Denemeler **sınav modunda** açılır, puanı sonda görürsün. Üstten **pratik** moduna geçersen her soru anında kontrol edilir. Vaka sorularında önce cevabını yaz, sonra örnek cevaptaki anahtar noktaları işaretleyerek kendini puanla.",
  traps: [
    { t: "Kaba yemde ham selüloz **%18'den fazla**, kesif yemde **%18'den az**.", topic: 'temel' },
    { t: "Enerji kaynağı: **kanatlıda mısır**, **ruminantta arpa** (ikisinde de 2. sırada yağ var; ruminantta bypass yağ).", topic: 'dane' },
    { t: "**Mısır** iç yağı ve tereyağını **yumuşatır**, **arpa** ise **sertleştirir**.", topic: 'dane' },
    { t: "Baklagil yeşil yem: protein ve **Ca zengin**, enerji yetersiz, **P fakir**. Buğdaygil yeşil yem: **enerji ve P yüksek**, protein ve Ca düşük.", topic: 'kaba' },
    { t: "Dane yemler: KH **%80-85**, HP **%8-12**; **Ca fakir, P zengin** (P'nin bir kısmı fitine bağlı). A vitamini fakir, **mısır hariç**.", topic: 'dane' },
    { t: "Yem bitkilerinin kraliçesi **yonca**. Gaz yapar (**pektin metil esteraz**). Gaz yapmayan baklagil **korunga**.", topic: 'kaba' },
    { t: "En düşük metan salgılayan ruminant **keçi**.", topic: 'kaba' },
    { t: "Silaj **oksijensiz** ortamda **laktik asit bakterileriyle** yapılır. Kolay silolanan: şekerce zengin (**mısır**). Zor silolanan: şekeri düşük, proteini yüksek (**yonca**, baklagiller).", topic: 'silaj' },
    { t: "Silaj hesabı: 1 BBHB'ye günde **20 kg** silaj, **%20 kayıp** eklenir, mısır silajı **≈700 kg/m³**. Boğa **1.4**, inek **1**, 1-2 yaş **0.7**, 1 yaş altı **0.12**, gebe koyun **0.1**, kuzu **0.05**.", topic: 'silaj-hesap' },
    { t: "Ekspeller (pres): yağ daha çok kalır, **antioksidanla** depolanır, enerji orta. Ekstraksiyon (çözücü): yağ az, **protein en yüksek**, raf ömrü uzun.", topic: 'yanurun' },
    { t: "Çiğ soya **asla** kullanılmaz (**tripsin inhibitörü** ve lektin). Kavrulmuş tam soya = **full fat soya**.", topic: 'yanurun' },
    { t: "Rendering ürünleri **kendi türüne verilmez** (deli dana). Bitkisel protein kaynaklarında **biyojen amin yoktur**.", topic: 'yanurun' },
    { t: "Fitin fosforunu **monogastrikler** (tavuk, domuz) kullanamaz; rumen mikroorganizmaları **fitaz** üretir.", topic: 'antibes' },
    { t: "Kanatlıda yapışkan dışkı: **arpa, yulaf → β-glukan**; **buğday → arabinoksilan**. Çözüm: enzim ve oranı azaltmak.", topic: 'antibes' },
    { t: "Notta uçucu yağ asitleri 3C-4C-5C yazılmış; doğrusu **asetik 2C, propiyonik 3C, bütirik 4C**. Süt yağında etkili olan **asetik asit**.", topic: 'temel' }
  ],
  rules: {
    temel: "Kaba yem HS > %18, kesif < %18. Kaba yem iştah açar, fiziksel tokluk sağlar, sindirilebilirliği düşüktür, ekonomiktir, rumen pH'ını dengeler, geviş getirmeyi artırır. Selüloz süt yağını artırır.",
    kaba: "Baklagil: protein ve Ca zengin, P fakir, karoten bol. Buğdaygil: enerji ve P yüksek, protein ve Ca düşük. Yonca kraliçe ama gaz yapar; korunga gaz yapmaz. Bitki yaşlandıkça protein azalır, lignin artar.",
    mera: "Kritik periyot: meranın otlatmaya en hassas olduğu dönem (erken ilkbahar ve sonbahar). Otlatma yoğunluğu: birim alanda belli bir anda otlayan hayvan sayısı.",
    silaj: "Oksijensiz ortam + laktik asit bakterisi + şeker. Kolay: mısır, tahıl hasılları, posalar. Zor: yonca ve baklagiller (şeker düşük, protein yüksek). Parçala, sık, kapat (naylon + toprak + lastik).",
    'silaj-hesap': "BBHB = hayvan sayısı × katsayı. Silaj = BBHB × 20 kg × gün. %20 kayıp eklenir (× 1.2). Hacim = kg ÷ yoğunluk (mısır ≈700 kg/m³). Hayvan sayısı = (kg ÷ 1.2) ÷ (20 × gün).",
    dane: "Mısır: kanatlıda 1. enerji, 3200 kcal, yumurta tavuğunda %30-40. Arpa: ruminantta 1. enerji, HP %11, 2800 kcal. Buğday HP ≈%12, 3000 kcal. Çavdar ≈2700 kcal, ergot riski. Sorgum mısıra en yakın alternatif.",
    yanurun: "Melas: lezzet ve peletlemede bağlayıcı. Malt çimi: hordenin (doping). Bitkisel yağ en fazla %2-3. Ekstraksiyon küspesinde protein en yüksek. Çiğ soya asla verilmez. Rendering ürünü kendi türüne verilmez.",
    antibes: "β-glukan: viskozite. Toksalbumin: hücre içi protein sentezini engeller. Proteaz inhibitörü: protein sindirimini düşürür. Lektin: bağırsak epiteline bağlanır. Tanen: protein ve enzime bağlanır. Fitin: P'yi bağlar. Siyanojenik glikozit: HCN açığa çıkarır.",
    isleme: "Fiziksel: ısı, kavurma, kurutma, nem. Kimyasal: enzim, üre. Amaçlar: daha fazla gelir, parçacık büyüklüğünü ve nemi değiştirmek, lezzeti ve yararlanmayı artırmak.",
    'vaka-rehberi': "Vaka cevabı: 1) hastalığın adı, 2) yemle ilgili nedeni, 3) acil müdahale (veteriner), 4) rasyonda somut değişiklik (hangi yem çıkar, hangisi girer, oran), 5) bundan sonra önleme."
  },
  topics: [
    { id: 'temel', title: 'Yem ve temel kavramlar', src: 'PDF s. 1–3 · defter', blocks: [
      { t: 'h', text: 'Yem nedir? (sınav sorusu)' },
      { t: 'ul', items: [
        'Belirli miktar ve koşulda hayvana yedirildiğinde **sağlığa zararı olmayan**,',
        '**yaşama ve verim payı** ihtiyaçlarını karşılayan,',
        'hayvanların yararlanabileceği **organik ve inorganik** formda,',
        '**bitkisel veya hayvansal** kökenli ya da doğada serbest halde bulunan,',
        '**ağız yoluyla** tüketilebilen,',
        '**yenebilirlik** özelliği olan maddelerdir.'
      ] },
      { t: 'h', text: 'Kaba yem – kesif yem' },
      { t: 'table', head: ['', 'Kaba yem', 'Kesif (konsantre) yem'], rows: [
        ['Ham selüloz', "**%18'den fazla**", "**%18'den az**"],
        ['Alt gruplar', 'Kuru kaba (sap, saman, kuru ot) · Suca zengin (yeşil ot, kök-yumru, silaj…)', 'Dane yemler, küspeler, yan ürünler'],
        ['Görev', 'Lif, tokluk, rumen sağlığı', 'Enerji ve protein']
      ] },
      { t: 'h', text: 'Kaba yemin özellikleri (sınav sorusu)' },
      { t: 'ul', items: [
        'İştah açar.', '**Fiziksel tokluk** sağlar.', 'Sindirilebilirliği **düşüktür**.', '**Ekonomiktir.**',
        'Hayvan sağlığına faydalıdır; lif bakımından zengindir.',
        'Rumen mikroorganizmaları için enerji sağlar.',
        "**Rumen pH dengesini** sağlar, mikrobiyal fermantasyonu ve **ruminasyonu (geviş getirmeyi)** artırır."
      ] },
      { t: 'h', text: 'Selüloz ve uçucu yağ asitleri' },
      { t: 'ul', items: [
        'Selüloz glikoz birimlerinden oluşur; birimler **β-1,4 glikozidik bağlarla** bağlıdır.',
        'Hayvanlar bu bağı kıran **selülaz** enzimini sentezleyemez; ruminantlarda **selülolitik bakteriler** sindirir.',
        "Selüloz mikroorganizmalar içindir; ham selüloz mikroorganizmaları besler. **Selüloz süt yağını artırır.**",
        "Rumende glikozdan (C₆H₁₂O₆) **uçucu yağ asitleri** oluşur: asetik, propiyonik, bütirik. **Asetik asit süt yağında** etkilidir."
      ] },
      { t: 'note', text: "Notta karbon sayıları 3C-4C-5C yazılmış. Kimyada doğrusu **asetik 2C, propiyonik 3C, bütirik 4C**." },
      { t: 'h', text: 'Rumen asitleşmesi' },
      { t: 'p', text: "Hayvan geviş getirmiyorsa ve rasyonda NDF (lif) yoksa rumen asitleşir, zamanla **asidoza** döner. Asidozun sebebi **pH düşmesi** ve **kaba-kesif yem dengesinin sağlanamamasıdır**." },
      { t: 'p', text: "İşkembe asitliğinin belirtileri: **süt yağ oranı azalır**, kalp atışı hızlanır, **köpüklü dışkı**." },
      { t: 'p', text: "Kontrollü yetiştiricilik **entansif**, kontrolsüz yetiştiricilik **ekstansif** sistemdir." }
    ] },

    { id: 'kaba', title: 'Kaba yemler ve yeşil yem bitkileri', src: 'PDF s. 2–6', blocks: [
      { t: 'table', head: ['Kuru kaba', 'Suca zengin (hepsinden silaj yapılabilir)'], rows: [
        ['Her tür hasat-harman artığı: sap, saman', 'Yeşil otlar (baklagil, buğdaygil, çayır-mera)'],
        ['Her tür kuru ot: baklagil (yonca), buğdaygil (buğday hasatı), çayır-mera', 'Kök-yumru, konservasyon artıkları, sebze-meyve, silo yemleri']
      ] },
      { t: 'h', text: 'Baklagil ve buğdaygil yeşil yemler' },
      { t: 'table', head: ['', 'Baklagil (yonca, korunga, fiğ, üçgül)', 'Buğdaygil (mısır hasılı, sudan otu, darılar)'], rows: [
        ['Protein', '**Zengin**', 'Düşük; tek başına verilirse protein yetmez'],
        ['Enerji', '**Yetersiz**', '**Yüksek**; yaşama payı enerjisini karşılar'],
        ['Kalsiyum', '**Zengin**', 'Düşük'],
        ['Fosfor', '**Fakir**', '**Yüksek**'],
        ['Diğer', 'Önemli miktarda karoten', '—']
      ] },
      { t: 'h', text: 'Yonca' },
      { t: 'ul', items: [
        '**Yem bitkilerinin kraliçesidir.** Yeşil yem, kuru ot ve silaj için yetiştirilir.',
        'Çok yıllıktır; sulu şartlarda **7 biçime** kadar verim alınır.',
        'Karoten bakımından zengin, **bazik** bir yemdir; ruminantlar için uygundur.',
        "Hayvanlarda gaz oluşturan **pektin metil esteraz** içerir → **şişkinlik (timpani)**."
      ] },
      { t: 'trap', text: "Yonca **biçildikten hemen sonra verilmez**, **pörsütüldükten** sonra yedirilir. Otlatmaya **sabah çiği kalkmadan** salınmaz. Yoncanın **arkasından su verilmez**." },
      { t: 'p', text: "Şişkinliğe notta yazan müdahale: **sıvı yağ içirilir**, hayvan **yokuş yukarı yürütülür**, ağzına bir çubuk bağlanarak geğirmesi kolaylaştırılır. Ağır durumda veteriner sonda ya da trokarla gazı boşaltır." },
      { t: 'h', text: 'Korunga ve fiğ' },
      { t: 'ul', items: [
        "**Korunga:** yoncaya göre dekardan daha az ürün verir; proteince düşük, **Ca'ca zengindir**; **gaz yapıcı özelliği yoktur**; geviş getirenler için uygundur.",
        "**Fiğ:** acıdır; diğer yemlerle **karıştırılarak** verilmelidir. Çiçeklenme başında ≈%15 kuru madde, %3,7 ham protein ve ≈300 kcal/kg metabolik enerji sağlar."
      ] },
      { t: 'h', text: 'Vejetasyon dönemi (bitkinin yaşı)' },
      { t: 'p', text: "Genç bitkide su ve **protein yüksektir**, sonra azalır. Karbonhidrat başta düşüktür, sonra artar; **lignin artar**, sindirim düşer. β-karoten A vitamininin ön formudur; genç yeşil yem bu bakımdan zengindir." },
      { t: 'h', text: 'Şeker pancarı yaprakları' },
      { t: 'p', text: "**Oksalik asit** içerir. Oksalik asit **Ca²⁺'yı bağlar**, kalsiyum değerlendirilmeden atılır → **hipokalsemi**, böbrek taşı. Yaprak ve posa besin değeri yüksek ama ölçülü verilir." },
      { t: 'tip', text: "**En düşük metan** salgılayan ruminant **keçidir**." }
    ] },

    { id: 'mera', title: 'Mera, otlatma ve mineraller', src: 'PDF s. 4–6 · kısmen genel bilgi', blocks: [
      { t: 'p', text: "Notta **kritik periyot** ve **otlatma yoğunluğu** \"sınav sorusu\" diye işaretli ama açıklaması kısa. Aşağıdaki tanımlar genel bilgiyle tamamlandı." },
      { t: 'ul', items: [
        "**Kritik periyot:** meranın otlatmaya en hassas olduğu dönem. **İlkbaharda** bitkiler yeni sürerken ve **sonbaharda** köklerine yedek besin depolarken otlatma meraya en çok zarar verir. Erken çıkış ve geç bırakış merayı zayıflatır; otlatma **meranın gücüne** göre ayarlanır.",
        "**Otlatma yoğunluğu:** birim alanda belli bir anda otlayan hayvan sayısıdır (ör. BBHB/da).",
        "**Otlatma kapasitesi:** meranın bir otlatma mevsiminde zarar görmeden besleyebileceği hayvan sayısıdır."
      ] },
      { t: 'h', text: 'Mineraller (notlardan)' },
      { t: 'ul', items: [
        "**Akdeniz** bölgesinde **selenyum eksikliği** vardır → **yavru atma**, **beyaz kas hastalığı**. Çözüm: **E vitamini + selenyum**.",
        "Ca ve D vitamini iskelet sistemi için gereklidir.",
        "Kanda Ca düşünce **parathormon artar**, Ca kemik ve dişten çekilir. Bu yüzden **kuru dönemde Ca'yı kısıtlamak** hipokalsemi (süt humması) için önleme yoludur."
      ] }
    ] },

    { id: 'silaj', title: 'Silaj', src: 'PDF s. 6–10', blocks: [
      { t: 'p', text: "**Silaj (silo yemi, \"turşu\"):** suca zengin yemlerin beton, taş, tahta ya da plastik silo içinde **havasız ortamda**, **süt asidi (laktik asit) bakterilerinin** etkinliğine bırakılarak fermente edilmesiyle elde edilen yemdir. Kısaca hayvanlar için yapılan bir çeşit turşudur." },
      { t: 'h', text: 'Silaj yapılan materyaller' },
      { t: 'ul', items: [
        'Yeşil otlar: çayır-mera otları; baklagil (yonca, fiğ, üçgül, bezelye); buğdaygil (sorgum, sudan otu, mısır, buğday)',
        'Hasıllar: buğdaygil tohumu çimlenir ve belli boyda biçilir',
        'Posalar: meyve suyu vb. fabrika artıkları, pazar artıkları; maltlar (arpa çimlendikten sonra); meyve-sebze hasat artıkları'
      ] },
      { t: 'h', text: 'Silo edilebilirlik (aradaki fark sınav sorusu)' },
      { t: 'table', head: ['Zor silolanan', 'Kolay silolanan'], rows: [
        ['**Şeker düşük, protein yüksek**', '**Suda çözünebilir karbonhidrat** bakımından zengin'],
        ['Yonca ve diğer baklagiller', 'Mısır, tahıllar (hasıllar), posalar, meyve-sebze'],
        ['Fermantasyon zor; melas gibi şeker kaynağı eklenir', 'Laktik asit bakterisinin besini olan **şeker** bol']
      ] },
      { t: 'h', text: 'Silaj yapımı' },
      { t: 'ol', items: [
        'Parçalama (notta 3-5 cm) ve katkı maddesi ekleme (tuz konabilir)',
        '**Basma / sıkıştırma** (yığın halindeyse) — havayı çıkarmak için',
        '**Kapatma:** naylon serilir, üzerine toprak atılır, **lastik** konur',
        "Açıldıktan sonra **aerobik stabilite** önemlidir: hava alan silajda **maya ve küf** gelişir, O₂ alıp CO₂ verirler, pH yükselir."
      ] },
      { t: 'h', text: 'Örnek rasyon (notlardan)' },
      { t: 'p', text: "550 kg canlı ağırlıkta, günde 20-25 L süt veren, süt yağı %3,5 olan ineğin günlük rasyonu: **3 kg yonca otu + 18 kg mısır silajı + 0,6 kg arpa + 7 kg süt yemi**. Bu rasyon yaşama payı ile süt verimini karşılar; kaba yem **fiziksel tokluk**, silaj **yeme isteği ve fermantasyon** sağlar." },
      { t: 'tip', text: "Silaj miktarı belirlenirken: 1) işletmenin büyüklüğü (hayvan sayısı ve türü), 2) silajın verileceği gün sayısı, 3) silajın yoğunluğu (1 m³'e sığan kg), 4) silodan yararlanma oranı (kayıp)." }
    ] },

    { id: 'silaj-hesap', title: 'Silaj hesabı', src: 'PDF s. 18–22', blocks: [
      { t: 'table', head: ['Hayvan', 'BBHB katsayısı'], rows: [
        ['1 yaşından küçük sığır', '0.12'], ['1–2 yaş arası sığır', '0.70'], ['Gebe düve', '1'], ['Ergin sığır / sağmal inek', '1'],
        ['Boğa', '**1.4**'], ['Gebe koyun', '0.1'], ['Toklu', '0.1'], ['Kuzu', '**0.05**']
      ] },
      { t: 'table', head: ['Silaj', 'Yoğunluk (kg/m³)'], rows: [
        ['Çayır otu', '680–800'], ['Üçgül', '680–800'], ['Şeker ve hayvan pancarı yaprakları', '700–900'], ['Şeker pancarı (posası)', '900'],
        ['Patates', '**800–1000** (en ağır)'], ['Mısır hasılı', '650–750 (≈700)'], ['Yonca (%25 KM)', '650'], ['Yonca (%40 KM)', '**400** (en hafif)']
      ] },
      { t: 'ol', items: [
        '**BBHB** = Σ (hayvan sayısı × katsayı)',
        '**Silaj (kg)** = BBHB × **20 kg/gün** × gün sayısı',
        '**%20 kayıp** eklenir: × 1,2',
        '**Hacim (m³)** = toplam kg ÷ yoğunluk (mısır ≈ 700)',
        "Ters soru (hayvan sayısı): toplam kg ÷ 1,2 ÷ (20 × gün)"
      ] },
      { t: 'p', text: "Örnek: 10 inek (10), 1 boğa (1,4), 10 adet 1–2 yaş (7) → **18,4 BBHB**. 6 ay = 180 gün: 18,4 × 20 × 180 = 66 240 kg. %20 kayıpla 79 488 kg ≈ 80 ton. 79 488 ÷ 700 = **113,5 m³ ≈ 120 m³** silo." },
      { t: 'note', text: "1 dekar alandan **5–7 ton** silajlık mısır alınır. Defterdeki ilk örnekte \"100 gebe sığır × 0,1\" yazıyor; 0,1 katsayısı **gebe koyunun**. Sonuç değişmez: 70,6 ≈ 71 BBHB." },
      { t: 'tip', text: "Hayvan sayısı sorularında sonucu **aşağı yuvarla**: 128,47 çıkarsa silaj 129 hayvana yetmez. Defterde 129 yazılmış; ikisini de bil." }
    ] },

    { id: 'dane', title: 'Dane (tane) yemler', src: 'PDF s. 8 · defter 1–2', blocks: [
      { t: 'ul', items: [
        'Buğdaygil tohumları: mısır, sorgum, buğday, tritikale, arpa, yulaf, çavdar',
        'Baklagil tohumları: bakla, bezelye, börülce, fiğ, soya, burçak',
        'Yağlı tohumlar: soya, mısır, ayçiçeği, pamuk, susam, kolza, keten, haşhaş, kendir'
      ] },
      { t: 'h', text: 'Genel özellikler' },
      { t: 'ul', items: [
        "Yaklaşık **%80-85 karbonhidrat** (sınav sorusu); ham protein **%8-12**.",
        "Nişastaca zengin oldukları için **ana enerji kaynağıdır**.",
        "Lizin, metiyonin gibi esansiyel amino asitler bakımından **baklagillere göre fakirdir**.",
        "Fazla tüketildiklerinde **vücut yağını yumuşatır**.",
        "**Tiyamin ve E vitaminince zengin**; riboflavin, A vitamini (**mısır hariç**) ve D vitamini bakımından fakir.",
        "**Ca fakir, P zengin**; P'nin bir kısmı **fitine bağlı** (fitin fosforu).",
        "**E vitamini yüksek tahıllar iyi bir flushing yemidir.**"
      ] },
      { t: 'table', head: ['Tane', 'HP', 'Enerji', 'Öne çıkan'], rows: [
        ['**Mısır**', '—', 'Kanatlıda **3200 kcal**', "Kanatlıda **1. enerji kaynağı**. Yumurta tavuğunda **%30-40** ideal; fazlası yağlanma ve **dev yumurta**. Renk **pigmenti** var. Lizini artırılmış GDO çeşitleri var. İç yağı ve tereyağını **yumuşatır**. Flake ya da kırılırsa **hilum** kırılır, sindirim ve emilim artar."],
        ['**Sorgum**', '%9-10', 'Mısıra yakın', "Nişastaca zengin, **mısıra en yakın enerji alternatifi**; kuraklık ve sıcağa çok dayanıklı. Aşırı gübreleme ve kuraklıkta **nitrat** biriktirir; **kondanse tanen** içerebilir. Beyaz ve renkli çeşitleri var."],
        ['**Buğday**', '≈%12', '≈3000 kcal', "Etlik piliç **%20**, yumurta **%30**, süt sığırı %20-30, besi sığırı en fazla **%70**. Kanatlıda dikkat: **arabinoksilan** dışkı viskozitesini bozar."],
        ['**Arpa**', '%11', '≈2800 kcal', "**Ruminantta 1. enerji kaynağı**, ruminantlarda daha çok tercih edilir; bypass özelliği var. Selüloz ve **β-glukan** nedeniyle kanatlıda enzimle sınırlı. Süt sığırı **%50**, besi %70. İç yağı ve tereyağını **sertleştirir**."],
        ['**Çavdar**', '%12', '≈2700 kcal', "**Çavdar mahmuzu** nedeniyle **ergot alkaloidleri** içerebilir."],
        ['**Tritikale**', '—', '—', "**Buğday × çavdar** melezi; lizini artırılmış çeşitleri var; nişasta dışı polisakkarit oranı yüksek, **enzimle %30'a kadar** kullanılır."]
      ] }
    ] },

    { id: 'yanurun', title: 'Yan ürünler, yağlar, küspeler ve protein kaynakları', src: 'defter 1–2 · PDF s. 9, 15', blocks: [
      { t: 'h', text: 'Sanayi yan ürünleri' },
      { t: 'ul', items: [
        "**Melas:** lezzeti artırır, hızlı karbonhidrat (şeker) kaynağıdır; toz yemde ve **peletlemede bağlayıcıdır**.",
        "**Pancar yaprağı ve posası:** besin değeri yüksek ama yaprakta **oksalat** var; Ca ile birleşip hipokalsemi ve taşlara sebep olabilir.",
        "**Malt çimi:** **hordenin** içerir, **doping** sınıfındadır.",
        "**Anason posası:** **besi** hayvanlarına tavsiye edilir.",
        "Endüstri artıkları: kepek, şeker pancarı posası. Kuluçka sanayi artığı: yumurta dışı, kırık yumurta."
      ] },
      { t: 'h', text: 'Yağlar' },
      { t: 'ul', items: [
        "**Bitkisel yağ:** en fazla **%2-3**; fazlası **antiselülolitik** etki yapar (lif sindirimini ve süt yağını düşürür).",
        "**Rumen korumalı (bypass) yağ:** selülolitik bakterileri bozmadan rumeni atlar."
      ] },
      { t: 'h', text: 'Yağlı tohumlar ve küspeler' },
      { t: 'ul', items: [
        'Ayçiçeği, kanola, kolza tohumu. Kanola tam yağlı kullanılacaksa kavurma vb. işlem görmüş olmalı.',
        "**Full fat soya:** tam soyanın işlenmiş (kavrulmuş) halidir. **Çiğ soya asla kullanılmaz** (tripsin inhibitörü ve lektin).",
        "Küspe: yağı çekilmiş tohum; **yağ alındıkça protein artar**. ATK (ayçiçeği), PTK (pamuk), SFK (soya fasulyesi), KTK (keten) tohumu küspesi; DDGS.",
        "**Soya küspesi** B vitaminlerince zengin, **Ca yetersiz**. **Susam küspesi** tahin artığıdır. **Pamuk tohumu kanatlılar için sınırlıdır.**",
        "Kemik unu ve yumurta kabuğu **Ca** kaynağıdır. Tıbbi-aromatik bitkiler (çörek otu, kenevir, keten) yeme fonksiyonellik kazandırır."
      ] },
      { t: 'table', head: ['', 'Ekspeller (pres)', 'Ekstraksiyon (çözücü)'], rows: [
        ['Yağ', 'Daha fazla kalır', '**Az** (yağ bakımından fakir)'],
        ['Protein', 'Orta', '**En yüksek**'],
        ['Enerji', 'Orta seviyede', 'Daha düşük'],
        ['Depolama', '**Antioksidanla** depolanmalı (acılaşır)', '**Raf ömrü uzun**']
      ] },
      { t: 'h', text: 'Protein kaynakları' },
      { t: 'ol', items: [
        '**Baklagil taneleri**',
        '**Hayvansal kaynaklı:** süt, süt tozu, peynir altı suyu tozu, et-kemik unu, kan unu, balık unu, tüy unu, kümes atığı unu',
        '**Değirmencilik artıkları:** protein unları, mısır gluteni, buğday gluteni, ruşeym, bonkalit, kepek (**bonkalit ve kepek kanatlılara verilmez**)'
      ] },
      { t: 'trap', text: "**Rendering ürünleri kendi türüne verilmez**: deli dana gibi insana da bulaşabilen hastalık riski var. Rendering ürünlerinde dikkat: yağlı olanlar **peroksitli** (acımış) olabilir, **biyojen amin** (histamin, tiramin) riski var, ama amino asit biyoyararlanımı yüksektir. **Bitkisel protein kaynaklarında biyojen amin yoktur.**" },
      { t: 'p', text: "Ruminantlara (yüksek verimli süt ineği hariç) kaliteli hayvansal protein vermeye gerek yoktur; kanatlılara verilebilir." }
    ] },

    { id: 'antibes', title: 'Antibesleme faktörleri', src: 'PDF s. 10–15', blocks: [
      { t: 'p', text: "**Antibesleme faktörü:** yemlerde ya da bitkisel hammaddelerde doğal olarak bulunan, hayvanın yemden besin maddelerini **sindirmesini, emmesini veya kullanmasını olumsuz etkileyen** maddelerdir. Sindirim bozuklukları, emilimin azalması, toksik etkiler ve metabolik hastalıklara yol açarlar." },
      { t: 'table', head: ['Faktör', 'Etkisi', 'Not'], rows: [
        ['**Selüloz**', 'Sindirim ve emilimi engeller (zehirli değildir)', 'β-1,4 bağı; monogastrik sindiremez. Ruminantta antibesleme **değil**, enerji kaynağı'],
        ['**Hemiselüloz**', 'Fazlası sindirimi yavaşlatır', "Ruminant sindirir (basit şeker → UYA); **kanatlıda selülolitik mikroflora sınırlı**"],
        ['**Fitin fosforu**', "**P'yi bağlayarak** kullanımını azaltır", "Bitkide P depolama şekli. Tavuk, domuz kullanamaz; rumen mikroorganizmaları **fitaz** üretir"],
        ['**Alkaloidler**', 'Sindirim sistemini etkiler', 'Bitkilerde doğal, genellikle **azot** içerir'],
        ['**Toksalbuminler**', "**Hücre içi protein sentezini engeller**", 'Bitki ve bakterilerdeki zehirli proteinler'],
        ['**Tanenler**', '**Protein ve enzimlere bağlanır**; acı-buruk tat, yem alımı düşer', 'Tek midelilerde sindirim enzimlerine doğrudan bağlanır'],
        ['**β-glukanlar**', "Bağırsakta **viskozite artışı**", 'Kanatlılar ve balıklar etkilenir; arpa, yulaf, çavdar'],
        ['**Arabinoksilanlar**', 'Viskozite, yapışkan dışkı', 'Buğday, çavdar, tritikale'],
        ['**Pektin**', 'Kanatlıda **jel** oluşturur, dışkı yapışkan', 'Ruminantta hızlı fermente, yüksek enerjili, **faydalı**'],
        ['**Proteaz inhibitörü**', '**Protein sindirimini düşürür**', 'Sığır, koyun kısmen dayanıklı; **domuz ve kanatlı daha hassas**'],
        ['**Lektin**', "**Bağırsak epiteline bağlanır**: hasar, emilim bozukluğu, rumen florası bozulması, organ hasarı, verim düşüklüğü", 'Soya, baklagiller'],
        ['**Siyanojenik glikozit**', "**HCN** (siyanür) açığa çıkar", 'Linamarin (keten), amigdalin, lotaustralin; **rodanaz** enzimi zararsızlaştırır']
      ] },
      { t: 'h', text: 'Hangi yemde hangi faktör?' },
      { t: 'table', head: ['Yem', 'Antibesleme faktörleri'], rows: [
        ['Buğday', 'Fitik asit, lektin, tanenler'], ['Arpa', '**β-glukanlar**, fitik asit'], ['Yulaf', '**β-glukanlar**, fitik asit'],
        ['Mısır', 'Fitik asit, proteaz inhibitörü'], ['Çavdar', 'Fitik asit, tanenler, β-glukanlar'],
        ['Soya', 'Fitik asit, **tripsin inhibitörü**, lektinler, proteaz inhibitörü'],
        ['Fiğ, fasulye, nohut, mercimek, bezelye, börülce', 'Fitik asit, lektinler'], ['Yonca', 'Fitat']
      ] }
    ] },

    { id: 'isleme', title: 'Yem işleme', src: 'PDF s. 17', blocks: [
      { t: 'table', head: ['Fiziksel yöntemler', 'Kimyasal yöntemler'], rows: [['Isı, kavurma, kurutma, nem', 'Enzim eklemek, üre eklemek']] },
      { t: 'h', text: 'Yem işlemenin amaçları' },
      { t: 'ol', items: [
        'Daha fazla gelir sağlamak',
        'Parçacık büyüklüğünü değiştirmek',
        'Nem oranını değiştirmek',
        'Lezzeti artırmak (ör. yonca silajı + reçel/melas)',
        'Yararlanmayı artırmak (ör. çimlendirme → **hasıl**)'
      ] },
      { t: 'ul', items: [
        'Toplu tane yemi: pelet olmayan yem.',
        "Yağda çözünen vitaminler (A, D, E, K) **sıcaklıktan kolay etkilenir**; ısıl işlemde kayıp olur.",
        "Çiğ soya ve kanola gibi yemlerde ısıl işlem (kavurma) antibesleme faktörlerini azaltır."
      ] }
    ] },

    { id: 'vaka-rehberi', title: 'Vaka rehberi: beslenme hastalıkları', src: "Notlardaki hastalıklar + hocanın araştırmamızı istediği diğerleri (\"notta yok\" yazanlar genel bilgi)", blocks: [
      { t: 'tip', text: "Klasik sorunun beklenen cevabı **yemle ilgili çözümdür**. Her vakada şu sırayla yaz: **1) Tanı** (hastalığın adı) · **2) Neden** (hangi yem, hangi hata) · **3) Acil müdahale** (veteriner) · **4) Rasyonda değişiklik** (hangi yem çıkar, hangisi girer, oran) · **5) Önleme**." },
      { t: 'h', text: 'Ruminant (sığır, koyun, keçi)' },
      { t: 'table', head: ['Hastalık', 'Öyküde ipucu', 'Yemle ilgili neden', 'Yemle çözüm'], rows: [
        ['**Rumen asidozu**', 'Ani tahıl/kesif artışı; ishal, köpüklü dışkı, geviş yok, süt yağı düşük, topallık', 'Kaba-kesif dengesi bozuk, NDF yetersiz, hızlı yıkılan nişasta (buğday)', 'Uzun saplı kaba yemi artır, kesife **2-3 haftada kademeli** geç, tahılı öğünlere böl / TMR, buğdayı azalt, **sodyum bikarbonat** tampon'],
        ['**Şişkinlik (timpani)**', 'Taze, çiğli yonca/üçgül; sol açlık çukuru şiş, nefes darlığı', 'Pektin metil esteraz, köpüklü gaz', 'Sıvı yağ içir, yokuş yukarı yürüt; yonca **pörsütülerek**, önce **kuru ot/saman**, çiğ kalkınca otlat, arkasından su verme; **korunga** gibi gaz yapmayan yem ya da karışık mera'],
        ['**Süt humması (hipokalsemi)**', 'Doğumdan sonraki 1-3 gün, yatan, kulakları soğuk, yüksek verimli inek', 'Kuru dönemde fazla Ca (yonca), Ca mobilizasyonu yetersiz; oksalat (pancar yaprağı)', 'Veteriner Ca verir; **kuru dönemde Ca kısıtla** (yoncayı azalt) → parathormon artar; anyonik tuzlar (notta yok), yeterli Mg ve D vitamini; doğumda ağızdan Ca'],
        ['**Ketozis** (notta yok)', 'Doğumdan 2-6 hafta sonra, iştahsız, süt düşük, **aseton kokusu**', 'Negatif enerji dengesi; kuru dönemde aşırı yağlanma', 'Enerjiyi kademeli artır (arpa/mısır), **propilen glikol**, kaliteli kaba yemle kuru madde tüketimini artır, kuru dönemde kondisyonu kontrol et'],
        ['**Gebelik toksemisi** (notta yok)', 'İkiz taşıyan koyun, son 4-6 hafta, sendeleme', 'Gebeliğin sonunda enerji yetersiz', 'Son dönemde arpa gibi enerji yemi ekle, propilen glikol, kaliteli kuru ot'],
        ['**Çayır tetanisi (hipomagnezemi)** (notta yok)', 'İlkbahar, genç buğdaygil mera, kas titremesi, kasılma', 'Mg düşük; azotlu-potasyumlu gübreli mera', '**Magnezyum oksit** takviyesi, Mg\'li yalama taşı, meraya çıkmadan kuru ot, otlatmayı kısıtla'],
        ['**Beyaz kas hastalığı**, yavru atma', 'Akdeniz; kuzu/buzağıda kas zayıflığı, kalkamama', '**Selenyum ve E vitamini** eksikliği', 'Ana ve yavruya **Se + E vitamini**, Se\'li mineral karışım, kaliteli yeşil yem, E vitaminince zengin tahıl'],
        ['**Nitrat zehirlenmesi**', 'Kuraklık sonrası ya da aşırı gübrelenmiş sorgum/sudan otu; **kahverengi kan**, solunum güçlüğü', 'Sorgum nitrat biriktirir', 'Bu yemi hemen kes; diğer yemlerle seyrelt, kademeli alıştır, **silaj yap** (nitrat azalır); tedavi metilen mavisi (veteriner)'],
        ['**Siyanür (HCN) zehirlenmesi**', 'Genç (50-60 cm altı) ya da dondan sonra sorgum/sudan otu, keten; ani ölüm, parlak kırmızı kan', 'Siyanojenik glikozit (durrin, linamarin)', 'Sorgumu **50-60 cm\'den sonra** otlat, dondan sonra verme, kuru ot/silaj yap, keteni ısıl işlemle ver'],
        ['**Oksalat zehirlenmesi**', 'Bol şeker pancarı yaprağı; titreme, Ca düşük', 'Oksalik asit Ca\'yı bağlar', 'Yaprağı sınırla, **soldurarak/silajlayarak** ver, kireç taşı (Ca) ekle'],
        ['**Üre zehirlenmesi** (notta yok)', 'Rasyona birden çok üre; titreme, salya, ani ölüm', 'Rumende fazla amonyak; enerji yetersiz', 'Üreyi kademeli ve az ver, **enerji (melas, tahıl)** ile birlikte, yeme iyi karıştır'],
        ['**Süt yağı düşüklüğü**', 'Yağ oranı aniden düştü', 'Lif az, kesif fazla, **bitkisel yağ > %2-3**', 'Uzun lifli kaba yem, yağı %2-3\'te tut, **bypass yağ**, tampon'],
        ['**İdrar taşı** (notta yok)', 'Kesifle beslenen erkek kuzu/tosun, idrar yapamıyor', 'Fazla P, düşük Ca:P (tahıl ağırlıklı)', '**Ca:P = 2:1** (kireç taşı), amonyum klorür, tuzla su tüketimini artır'],
        ['**A vitamini eksikliği**', 'Uzun süre eski saman/kötü kuru ot; gece körlüğü, yavru atma', 'Karoten yok', 'Yeşil yem, iyi kurutulmuş yonca (karoten), A vitamini katkısı'],
        ['**Ergotizm**', 'Çavdarlı yem; kulak/kuyrukta kangren, topallık, yavru atma', 'Çavdar mahmuzu (ergot alkaloidi)', 'Ergotlu daneyi ayıkla ya da kullanma, temiz tahıl'],
        ['**Aflatoksikoz** (notta yok)', 'Nemli depolanmış küflü mısır/küspe; karaciğer hasarı, süte geçer', 'Küf toksini', 'Küflü yemi at, nemi düşük depola, **toksin bağlayıcı** (kil/bentonit)'],
        ['**Rendering kaynaklı risk**', 'Sığıra et-kemik unu verilmiş', 'Deli dana (BSE)', 'Ruminanta hayvansal protein yerine **soya/ayçiçeği küspesi**']
      ] },
      { t: 'h', text: 'Kanatlı (ve domuz)' },
      { t: 'table', head: ['Sorun', 'Öyküde ipucu', 'Neden', 'Yemle çözüm'], rows: [
        ['**Yapışkan dışkı, ıslak altlık**', 'Rasyona arpa, buğday ya da çavdar girmiş', '**β-glukan** (arpa, yulaf), **arabinoksilan** (buğday)', '**Enzim** (β-glukanaz, ksilanaz) ekle, oranı azalt, **mısır** kullan'],
        ['**Yağlanma, dev yumurta**', 'Yumurta tavuğu, mısır oranı çok yüksek', 'Aşırı enerji', 'Mısırı **%30-40**\'a indir, enerjiyi dengele'],
        ['**Fosfor eksikliği**, zayıf kemik', 'Tahıl-küspe ağırlıklı rasyon', '**Fitin fosforu** kullanılamaz', '**Fitaz enzimi**, dikalsiyum fosfat'],
        ['**Büyüme geriliği**', 'Çiğ soya verilmiş', '**Tripsin inhibitörü**, lektin', 'Isıl işlem görmüş **full fat soya** ya da soya küspesi'],
        ['**Yumurta sarısında renk bozukluğu** (notta yok)', 'Pamuk tohumu küspesi', '**Gossipol**', 'Pamuk küspesini sınırla, **demir sülfat** ekle'],
        ['**İnce kabuklu yumurta** (notta yok)', 'Kabuk kırılıyor', 'Ca, D₃ eksikliği', 'Kırma **kireç taşı**, istiridye kabuğu, yumurta kabuğu unu; D₃'],
        ['**Ensefalomalazi** (notta yok)', 'Civcivde sendeleme; acımış yağlı yem', 'E vitamini eksikliği, peroksitli yağ', 'Taze yem, **antioksidan**, E vitamini + Se'],
        ['**Perozis** (notta yok)', 'Bacak tendonu kayıyor', 'Mangan, kolin eksikliği', 'Mangan ve kolin katkısı']
      ] },
      { t: 'note', text: "\"Notta yok\" yazanlar hocanın kendimizin araştırmasını istediği kısım için genel bilgiyle eklendi. İlaç dozları yazılmadı; tedavi her zaman veterinerin işidir. Sınavda **yemle ilgili çözüme** ağırlık ver." }
    ] }
  ],

  bank: [
    /* ================= BOŞLUK DOLDURMA ================= */
    /* temel */
    fill('temel', "Ham selüloz oranı %18'den fazla olan yemlere ____ yem denir.", ['kaba'], "%18'den azsa kesif yem."),
    fill('temel', "Ham selüloz oranı %18'den az olan yemlere ____ yem denir.", ['kesif', 'konsantre'], ''),
    fill('temel', "Kaba yemler kuru kaba yemler ve ____ yemler olmak üzere ikiye ayrılır.", ['suca zengin', 'sulu', 'suca zengin yemler'], ''),
    fill('temel', "Selülozdaki glikoz birimleri β-1,____ glikozidik bağlarla bağlıdır.", ['4'], 'Bu bağı monogastrikler kıramaz.'),
    fill('temel', "Tek mideli hayvanlar selülozu sindiremez; çünkü ____ enzimleri yoktur.", ['selülaz'], ''),
    fill('temel', "Ruminantlarda selülozu rumendeki ____ bakteriler sindirir.", ['selülolitik'], ''),
    fill('temel', "Uçucu yağ asitlerinden süt yağı sentezinde en etkili olanı ____ asittir.", ['asetik'], 'Propiyonik ve bütirik diğer iki UYA.'),
    fill('temel', "Kaba yemler hayvana ____ tokluk sağlar.", ['fiziksel'], ''),
    fill('temel', "Kaba yemlerin sindirilebilirliği ____.", ['düşüktür', 'düşük', 'azdır', 'az'], ''),
    fill('temel', "Rasyondaki selüloz arttıkça sütün ____ oranı artar.", ['yağ'], 'Lif → asetik asit → süt yağı.'),
    fill('temel', "Hayvan geviş getirmiyor ve rasyonda NDF yoksa rumen asitleşir; zamanla ____ gelişir.", ['asidoz', 'rumen asidozu', 'asidozis'], ''),
    fill('temel', "İşkembe asitliğinde süt yağ oranı ____.", ['azalır', 'düşer'], 'Kalp atışı hızlanır, dışkı köpüklü olur.'),
    fill('temel', "İşkembe asitliğinde hayvanın dışkısı ____ olur.", ['köpüklü'], ''),
    fill('temel', "Kontrollü (kapalı) yetiştiricilik ____ yetiştiriciliktir.", ['entansif'], 'Kontrolsüz: ekstansif.'),
    fill('temel', "Yem; ağız yoluyla tüketilebilen, yaşama ve ____ payı ihtiyaçlarını karşılayan maddedir.", ['verim'], ''),

    /* kaba */
    fill('kaba', "Yem bitkilerinin kraliçesi ____ dır.", ['yonca'], ''),
    fill('kaba', "Baklagil yeşil yemler ____ bakımından zengin, fosfor bakımından fakirdir.", ['kalsiyum', 'ca'], ''),
    fill('kaba', "Baklagil yeşil yemler proteince zengin, ____ bakımından yetersizdir.", ['enerji'], ''),
    fill('kaba', "Buğdaygil yeşil yemler enerji ve ____ bakımından yüksektir.", ['fosfor', 'p'], 'Protein ve Ca daha düşüktür.'),
    fill('kaba', "Buğdaygil yeşil yem tek başına verilirse yaşama payı enerjisini karşılar ama ____ ihtiyacını karşılayamaz.", ['protein'], ''),
    fill('kaba', "Yoncada hayvanlarda gaz oluşturan enzim ____ dır.", ['pektin metil esteraz', 'pektinmetilesteraz', 'pektin metilesteraz'], ''),
    fill('kaba', "Yonca sulu şartlarda yılda ____ biçime kadar verim verir.", ['7', 'yedi'], ''),
    fill('kaba', "Yonca biçildikten hemen sonra verilmez; ____ sonra hayvana yedirilir.", ['pörsütüldükten', 'pörsüttükten', 'soldurulduktan', 'pörsütme'], ''),
    fill('kaba', "Hayvanlar yonca tarlasına sabah ____ kalkmadan salınmamalıdır.", ['çiğ', 'çiy'], ''),
    fill('kaba', "Yonca yiyen hayvana hemen arkasından ____ verilmemelidir.", ['su'], ''),
    fill('kaba', "Gaz yapıcı özelliği olmayan, geviş getirenler için uygun baklagil yem bitkisi ____ dır.", ['korunga'], ''),
    fill('kaba', "Korunga yoncaya göre proteince düşük, ____ bakımından zengindir.", ['kalsiyum', 'ca'], ''),
    fill('kaba', "A vitamininin ön formu ____ dir.", ['beta karoten', 'β-karoten', 'betakaroten', 'karoten', 'beta-karoten'], ''),
    fill('kaba', "Yem bitkisi yaşlandıkça protein oranı ____.", ['azalır', 'düşer'], 'Karbonhidrat ve lignin artar.'),
    fill('kaba', "Yem bitkisi yaşlandıkça ____ oranı artar ve sindirilebilirlik düşer.", ['lignin'], ''),
    fill('kaba', "Ruminantlar içinde en düşük metan salgılayan hayvan ____ dir.", ['keçi'], ''),
    fill('kaba', "Şeker pancarı yapraklarındaki ____ kalsiyumu bağlar.", ['oksalik asit', 'oksalat'], ''),
    fill('kaba', "Yonca, karotence zengin ____ bir yemdir.", ['bazik'], ''),
    fill('kaba', "Mısır hasılı, sudan otu ve darılar ____ yeşil yem bitkileridir.", ['buğdaygil'], ''),
    fill('kaba', "Fiğ acı olduğu için diğer yemlerle ____ verilmelidir.", ['karıştırılarak', 'karıştırarak', 'karışık'], ''),

    /* mera */
    fill('mera', "Birim alanda belli bir anda otlayan hayvan sayısına ____ denir.", ['otlatma yoğunluğu'], 'Genel bilgi.'),
    fill('mera', "Meranın otlatmaya en hassas olduğu döneme ____ denir.", ['kritik periyot', 'kritik dönem'], 'İlkbahar ve sonbahar.'),
    fill('mera', "Akdeniz bölgesinde topraklarda ____ eksikliği görülür.", ['selenyum', 'se'], ''),
    fill('mera', "Selenyum ve E vitamini eksikliğinde kuzu ve buzağılarda ____ hastalığı görülür.", ['beyaz kas'], 'Yavru atma da görülür.'),
    fill('mera', "Kanda kalsiyum düşünce ____ hormonu artar ve Ca kemikten çekilir.", ['parathormon', 'paratiroid'], ''),

    /* silaj */
    fill('silaj', "Silajda fermantasyonu yapan bakteriler ____ bakterileridir.", ['laktik asit', 'süt asidi', 'laktik'], ''),
    fill('silaj', "Silaj ____ ortamda yapılan fermantasyonla elde edilir.", ['oksijensiz', 'havasız', 'anaerobik', 'anaerob'], ''),
    fill('silaj', "Laktik asit bakterilerinin besin ortamı ____ dir.", ['şekerler', 'şeker', 'suda çözünebilir karbonhidrat'], ''),
    fill('silaj', "Şekeri düşük, proteini yüksek olduğu için zor silolanan yem bitkisi ____ dır.", ['yonca', 'baklagil', 'baklagiller'], ''),
    fill('silaj', "Suda çözünebilir karbonhidratı bol, en kolay silolanan bitki ____ dır.", ['mısır'], ''),
    fill('silaj', "Silo kapatılırken naylonun üzerine toprak atılır ve ____ konur.", ['lastik', 'lastikler'], ''),
    fill('silaj', "Silo açıldıktan sonra silajın havayla bozulmadan kalabilmesine ____ denir.", ['aerobik stabilite'], ''),
    fill('silaj', "Silo açıldıktan sonra hava alan silajda ____ ve küf gelişir.", ['maya'], ''),
    fill('silaj', "Yonca silajının lezzetini ve fermantasyonunu artırmak için ____ eklenebilir.", ['melas', 'reçel', 'şeker'], ''),

    /* silaj hesap (bilgi) */
    fill('silaj-hesap', "Silaj hesabında silodaki kayıp yaklaşık %____ alınır.", ['20'], ''),
    fill('silaj-hesap', "Bir büyükbaş hayvan birimine günde yaklaşık ____ kg silaj verilir.", ['20'], ''),
    fill('silaj-hesap', "Mısır silajının 1 m³'ü yaklaşık ____ kg gelir.", ['700', '650-750'], '650–750 kg/m³.'),
    fill('silaj-hesap', "1 dekar alandan ____ ton silajlık mısır elde edilir.", ['5-7', '5 7'], ''),
    fill('silaj-hesap', "Boğanın büyükbaş hayvan birimi katsayısı ____ dir.", ['1.4', '1,4'], ''),
    fill('silaj-hesap', "BBHB katsayısı en düşük hayvan ____ dur (0,05).", ['kuzu'], ''),
    fill('silaj-hesap', "Gebe koyunun BBHB katsayısı ____ dir.", ['0.1', '0,1', '0.10', '0,10'], ''),
    fill('silaj-hesap', "1–2 yaş arası sığırın BBHB katsayısı ____ dir.", ['0.7', '0,7', '0.70', '0,70'], ''),
    fill('silaj-hesap', "1 yaşından küçük sığırın BBHB katsayısı ____ dir.", ['0.12', '0,12'], ''),
    fill('silaj-hesap', "Silaj tablosunda 1 m³'ü en hafif gelen (400 kg) %40 kuru maddeli ____ silajıdır.", ['yonca'], ''),
    fill('silaj-hesap', "Silaj tablosunda 1 m³'ü en ağır gelen (800–1000 kg) ____ silajıdır.", ['patates'], ''),

    /* dane */
    fill('dane', "Kanatlı rasyonlarında 1. enerji kaynağı ____ dır.", ['mısır'], ''),
    fill('dane', "Ruminant rasyonlarında tahıllardan 1. enerji kaynağı ____ dır.", ['arpa'], ''),
    fill('dane', "Mısır kanatlı için yaklaşık ____ kcal enerji sağlar.", ['3200', '3.200', '3 200'], ''),
    fill('dane', "Yumurta tavuğu rasyonunda mısırın ideal oranı %____ dır.", ['30-40', '30 40'], ''),
    fill('dane', "Yumurta tavuğunda mısır fazla verilirse yağlanma ve ____ yumurtlama görülür.", ['dev', 'iri', 'büyük'], ''),
    fill('dane', "Mısır hayvanların iç yağını ve tereyağını ____.", ['yumuşatır'], 'Arpa sertleştirir.'),
    fill('dane', "Arpa hayvanların iç yağını ve tereyağını ____.", ['sertleştirir'], 'Mısır yumuşatır.'),
    fill('dane', "Mısır flake yapılır ya da kırılırsa ____ kırıldığı için sindirim ve emilim artar.", ['hilum'], ''),
    fill('dane', "Mısıra en yakın enerji alternatifi ____ dur.", ['sorgum'], ''),
    fill('dane', "Sorgum aşırı gübreleme ve kuraklıkta ____ biriktirebilir.", ['nitrat'], ''),
    fill('dane', "Sorgum kondanse ____ içerebilir.", ['tanen', 'tanenler'], ''),
    fill('dane', "Buğday besi sığırı rasyonunda en fazla %____ kullanılabilir.", ['70'], ''),
    fill('dane', "Buğday etlik piliç rasyonunda en fazla %____ kullanılabilir.", ['20'], 'Yumurta tavuğunda %30.'),
    fill('dane', "Arpa süt sığırı rasyonunda en fazla %____ kullanılabilir.", ['50'], 'Besi sığırında %70.'),
    fill('dane', "Buğdaydaki ____ kanatlılarda dışkı viskozitesini bozar.", ['arabinoksilan', 'arabinoksilanlar'], ''),
    fill('dane', "Arpa kanatlılarda selüloz ve ____ nedeniyle enzimle sınırlı kullanılır.", ['beta glukan', 'β-glukan', 'beta-glukan', 'betaglukan'], ''),
    fill('dane', "Çavdar, çavdar ____ nedeniyle ergot alkaloidleri içerebilir.", ['mahmuzu', 'mahmuz'], ''),
    fill('dane', "Notlardaki tahıllar içinde enerjisi en düşük (≈2700 kcal) olan ____ dır.", ['çavdar'], 'Mısır 3200, buğday 3000, arpa 2800.'),
    fill('dane', "Buğday ile çavdarın melezi ____ dir.", ['tritikale'], ''),
    fill('dane', "Tritikale enzim desteğiyle rasyonda %____ oranına kadar kullanılabilir.", ['30'], ''),
    fill('dane', "E vitamini yüksek tahıllar iyi bir ____ yemidir.", ['flushing'], ''),
    fill('dane', "Dane yemler yaklaşık %____ karbonhidrat içerir.", ['80-85', '80 85'], ''),
    fill('dane', "Dane yemlerin ham protein oranı %____ arasındadır.", ['8-12', '8 12'], ''),
    fill('dane', "Dane yemler ____ bakımından fakir, fosfor bakımından zengindir.", ['kalsiyum', 'ca'], ''),
    fill('dane', "Tahıllar A vitamini bakımından fakirdir; bunun tek istisnası ____ dır.", ['mısır'], ''),
    fill('dane', "Tahıllar tiyamin ve ____ vitamini bakımından zengindir.", ['e'], ''),
    fill('dane', "Tahıllardaki fosforun bir kısmı ____ fosforu halindedir.", ['fitin', 'fitat', 'fitik'], ''),
    fill('dane', "Tahıllar lizin ve metiyonin bakımından ____ göre fakirdir.", ['baklagillere', 'baklagiller'], ''),
    fill('dane', "Notlara göre arpanın ruminantlarda ____ özelliği vardır.", ['bypass', 'by-pass', 'baypas'], ''),
    fill('dane', "Arpanın ham proteini yaklaşık %____ dir.", ['11'], 'Buğday ≈%12, sorgum %9-10.'),

    /* yan ürünler */
    fill('yanurun', "Lezzeti artıran ve peletlemede bağlayıcı olarak kullanılan şeker sanayi yan ürünü ____ dır.", ['melas'], ''),
    fill('yanurun', "Malt çimi ____ içerdiği için doping sınıfındadır.", ['hordenin'], ''),
    fill('yanurun', "Rasyona katılan bitkisel yağ %____ oranını geçerse antiselülolitik etki yapar.", ['2-3', '2 3', '3'], ''),
    fill('yanurun', "Selülolitik bakterileri bozmadan rumeni atlayan yağa ____ yağ denir.", ['bypass', 'by-pass', 'rumen korumalı', 'korumalı'], ''),
    fill('yanurun', "Çiğ soya, ____ ve lektin içerdiği için asla kullanılmaz.", ['tripsin inhibitörü', 'tripsin inhibitoru', 'tripsin'], ''),
    fill('yanurun', "Tam soyanın kavrularak işlenmiş haline ____ soya denir.", ['full fat', 'fullfat', 'tam yağlı'], ''),
    fill('yanurun', "Yağı çözücüyle alınan, proteini en yüksek ve raf ömrü en uzun küspe ____ küspesidir.", ['ekstraksiyon'], ''),
    fill('yanurun', "Yağı presle alınan ve antioksidanla depolanması gereken küspe ____ küspesidir.", ['ekspeller'], ''),
    fill('yanurun', "Tohumdan yağ çekildikçe küspenin ____ oranı artar.", ['protein'], ''),
    fill('yanurun', "Susam küspesi ____ üretiminin artığıdır.", ['tahin'], ''),
    fill('yanurun', "Kemik unu ve yumurta kabuğu ____ kaynağıdır.", ['kalsiyum', 'ca'], ''),
    fill('yanurun', "Rendering ürünleri hayvanın ____ türüne verilmez.", ['kendi'], ''),
    fill('yanurun', "Ruminantlara et-kemik unu verilmesi ____ hastalığı riskini doğurur.", ['deli dana', 'bse'], ''),
    fill('yanurun', "Bitkisel protein kaynaklarında ____ amin bulunmaz.", ['biyojen'], ''),
    fill('yanurun', "Değirmencilik artıklarından bonkalit ve ____ kanatlılara verilmez.", ['kepek'], ''),
    fill('yanurun', "Pamuk tohumu ____ için sınırlı kullanılır.", ['kanatlılar', 'kanatlı', 'kanatlılara'], ''),
    fill('yanurun', "Soya küspesi ____ bakımından yetersizdir.", ['kalsiyum', 'ca'], ''),
    fill('yanurun', "Anason posası ____ hayvanlarına tavsiye edilir.", ['besi'], ''),
    fill('yanurun', "Rendering ürünlerinde yağlı olanların ____ olması tehlikelidir.", ['peroksitli', 'peroksit', 'ransit', 'acımış'], ''),
    fill('yanurun', "Ruminantlara (yüksek verimli süt ineği hariç) ____ protein vermeye gerek yoktur.", ['hayvansal', 'kaliteli', 'hayvansal kaynaklı'], ''),

    /* antibesleme */
    fill('antibes', "Rumen mikroorganizmaları fitin fosforunu parçalayan ____ enzimini üretebilir.", ['fitaz'], ''),
    fill('antibes', "Fitin fosforunu ____ hayvanlar (tavuk, domuz) kullanamaz.", ['monogastrik', 'tek mideli'], ''),
    fill('antibes', "Bağırsakta viskoziteyi artıran antibesleme faktörü ____ dır.", ['beta glukan', 'β-glukan', 'beta-glukan', 'beta glukanlar', 'betaglukan'], ''),
    fill('antibes', "Hücre içi protein sentezini engelleyen antibesleme faktörü ____ dir.", ['toksalbumin', 'toksalbuminler', 'toxalbumin'], ''),
    fill('antibes', "Bağırsak epiteline bağlanan antibesleme faktörü ____ dir.", ['lektin', 'lektinler'], ''),
    fill('antibes', "Protein ve enzimlere bağlanan antibesleme faktörü ____ dir.", ['tanen', 'tanenler'], ''),
    fill('antibes', "Siyanojenik glikozitlerden ____ açığa çıkar.", ['hcn', 'hidrojen siyanür', 'siyanür'], ''),
    fill('antibes', "Keten tohumundaki siyanojenik glikozit ____ dir.", ['linamarin'], ''),
    fill('antibes', "Siyanürü zararsızlaştıran enzim ____ dır.", ['rodanaz', 'rhodanaz', 'rhodanese', 'rodanez'], ''),
    fill('antibes', "Proteaz inhibitörlerine en hassas hayvanlar domuz ve ____ dır.", ['kanatlılar', 'kanatlı'], ''),
    fill('antibes', "Pektin kanatlılarda ____ oluşturduğu için dışkıyı yapışkanlaştırır.", ['jel'], 'Ruminantta ise faydalıdır.'),
    fill('antibes', "Kanatlılarda selülolitik mikroflora ____ dır.", ['sınırlı', 'az', 'kısıtlı'], ''),
    fill('antibes', "Fitin bitkilerde ____ depolama şeklidir.", ['fosfor', 'p'], ''),
    fill('antibes', "Yoncadaki antibesleme faktörü ____ dır.", ['fitat', 'fitik asit'], ''),
    fill('antibes', "Soyada fitik asit, lektin ve proteaz inhibitörünün yanında ____ inhibitörü bulunur.", ['tripsin'], ''),
    fill('antibes', "Alkaloidler yapılarında genellikle ____ içerir.", ['azot', 'n'], ''),
    fill('antibes', "Selüloz zehirli değildir ama besinlerin sindirimini ve ____ engellediği için antibesleme faktörü sayılır.", ['emilimini', 'emilim'], ''),
    fill('antibes', "Arpa ve yulafta fitik asitle birlikte ____ bulunur.", ['beta glukan', 'β-glukan', 'beta-glukan', 'beta glukanlar', 'betaglukan'], ''),

    /* işleme */
    fill('isleme', "Yem işlemede fiziksel yöntemler ısı, kavurma, kurutma ve ____ dir.", ['nem'], ''),
    fill('isleme', "Yem işlemede kimyasal yöntemler enzim ve ____ eklemektir.", ['üre'], ''),
    fill('isleme', "Çimlendirme ile yararlanmayı artırarak elde edilen yeşil yeme ____ denir.", ['hasıl'], ''),
    fill('isleme', "Yağda çözünen vitaminler ____ kolay etkilenir.", ['sıcaklıktan', 'ısıdan', 'sıcaklık', 'ısı'], ''),
    fill('isleme', "Kuluçka sanayi artıkları yumurta dışı ve ____ yumurtadır.", ['kırık'], ''),

    /* vaka rehberi */
    fill('vaka-rehberi', "Kaba yemi az, kesif yemi çok verilen inekte rumen pH'ı düşer ve ____ gelişir.", ['asidoz', 'rumen asidozu', 'laktik asidoz'], ''),
    fill('vaka-rehberi', "Taze ve çiğli yonca yiyen hayvanda görülen köpüklü gaz birikmesine ____ denir.", ['şişkinlik', 'timpani', 'kabarma'], ''),
    fill('vaka-rehberi', "Yüksek verimli inekte doğumdan sonraki ilk günlerde kan Ca'sının düşmesine ____ denir.", ['süt humması', 'hipokalsemi', 'doğum felci'], ''),
    fill('vaka-rehberi', "Süt hummasını önlemek için kuru dönemde rasyondaki ____ kısıtlanır.", ['kalsiyum', 'ca'], ''),
    fill('vaka-rehberi', "İlkbaharda genç buğdaygil merada magnezyum eksikliğiyle görülen hastalık ____ dir.", ['çayır tetanisi', 'hipomagnezemi', 'mera tetanisi'], ''),
    fill('vaka-rehberi', "Çayır tetanisini önlemek için rasyona ____ eklenir.", ['magnezyum oksit', 'magnezyum', 'mgo', 'mg'], ''),
    fill('vaka-rehberi', "Ketozisli ineğin nefesinde ____ kokusu olur.", ['aseton'], ''),
    fill('vaka-rehberi', "Ketozisli ineğe enerji kaynağı olarak ağızdan ____ verilir.", ['propilen glikol', 'propilenglikol'], ''),
    fill('vaka-rehberi', "Nitrat zehirlenmesinde kan ____ renktedir.", ['kahverengi', 'çikolata', 'çikolata kahverengi'], ''),
    fill('vaka-rehberi', "Rumen asidozunu önlemek için rasyona tampon olarak ____ eklenir.", ['sodyum bikarbonat', 'bikarbonat', 'karbonat'], ''),
    fill('vaka-rehberi', "Nemli depolanmış küflü yemlerde en tehlikeli mikotoksin ____ dir.", ['aflatoksin'], ''),
    fill('vaka-rehberi', "Pamuk tohumundaki toksik madde ____ dir.", ['gossipol'], ''),
    fill('vaka-rehberi', "Gossipolün etkisini azaltmak için yeme ____ eklenir.", ['demir sülfat', 'demir'], ''),
    fill('vaka-rehberi', "Erkek kuzularda idrar taşını önlemek için rasyonda Ca:P oranı ____ olmalıdır.", ['2:1', '2/1', '2 1', '2'], ''),
    fill('vaka-rehberi', "Arpa ve buğday kaynaklı yapışkan dışkıyı önlemek için kanatlı yemine ____ eklenir.", ['enzim', 'beta glukanaz', 'ksilanaz', 'β-glukanaz'], ''),
    fill('vaka-rehberi', "Yumurta kabuğu incelmesinde yeme kireç taşı ya da ____ kabuğu eklenir.", ['istiridye', 'yumurta'], ''),
    fill('vaka-rehberi', "A vitamini eksikliğinde ____ körlüğü görülür.", ['gece'], ''),
    fill('vaka-rehberi', "Kobalt eksikliğinde rumende ____ vitamini sentezlenemez.", ['b12', 'b 12'], ''),
    fill('vaka-rehberi', "Üre zehirlenmesinde rumende ____ birikir.", ['amonyak', 'nh3'], ''),
    fill('vaka-rehberi', "Çiftlik hayvanları içinde bakır zehirlenmesine en hassas tür ____ dur.", ['koyun'], 'Koyuna sığır yemi verilmez.'),
    fill('vaka-rehberi', "Civcivlerde ensefalomalazi ____ vitamini eksikliğinden olur.", ['e'], ''),
    fill('vaka-rehberi', "Kanatlıda perozis mangan ve ____ eksikliğinden olur.", ['kolin'], ''),
    fill('vaka-rehberi', "Sorgum ve sudan otu ____ cm boya ulaşmadan otlatılırsa siyanür zehirlenmesi riski vardır.", ['50-60', '50 60', '60'], ''),

    /* ================= VAKA (KLASİK) ================= */
    vk('vaka-rehberi', "Bir besi işletmesinde danalar bir haftadır yarı yarıya arpa-buğday kırmasıyla besleniyor, kaba yem olarak az miktarda saman veriliyor. Sahibi kesif yemi birden günde 8 kg'a çıkarmış. Hayvanlarda iştahsızlık, sulu ve köpüklü ishal, geviş getirmeme ve bazılarında topallık görülüyor. Sorun nedir, yemle nasıl çözersiniz?", [
      'Tanı: rumen asidozu (laktik asidoz)',
      'Neden: kesife ani geçiş, kaba-kesif dengesi bozuk, NDF yetersiz; buğday rumende çok hızlı yıkılır',
      'Kaba yem (uzun saplı kuru ot/yonca) artırılır, geviş getirme sağlanır',
      'Kesif yem azaltılır, sonra 2-3 haftada kademeli artırılır; günde birkaç öğüne bölünür ya da TMR',
      'Buğday oranı düşürülür (besi sığırında en fazla %70), tampon (sodyum bikarbonat) eklenir',
      'Ağır hayvanlar veteriner tarafından tedavi edilir'
    ], "Tanı: rumen asidozu. Kesif yem birden artırıldığı ve kaba yem çok az olduğu için rumende laktik asit birikmiş, pH düşmüş. Geviş getirme durmuş, köpüklü ishal ve topallık (laminitis) bu yüzden.\nYemle çözüm: Önce kesif yem geri çekilir, hayvanlara bol ve uzun saplı kaliteli kuru ot ya da yonca verilir; amaç lifle geviş getirmeyi ve tükürükle tamponlamayı başlatmak. Sonra kesif yem 2-3 hafta içinde azar azar artırılır ve günde birkaç öğüne bölünür (mümkünse TMR). Rumende çok hızlı yıkılan buğdayın oranı düşürülür (besi sığırında en fazla %70). Rasyona sodyum bikarbonat gibi bir tampon eklenir. Ağır hayvanları veteriner tedavi eder."),

    vk('vaka-rehberi', "Bahar sabahı inekler erken saatte, çiği henüz kalkmamış genç yonca tarlasına aç karnına salınıyor. Bir saat sonra iki ineğin sol karnı davul gibi şişiyor, nefes almakta zorlanıyorlar, biri yere yatıyor. Ne oldu? Acil olarak ve bundan sonra yemle ilgili ne yapılmalı?", [
      'Tanı: köpüklü şişkinlik (timpani)',
      'Neden: taze, çiğli yonca; pektin metil esteraz gazı; aç karnına',
      'Acil: sıvı yağ içirilir, yokuş yukarı yürütülür, ağza çubuk bağlanır; ağırsa veteriner sonda/trokar',
      'Yonca biçildikten sonra pörsütülerek verilir; çiğ kalkmadan otlatılmaz; arkasından su verilmez',
      'Yoncadan önce kuru ot ya da saman yedirilir; aç hayvan yoncaya salınmaz',
      'Gaz yapmayan korunga ya da buğdaygille karışık mera kullanılır'
    ], "Tanı: köpüklü şişkinlik (timpani). Genç ve çiğli yonca hızlı fermente olur; yoncadaki pektin metil esteraz rumende köpüklü gaz yapar, hayvan gazı çıkaramaz.\nAcil: hayvana sıvı yağ içirilir (köpüğü kırar), yokuş yukarı yürütülür, ağzına bir çubuk bağlanarak geğirmesi kolaylaştırılır. Hayvan yattıysa veteriner sonda ya da trokarla gazı boşaltır.\nBundan sonra: yonca biçildikten hemen sonra verilmez, pörsütüldükten sonra verilir. Hayvanlar sabah çiği kalkmadan yonca tarlasına salınmaz. Aç hayvan yoncaya salınmaz, önce kuru ot ya da saman yedirilir. Yoncanın arkasından su verilmez. Yonca yerine ya da yanında gaz yapmayan korunga veya buğdaygillerle karışık mera kullanılır."),

    vk('vaka-rehberi', "Günde 35 L süt veren bir inek doğumdan bir gün sonra sendeliyor, yere yatıyor ve kalkamıyor. Kulakları soğuk, başını böğrüne dayamış. Kuru dönemde inek bol yonca kuru otu ve pancar yaprağı ile beslenmiş. Sorun nedir? Bu durum yem ile nasıl önlenir?", [
      'Tanı: süt humması (hipokalsemi, doğum felci)',
      'Neden: doğumla süte çok Ca gider; kuru dönemde fazla Ca (yonca) Ca mobilizasyonunu tembelleştirir; pancar yaprağındaki oksalat Ca\'yı bağlar',
      'Acil: veteriner damardan Ca verir',
      'Kuru dönemde Ca kısıtlanır (yonca azaltılır, buğdaygil kuru ot/mısır silajı) → parathormon artar, kemikten Ca çekme hazır olur',
      'Pancar yaprağı kuru dönemde sınırlanır; Mg ve D vitamini yeterli olur; anyonik tuzlar kullanılabilir',
      'Doğumda ve hemen sonra ağızdan Ca verilebilir'
    ], "Tanı: süt humması (hipokalsemi). Doğumla birlikte süte çok kalsiyum gider, kan Ca'sı düşer.\nYemle ilgisi: kuru dönemde Ca'ca zengin yonca bol verilince vücut Ca'yı kemikten çekmeye alışmaz; parathormon düşük kalır. Pancar yaprağındaki oksalik asit de Ca'yı bağlar.\nAcil: veteriner damardan kalsiyum verir.\nÖnleme: kuru dönemde rasyondaki Ca kısıtlanır; yonca azaltılır, yerine buğdaygil kuru ot ve mısır silajı verilir. Böylece kan Ca'sı düşünce parathormon artar ve doğumda kemikten Ca çekme hazır olur. Pancar yaprağı sınırlanır, Mg ve D vitamini yeterli verilir, anyonik tuzlar kullanılabilir. Doğumda ağızdan Ca jeli verilebilir."),

    vk('vaka-rehberi', "Yüksek verimli bir inek doğumdan 3 hafta sonra yem yemeyi azaltıyor, süt verimi hızla düşüyor, zayıflıyor. Nefesinde ve sütünde aseton gibi tatlımsı bir koku var. Kuru dönemde çok yağlanmış. Teşhisiniz ve yemle ilgili önerileriniz nelerdir?", [
      'Tanı: ketozis (asetonemi)',
      'Neden: negatif enerji dengesi; süt için gereken enerji yemle karşılanamıyor, vücut yağı yıkılıyor',
      'Kuru dönemde aşırı yağlanma (yağlı inek) riski artırır',
      'Enerji yoğunluğu kademeli artırılır: arpa, mısır gibi enerji yemleri',
      'Ağızdan propilen glikol verilir; ağırsa veteriner',
      'Kaliteli, lezzetli kaba yemle kuru madde tüketimi artırılır; kuru dönemde kondisyon kontrol edilir'
    ], "Tanı: ketozis. Doğumdan sonra süt verimi hızla artarken inek yeterli enerji alamaz (negatif enerji dengesi). Vücut yağı yıkılır, keton cisimleri birikir; aseton kokusu bundandır. Kuru dönemde aşırı yağlanan inekte iştah daha çok düşer ve risk artar.\nYemle çözüm: rasyonun enerjisi arpa ve mısır gibi tahıllarla, asidoza yol açmayacak şekilde kademeli artırılır. Ağızdan propilen glikol verilir (hızlı glikoz kaynağı). Kaliteli ve lezzetli kaba yemle kuru madde tüketimi artırılır. Ağır durumda veteriner tedavi eder.\nÖnleme: kuru dönemde inek aşırı yağlandırılmaz, geçiş döneminde enerji yavaş yavaş artırılır."),

    vk('vaka-rehberi', "İkiz yavru taşıyan koyunlar gebeliğin son ayında kışın yalnızca saman ve az miktar kuru otla besleniyor. Birkaç koyun sürüden ayrılıyor, sendeliyor, dişlerini gıcırdatıyor, sonra yatıp kalkamıyor. Ne oldu, yemle nasıl önlenir?", [
      'Tanı: gebelik toksemisi (ikiz kuzu hastalığı)',
      'Neden: son dönemde yavruların enerji ihtiyacı çok artar; saman ağırlıklı rasyon enerjiyi karşılamaz',
      'Gebeliğin son 4-6 haftasında arpa gibi enerji yemi eklenir (flushing mantığıyla kademeli)',
      'Kaliteli kuru ot (yonca) verilir, saman azaltılır',
      'Hasta koyuna ağızdan propilen glikol; veteriner',
      'Koyunlar ani aç bırakılmaz, aşırı yağlı ya da zayıf olmaları önlenir'
    ], "Tanı: gebelik toksemisi. İkiz taşıyan koyunda gebeliğin son haftalarında yavruların enerji ihtiyacı çok artar; düşük enerjili saman bunu karşılayamaz, koyun yağını yıkar ve keton birikir.\nYemle çözüm: gebeliğin son 4-6 haftasında rasyona arpa gibi enerji yemi kademeli olarak eklenir, saman yerine kaliteli kuru ot (yonca) verilir. Hasta koyuna ağızdan propilen glikol verilir, veterinere haber verilir.\nÖnleme: gebe koyunlar son dönemde aç bırakılmaz, kondisyonları ne çok yağlı ne çok zayıf olacak şekilde ayarlanır."),

    vk('vaka-rehberi', "Nisan ayında inekler kış boyunca ahırda kaldıktan sonra azotlu ve potasyumlu gübre atılmış, gür ve genç buğdaygil bir meraya çıkarılıyor. Birkaç gün sonra bir inekte kas titremesi, huzursuzluk, sendeleme ve kasılmalar başlıyor. Sorun nedir, yemle ne yaparsınız?", [
      'Tanı: çayır (mera) tetanisi, hipomagnezemi',
      'Neden: genç buğdaygil merada Mg düşük; fazla K ve azot Mg emilimini azaltır',
      'Acil: veteriner Mg ve Ca verir',
      'Rasyona magnezyum oksit takviyesi; Mg\'li mineral/yalama taşı',
      'Meraya çıkmadan ve otlatma sırasında kuru ot verilir; meraya geçiş kademeli, otlatma süresi kısıtlanır',
      'Merada potasyumlu gübre azaltılır; baklagil karışık mera'
    ], "Tanı: çayır tetanisi (hipomagnezemi). Genç ve hızlı büyüyen buğdaygil merada magnezyum düşüktür; azotlu ve potasyumlu gübre Mg emilimini daha da azaltır. Mg sinir-kas iletiminde gerekli olduğu için titreme ve kasılma görülür.\nAcil: veteriner magnezyum (ve kalsiyum) verir.\nYemle çözüm: rasyona magnezyum oksit eklenir, Mg'li mineral karışımı ya da yalama taşı konur. Meraya geçiş kademeli yapılır; hayvanlar meraya çıkmadan önce ve otlatma döneminde kuru ot alır, ilk günlerde otlatma süresi kısa tutulur. Merada potasyumlu gübre azaltılır, baklagille karışık mera tercih edilir."),

    vk('vaka-rehberi', "Akdeniz bölgesindeki bir koyunculuk işletmesinde kuzular doğumdan birkaç hafta sonra kalkamıyor, yürürken bacakları titriyor, bazıları ani ölüyor. Aynı sürüde yavru atmalar ve son atamama da var. Koyunlar yıl boyu yalnızca saman ve kuru otla besleniyor. Sorun nedir, yemle çözümü nedir?", [
      'Tanı: beyaz kas hastalığı; yavru atma ile birlikte selenyum + E vitamini eksikliği',
      'Neden: Akdeniz topraklarında selenyum eksikliği; eski kuru ot ve samanda E vitamini az',
      'Gebe koyunlara ve kuzulara selenyum + E vitamini verilir (veteriner enjeksiyonu)',
      'Rasyona selenyumlu mineral karışımı / yalama taşı eklenir',
      'E vitaminince zengin taze yeşil yem ve tahıl (E vitamini yüksek tahıl) verilir',
      'Gebelik süresince Se-E takviyesi düzenli sürdürülür'
    ], "Tanı: beyaz kas hastalığı. Akdeniz bölgesinde topraklarda selenyum eksiktir; eski kuru ot ve samanda E vitamini de azdır. Se ve E vitamini kas hücrelerini oksidasyondan korur; eksikliğinde kuzularda kas dejenerasyonu, kalkamama ve ani ölüm (kalp kası), anada yavru atma ve son atamama görülür.\nYemle çözüm: gebe koyunlara ve doğan kuzulara selenyum + E vitamini verilir (enjeksiyonu veteriner yapar). Rasyona selenyumlu mineral karışımı ya da yalama taşı eklenir. E vitamini yüksek taze yeşil yem ve tahıllar rasyona girer. Takviye gebelik boyunca sürdürülür."),

    vk('vaka-rehberi', "Uzun süren kuraklıktan sonra bol azotlu gübre atılmış sorgum-sudan otu tarlası yeşil olarak biçilip ineklere veriliyor. Birkaç saat içinde ineklerde hızlı ve zor solunum, mukozalarda morarma, titreme görülüyor; ölen bir hayvanın kanı çikolata kahverengisi. Neden oldu, yemle ilgili ne yapmalı?", [
      'Tanı: nitrat (nitrit) zehirlenmesi',
      'Neden: kuraklık ve aşırı gübrelemede sorgum nitrat biriktirir; nitrit hemoglobini methemoglobine çevirir → kahverengi kan',
      'Bu yem hemen kesilir; veteriner metilen mavisi verir',
      'Bu tür yem silaj yapılarak kullanılır (fermantasyonda nitrat azalır)',
      'Yem diğer yemlerle seyreltilir, hayvan kademeli alıştırılır; enerji yemi (tahıl) ile birlikte verilir',
      'Şüpheli yemde nitrat analizi; aşırı azotlu gübreden kaçınılır'
    ], "Tanı: nitrat zehirlenmesi. Sorgum aşırı gübrelemede ve kuraklıkta nitrat biriktirir. Rumende nitrat nitrite döner, nitrit kana geçip hemoglobini oksijen taşıyamayan methemoglobine çevirir; kan çikolata kahverengisi olur, hayvan boğulur.\nAcil: yem hemen kesilir, veteriner metilen mavisi verir.\nYemle çözüm: kuraklık sonrası ya da aşırı gübrelenmiş sorgum taze verilmez; silaj yapılırsa fermantasyonla nitrat önemli ölçüde azalır. Kullanılacaksa başka yemlerle seyreltilir, hayvanlar azar azar alıştırılır, rumende nitratın değerlendirilmesi için enerji yemi (tahıl) ile birlikte verilir. Şüpheli yem analiz ettirilir; aşırı azotlu gübrelemeden kaçınılır."),

    vk('vaka-rehberi', "Sonbaharın ilk donundan sonraki sabah, boyu henüz 30-40 cm olan sudan otu tarlasına koyunlar salınıyor. Yarım saat içinde koyunlar titremeye, nefes darlığına giriyor ve birkaçı ani ölüyor; kanları parlak kırmızı, ağızlarında acıbadem kokusu var. Sorun nedir, yemle nasıl önlenir?", [
      'Tanı: siyanür (HCN, prussik asit) zehirlenmesi',
      'Neden: genç (50-60 cm altı) ve dondan zarar görmüş sorgum/sudan otundaki siyanojenik glikozit HCN açığa çıkarır',
      'Sorgum/sudan otu 50-60 cm boydan sonra otlatılır',
      'Dondan sonra birkaç gün otlatılmaz; donmuş bitki kuru ot ya da silaj yapılarak kullanılır',
      'Aç hayvan bu tarlaya salınmaz, önce başka yem yedirilir',
      'Tedaviyi veteriner yapar (sodyum tiyosülfat); rodanaz enzimi siyanürü zararsızlaştırır'
    ], "Tanı: siyanür (HCN) zehirlenmesi. Sorgum ve sudan otunda siyanojenik glikozit vardır; bitki 50-60 cm olana kadar miktarı artar. Don bitki hücrelerini parçaladığı için HCN hızla açığa çıkar. Siyanür hücrenin oksijen kullanmasını engeller; kan oksijenli kaldığı için parlak kırmızıdır, ölüm çok hızlıdır.\nYemle önleme: sorgum ve sudan otu 50-60 cm boydan önce otlatılmaz. Dondan sonra birkaç gün otlatma yapılmaz; donmuş bitki kurutularak ya da silajlanarak kullanılır (HCN azalır). Aç hayvan bu tarlaya salınmaz, önce kuru ot yedirilir. Tedaviyi veteriner yapar; vücutta rodanaz enzimi siyanürü zararsızlaştırır."),

    vk('vaka-rehberi', "Şeker fabrikası yakınındaki bir çiftlikte hasat zamanı ineklere bol miktarda taze şeker pancarı yaprağı veriliyor. Bir süre sonra ineklerde kas titremesi, halsizlik, yatma görülüyor; kanda kalsiyum düşük çıkıyor, bazı hayvanlarda idrar yolunda taş var. Neden? Yem açısından ne yapılmalı?", [
      'Tanı: oksalat zehirlenmesi → hipokalsemi, böbrek/idrar taşı',
      'Neden: şeker pancarı yaprağındaki oksalik asit Ca\'yı bağlar, Ca değerlendirilmeden atılır',
      'Yaprak miktarı sınırlanır, tek yem olarak verilmez',
      'Yaprak soldurularak ya da silajlanarak verilir',
      'Rasyona kireç taşı (kalsiyum karbonat) eklenir; Ca\'ca zengin yonca ile dengelenir',
      'Bol temiz su; hasta hayvanlara veteriner Ca verir'
    ], "Tanı: oksalat zehirlenmesine bağlı hipokalsemi. Şeker pancarı yapraklarındaki oksalik asit bağırsakta kalsiyuma bağlanır; Ca değerlendirilmeden atılır, kan Ca'sı düşer. Kalsiyum oksalat böbrek ve idrar yolunda taş yapar.\nYemle çözüm: pancar yaprağı sınırlı miktarda ve başka yemlerle birlikte verilir. Taze değil, soldurularak ya da silajlanarak verilir. Rasyona kireç taşı (kalsiyum karbonat) eklenir, kalsiyumca zengin yonca ile denge kurulur. Bol temiz su verilir. Ağır hayvanlara veteriner kalsiyum verir."),

    vk('vaka-rehberi', "Bir işletmede protein maliyetini düşürmek için süt yemine birden yüksek oranda yem üresi katılmış ve inekler aç karnına bu yemi yemiş. 30-60 dakika içinde salya akıntısı, titreme, kas seğirmesi, karın ağrısı başlıyor, bir inek ölüyor. Sebep nedir? Üre nasıl kullanılmalıdır?", [
      'Tanı: üre (amonyak) zehirlenmesi',
      'Neden: fazla ve ani üre; rumende hızla amonyağa döner; rasyonda enerji yetersiz olduğu için mikroorganizmalar kullanamaz',
      'Üre yemi hemen kesilir; veteriner (soğuk su ve sirke rumen pH\'ını düşürür)',
      'Üre azar azar, haftalarca alıştırılarak ve düşük oranda kullanılır',
      'Üre melas, tahıl gibi kolay enerji kaynaklarıyla birlikte ve yeme iyice karıştırılarak verilir',
      'Aç hayvana üreli yem verilmez; genç buzağıya verilmez'
    ], "Tanı: üre zehirlenmesi. Üre rumende hızla amonyağa dönüşür. Miktar fazla ve rasyonda enerji yetersizse mikroorganizmalar amonyağı proteine çeviremez; amonyak kana geçer ve sinir sistemini zehirler.\nAcil: üreli yem hemen kesilir, veteriner çağrılır (soğuk su ve sirke rumen pH'ını düşürerek amonyak emilimini azaltır).\nDoğru kullanım: üre düşük oranda ve hayvanlar birkaç haftada alıştırılarak verilir. Mikroorganizmaların amonyağı kullanabilmesi için melas ve tahıl gibi kolay enerji kaynaklarıyla birlikte verilir. Yeme çok iyi karıştırılır, topak kalmaz. Aç hayvana ve rumeni gelişmemiş buzağıya verilmez."),

    vk('vaka-rehberi', "Süt işletmesinde enerji artsın diye rasyona %6 oranında ayçiçeği yağı katılmış, kaba yem de ince kıyılmış. İki hafta sonra süt verimi pek değişmemiş ama sütün yağ oranı %3,8'den %2,6'ya düşmüş, dışkı yumuşamış. Neden? Rasyonu nasıl düzeltirsiniz?", [
      'Tanı: süt yağı düşüklüğü (süt yağı depresyonu)',
      'Neden: bitkisel yağ %2-3\'ü geçince antiselülolitik etki; lif sindirimi ve asetik asit üretimi düşer',
      'İnce kıyılmış kaba yem geviş getirmeyi ve NDF etkinliğini azaltır',
      'Bitkisel yağ %2-3\'e indirilir; enerji gerekiyorsa rumen korumalı (bypass) yağ kullanılır',
      'Uzun lifli kaba yem (kuru ot) artırılır, partikül boyu uzatılır',
      'Tampon (sodyum bikarbonat) eklenebilir; kaba:kesif dengesi kurulur'
    ], "Tanı: süt yağı düşüklüğü. Rasyona %2-3'ten fazla bitkisel yağ katılınca yağ rumendeki selülolitik bakterileri baskılar (antiselülolitik etki). Lif sindirimi ve süt yağının öncüsü olan asetik asit üretimi düşer. İnce kıyılmış kaba yem de geviş getirmeyi azaltır.\nYemle çözüm: bitkisel yağ %2-3'e indirilir. Enerji ihtiyacı için selülolitik bakterileri bozmadan rumeni atlayan rumen korumalı (bypass) yağ kullanılır. Uzun lifli kuru ot artırılır, kaba yemin partikül boyu uzatılır. Kaba:kesif dengesi kurulur, gerekirse tampon eklenir."),

    vk('vaka-rehberi', "Besi ağılında yalnızca arpa-buğday kırması ve küspe ile beslenen erkek kuzular, besinin sonuna doğru huzursuzlanıyor, sık sık işemeye çalışıyor ama damla damla idrar çıkıyor, karınlarına tekme atıyorlar. Sorun nedir, rasyonda ne değişmeli?", [
      'Tanı: idrar taşı (ürolitiyazis)',
      'Neden: tahıl ve küspe ağırlıklı rasyon P\'ca zengin, Ca\'ca fakir; Ca:P dengesi bozuk; erkeklerde üretra dar',
      'Ca:P oranı 2:1 yapılır: kireç taşı (kalsiyum karbonat) eklenir',
      'Rasyona amonyum klorür (idrarı asitleştirir) eklenir',
      'Tuz ile su tüketimi artırılır, temiz ve bol su sağlanır',
      'Kaba yem (yonca gibi Ca\'ca zengin) artırılır; ağır vakada veteriner'
    ], "Tanı: idrar taşı (ürolitiyazis). Tahıllar ve küspeler fosforca zengin, kalsiyumca fakirdir; Ca:P dengesi bozulunca idrarda fosfat taşları oluşur. Erkek kuzuların idrar yolu dar olduğu için taş tıkar.\nYemle çözüm: rasyonda Ca:P oranı 2:1 olacak şekilde kireç taşı eklenir. İdrarı asitleştiren amonyum klorür katılır. Rasyona tuz eklenerek su tüketimi artırılır, bol ve temiz su verilir. Ca'ca zengin kaba yem (yonca) artırılır. Tıkanmış hayvana veteriner müdahale eder."),

    vk('vaka-rehberi', "Kışın uzun süre geçen yıldan kalma, sararmış saman ve kötü kurutulmuş otla beslenen bir sürüde yavru atmalar, zayıf doğan buzağılar, gözde akıntı ve hayvanların akşam karanlığında eşyalara çarpması görülüyor. Hangi eksiklik var, yemle nasıl çözülür?", [
      'Tanı: A vitamini eksikliği',
      'Neden: eski, sararmış saman ve kötü kurutulmuş otta β-karoten (A vitamininin ön formu) yok',
      'Belirtiler: gece körlüğü, göz akıntısı, yavru atma, zayıf yavru',
      'Yeşil yem, iyi kurutulmuş yeşil yonca kuru otu (karotence zengin), havuç verilir',
      'Mısır (tahıllar içinde A vitamini olan tek tahıl) ve kaliteli silaj',
      'Rasyona A vitamini katkısı; yağda çözünen vitamin ısı ve uzun depolamada bozulur'
    ], "Tanı: A vitamini eksikliği. A vitamininin ön formu β-karotendir; taze yeşil yemde boldur ama ot sararıp uzun süre depolanınca ve kötü kurutulunca kaybolur. Eksiklikte gece körlüğü, göz akıntısı, yavru atma ve zayıf yavru görülür.\nYemle çözüm: rasyona taze yeşil yem, yeşil renkli iyi kurutulmuş yonca kuru otu (karoten bakımından zengin), havuç ve kaliteli silaj eklenir. Tahıllar A vitaminince fakirdir ama mısır istisnadır. Rasyona A vitamini katkısı yapılır. Yağda çözünen vitaminler sıcaklık ve uzun depolamada bozulduğu için yem taze tutulur."),

    vk('vaka-rehberi', "Bir işletmede ucuz diye bol çavdar ve çavdar karışmış buğday kırması ineklere ve koyunlara veriliyor. Kış sonunda bazı hayvanlarda kulak uçları ve kuyrukta kuruma (kangren), topallık, tırnaklarda dökülme ve yavru atma görülüyor. Neden? Ne yapılmalı?", [
      'Tanı: ergotizm (çavdar mahmuzu zehirlenmesi)',
      'Neden: çavdar mahmuzundaki ergot alkaloidleri damarları daraltır → kangren, yavru atma',
      'Mahmuzlu çavdar yemden çıkarılır',
      'Ergotlu daneler ayıklanır/elenir; ergot oranı yüksek parti hiç kullanılmaz',
      'Temiz tahılla (arpa, mısır) değiştirilir',
      'Hasta hayvanlar veterinere gösterilir'
    ], "Tanı: ergotizm. Çavdar, çavdar mahmuzu nedeniyle ergot alkaloidleri içerebilir. Bu alkaloidler damarları daraltır; kulak, kuyruk ve ayaklarda kan dolaşımı bozulup kangren olur, rahim kasılır ve yavru atılır.\nYemle çözüm: mahmuzlu çavdar hemen yemden çıkarılır. Daneler elenerek mahmuzlu taneler ayıklanır; ergot oranı yüksek parti hiç kullanılmaz. Çavdarın yerine temiz arpa ya da mısır kullanılır. Hasta hayvanları veteriner tedavi eder."),

    vk('vaka-rehberi', "Nemli bir depoda aylarca bekletilmiş, üzeri yeşilimsi küflü mısır ve küspe süt ineklerine veriliyor. İneklerde iştahsızlık, süt düşüşü, karaciğer bozukluğu görülüyor; mandıra sütte toksin çıktığı için sütü geri çeviriyor. Sorun nedir, yem açısından ne yapılmalı?", [
      'Tanı: aflatoksikoz (mikotoksin zehirlenmesi)',
      'Neden: nemli depolanan mısır ve küspede küf (Aspergillus) aflatoksin üretir; karaciğeri bozar, süte geçer',
      'Küflü yem hemen atılır, yeni partiye geçilir',
      'Yem kuru (düşük nemde), serin ve havalandırılan yerde depolanır',
      'Rasyona toksin bağlayıcı (kil/bentonit) eklenebilir',
      'Silajda aerobik stabiliteye dikkat: açılan silaj hızla tüketilir, küflü kısım verilmez'
    ], "Tanı: aflatoksikoz. Nemli depolanan mısır ve küspelerde küf mantarı aflatoksin üretir. Aflatoksin karaciğere zarar verir, iştah ve verimi düşürür, süte geçtiği için süt insan sağlığı açısından da tehlikelidir.\nYemle çözüm: küflü yem hemen atılır. Yem düşük nemde, serin ve havalandırılan depoda saklanır. Rasyona toksin bağlayıcı (kil, bentonit) eklenebilir. Silaj açıldıktan sonra hava alan kısımda maya ve küf gelişeceği için (aerobik stabilite) silaj hızla tüketilir, küflü kısım hayvana verilmez."),

    vk('vaka-rehberi', "Bir sığır işletmesinde protein ihtiyacını ucuza karşılamak için yemlere et-kemik unu katılması düşünülüyor. Sizce bu doğru mu? Ruminantların protein ihtiyacı yemlerle nasıl karşılanmalıdır?", [
      'Hayır: rendering ürünleri (et-kemik unu) ruminanta/kendi türüne verilmez',
      'Neden: deli dana (BSE) gibi insana da bulaşabilen hastalık riski',
      'Rendering ürünlerinde peroksit (acımış yağ) ve biyojen amin riski var',
      'Ruminantlara (yüksek verimli süt ineği hariç) hayvansal protein vermeye gerek yoktur',
      'Bitkisel protein kaynakları: soya, ayçiçeği, pamuk tohumu, keten küspeleri; baklagil taneleri; yonca',
      'Yüksek verimli inekte bypass protein; gerekiyorsa kontrollü üre'
    ], "Hayır, doğru değil. Et-kemik unu gibi rendering ürünleri kendi türüne ve ruminantlara verilmez; deli dana (BSE) gibi insana da bulaşabilen bir hastalığın yayılmasına yol açar. Ayrıca rendering ürünlerinde yağlı olanlar peroksitli (acımış) olabilir ve biyojen amin (histamin, tiramin) riski taşır.\nRuminantlara, yüksek verimli süt ineği dışında, kaliteli hayvansal protein vermeye gerek yoktur; rumen mikroorganizmaları kendi proteinini yapar. Protein ihtiyacı soya, ayçiçeği, pamuk tohumu ve keten küspeleri, baklagil taneleri ve yonca gibi bitkisel kaynaklarla karşılanır (bitkisel protein kaynaklarında biyojen amin yoktur). Yüksek verimli inekte bypass protein kullanılabilir, gerekirse kontrollü miktarda üre eklenebilir."),

    vk('vaka-rehberi', "Bir broyler işletmesi mısır pahalılaşınca rasyondaki mısırın yerine büyük oranda arpa ve buğday koymuş. Kısa sürede altlık ıslanıyor, dışkı yapış yapış oluyor, civcivlerin kloak çevresi kirleniyor, yemden yararlanma düşüyor. Neden? Yemle nasıl düzeltilir?", [
      'Neden: arpada β-glukan, buğdayda arabinoksilan bağırsakta viskoziteyi artırır',
      'Kanatlılarda selülolitik mikroflora sınırlı; bu nişasta dışı polisakkaritleri sindiremez',
      'Yeme enzim (β-glukanaz, ksilanaz) eklenir',
      'Arpa ve buğday oranı düşürülür (buğday etlik piliçte en fazla %20)',
      'Kanatlıda 1. enerji kaynağı mısır olduğundan mısır yeniden ana tahıl yapılır',
      'Altlık değiştirilir ve kuru tutulur'
    ], "Arpadaki β-glukanlar ve buğdaydaki arabinoksilanlar kanatlı bağırsağında suyla jel benzeri, viskoz bir yapı oluşturur. Kanatlılarda selülolitik mikroflora sınırlı olduğu için bunları sindiremezler. Viskozite besinlerin sindirimini ve emilimini azaltır, dışkı yapışkan olur, altlık ıslanır.\nYemle çözüm: yeme β-glukanaz ve ksilanaz gibi enzimler eklenir. Arpa ve buğday oranı düşürülür (buğday etlik piliçte en fazla %20). Kanatlıda 1. enerji kaynağı mısır olduğu için ana tahıl yeniden mısır yapılır. Islak altlık değiştirilir."),

    vk('vaka-rehberi', "Yumurta tavukçuluğu yapan bir işletmede rasyondaki mısır oranı %65'e çıkarılmış. Bir süre sonra tavuklarda aşırı yağlanma, çok iri (çift sarılı) yumurtalar, yumurta veriminde düşüş ve ani ölümler görülüyor; ölen tavukların karaciğeri yağlı ve kanamalı. Neden? Rasyonu nasıl düzenlersiniz?", [
      'Tanı: aşırı enerjiye bağlı yağlanma; yağlı karaciğer (hemorajik) sendromu',
      'Neden: mısır yüksek enerjili (3200 kcal); fazlası yumurta tavuğunda yağlanma ve dev yumurtaya yol açar',
      'Mısır oranı %30-40\'a indirilir',
      'Enerji/protein dengesi kurulur; yerine kontrollü oranda buğday (en fazla %30) gibi tahıllar, enzimle',
      'Kolin, metiyonin ve E vitamini/antioksidan yeterli verilir',
      'Kondisyon ve canlı ağırlık takip edilir'
    ], "Tanı: aşırı enerjiye bağlı yağlanma ve yağlı karaciğer sendromu. Mısır kanatlıda yaklaşık 3200 kcal enerji sağlar; yumurta tavuğu rasyonunda fazla olursa tavuk yağlanır, dev yumurta yapar, karaciğer yağlanıp kanar.\nYemle çözüm: mısır oranı ideal olan %30-40'a indirilir. Enerji ve protein dengelenir; mısırın yerine kısmen buğday (yumurta tavuğunda en fazla %30, enzimle) gibi tahıllar kullanılabilir. Karaciğer yağlanmasını önlemek için kolin, metiyonin ve E vitamini gibi antioksidanlar yeterli verilir. Tavukların canlı ağırlığı ve kondisyonu takip edilir."),

    vk('vaka-rehberi', "Bir köy tavukçusu kendi yetiştirdiği çiğ soyayı kırıp tavuk ve civcivlere protein kaynağı olarak veriyor. Civcivlerin büyümesi çok geri kalıyor, yemden yararlanma kötü, kesilenlerde pankreas büyümüş. Hata nerede, doğrusu ne olmalı?", [
      'Hata: çiğ soya asla kullanılmaz',
      'Neden: tripsin inhibitörü protein sindirimini düşürür (pankreas büyür); lektin bağırsak epiteline bağlanır',
      'Kanatlılar proteaz inhibitörlerine en hassas hayvanlardandır',
      'Soya ısıl işlemden (kavurma) geçirilir: full fat soya',
      'Ya da soya küspesi (ekstraksiyon, ısıl işlem görmüş) kullanılır',
      'Isıl işlem fazla olmamalı (yağda çözünen vitamin ve amino asit kaybı)'
    ], "Hata: çiğ soya kullanılmış. Çiğ soya tripsin inhibitörü ve lektin içerdiği için asla kullanılmaz. Tripsin inhibitörü protein sindirimini düşürür, pankreas fazla enzim salgılamaya çalışırken büyür; lektin bağırsak epiteline bağlanıp emilimi bozar. Kanatlılar ve domuzlar proteaz inhibitörlerine en hassas hayvanlardır.\nDoğrusu: soya kavrularak ısıl işlemden geçirilir (full fat soya) ya da ısıl işlem görmüş soya küspesi kullanılır. Isıl işlem kontrollü yapılmalıdır, aşırı ısı vitamin ve amino asitleri bozar."),

    vk('vaka-rehberi', "Pamuk bölgesindeki bir işletme yumurta tavuklarının yemine bol miktarda pamuk tohumu küspesi katmış. Bir süre sonra yumurta sarısında zeytin yeşili-kahverengi renk bozulması, yumurta veriminde düşüş, tavuklarda iştahsızlık görülüyor. Neden? Yemle ne yapılmalı?", [
      'Neden: pamuk tohumundaki gossipol (kanatlılarda sınırlı kullanılır)',
      'Gossipol yumurta sarısında renk bozukluğu, verim düşüşü, iştahsızlık yapar',
      'Pamuk tohumu küspesi oranı düşürülür ya da çıkarılır',
      'Yeme demir sülfat eklenir (gossipolü bağlar)',
      'Protein için soya küspesi ya da ayçiçeği küspesi kullanılır',
      'Gossipolsüz (bezsiz) pamuk çeşitleri tercih edilebilir'
    ], "Neden: pamuk tohumu ve küspesindeki gossipol. Notlarda da pamuk tohumunun kanatlılar için sınırlı olduğu yazar. Gossipol yumurta sarısında zeytin yeşili-kahverengi renk bozukluğu yapar, verimi ve iştahı düşürür.\nYemle çözüm: pamuk tohumu küspesinin oranı düşürülür ya da rasyondan çıkarılır. Gossipolü bağlayıp etkisini azaltmak için yeme demir sülfat eklenir. Protein ihtiyacı soya ya da ayçiçeği küspesiyle karşılanır. Mümkünse gossipolsüz pamuk çeşitlerinden elde edilen küspe kullanılır."),

    vk('vaka-rehberi', "Yaşlanan bir yumurta tavuğu sürüsünde ince ve kolay kırılan kabuklu yumurtalar artıyor, bazı tavuklar topallıyor. Yem tahıl ve küspe ağırlıklı, ince öğütülmüş, mineral karması az. Sorun nedir, yemle nasıl çözülür?", [
      'Neden: kalsiyum (ve D₃ vitamini) eksikliği; dane yemler ve küspeler Ca fakir',
      'Fitin fosforu nedeniyle P de tam kullanılamaz; Ca-P dengesi bozuk',
      'Rasyona iri taneli kireç taşı ya da istiridye kabuğu eklenir (akşam verilirse gece kabuk oluşumuna yetişir)',
      'Yumurta kabuğu unu / kemik unu Ca kaynağı olarak kullanılabilir',
      'D₃ vitamini yeterli verilir',
      'Fitaz enzimi ile P kullanımı artırılır'
    ], "Neden: kalsiyum ve D₃ vitamini eksikliği. Dane yemler ve küspeler kalsiyumca fakirdir; yumurta kabuğu ise neredeyse tamamen kalsiyum karbonattır. Yaşlı tavuklarda Ca emilimi de azalır. Tahıllardaki fosforun bir kısmı fitine bağlı olduğundan P de tam kullanılamaz.\nYemle çözüm: rasyona iri taneli kırma kireç taşı ya da istiridye kabuğu eklenir; akşam verilirse gece kabuk oluşumuna yetişir. Yumurta kabuğu unu ve kemik unu da kalsiyum kaynağıdır. D₃ vitamini yeterli verilir. Fosfor kullanımı fitaz enzimiyle artırılır."),

    vk('vaka-rehberi', "Bir civciv işletmesinde depoda uzun süre bekletilmiş, kötü kokulu (acımış) balık unu ve yağ içeren yem kullanılıyor. 2-4 haftalık civcivlerde sendeleme, başını geriye atma, dengesizlik ve ölümler görülüyor. Hangi hastalıktan şüphelenirsiniz, yemle ne yaparsınız?", [
      'Tanı: ensefalomalazi (E vitamini eksikliği)',
      'Neden: acımış (peroksitli) yağ E vitaminini tüketir; rendering ürünlerinde peroksit riski',
      'Acımış yem ve balık unu atılır, taze yem kullanılır',
      'Yeme antioksidan eklenir',
      'E vitamini ve selenyum takviyesi',
      'Yağlı yemler serin yerde, kısa süre depolanır'
    ], "Tanı: ensefalomalazi. Yemdeki yağ uzun süre bekleyip acıyınca (peroksit oluşunca) E vitamini tükenir; E vitamini eksikliği civcivlerde beyinde hasar yapar ve sinirsel belirtiler görülür. Notlarda da rendering ürünlerinde yağlı olanların peroksitli olmasına dikkat edilmesi gerektiği yazar.\nYemle çözüm: acımış balık unu ve yem atılır, taze yem kullanılır. Yeme antioksidan katılır. E vitamini ve selenyum takviyesi yapılır. Yağlı yemler serin yerde ve kısa süre depolanır."),

    vk('vaka-rehberi', "Bir işletme ucuz diye sığır yemi alıp koyunlarına da yediriyor. Birkaç hafta sonra bazı koyunlarda ani halsizlik, sarılık, kahverengi-kırmızı idrar ve ölümler görülüyor. Sorun ne olabilir, yemle ilgili ne yapılmalı? (notta yok, araştırma)", [
      'Tanı: kronik bakır zehirlenmesi',
      'Neden: koyunlar bakıra en hassas tür; sığır yeminde koyun için fazla bakır var, karaciğerde birikir',
      'Koyunlara sığır yemi verilmez; koyuna özel mineral karması kullanılır',
      'Bakırlı mineral/yalama taşı kaldırılır',
      'Molibden ve sülfat bakır emilimini azaltır (veteriner önerisiyle)',
      'Hasta hayvanlar veteriner tarafından tedavi edilir'
    ], "Tanı: kronik bakır zehirlenmesi. Koyunlar bakıra çok hassastır; sığır yemi ve sığır mineral karmalarında koyun için fazla bakır vardır. Bakır karaciğerde birikir, birden kana geçince kırmızı kan hücreleri parçalanır: sarılık, kahverengi-kırmızı idrar, ani ölüm.\nYemle çözüm: koyunlara sığır yemi ve sığır mineral karması verilmez, koyuna özel yem ve mineral kullanılır. Bakırlı yalama taşları kaldırılır. Veteriner önerisiyle molibden ve sülfat verilerek bakır emilimi azaltılabilir. Hasta hayvanları veteriner tedavi eder."),

    vk('vaka-rehberi', "Yazın uzun süre aynı merada otlayan koyunlarda yeterli ot olduğu halde iştahsızlık, zayıflama, kansızlık ve yapağıda bozulma görülüyor; kuzular gelişmiyor. Toprak analizinde kobalt düşük çıkıyor. Sorun nedir, yemle nasıl çözülür? (notta yok, araştırma)", [
      'Tanı: kobalt eksikliği (B12 vitamini eksikliği)',
      'Neden: rumen mikroorganizmaları B12 vitaminini kobaltla sentezler; kobalt yoksa B12 yok, enerji metabolizması bozulur',
      'Kobaltlı tuz / yalama taşı ya da kobaltlı mineral karması verilir',
      'Mera değiştirilir ya da ek yem (kobaltlı karma yem) verilir',
      'Ağır vakada veteriner B12 enjeksiyonu yapar',
      'Merada kobaltlı gübreleme düşünülebilir'
    ], "Tanı: kobalt eksikliği. Ruminantlarda B12 vitaminini rumen mikroorganizmaları kobalt kullanarak sentezler. Mera toprağında kobalt az olunca B12 yapılamaz; enerji metabolizması bozulur, hayvan ot bolken bile iştahsızlaşır, zayıflar, kansızlaşır.\nYemle çözüm: kobaltlı tuz, yalama taşı ya da kobaltlı mineral karması verilir. Hayvanlar başka meraya alınabilir ya da kobaltlı karma yemle desteklenir. Ağır hayvanlara veteriner B12 yapar. Merada kobaltlı gübreleme düşünülebilir."),

    vk('vaka-rehberi', "Bir sığır besicisi rasyona kendi yaptığı ama iyi sıkıştırılmamış, toprak karışmış ve kötü kokan (ekşi-bozuk) mısır silajı veriyor. Silonun açık yüzeyinde küf var. Bazı hayvanlarda iştah azalması, ishal, birinde dönme ve yüz felci gibi sinirsel belirtiler görülüyor. Silajla ilgili hatalar nelerdir, nasıl düzeltilir?", [
      'Hata: iyi sıkıştırılmamış silo → hava kalmış, laktik asit fermantasyonu yerine bozuk (bütirik) fermantasyon',
      'Toprak bulaşması Listeria gibi bakterileri taşır (sinirsel belirti: listeriyoz, notta yok)',
      'Açılan silajda aerobik stabilite bozuk: maya ve küf, mikotoksin',
      'Silaj parçalanıp iyice basılmalı (sıkıştırılmalı), naylon + toprak + lastikle hava almayacak şekilde kapatılmalı',
      'Toprak karıştırılmamalı; küflü ve bozuk kısım hayvana verilmemeli',
      'Silo yüzeyi her gün düzgün kesilerek hızlı tüketilmeli'
    ], "Hatalar: silaj iyi sıkıştırılmadığı için silo içinde hava kalmış; laktik asit bakterileri yerine bozulmaya yol açan bakteriler çoğalmış (ekşi-bozuk koku, pH yüksek). Toprak karışması Listeria gibi toprak bakterilerini silaja taşır; dönme ve yüz felci listeriyoza işaret eder (notta yok). Açılan yüzeyde hava alan silajda maya ve küf gelişmiş, aerobik stabilite bozulmuş.\nDüzeltme: silajlık materyal parçalanır, yığın iyice basılarak havası çıkarılır, naylon serilip üzerine toprak atılır ve lastik konarak hava almayacak şekilde kapatılır. Silaja toprak karıştırılmaz. Silo açıldıktan sonra yüzey her gün düzgün kesilerek hızlı tüketilir; küflü ve bozuk kısım hayvana verilmez. Şüpheli silaj kesilir, hasta hayvanlar veterinere gösterilir."),

    vk('vaka-rehberi', "Bir kümeste tahıl ve küspe ağırlıklı rasyonla beslenen etlik piliçlerde bacak zayıflığı, kemik deformasyonu ve topallık görülüyor. Rasyona hiç mineral fosfor kaynağı katılmamış; işletme sahibi \"tahıllar zaten fosforca zengin\" diyor. Sahibine ne açıklarsınız, yemle çözüm nedir?", [
      'Tahıllar P\'ca zengin görünür ama P\'nin büyük kısmı fitin fosforu halindedir',
      'Monogastrikler (tavuk) fitin fosforunu kullanamaz; ruminantta rumen mikroorganizmaları fitaz üretir',
      'Tahıllar Ca\'ca da fakir; Ca-P dengesi bozuk → iskelet sorunları',
      'Yeme fitaz enzimi eklenir',
      'Kullanılabilir P kaynağı (dikalsiyum fosfat) ve Ca kaynağı (kireç taşı) eklenir',
      'D vitamini yeterli verilir'
    ], "Tahıllar fosforca zengindir ama fosforun önemli kısmı fitin fosforu halindedir. Fitin bitkilerde fosforun depolanma şeklidir; tavuk ve domuz gibi monogastrikler fitin fosforunu parçalayamaz, kullanamaz. Ruminantlarda ise rumen mikroorganizmaları fitaz üretir. Ayrıca tahıllar kalsiyumca fakirdir; Ca ve kullanılabilir P eksik olunca kemik gelişimi bozulur.\nYemle çözüm: yeme fitaz enzimi eklenir. Kullanılabilir fosfor için dikalsiyum fosfat, kalsiyum için kireç taşı katılır. D vitamini yeterli verilir."),

    vk('vaka-rehberi', "Süt ineği işletmesinde verim düşük olduğu için rasyon kaba yem azaltılıp kesif ağırlıklı yapılmış. Doğumdan sonraki ilk haftalarda bazı ineklerin iştahı kesiliyor, süt düşüyor; veteriner sol taraftan metalik çınlama sesi duyuyor ve şirdon (abomasum) kaymasından söz ediyor. Yemle ilişkisi nedir, rasyonu nasıl düzenlersiniz? (notta yok, araştırma)", [
      'Tanı: şirdon (abomasum) deplasmanı',
      'Neden: kaba yem/lif az, kesif fazla; rumen dolgunluğu azalır, şirdonda gaz ve UYA artar; geçiş döneminde kuru madde tüketimi düşük',
      'Kaba yem (uzun lifli kuru ot) artırılır, rumen dolgunluğu sağlanır',
      'Kesife geçiş doğumdan sonra kademeli yapılır',
      'Ketozis ve süt hummasının önlenmesi (bunlar riski artırır)',
      'Tedavi veteriner (cerrahi ya da yuvarlama)'
    ], "Tanı: şirdon (abomasum) deplasmanı. Kaba yem az ve kesif fazla olunca rumen dolgunluğu azalır; şirdona çok uçucu yağ asidi ve gaz geçer, şirdon gevşeyip kayar. Doğumdan sonra iştahın düşük olması, ketozis ve süt humması riski artırır.\nYemle çözüm: uzun lifli kaba yem artırılarak rumen dolu tutulur. Doğumdan sonra kesif yeme kademeli geçilir. Geçiş döneminde kuru madde tüketimi artırılır; ketozis ve süt humması önlenir. Kayan şirdonu veteriner düzeltir."),

    vk('vaka-rehberi', "Mart ayında kuzulara yemlikte bol miktarda arpa kırması bırakılıyor, kaba yem az. Birkaç gün içinde en iyi gelişen, en iri kuzular ani olarak ölü bulunuyor, bazılarında sinirsel belirtiler (dönme, kasılma) var. Bu tabloda yemin rolü nedir, beslenme açısından ne yapılmalı? (notta yok, araştırma)", [
      'Tanı: enterotoksemi (aşırı yeme hastalığı, böbrek yumuşaması)',
      'Neden: ani ve fazla kesif (arpa); sindirilmeyen nişasta bağırsakta Clostridium çoğalmasına ve toksine yol açar',
      'Kesif yem kademeli artırılır, serbest yemlik yerine ölçülü verilir',
      'Kaba yem (kuru ot) artırılır',
      'Kuzular ve analar aşılanır (veteriner)',
      'Asidozla birlikte düşünülür: tampon, öğünlere bölme'
    ], "Tanı: enterotoksemi (aşırı yeme hastalığı). Kuzular birden çok fazla kesif yem yiyince sindirilmeyen nişasta bağırsağa geçer, orada Clostridium bakterileri hızla çoğalıp toksin üretir; en iştahlı, en iri kuzular ani ölür.\nYemle çözüm: arpa gibi kesif yem serbest bırakılmaz, ölçülü ve kademeli artırılır, günlük öğünlere bölünür. Kaba yem (kuru ot) artırılır. Kuzular ve analar veteriner tarafından aşılanır. Rumen asidozu da aynı hatadan doğduğu için tampon ve kaba-kesif dengesi önemlidir."),

    /* ================= TANIM (KISA KLASİK) ================= */
    op('temel', "Yem nedir? Tanımını maddeler halinde yazınız. (notlarda sınav sorusu)", [
      'Belirli miktar ve koşulda yedirildiğinde sağlığa zararı olmayan',
      'Yaşama ve verim payı ihtiyaçlarını karşılayan',
      'Organik ve inorganik formda, hayvanın yararlanabileceği',
      'Bitkisel veya hayvansal kökenli ya da doğada serbest halde bulunan',
      'Ağız yoluyla tüketilebilen, yenebilirlik özelliği olan'
    ], "Yem; belirli miktar ve koşulda hayvana yedirildiğinde sağlığa zarar vermeyen, yaşama ve verim payı ihtiyaçlarını karşılayan, hayvanların yararlanabileceği organik ve inorganik formda olan, bitkisel veya hayvansal kökenli ya da doğada serbest halde bulunan, ağız yoluyla tüketilebilen ve yenebilirlik özelliği olan maddelerdir."),
    op('temel', "Kaba yemin özelliklerini yazınız. (notlarda sınav sorusu)", [
      'Ham selüloz %18\'den fazla',
      'İştah açar, fiziksel tokluk sağlar',
      'Sindirilebilirliği düşüktür, ekonomiktir',
      'Lifçe zengin, hayvan sağlığına faydalı, mikroorganizmalara enerji sağlar',
      'Rumen pH dengesini sağlar, mikrobiyal fermantasyonu ve ruminasyonu (geviş) artırır'
    ], "Kaba yem ham selülozu %18'den fazla olan yemdir. İştah açar, fiziksel tokluk sağlar, sindirilebilirliği düşüktür, ekonomiktir. Lif bakımından zengindir, hayvan sağlığına faydalıdır ve rumen mikroorganizmaları için enerji sağlar. Rumen pH dengesini korur, mikrobiyal fermantasyonu ve ruminasyonu (geviş getirmeyi) artırır; selüloz süt yağını artırır."),
    op('silaj', "Silo edilebilirliği zor ve kolay olan yemler arasındaki farkı örneklerle açıklayınız. (notlarda sınav sorusu)", [
      'Silaj laktik asit bakterileriyle oksijensiz ortamda yapılır; bakterinin besini şekerdir',
      'Zor: şeker düşük, protein yüksek (yonca, baklagiller)',
      'Kolay: suda çözünebilir karbonhidratça zengin (mısır, tahıl hasılları, posalar, meyve-sebze)',
      'Zor silolananlara melas gibi şeker kaynağı eklenir ya da kolay silolananla karıştırılır'
    ], "Silaj oksijensiz ortamda laktik asit bakterilerinin şekerleri fermente etmesiyle yapılır; bakterilerin besin ortamı şekerlerdir.\nZor silolanan yemler şekeri düşük, proteini yüksek olanlardır: yonca ve diğer baklagiller. Protein pH düşüşüne karşı tampon gibi davranır, fermantasyon zorlaşır.\nKolay silolanan yemler suda çözünebilir karbonhidrat bakımından zengin olanlardır: mısır, tahıl hasılları, posalar, meyve ve sebzeler.\nZor silolanan yemlere melas gibi şeker kaynağı eklenir ya da kolay silolanan bir yemle karıştırılarak silolanır."),
    op('mera', "Kritik periyot ve otlatma yoğunluğu kavramlarını açıklayınız. (notlarda sınav sorusu)", [
      'Kritik periyot: meranın otlatmaya en hassas olduğu dönem',
      'İlkbaharda yeni sürgün dönemi ve sonbaharda kök rezervi depolama dönemi',
      'Bu dönemde otlatma meranın gücüne göre ayarlanır, erken çıkış ve geç bırakıştan kaçınılır',
      'Otlatma yoğunluğu: birim alanda belli bir anda otlayan hayvan sayısı',
      'Aşırı yoğunluk merayı bozar; meranın kapasitesine göre ayarlanır'
    ], "Kritik periyot, meranın otlatmaya en hassas olduğu dönemdir. İlkbaharda bitkiler yeni sürgün verirken ve sonbaharda köklerine yedek besin depolarken yapılan otlatma meraya en çok zarar verir. Bu yüzden otlatmaya erken çıkılmaz, sonbaharda geç bırakılmaz ve otlatma meranın gücüne göre ayarlanır.\nOtlatma yoğunluğu, birim alanda belli bir anda otlayan hayvan sayısıdır (ör. BBHB/da). Yoğunluk meranın otlatma kapasitesini aşarsa mera bozulur."),
    op('antibes', "Antibesleme faktörü nedir? Beş antibesleme faktörünü etkileriyle yazınız.", [
      'Tanım: yemlerde doğal bulunan, besinlerin sindirim, emilim ya da kullanımını olumsuz etkileyen maddeler',
      'β-glukan: bağırsakta viskoziteyi artırır',
      'Toksalbumin: hücre içi protein sentezini engeller; proteaz inhibitörü: protein sindirimini düşürür',
      'Lektin: bağırsak epiteline bağlanır; tanen: protein ve enzimlere bağlanır',
      'Fitin fosforu: P\'yi bağlar; siyanojenik glikozit: HCN açığa çıkarır'
    ], "Antibesleme faktörleri yemlerde ya da bitkisel hammaddelerde doğal olarak bulunan, hayvanın yemden besin maddelerini sindirmesini, emmesini ya da kullanmasını olumsuz etkileyen maddelerdir. Sindirim bozukluğu, emilimin azalması, toksik etkiler ve metabolik hastalıklara yol açarlar.\nÖrnekler: β-glukanlar bağırsakta viskoziteyi artırır. Toksalbuminler hücre içi protein sentezini engeller. Proteaz inhibitörleri protein sindirimini düşürür. Lektinler bağırsak epiteline bağlanır. Tanenler protein ve enzimlere bağlanır. Alkaloidler sindirim sistemini etkiler. Fitin fosforu fosforu bağlayarak kullanımını azaltır. Siyanojenik glikozitlerden HCN açığa çıkar."),
    op('dane', "Dane yemlerin genel özelliklerini yazınız.", [
      'Yaklaşık %80-85 karbonhidrat, HP %8-12; nişastaca zengin, ana enerji kaynağı',
      'Lizin, metiyonin bakımından baklagillere göre fakir',
      'Fazla tüketilince vücut yağını yumuşatır',
      'Tiyamin ve E vitaminince zengin; riboflavin, A (mısır hariç) ve D vitamini fakir',
      'Ca fakir, P zengin; P\'nin bir kısmı fitine bağlı'
    ], "Dane yemler yaklaşık %80-85 karbonhidrat içerir, ham proteinleri %8-12 arasındadır. Nişastaca zengin oldukları için ana enerji kaynağıdırlar. Lizin ve metiyonin gibi esansiyel amino asitler bakımından baklagillere göre fakirdirler. Fazla tüketildiklerinde vücut yağını yumuşatırlar. Tiyamin ve E vitaminince zengin; riboflavin, A vitamini (mısır hariç) ve D vitamini bakımından fakirdirler. Kalsiyumca fakir, fosforca zengindirler; fosforun bir kısmı fitine bağlıdır."),
    op('yanurun', "Ekspeller ve ekstraksiyon küspelerini karşılaştırınız.", [
      'Ekspeller: yağ presle alınır, küspede daha çok yağ kalır',
      'Ekspeller: enerji orta seviyede, acılaşmaması için antioksidanla depolanır',
      'Ekstraksiyon: yağ çözücüyle alınır, yağ bakımından fakir',
      'Ekstraksiyon: protein en yüksek, raf ömrü uzun',
      'Her ikisinde de yağ alındıkça protein artar'
    ], "Küspe, yağı alınmış yağlı tohumdur; yağ alındıkça protein oranı artar.\nEkspeller küspesinde yağ presle alınır, küspede daha fazla yağ kalır; enerjisi orta seviyededir ve acılaşmaması için antioksidanla depolanır.\nEkstraksiyon küspesinde yağ çözücüyle alınır; küspe yağ bakımından fakir, protein bakımından zengindir (protein en yüksek) ve raf ömrü uzundur."),
    op('kaba', "Baklagil ve buğdaygil yeşil yem bitkilerini besin değeri bakımından karşılaştırınız.", [
      'Baklagil: proteince zengin, enerjice yetersiz',
      'Baklagil: Ca zengin, P fakir, önemli miktarda karoten',
      'Buğdaygil: enerji ve P yüksek, protein ve Ca düşük',
      'Buğdaygil tek başına yaşama payı enerjisini karşılar, proteini karşılayamaz',
      'Örnekler: yonca, korunga, fiğ / mısır hasılı, sudan otu, darılar'
    ], "Baklagil yeşil yemler (yonca, korunga, fiğ, üçgül) proteince zengin, enerjice yetersizdir; kalsiyumca zengin, fosforca fakirdir ve önemli miktarda karoten içerir.\nBuğdaygil yeşil yemler (mısır hasılı, tohum hasılları, sudan otu, darılar) yüksek enerji ve fosfor, daha düşük protein ve kalsiyum içerir. Tek başına verildiklerinde hayvanın yaşama payı enerji ihtiyacını karşılarlar ama proteini karşılamada yetersiz kalırlar. Bu yüzden iki grup birlikte kullanılınca birbirini tamamlar."),
    op('silaj', "Silaj nedir? Silaj yapım aşamalarını yazınız.", [
      'Tanım: suca zengin yemlerin havasız ortamda laktik asit bakterileriyle fermente edilmesiyle elde edilen yem (turşu)',
      'Parçalama ve gerekirse katkı (tuz, melas) ekleme',
      'Basma/sıkıştırma ile havanın çıkarılması',
      'Kapatma: naylon + toprak + lastik',
      'Açıldıktan sonra aerobik stabilite: maya-küf, pH; hızlı tüketim'
    ], "Silaj; suca zengin yemlerin beton, taş, tahta ya da plastik silolarda havasız ortamda süt asidi (laktik asit) bakterilerinin etkinliğine bırakılarak fermente edilmesiyle elde edilen yemdir; hayvanlar için bir çeşit turşudur.\nAşamalar: materyal parçalanır (notta 3-5 cm), gerekirse tuz ya da melas gibi katkı eklenir. Yığın halindeyse iyice basılarak havası çıkarılır. Naylon serilip üzerine toprak atılır ve lastik konarak kapatılır. Silo açıldıktan sonra aerobik stabiliteye dikkat edilir: hava alan silajda maya ve küf gelişir, pH yükselir; bu yüzden silaj hızlı tüketilir."),

    /* ================= SİLAJ HESABI ================= */
    hs('silaj-hesap', "Bir işletmede 5 boğa, 50 sağmal inek, 30 adet 1 yaşından küçük sığır ve 100 gebe koyun bulunmaktadır. Bunları büyükbaş hayvan birimine (BBHB) çeviriniz.", [
      'Boğa: 5 × 1,4 = 7', 'Sağmal inek: 50 × 1 = 50', '1 yaş altı: 30 × 0,12 = 3,6', 'Gebe koyun: 100 × 0,1 = 10', 'Toplam 70,6 ≈ 71 BBHB'
    ], "5 boğa × 1,4 = 7\n50 sağmal inek × 1 = 50\n30 küçük sığır × 0,12 = 3,6\n100 gebe koyun × 0,1 = 10\nToplam = 70,6 ≈ 71 BBHB"),
    hs('silaj-hesap', "Bir işletmede 10 inek, 1 boğa ve 10 adet 1–2 yaş arası genç sığır bulunmaktadır. Bu sığırların 6 aylık mısır silajı ihtiyacını ve silajın dolduracağı silonun hacmini hesaplayınız. (Kayıp %20, mısır silajı ≈700 kg/m³)", [
      'BBHB: 10 + 1,4 + 7 = 18,4', 'Silaj: 18,4 × 20 × 180 = 66 240 kg', '%20 kayıp: 66 240 × 1,2 = 79 488 kg ≈ 80 ton', 'Hacim: 79 488 ÷ 700 = 113,5 m³ ≈ 120 m³'
    ], "BBHB = 10 × 1 + 1 × 1,4 + 10 × 0,7 = 18,4\nSilaj = 18,4 × 20 kg × 180 gün = 66 240 kg\n%20 kayıp: 66 240 × 0,20 = 13 248 → 79 488 kg ≈ 80 ton\nHacim = 79 488 ÷ 700 = 113,5 m³ ≈ 120 m³ (ör. 5 m en × 12 m boy × 2 m yükseklik)"),
    hs('silaj-hesap', "200 sağmal ineği ve 350 gebe koyunu olan bir işletmenin 9 aylık silaj ihtiyacını, yarısı mısır silajı, yarısı %25 KM'li yonca silajı olacak şekilde hesaplayınız; gereken silo hacmini bulunuz. (Mısır 700, yonca %25 KM 650 kg/m³, kayıp %20)", [
      'BBHB: 200 + 350 × 0,1 = 235', 'Silaj: 235 × 20 × 270 = 1 269 000 kg', '%20 kayıp: 1 522 800 kg; yarısı 761 400 kg', 'Mısır: 761 400 ÷ 700 = 1087,71 m³', 'Yonca: 761 400 ÷ 650 = 1171,38 m³; toplam 2259,09 m³'
    ], "BBHB = 200 × 1 + 350 × 0,1 = 235\nSilaj = 235 × 20 × 270 = 1 269 000 kg\n%20 kayıp: 1 269 000 × 1,2 = 1 522 800 kg\nYarısı = 761 400 kg mısır, 761 400 kg yonca\nMısır hacmi = 761 400 ÷ 700 = 1087,71 m³\nYonca hacmi = 761 400 ÷ 650 = 1171,38 m³\nToplam = 2259,09 m³"),
    hs('silaj-hesap', "Bir büyükbaş işletmesinde 750 m³ mısır silajı, 250 m³ şeker pancarı silajı ve 300 m³ %40 KM'li yonca silajı kurulmuştur. Silaj tüketim süresi 270 gün ise ve sadece sağılır hayvan varsa işletmenin hayvan varlığı nedir? (Mısır 650, şeker pancarı 900, yonca %40 KM 400 kg/m³; kayıp %20)", [
      'Mısır: 750 × 650 = 487 500 kg', 'Şeker pancarı: 250 × 900 = 225 000 kg', 'Yonca: 300 × 400 = 120 000 kg; toplam 832 500 kg', 'Kayıp düşülür: 832 500 ÷ 1,2 = 693 750 kg', 'Hayvan: 693 750 ÷ (270 × 20) = 128,47 → 128 (defterde 129)'
    ], "Mısır = 750 × 650 = 487 500 kg\nŞeker pancarı = 250 × 900 = 225 000 kg\nYonca = 300 × 400 = 120 000 kg\nToplam = 832 500 kg\n%20 kayıp içinde: kullanılabilir silaj = 832 500 ÷ 1,2 = 693 750 kg\n270 × 20 × X = 693 750 → 5400 × X = 693 750 → X = 128,47\nSilaj 129 hayvana yetmeyeceği için 128 hayvan (defterde 129'a yuvarlanmış)."),
    hs('silaj-hesap', "Bir işletmede 1 m³'e 680 kg çayır otu, 800 kg üçgül ve 700 kg mısır silajı basılabiliyor. İşletmede toplam 450 m³ çayır otu, 100 m³ üçgül ve 1000 m³ mısır silajı kurulmuştur. Silaj 270 gün verilecekse işletmedeki toplam sağılır hayvan sayısını hesaplayınız. (Kayıp %20) — defterde çözülmemiş soru", [
      'Çayır otu: 450 × 680 = 306 000 kg', 'Üçgül: 100 × 800 = 80 000 kg', 'Mısır: 1000 × 700 = 700 000 kg; toplam 1 086 000 kg', 'Kayıp: 1 086 000 ÷ 1,2 = 905 000 kg', 'Hayvan: 905 000 ÷ (270 × 20) = 167,59 → 167 sağılır hayvan'
    ], "Çayır otu = 450 × 680 = 306 000 kg\nÜçgül = 100 × 800 = 80 000 kg\nMısır = 1000 × 700 = 700 000 kg\nToplam = 1 086 000 kg\nKullanılabilir = 1 086 000 ÷ 1,2 = 905 000 kg\n270 × 20 × X = 905 000 → 5400 × X = 905 000 → X = 167,59\nCevap: 167 sağılır hayvan (168'e silaj yetmez)."),
    hs('silaj-hesap', "Bir işletmede 40 sağmal inek, 2 boğa, 15 gebe düve ve 20 adet 1 yaşından küçük buzağı vardır. 120 günlük mısır silajı ihtiyacını ve silo hacmini hesaplayınız. (Kayıp %20, mısır silajı 700 kg/m³) — yeni soru", [
      'BBHB: 40 + 2 × 1,4 + 15 × 1 + 20 × 0,12 = 60,2', 'Silaj: 60,2 × 20 × 120 = 144 480 kg', '%20 kayıp: 144 480 × 1,2 = 173 376 kg', 'Hacim: 173 376 ÷ 700 = 247,68 ≈ 248 m³'
    ], "BBHB = 40 × 1 + 2 × 1,4 + 15 × 1 + 20 × 0,12 = 40 + 2,8 + 15 + 2,4 = 60,2\nSilaj = 60,2 × 20 × 120 = 144 480 kg\n%20 kayıp: 144 480 × 1,2 = 173 376 kg ≈ 173,4 ton\nHacim = 173 376 ÷ 700 = 247,68 ≈ 248 m³"),
    hs('silaj-hesap', "Bir önceki tip hesapta 80 ton mısır silajına ihtiyaç duyulmuştur. 1 dekardan 5–7 ton silajlık mısır alındığına göre kaç dekar mısır ekilmelidir? — yeni soru", [
      '1 dekardan 5–7 ton silajlık mısır', 'En kötü verimle: 80 ÷ 5 = 16 dekar', 'En iyi verimle: 80 ÷ 7 ≈ 11,4 dekar', 'Güvenli tarafta kalmak için ≈16 dekar'
    ], "1 dekardan 5–7 ton silajlık mısır alınır.\nVerim 5 ton/da ise 80 ÷ 5 = 16 dekar\nVerim 7 ton/da ise 80 ÷ 7 ≈ 11,4 dekar\nSilajın yetmesi için düşük verimle hesap yapılır: yaklaşık 16 dekar ekilmelidir.")
  ]
});
})();
