/* Sudis · Final — AD307 Edebiyat Kuram ve Yöntemler
   Kaynak: Sude'nin elle yazdığı ders notları (3 sayfa, 6 yöntem).
   Kural: `not` bloklarındaki metin nottaki bilgidir; yalnızca yazım düzeltildi, başlık adları aynen kaldı.
   `ek` blokları notta olmayan bilgi ve örneklerdir; sitede de öyle etiketlenir.
   Bloklar: p, h, ul, ol, table, trap, tip, low + not (blocks), ek (text), soru (q, blocks). */

window.SITE = {
  storeKey: 'sudis-final-okundu',
  title: 'Sudis · Final',
  greeting: 'Hoşgeldin güzelim, ne çalışmak istersin? :3',
  lead: 'Kendi ders notların, açıklamaları ve sınavda nasıl yazılacağıyla birlikte.',
  trapsTitle: 'Akılda tut'
};

window.SUBJECTS = [
{
  id: 'ad307',
  no: 1,
  title: 'Edebiyat Kuram ve Yöntemler (AD307)',
  author: 'Alman Dili ve Edebiyatı',
  src: 'Kendi ders notların · 6 yöntem',
  desc: 'İdeolojik eleştiri, yapı söküm, yakın okuma, tematik eleştiri, Barthes\'in mit çözümlemesi ve retorik eleştiri: nedir, ne işe yarar, sınavda nasıl yazılır.',
  traps: [
    { t: 'İdeolojik eleştirinin en küçük analiz birimi **ideograf**tır; aşamaları **Foss** sıralar.', topic: 'ideolojik' },
    { t: 'Yapısöküm hataları gizlemez; **zıt kavram çiftlerini tersine çevirir**. İlerleyişi **Rosenau** anlatır.', topic: 'yapisokum' },
    { t: 'Yakın okuma **dış bilgilere gitmez**; eserin nasıl inceleneceğini **eserin kendisi** belirler.', topic: 'yakin' },
    { t: 'Tematik eleştiri metne odaklanır **ama** tarihsel ve ideolojik izleri de göz ardı etmez.', topic: 'tematik' },
    { t: 'Barthes\'ta mit eski bir efsane değil, sınıf farklarını **doğal gösteren ikincil bir anlam sistemi**dir.', topic: 'barthes' },
    { t: 'Retorik eleştiri **tek bir yöntem ya da okul değildir**; ikna sanatından yararlanan yöntemlerin genel adıdır.', topic: 'retorik' }
  ],
  topics: [
    /* ---------------------------------------------------------------- */
    {
      id: 'genel', no: '★', title: 'Altı yöntem tek tabloda',
      blocks: [
        { t: 'low', text: 'Kalem işaretli **Ders notun** kutuları senin yazdığın metindir; yalnızca yazım düzeltildi. Altındaki açıklamalar o metni açar. **Ek bilgi** kutuları notunda yoktur, anlamana yardım etsin diye eklendi. Sınavda önce notundaki bilgiyi yaz.' },
        { t: 'table', head: ['Yöntem', 'Kısaca nedir?', 'Amacı', 'Anahtar kelime'], rows: [
          ['**1.** İdeolojik eleştiri', 'Eserde saklı ya da açık ideolojiyi arar', 'Görünmeyen ideolojiyi ortaya çıkarmak', 'ideograf, ideolojik iz, Foss'],
          ['**2.** Yapı sökümcü çözümleme', 'Metindeki boşluk ve tutarsızlıklara bakar', 'Zıt çiftleri tersine çevirip metni yeniden tanımlamak', 'post yapısalcılık, dikotomi, Rosenau'],
          ['**3.** Yakın okuma', 'Eseri dış bilgi olmadan çok dikkatli okur', 'Yavaş okuyup “neden burada?” diye sormak', 'tek kelime, tekrar, parça–bütün'],
          ['**4.** Tematik eleştiri', 'Tekrar eden konu ve imgeleri izler', 'Bir dönemin ya da yazarın imgelerini ortaya çıkarmak', 'tema, tematik harita, arketip'],
          ['**5.** Barthes\'in Mit çözümlemesi Yöntemi', 'Reklam gibi dizgeleri de bir “dil” gibi inceler', 'Doğal görünen mitlerin altındaki ideolojik anlamı bulmak', 'mit, ikincil anlam, kesitleme, döküm'],
          ['**6.** Retorik eleştiri', 'İkna stratejilerini edebi esere uygular', 'Akademik, etik ve politik: üç tür amaç', 'ikna, yazar–metin–okur']
        ] },
        { t: 'h', text: 'Her yöntemin tek sorusu' },
        { t: 'p', text: 'Yöntemleri karıştırmamak için her birini metne sorduğu soruyla hatırla:' },
        { t: 'ul', items: [
          '**İdeolojik eleştiri:** Bu eser bana hangi dünya görüşünü normal gösteriyor?',
          '**Yapı sökümcü çözümleme:** Metin nerede kendi söylediğiyle çelişiyor?',
          '**Yakın okuma:** Bu kelime neden burada?',
          '**Tematik eleştiri:** Hangi konu ve imge dönüp dolaşıp karşıma çıkıyor?',
          '**Barthes\'in Mit çözümlemesi Yöntemi:** “Zaten böyledir” denen şey aslında kimin işine yarıyor?',
          '**Retorik eleştiri:** Bu metin beni neye, nasıl ikna etmeye çalışıyor?'
        ] }
      ]
    },
    /* ---------------------------------------------------------------- */
    {
      id: 'ideolojik', no: 1, tag: 'Yöntem 1', title: 'İdeolojik eleştiri',
      blocks: [
        { t: 'not', blocks: [
          { t: 'p', text: 'Edebi eserin içinde saklı (örtük) ya da açık ideolojiyi bulmaya çalışan bir **retorik eleştiri yöntemidir**. Eserin her parçasında “ideolojik izleri” arar.' },
          { t: 'p', text: 'Amaç eserin **görünmeyen ideolojisini ortaya çıkarmaktır**. Bunu yaparken marksizm, kültürel çalışmalar, yapısalcılık, postmodernizm gibi kuramlardan yararlanır. En küçük analiz birimi **ideograf**\'tır.' },
          { t: 'p', text: 'Foss\'a göre aşamalar:' },
          { t: 'ol', items: ['Araştırma sorusunu belirleyip bir obje seçmek', 'Analiz birimi seçmek', 'Eseri analiz etmek', 'Sonuçları eleştirel olarak yorumlamak'] }
        ] },
        { t: 'h', text: 'Nedir?' },
        { t: 'p', text: '**İdeoloji**, bir grubun dünyaya bakışını belirleyen inanç ve değerlerin bütünüdür. Neyin “normal”, neyin “doğru” sayıldığını o söyler. İdeolojik eleştiri, eserin bu bakışı okura nasıl taşıdığını araştırır.' },
        { t: 'ul', items: [
          '**Açık ideoloji:** Anlatıcı ya da bir karakter düşünceyi doğrudan söyler.',
          '**Örtük (saklı) ideoloji:** Kimse söylemez. Kimin haklı çıktığından, kimin susturulduğundan, hangi kelimelerin seçildiğinden anlaşılır.'
        ] },
        { t: 'h', text: 'Ne işe yarar?' },
        { t: 'ul', items: [
          'Eserin söylemeden kabul ettirdiği düşünceyi görünür yapar.',
          'Eserde kimin sesinin duyulduğunu, kimin dışarıda kaldığını gösterir.',
          'Eseri, yazıldığı toplumun değerleriyle birlikte okumayı sağlar.'
        ] },
        { t: 'h', text: 'Foss\'un aşamaları ne demek?' },
        { t: 'table', head: ['Aşama', 'Yani ne yaparsın?'], rows: [
          ['**1.** Araştırma sorusu ve obje', 'Ne arayacağına ve nerede arayacağına karar verirsin. “Obje” incelenecek eserdir.'],
          ['**2.** Analiz birimi', 'Neyin izini süreceğini seçersin: bir kelime (ideograf), bir karakter, tekrar eden bir sahne.'],
          ['**3.** Analiz', 'Seçtiğin birimi eserin her parçasında arar, geçtiği yerleri not edersin.'],
          ['**4.** Eleştirel yorum', 'Bulduklarının hangi ideolojiyi gösterdiğini ve kimin yararına olduğunu yorumlarsın.']
        ] },
        { t: 'ek', text: '**İdeograf**, bir ideolojiyi tek kelimede taşıyan sözdür: “özgürlük”, “millet”, “aile”, “görev” gibi. Herkes olumlu bulur ama herkes içini farklı doldurur.' },
        { t: 'ek', text: '**Örnek:** Kafka\'nın “Dönüşüm”ünde Gregor böceğe dönüştüğü sabah bile işe geç kaldığını düşünür. “İş” ve “görev” kelimelerini izlersen örtük ideoloji görünür: insanın değeri çalışabildiği kadardır. Gregor para kazanamayınca ailesi ondan kurtulmak ister.' },
        { t: 'tip', text: 'Cevabında şunlar geçsin: **örtük / açık ideoloji**, **ideolojik iz**, **ideograf**, **Foss\'un 4 aşaması**. “En küçük analiz birimi nedir?” diye sorulursa cevap tek kelimedir: **ideograf**.' },
        { t: 'trap', text: 'Notunda “bir **retorik eleştiri** yöntemidir” diye geçiyor: yani 6. başlıktaki genel adın altındadır, ondan ayrı bir rakip değildir. Tek bir kurama da bağlı değildir; marksizm, yapısalcılık gibi birçok kuramdan yararlanır.' },
        { t: 'soru', q: 'İdeolojik eleştiri nedir, amacı nedir? Foss\'a göre aşamalarını yazınız.', blocks: [
          { t: 'p', text: 'İdeolojik eleştiri, edebi eserin içindeki örtük ya da açık ideolojiyi bulmaya çalışan bir retorik eleştiri yöntemidir. Eserin her parçasında ideolojik izler arar. Amacı, eserin görünmeyen ideolojisini ortaya çıkarmaktır. Bunun için marksizm, kültürel çalışmalar, yapısalcılık ve postmodernizm gibi kuramlardan yararlanır. En küçük analiz birimi ideograftır.' },
          { t: 'p', text: 'Foss\'a göre önce araştırma sorusu belirlenip bir obje seçilir, sonra analiz birimi seçilir, eser analiz edilir ve son olarak sonuçlar eleştirel biçimde yorumlanır.' }
        ] }
      ]
    },
    /* ---------------------------------------------------------------- */
    {
      id: 'yapisokum', no: 2, tag: 'Yöntem 2', title: 'Yapı sökümcü çözümleme',
      blocks: [
        { t: 'not', blocks: [
          { t: 'p', text: '**Post yapısalcılık** adıyla anılan düşüncenin yöntemidir. Metindeki **boşluklara ve tutarsızlıklara** odaklanır.' },
          { t: 'p', text: 'Amaç hataları gizlemek değil, metnin kutuplarını (**zıt kavram çiftlerini**) tersine çevirerek metni yeniden tanımlamaktır.' },
          { t: 'p', text: 'Rosenau\'ya göre yapısöküm şu şekilde ilerler:' },
          { t: 'ol', items: ['Genellemelerin istisnasını bulup saçmalığını örnek ile sergilemek', 'Metindeki uç iddiaları sorgulamak', 'İkili karşıtlıklardan (dikotomi) kaçınmak', 'Net bir bakış açısı olmayan yerde bir şeyi ne kabul ne de reddetmek'] }
        ] },
        { t: 'h', text: 'Nedir?' },
        { t: 'p', text: 'Metinler çoğu zaman **zıt çiftler** üzerine kurulur: iyi / kötü, akıl / duygu, erkek / kadın, insan / hayvan. Bu çiftlerde genellikle biri üstün tutulur. Yapısöküm, bu üstünlüğün sandığımız kadar sağlam olmadığını ve metnin kendi içinde çeliştiğini gösterir.' },
        { t: 'p', text: '“Sökmek” burada yıkmak değildir. Bir saatin içini açıp nasıl çalıştığına bakmak gibidir.' },
        { t: 'h', text: 'Ne işe yarar?' },
        { t: 'ul', items: [
          'Metnin tek ve kesin bir anlamı olduğu düşüncesini sorgular.',
          'Aşağı görülen tarafı öne çıkararak metni yeni bir gözle okutur.',
          'Boşluk ve tutarsızlığı kusur olarak değil, **ipucu** olarak kullanır.'
        ] },
        { t: 'h', text: 'Rosenau\'nun adımları ne demek?' },
        { t: 'table', head: ['Adım', 'Yani ne yaparsın?'], rows: [
          ['**1.** Genellemenin istisnasını bulmak', 'Metin “herkes”, “her zaman”, “asla” diyorsa buna uymayan bir örnek gösterirsin; genelleme çöker.'],
          ['**2.** Uç iddiaları sorgulamak', '“Kesinlikle böyledir” denen yerde “Gerçekten mi? Kime göre?” diye sorarsın.'],
          ['**3.** İkili karşıtlıklardan kaçınmak', 'Sen de “ya o ya bu” diye düşünmezsin; ikisinin birbirine karıştığı yerleri gösterirsin.'],
          ['**4.** Ne kabul ne reddetmek', 'Metin kararsızsa zorla karar vermezsin, belirsizliği açık bırakırsın.']
        ] },
        { t: 'low', text: 'Notunda “diktomi” yazıyor; doğru yazılışı **dikotomi**. Anlamı ikiye bölme, yani ikili karşıtlık. Sınavda “dikotomi” yaz.' },
        { t: 'ek', text: 'Yapısöküm denince akla gelen düşünür **Jacques Derrida**\'dır.' },
        { t: 'ek', text: '**Örnek:** “Dönüşüm” insan / hayvan karşıtlığı üzerine kuruludur. Ama kız kardeşi keman çalarken müzikten en çok etkilenen “hayvan” Gregor\'dur; “insan” olan kiracılar sıkılır. Çift tersine döner: hangisi daha insan?' },
        { t: 'tip', text: 'Cevabında şunlar geçsin: **post yapısalcılık**, **boşluk ve tutarsızlık**, **zıt kavram çiftlerini tersine çevirmek**, **metni yeniden tanımlamak**, **Rosenau\'nun 4 adımı**.' },
        { t: 'trap', text: 'Amaç metnin hatalarını **gizlemek değildir**. Çift tersine çevrilir ama yeni bir üstünlük kurulmaz; zaten 3. adım ikili karşıtlıktan kaçınmayı söyler.' },
        { t: 'soru', q: 'Yapı sökümcü çözümlemenin amacı nedir? Rosenau\'ya göre nasıl ilerler?', blocks: [
          { t: 'p', text: 'Yapı sökümcü çözümleme, post yapısalcılık adıyla anılan düşüncenin yöntemidir ve metindeki boşluklara ve tutarsızlıklara odaklanır. Amacı hataları gizlemek değil, metnin kutuplarını, yani zıt kavram çiftlerini tersine çevirerek metni yeniden tanımlamaktır.' },
          { t: 'p', text: 'Rosenau\'ya göre genellemelerin istisnası bulunup saçmalığı örnekle sergilenir, metindeki uç iddialar sorgulanır, ikili karşıtlıklardan (dikotomi) kaçınılır ve net bir bakış açısının olmadığı yerde bir şey ne kabul ne de reddedilir.' }
        ] }
      ]
    },
    /* ---------------------------------------------------------------- */
    {
      id: 'yakin', no: 3, tag: 'Yöntem 3', title: 'Yakın okuma',
      blocks: [
        { t: 'not', blocks: [
          { t: 'p', text: 'Eseri, **dış bilgilere gitmeden**, kendi içinde çok dikkatli okuma yöntemidir. Her eserin nasıl inceleneceğini **eserin kendisi** belirler.' },
          { t: 'p', text: 'Okurken bir cümleye, hatta tek bir kelimeye özel dikkat gösterilir. Eserin yapı parçaları, kültürel göndermeleri ve tekrarlanan öğeleri (kelime, imge vb.) izlenir.' },
          { t: 'p', text: 'Amaç, metni hızlı okuyup yorum yapmak yerine yavaş okuyup “Bu kelime neden burada, bu tekrar ne işe yarıyor, bu parça bütüne ne katıyor” diye sormak.' }
        ] },
        { t: 'h', text: 'Nedir?' },
        { t: 'p', text: 'Metne **büyüteçle bakmak** gibidir. Yazarın hayatı, dönemin tarihi ya da başkalarının yorumları kenara bırakılır; cevap yalnızca metnin içinde aranır. Her esere uyan hazır bir şablon yoktur: bir şiirde ses tekrarı, bir öyküde anlatıcının seçtiği kelimeler önemli olabilir.' },
        { t: 'h', text: 'Ne işe yarar?' },
        { t: 'ul', items: [
          'Yorumu tahmine değil, metindeki kanıta dayandırır.',
          'Hızlı okurken gözden kaçan ayrıntıyı yakalar.',
          'Küçük bir parçanın eserin bütününe ne kattığını gösterir.'
        ] },
        { t: 'h', text: 'Neler izlenir?' },
        { t: 'table', head: ['Ne izlenir?', 'Nasıl anlarsın?', 'Sorulacak soru'], rows: [
          ['Kelime ve cümle', 'Dikkat çeken, beklenmedik bir seçim', 'Bu kelime neden burada?'],
          ['Tekrarlanan öğeler', 'Aynı kelime ya da imge yeniden geçer', 'Bu tekrar ne işe yarıyor?'],
          ['Yapı parçaları', 'Bölüm, paragraf, dize; bunların sırası', 'Bu parça bütüne ne katıyor?'],
          ['Kültürel göndermeler', 'Metinde adı geçen mit, inanç, gelenek ya da başka bir eser', 'Bu gönderme metne ne ekliyor?']
        ] },
        { t: 'ek', text: '**Örnek:** “Dönüşüm”ün ilk cümlesinde Gregor “unruhig” (huzursuz) düşlerden uyanır ve kendini “ungeheuer” (korkunç) bir “Ungeziefer” (haşere) olarak bulur. Olumsuzluk bildiren **un-** eki tek cümlede üç kez tekrar eder. Dışarıdan hiçbir bilgi almadan, yalnızca bu tekrara bakarak daha ilk cümlede bir şeylerin ters gittiğini gösterebilirsin.' },
        { t: 'tip', text: 'Notundaki **üç soruyu** ezbere bil; amaç sorulursa doğrudan yazılır: Bu kelime neden burada? Bu tekrar ne işe yarıyor? Bu parça bütüne ne katıyor?' },
        { t: 'trap', text: '“Dış bilgilere gitmeden” demek, yazarın hayatını ve dönemi **işin içine katmamak** demektir. Kültürel göndermelere bakılır, çünkü onlar **metnin içinde** geçer.' },
        { t: 'soru', q: 'Yakın okuma nedir? Okuma sırasında nelere dikkat edilir?', blocks: [
          { t: 'p', text: 'Yakın okuma, eseri dış bilgilere gitmeden kendi içinde çok dikkatli okuma yöntemidir. Her eserin nasıl inceleneceğini eserin kendisi belirler.' },
          { t: 'p', text: 'Okurken bir cümleye, hatta tek bir kelimeye özel dikkat gösterilir; eserin yapı parçaları, kültürel göndermeleri ve tekrarlanan öğeleri izlenir. Amaç hızlı okuyup yorum yapmak değil, yavaş okuyup bir kelimenin neden orada olduğunu, bir tekrarın ne işe yaradığını ve bir parçanın bütüne ne kattığını sormaktır.' }
        ] }
      ]
    },
    /* ---------------------------------------------------------------- */
    {
      id: 'tematik', no: 4, tag: 'Yöntem 4', title: 'Tematik eleştiri',
      blocks: [
        { t: 'not', blocks: [
          { t: 'p', text: 'Eserdeki “temaları” (tekrar eden konu ve imgeleri) izleyerek eserin bütününe ait bir **tematik harita** çıkarmaya çalışır. **Arketip eleştirisini metin odaklı yöntemlerle birleştirir.**' },
          { t: 'p', text: 'Amaç bir dönemin ya da yazarın eserlerindeki **imgeleri ortaya çıkarmaktır**. Metne odaklanır ama tarihsel ve ideolojik izleri de göz ardı etmez.' }
        ] },
        { t: 'h', text: 'Nedir?' },
        { t: 'p', text: '**Tema**, eserde tekrar tekrar karşına çıkan konu ya da imgedir: yalnızlık, yolculuk, kapı, su gibi. Tematik eleştiri bunların geçtiği yerleri bulur ve aralarındaki bağı gösterir. Ortaya çıkan bağ ağı **tematik harita**dır.' },
        { t: 'p', text: '**İmge**, okurun zihninde canlanan görüntüdür. **Arketip** ise birçok kültürde ve eserde tekrar eden ilk örnektir: kahraman, anne, yolculuk gibi.' },
        { t: 'h', text: 'Ne işe yarar?' },
        { t: 'ul', items: [
          'Dağınık görünen tekrarların arkasındaki bütünlüğü gösterir.',
          'Bir yazarın birçok eserini ya da bir dönemi **ortak imgeler** üzerinden karşılaştırmayı sağlar.',
          'Metinden kopmadan tarihsel ve ideolojik izleri de görür.'
        ] },
        { t: 'ek', text: '**Örnek:** Kafka\'da **kapı** imgesini izle. “Dönüşüm”de Gregor odasının kapısının ardında kalır; “Kanun Önünde”de adam bir ömür boyu açık kapıdan giremez. İmgeleri yan yana koyunca harita ortaya çıkar: dışarıda kalmak ve kabul edilmemek.' },
        { t: 'tip', text: 'Cevabında şunlar geçsin: **tema**, **tekrar eden konu ve imge**, **tematik harita**, **arketip eleştirisi + metin odaklı yöntemler**, **bir dönem ya da yazar**.' },
        { t: 'trap', text: '**Yakın okumayla karıştırma.** İkisi de tekrarlara bakar. Yakın okuma dış bilgiye gitmez ve bir eserin içinde kalır; tematik eleştiri bir yazarın ya da dönemin eserlerindeki imgeleri arar, tarihsel ve ideolojik izleri de göz ardı etmez.' },
        { t: 'soru', q: 'Tematik eleştiri neyi amaçlar? Tematik harita ne demektir?', blocks: [
          { t: 'p', text: 'Tematik eleştiri, eserdeki temaları, yani tekrar eden konu ve imgeleri izler ve eserin bütününe ait bir tematik harita çıkarmaya çalışır. Tematik harita, bu tekrarların ve aralarındaki bağların bütünüdür.' },
          { t: 'p', text: 'Arketip eleştirisini metin odaklı yöntemlerle birleştirir. Amacı bir dönemin ya da yazarın eserlerindeki imgeleri ortaya çıkarmaktır. Metne odaklanır ama tarihsel ve ideolojik izleri de göz ardı etmez.' }
        ] }
      ]
    },
    /* ---------------------------------------------------------------- */
    {
      id: 'barthes', no: 5, tag: 'Yöntem 5', title: 'Barthes\'in Mit çözümlemesi Yöntemi',
      blocks: [
        { t: 'not', blocks: [
          { t: 'p', text: 'Edebiyat dışındaki toplumsal dizgelerin de (reklam, söylen vb.) bir **“dil” gibi** incelenmesi gerektiğini savunur.' },
          { t: 'p', text: 'Barthes\'a göre mit, burjuva-kapitalist kültürün **sınıf farklarını doğal gösteren ikincil bir anlam sistemidir**. Amaç, bu doğal görünen mitlerin altındaki **ideolojik anlamı ortaya çıkarmaktır**.' },
          { t: 'p', text: 'Anlatı çözümlemesinde metin okuma birimlerine bölünür (**kesitleme**), metindeki kodlar saptanır (**döküm**) ve birimlerin ilişkileri düzenlenir.' }
        ] },
        { t: 'h', text: 'Nedir?' },
        { t: 'p', text: 'Barthes\'ta **mit**, eski bir tanrı hikâyesi değildir. Toplumun “zaten böyledir” diye kabul ettiği, sorgulamadığı anlamdır. Reklam, fotoğraf, moda birer **dizge**dir, yani belli kuralları olan bir işaret düzenidir. Hepsi bir şey söylediği için hepsi bir dil gibi okunabilir.' },
        { t: 'h', text: '“İkincil anlam sistemi” ne demek?' },
        { t: 'p', text: 'Bir görüntünün önce düz anlamı vardır. Mit, bunun **üstüne ikinci bir anlam** ekler ve bu ikinci anlamı doğalmış gibi gösterir.' },
        { t: 'table', head: ['Düzey', 'Kahvaltı reklamı örneği (notta yok)'], rows: [
          ['**Birinci anlam:** gördüğün', 'Geniş, aydınlık bir mutfakta gülümseyen bir aile kahvaltı ediyor.'],
          ['**İkincil anlam:** mit', '“Mutlu aile böyle olur.” Oysa o mutfak ve o sofra belli bir gelir ister. Sınıf farkı görünmez olur, doğal sanılır.']
        ] },
        { t: 'h', text: 'Ne işe yarar?' },
        { t: 'ul', items: [
          'Edebiyat dışındaki şeyleri (reklam, söylen vb.) de çözümlemeyi sağlar.',
          '“Doğal” görünenin aslında bir **ideoloji** taşıdığını gösterir.',
          'Bir anlatıyı parçalarına ayırıp anlamın nasıl kurulduğunu adım adım açıklar.'
        ] },
        { t: 'h', text: 'Anlatı çözümlemesinin üç adımı' },
        { t: 'table', head: ['Adım', 'Yani ne yaparsın?'], rows: [
          ['**1.** Kesitleme', 'Metni okuma birimlerine bölersin: bir cümle, birkaç kelime ya da kısa bir parça.'],
          ['**2.** Döküm', 'Her birimdeki kodları, yani anlam taşıyan işaretleri saptayıp listelersin.'],
          ['**3.** İlişkileri düzenleme', 'Birimlerin birbirine nasıl bağlandığını gösterirsin; anlam bu bağlardan çıkar.']
        ] },
        { t: 'ek', text: 'Notundaki **söylen**, “mit” kelimesinin Türkçe karşılığıdır. Barthes\'ın bu konudaki kitabı da Türkçede “Çağdaş Söylenler” adıyla bilinir.' },
        { t: 'tip', text: 'Mit tanımı sorulursa üç parçayı birlikte yaz: **burjuva-kapitalist kültür** + **sınıf farklarını doğal gösterme** + **ikincil anlam sistemi**. Adımların sırası: **kesitleme → döküm → düzenleme**.' },
        { t: 'trap', text: '**İdeolojik eleştiriyle karıştırma.** İkisi de gizli ideolojiyi arar. İdeolojik eleştiride anahtar **ideograf ve Foss**, burada **mit, ikincil anlam ve doğal gösterme**dir. Barthes ayrıca edebiyat dışındaki dizgeleri de inceler.' },
        { t: 'soru', q: 'Barthes\'a göre mit nedir? Mit çözümlemesinin amacını ve anlatı çözümlemesinin adımlarını yazınız.', blocks: [
          { t: 'p', text: 'Barthes\'a göre mit, burjuva-kapitalist kültürün sınıf farklarını doğal gösteren ikincil bir anlam sistemidir. Barthes, reklam ve söylen gibi edebiyat dışındaki toplumsal dizgelerin de bir dil gibi incelenmesi gerektiğini savunur. Amaç, doğal görünen mitlerin altındaki ideolojik anlamı ortaya çıkarmaktır.' },
          { t: 'p', text: 'Anlatı çözümlemesinde metin önce okuma birimlerine bölünür (kesitleme), sonra metindeki kodlar saptanır (döküm) ve son olarak birimlerin ilişkileri düzenlenir.' }
        ] }
      ]
    },
    /* ---------------------------------------------------------------- */
    {
      id: 'retorik', no: 6, tag: 'Yöntem 6', title: 'Retorik eleştiri',
      blocks: [
        { t: 'not', blocks: [
          { t: 'p', text: '**Tek bir yöntem ya da okul değildir.** Retorikten (ikna sanatından) yararlanan yöntemlerin genel adıdır. Özel anlamda retorik eleştiri, 20. yy Amerikan akademisinde geliştirilen bir eleştirel yaklaşımdır.' },
          { t: 'p', text: 'Konuşmacının / yazarın karşısındakini ikna etmek için kullandığı stratejileri edebi esere uygular. Üç unsuru esas alır: **yazar, metin ve okur**.' },
          { t: 'p', text: 'Amaçları üç türlüdür:' },
          { t: 'ul', items: ['**Akademik** = retoriğin doğasını anlamak', '**Etik** = metindeki örtük değerleri ve manipülasyonları ortaya çıkarmak', '**Politik** = örtük güç ilişkilerini ve bastıran söylemleri açığa çıkarmak'] }
        ] },
        { t: 'h', text: 'Nedir?' },
        { t: 'p', text: '**Retorik** ikna etme sanatıdır. Retorik eleştiri, bir metnin okuru neye ve nasıl ikna etmeye çalıştığına bakar. Bu ad iki anlamda kullanılır:' },
        { t: 'table', head: ['Anlam', 'Açıklama'], rows: [
          ['**Genel anlam**', 'Şemsiye bir ad: retorikten yararlanan bütün yöntemler. İdeolojik eleştiri de bunlardan biridir.'],
          ['**Özel anlam**', '20. yy Amerikan akademisinde geliştirilen eleştirel yaklaşım.']
        ] },
        { t: 'h', text: 'Ne işe yarar?' },
        { t: 'ul', items: [
          'Metnin okuru hangi yollarla etkilediğini gösterir.',
          'Gizli değerleri ve yönlendirmeleri (manipülasyonu) fark ettirir.',
          'Metinde kimin güçlü, kimin susturulmuş olduğunu ortaya çıkarır.'
        ] },
        { t: 'h', text: 'Üç unsur' },
        { t: 'table', head: ['Unsur', 'Neye bakılır?'], rows: [
          ['**Yazar**', 'Kim konuşuyor, okurun güvenini nasıl kazanıyor?'],
          ['**Metin**', 'Hangi kelimeleri, örnekleri ve düzeni kullanıyor?'],
          ['**Okur**', 'Kime sesleniyor, onda nasıl bir etki bırakmak istiyor?']
        ] },
        { t: 'h', text: 'Üç amaç' },
        { t: 'table', head: ['Amaç', 'Notundaki tanım', 'Sorduğu soru'], rows: [
          ['**Akademik**', 'Retoriğin doğasını anlamak', 'İkna nasıl işliyor?'],
          ['**Etik**', 'Örtük değerleri ve manipülasyonları ortaya çıkarmak', 'Metin beni gizlice yönlendiriyor mu?'],
          ['**Politik**', 'Örtük güç ilişkilerini ve bastıran söylemleri açığa çıkarmak', 'Kimin gücü korunuyor, kim susturuluyor?']
        ] },
        { t: 'ek', text: '**Örnek:** “Dönüşüm”de müdür, kapının önünde Gregor\'u odasından çıkmaya zorlar. Ailesinin ve patronun adına konuşur (**konuşan:** otorite), onu suçlar ve işinin güvende olmadığını söyler (**metin:** tehdit), Gregor da korkup kapıyı açmaya uğraşır (**dinleyen:** etki).' },
        { t: 'tip', text: 'Üçlüleri karıştırma: **unsurlar** yazar, metin, okur; **amaçlar** akademik, etik, politik. “Retorik nedir?” sorusunun kısa cevabı **ikna sanatı**dır.' },
        { t: 'trap', text: '“Retorik eleştiri tek bir okuldur” cümlesi **yanlıştır**. Genel ad olduğu için ideolojik eleştiri gibi yöntemler onun altında yer alır.' },
        { t: 'soru', q: 'Retorik eleştiri nedir? Esas aldığı unsurları ve üç amacını açıklayınız.', blocks: [
          { t: 'p', text: 'Retorik eleştiri tek bir yöntem ya da okul değildir; retorikten, yani ikna sanatından yararlanan yöntemlerin genel adıdır. Özel anlamda ise 20. yüzyıl Amerikan akademisinde geliştirilen bir eleştirel yaklaşımdır. Konuşmacının ya da yazarın karşısındakini ikna etmek için kullandığı stratejileri edebi esere uygular ve yazar, metin ve okur olmak üzere üç unsuru esas alır.' },
          { t: 'p', text: 'Akademik amacı retoriğin doğasını anlamak, etik amacı metindeki örtük değerleri ve manipülasyonları ortaya çıkarmak, politik amacı ise örtük güç ilişkilerini ve bastıran söylemleri açığa çıkarmaktır.' }
        ] }
      ]
    },
    /* ---------------------------------------------------------------- */
    {
      id: 'karistirma', no: '⇄', title: 'Karıştırma: birbirine benzeyenler',
      blocks: [
        { t: 'p', text: 'Sınavda en kolay karışan yöntemler bunlar. Farkları notundaki tanımlardan çıkar:' },
        { t: 'table', head: ['Benzeyenler', 'Ortak yanı', 'Farkı'], rows: [
          ['İdeolojik eleştiri ↔ Barthes', 'Gizli ideolojiyi ararlar', 'Birincisi eserde **ideograf** arar (Foss). Barthes **mit**e bakar ve edebiyat dışı dizgeleri de inceler.'],
          ['İdeolojik eleştiri ↔ Retorik eleştiri', 'Örtük olanı açığa çıkarırlar', 'Retorik eleştiri **genel ad**dır, ideolojik eleştiri onun **bir yöntemi**dir.'],
          ['Yakın okuma ↔ Tematik eleştiri', 'Metne odaklanır, tekrarları izlerler', 'Yakın okuma **dış bilgiye gitmez**. Tematik eleştiri tarihsel ve ideolojik izleri **göz ardı etmez**.'],
          ['Yakın okuma ↔ Yapı söküm', 'Metnin ayrıntılarına bakarlar', 'Yakın okuma parçanın **bütüne ne kattığını** sorar. Yapı söküm **tutarsızlığı** arar ve zıt çiftleri tersine çevirir.']
        ] },
        { t: 'h', text: 'Soruda bunu görürsen' },
        { t: 'table', head: ['Kelime', 'Cevap'], rows: [
          ['ideograf, Foss, “ideolojik izler”', 'İdeolojik eleştiri'],
          ['Rosenau, dikotomi, boşluk ve tutarsızlık, post yapısalcılık', 'Yapı sökümcü çözümleme'],
          ['“Bu kelime neden burada?”, dış bilgiye gitmemek', 'Yakın okuma'],
          ['tematik harita, arketip, tekrar eden imge', 'Tematik eleştiri'],
          ['mit, ikincil anlam sistemi, kesitleme, döküm, reklam', 'Barthes\'in Mit çözümlemesi Yöntemi'],
          ['ikna sanatı, yazar–metin–okur, akademik / etik / politik', 'Retorik eleştiri']
        ] }
      ]
    }
  ]
}
];
