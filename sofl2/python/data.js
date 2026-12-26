// build/make_py.py tarafından üretildi. Elle düzenleme: build/py_content.py
window.PY = {
 "note": "Finalin soru dağılımı elimizde yok; puanlar bu site için varsayım. Konu çalışmaları 7 test, 7 boşluk ve 3 kod yazma (100 puan); final provaları 5 test, 6 boşluk, 4 kod yazma ve 1 akış diyagramı (100 puan).",
 "points": {
  "mc": 5,
  "fill": 5,
  "code": 10,
  "flow": 10
 },
 "exams": [
  {
   "id": "while",
   "title": "While döngüsü",
   "desc": "Sayaç, break / continue, while–else, belirli ve belirsiz döngü; hocanın Lab soruları; while'lı fonksiyonlar.",
   "q": [
    {
     "t": "mc",
     "q": "Kodun çıktısı nedir?",
     "code": "i = 1\nwhile i < 10:\n    i = i * 3\nprint(i)",
     "opts": [
      "9",
      "27",
      "10",
      "81"
     ],
     "a": 1,
     "exp": "1 → 3 → 9 → 27. i = 9 iken 9 < 10 hâlâ True, bir tur daha döner ve 27 olur. Koşul tur başında kontrol edilir."
    },
    {
     "t": "mc",
     "q": "`continue` komutu döngüde ne yapar?",
     "opts": [
      "Döngüyü tamamen bitirir",
      "Programı kapatır",
      "Sayacı sıfırlar",
      "O turun kalanını atlar, döngünün başına döner"
     ],
     "a": 3,
     "exp": "`break` döngüyü bitirir; `continue` sadece o turun kalan satırlarını atlar ve bir sonraki tura geçer."
    },
    {
     "t": "mc",
     "q": "Kodun çıktısı nedir?",
     "code": "i = 0\ntoplam = 0\nwhile i < 6:\n    i += 1\n    if i % 2 == 0:\n        continue\n    toplam += i\nprint(toplam)",
     "opts": [
      "9",
      "12",
      "21",
      "6"
     ],
     "a": 0,
     "exp": "Çift sayılarda `continue` çalışır ve toplama satırı atlanır. Geriye 1 + 3 + 5 = 9 kalır."
    },
    {
     "t": "mc",
     "q": "Kodun çıktısı nedir?",
     "code": "i = 0\nwhile i < 3:\n    print(i, end=\" \")\n    i += 1\nelse:\n    print(\"son\")",
     "opts": [
      "0 1 2",
      "0 1 2 3 son",
      "0 1 2 son",
      "son"
     ],
     "a": 2,
     "exp": "Döngü `break` ile değil, koşul yanlış olduğu için bitti; bu durumda `else` bloğu çalışır."
    },
    {
     "t": "mc",
     "q": "Kaç kez döneceği kullanıcının girdiği değere bağlı olan, önceden bilinmeyen döngülere ne denir?",
     "opts": [
      "Belirli döngü",
      "Belirsiz döngü",
      "Sonsuz döngü",
      "İç içe döngü"
     ],
     "a": 1,
     "exp": "Tekrar sayısı baştan biliniyorsa belirli, kullanıcı girişine göre değişiyorsa belirsiz döngüdür (ör. \"negatif sayı girilene kadar\")."
    },
    {
     "t": "mc",
     "q": "Kodun çıktısı nedir?",
     "code": "def say(n):\n    adet = 0\n    while n > 0:\n        n = n // 10\n        adet += 1\n    return adet\n\nprint(say(4725))",
     "opts": [
      "5",
      "18",
      "4",
      "472"
     ],
     "a": 2,
     "exp": "Her turda son basamak atılır: 4725 → 472 → 47 → 4 → 0. Döngü 4 kez döner; fonksiyon basamak sayısını döndürür."
    },
    {
     "t": "mc",
     "q": "Kodun çıktısı nedir?",
     "code": "i = 1\nwhile i <= 5:\n    if i == 3:\n        break\n    print(i, end=\" \")\n    i += 1\nelse:\n    print(\"bitti\")",
     "opts": [
      "1 2",
      "1 2 bitti",
      "1 2 3",
      "1 2 3 4 5 bitti"
     ],
     "a": 0,
     "exp": "i = 3 olunca yazdırmadan çıkılır. Döngü `break` ile bittiği için `else` bloğu çalışmaz."
    },
    {
     "t": "fill",
     "q": "Kod 1'den 5'e kadar (5 dahil) sayıların toplamını yazsın. Boşluğa hangi operatör gelmeli?",
     "code": "sayac = 1\ntoplam = 0\nwhile sayac ____ 5:\n    toplam += sayac\n    sayac += 1\nprint(toplam)",
     "ans": [
      "<="
     ],
     "out": "15",
     "exp": "5 de toplanacağı için `<=`. `<` yazılırsa 5 atlanır, sonuç 10 çıkar."
    },
    {
     "t": "fill",
     "q": "Negatif sayı girilince döngü bitsin ve toplam yazılsın. Boşluğa ne gelmeli?",
     "code": "toplam = 0\nwhile True:\n    giris = int(input())\n    if giris < 0:\n        ____\n    toplam += giris\nprint(\"Toplam =\", toplam)",
     "ans": [
      "break"
     ],
     "inp": [
      "4",
      "6",
      "-1"
     ],
     "out": "Toplam = 10",
     "exp": "`while True` kendiliğinden bitmez; çıkış ancak `break` ile olur. -1 toplama satırına ulaşmadan döngüden çıkılır."
    },
    {
     "t": "fill",
     "q": "999 girilene kadar sayılar toplansın, negatif sayılar işleme alınmasın. Boşluğa ne gelmeli?",
     "code": "toplam = 0\nwhile True:\n    deger = int(input())\n    if deger == 999:\n        break\n    if deger < 0:\n        ____\n    toplam += deger\nprint(toplam)",
     "ans": [
      "continue"
     ],
     "inp": [
      "5",
      "-3",
      "7",
      "999"
     ],
     "out": "12",
     "exp": "Negatif sayıda döngü bitmesin, sadece o sayı atlansın istiyoruz: `continue`. 5 + 7 = 12."
    },
    {
     "t": "fill",
     "q": "Kod 5'in faktöriyelini (120) hesaplasın. Boşluğa hangi sayı gelmeli?",
     "code": "sayi = 5\nsonuc = ____\ni = 1\nwhile i <= sayi:\n    sonuc *= i\n    i += 1\nprint(sonuc)",
     "ans": [
      "1"
     ],
     "out": "120",
     "exp": "Çarpımda başlangıç 1'dir. 0 olsaydı sonuç hep 0 çıkardı."
    },
    {
     "t": "fill",
     "q": "Kod 5'ten 1'e geri saysın. Boşluğa hangi operatör gelmeli?",
     "code": "n = 5\nwhile n > 0:\n    print(n, end=\" \")\n    n ____ 1",
     "ans": [
      "-="
     ],
     "out": "5 4 3 2 1",
     "exp": "`n -= 1`, `n = n - 1` demektir. `+=` yazılırsa n hep büyür ve döngü sonsuza gider."
    },
    {
     "t": "fill",
     "q": "Fonksiyon hesapladığı faktöriyeli geri döndürsün. Boşluğa ne gelmeli?",
     "code": "def faktoriyel(sayi):\n    sonuc = 1\n    sayac = 1\n    while sayac <= sayi:\n        sonuc *= sayac\n        sayac += 1\n    ____ sonuc\n\nprint(faktoriyel(4))",
     "ans": [
      "return"
     ],
     "out": "24",
     "exp": "`return` değeri fonksiyonun dışına verir. while'ın içine yazılırsa fonksiyon ilk turda biter; hizasına dikkat et."
    },
    {
     "t": "fill",
     "q": "7 girilene kadar yeni tahmin istensin, sonunda deneme sayısı yazılsın. Boşluğa hangi operatör gelmeli?",
     "code": "tahmin = int(input())\ndeneme = 1\nwhile tahmin ____ 7:\n    tahmin = int(input())\n    deneme += 1\nprint(deneme)",
     "ans": [
      "!="
     ],
     "inp": [
      "3",
      "9",
      "7"
     ],
     "out": "3",
     "exp": "Tahmin 7'ye eşit **olmadığı** sürece dönmeli: `!=`. `<` yazılsaydı 9 girilince döngü biterdi."
    },
    {
     "t": "code",
     "q": "Önce kaç sayı girileceğini al, sonra while döngüsüyle o kadar sayı al ve toplamlarını yazdır (hocanın Lab-1'i).",
     "sol": "adet = int(input())\nsayac = 0\ntoplam = 0\nwhile sayac < adet:\n    toplam += int(input())\n    sayac += 1\nprint(toplam)",
     "tests": [
      {
       "inp": [
        "3",
        "10",
        "20",
        "5"
       ],
       "out": "35"
      },
      {
       "inp": [
        "2",
        "-4",
        "4"
       ],
       "out": "0"
      }
     ],
     "exp": "Sayaç 0'dan başlarsa koşul `sayac < adet`, 1'den başlarsa `sayac <= adet` olmalı."
    },
    {
     "t": "code",
     "q": "Kullanıcıdan 0 girilene kadar sayı al. Girilen sayılardan kaç tanesinin çift olduğunu yazdır (0 sayılmaz).",
     "sol": "adet = 0\nsayi = int(input())\nwhile sayi != 0:\n    if sayi % 2 == 0:\n        adet += 1\n    sayi = int(input())\nprint(adet)",
     "tests": [
      {
       "inp": [
        "4",
        "7",
        "10",
        "0"
       ],
       "out": "2"
      },
      {
       "inp": [
        "3",
        "0"
       ],
       "out": "0"
      }
     ],
     "exp": "Toplam değil adet isteniyor: `adet += 1`. Yeni sayı, döngünün sonunda ve if'in dışında alınmalı."
    },
    {
     "t": "code",
     "q": "`topla(n)` adında bir fonksiyon yaz: 1'den n'e kadar (dahil) sayıların toplamını **while** ile bulup döndürsün. Kullanıcıdan bir sayı al, fonksiyonun sonucunu yazdır.",
     "sol": "def topla(n):\n    i = 1\n    toplam = 0\n    while i <= n:\n        toplam += i\n        i += 1\n    return toplam\n\nprint(topla(int(input())))",
     "tests": [
      {
       "inp": [
        "5"
       ],
       "out": "15"
      },
      {
       "inp": [
        "1"
       ],
       "out": "1"
      },
      {
       "inp": [
        "10"
       ],
       "out": "55"
      }
     ],
     "exp": "Fonksiyonda yalnız hesap olsun; `input()` ve `print()` dışarıda kalsın. `return` while'ın dışında olmalı."
    }
   ]
  },
  {
   "id": "liste",
   "title": "Listeler",
   "desc": "İndeks, dilimleme, append / insert / extend, remove / pop / del, sort / reverse, copy; fonksiyona liste göndermek.",
   "q": [
    {
     "t": "mc",
     "q": "Kodun çıktısı nedir?",
     "code": "liste = [2, 7, 45, 3, 7, 2, 45, 7]\nprint(liste.count(7), liste.index(45))",
     "opts": [
      "3 3",
      "2 2",
      "3 6",
      "3 2"
     ],
     "a": 3,
     "exp": "`count(7)` 7'nin kaç kez geçtiğini (3), `index(45)` 45'in ilk bulunduğu sıra numarasını verir. Sıra 0'dan başladığı için 2."
    },
    {
     "t": "mc",
     "q": "Kodun çıktısı nedir?",
     "code": "rakamlar = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]\nprint(rakamlar[1:11:3])",
     "opts": [
      "[1, 4, 7, 10]",
      "[1, 3, 5, 7, 9]",
      "[1, 4, 7]",
      "[1, 4, 7, 10, 11]"
     ],
     "a": 0,
     "exp": "`[başlangıç:bitiş:adım]`: 1'den başla, 3'er atla, 11'e gelmeden dur. Bitiş dahil değildir."
    },
    {
     "t": "mc",
     "q": "Kodun çıktısı nedir?",
     "code": "a = [1, 2, 3]\nb = a\nb[0] = 9\nprint(a)",
     "opts": [
      "[1, 2, 3]",
      "[9, 2, 3]",
      "[9]",
      "[1, 2, 3, 9]"
     ],
     "a": 1,
     "exp": "`b = a` kopya oluşturmaz; iki isim aynı listeyi gösterir. Bağımsız kopya için `a.copy()` ya da `list(a)`."
    },
    {
     "t": "mc",
     "q": "Kodun çıktısı nedir?",
     "code": "x = [\"HTML\", \"CSS\", \"SQL\"]\nx[-1] = [\"MySQL\", \"PostgreSQL\"]\nprint(len(x))",
     "opts": [
      "4",
      "5",
      "3",
      "2"
     ],
     "a": 2,
     "exp": "Son elemanın yerine bir liste kondu; içteki liste tek eleman sayılır. İçindekine erişmek için `x[-1][1]`."
    },
    {
     "t": "mc",
     "q": "Sıra numarasını bilmediğin ama **değerini** bildiğin bir veriyi listeden silmek için hangisi kullanılır?",
     "opts": [
      "pop()",
      "remove()",
      "clear()",
      "insert()"
     ],
     "a": 1,
     "exp": "`remove(\"PHP\")` değere göre siler (birden çok varsa ilkini). `pop(2)` ve `del liste[2]` sıra numarasına göre siler, `clear()` hepsini boşaltır."
    },
    {
     "t": "mc",
     "q": "Kodun çıktısı nedir?",
     "code": "def ekle(liste):\n    liste.append(4)\n\nsayilar = [1, 2, 3]\nekle(sayilar)\nprint(sayilar)",
     "opts": [
      "[1, 2, 3]",
      "[4]",
      "None",
      "[1, 2, 3, 4]"
     ],
     "a": 3,
     "exp": "Liste fonksiyona kopyalanmadan gider. İçeride yapılan `append()` dışarıdaki listeyi de değiştirir."
    },
    {
     "t": "mc",
     "q": "Kodun çıktısı nedir?",
     "code": "sayilar = [5, 3, 8, 1]\nsayilar.pop(1)\nsayilar.insert(0, 9)\nprint(sayilar)",
     "opts": [
      "[9, 5, 8, 1]",
      "[9, 5, 3, 8]",
      "[9, 3, 8, 1]",
      "[5, 8, 1, 9]"
     ],
     "a": 0,
     "exp": "`pop(1)` 1 **değerini** değil, 1. sıradaki 3'ü siler. Sonra 9 en başa (sıra 0) eklenir."
    },
    {
     "t": "fill",
     "q": "Listenin **sonuna** 40 eklensin. Boşluğa hangi metot gelmeli?",
     "code": "sayilar = [10, 20, 30]\nsayilar.____(40)\nprint(sayilar)",
     "ans": [
      "append"
     ],
     "out": "[10, 20, 30, 40]",
     "exp": "`append()` tek bir veriyi sona ekler. Belirli bir konum için `insert(sıra, veri)`."
    },
    {
     "t": "fill",
     "q": "\"CSS\", HTML ile PHP'nin arasına eklensin. Boşluğa hangi sayı gelmeli?",
     "code": "diller = [\"HTML\", \"PHP\", \"SQL\"]\ndiller.insert(____, \"CSS\")\nprint(diller)",
     "ans": [
      "1",
      "-2"
     ],
     "out": "['HTML', 'CSS', 'PHP', 'SQL']",
     "exp": "`insert()` önce sıra numarasını alır. CSS'in yeni sırası 1 olacak; sonrakiler bir kayar."
    },
    {
     "t": "fill",
     "q": "Listenin **son** elemanı yazdırılsın. Boşluğa ne gelmeli?",
     "code": "sayilar = [5, 8, 12]\nprint(sayilar[____])",
     "ans": [
      "-1",
      "2",
      "len(sayilar)-1"
     ],
     "out": "12",
     "exp": "Negatif indeks sondan sayar: -1 son eleman. `len(sayilar)-1` de aynı yeri gösterir."
    },
    {
     "t": "fill",
     "q": "Liste büyükten küçüğe sıralansın. Boşluğa hangi metot gelmeli?",
     "code": "sayilar = [4, 9, 1, 7]\nsayilar.sort()\nsayilar.____()\nprint(sayilar)",
     "ans": [
      "reverse"
     ],
     "out": "[9, 7, 4, 1]",
     "exp": "`sort()` küçükten büyüğe sıralar, `reverse()` o anki sırayı ters çevirir. `reverse()` tek başına sıralama yapmaz."
    },
    {
     "t": "fill",
     "q": "`b` bağımsız bir kopya olsun, `a` değişmesin. Boşluğa hangi metot gelmeli?",
     "code": "a = [1, 2, 3]\nb = a.____()\nb.append(4)\nprint(a, b)",
     "ans": [
      "copy"
     ],
     "out": "[1, 2, 3] [1, 2, 3, 4]",
     "exp": "`copy()` yeni bir liste oluşturur; b'ye eklenen 4, a'yı etkilemez."
    },
    {
     "t": "fill",
     "q": "Listedeki bütün meyveler fonksiyonla yazdırılsın. Boşluğa hangi değişken gelmeli?",
     "code": "def meyveler(food):\n    for x in food:\n        print(x)\n\nisimler = [\"elma\", \"muz\", \"kiraz\"]\nmeyveler(____)",
     "ans": [
      "isimler"
     ],
     "out": "elma\nmuz\nkiraz",
     "exp": "Çağırırken listenin dışarıdaki adı yazılır. `food` yalnız fonksiyonun içinde geçerlidir."
    },
    {
     "t": "fill",
     "q": "Ece'nin notu (85) yazdırılsın. Boşluğa hangi sayı gelmeli?",
     "code": "notlar = [[\"Ali\", 70], [\"Ece\", 85]]\nprint(notlar[1][____])",
     "ans": [
      "1",
      "-1"
     ],
     "out": "85",
     "exp": "`notlar[1]` içteki listeyi verir: ['Ece', 85]. İkinci köşeli parantez onun içinden seçer."
    },
    {
     "t": "code",
     "q": "Kullanıcıdan 5 sayı al, bir listeye ekle ve listeyi küçükten büyüğe sıralı yazdır.",
     "sol": "liste = []\nfor i in range(5):\n    liste.append(int(input()))\nliste.sort()\nprint(liste)",
     "tests": [
      {
       "inp": [
        "3",
        "1",
        "2",
        "5",
        "4"
       ],
       "out": "[1, 2, 3, 4, 5]"
      },
      {
       "inp": [
        "10",
        "9",
        "10",
        "-1",
        "0"
       ],
       "out": "[-1, 0, 9, 10, 10]"
      }
     ],
     "exp": "Boş liste döngüden önce oluşturulur. `int()` unutulursa metinler alfabetik sıralanır: \"10\", \"9\"dan önce gelir."
    },
    {
     "t": "code",
     "q": "`liste = [4, 8, 15, 16, 23, 42]` olsun. Kullanıcıdan bir sayı al; listede varsa sıra numarasını, yoksa `Yok` yazdır.",
     "sol": "liste = [4, 8, 15, 16, 23, 42]\nsayi = int(input())\nif sayi in liste:\n    print(liste.index(sayi))\nelse:\n    print(\"Yok\")",
     "tests": [
      {
       "inp": [
        "15"
       ],
       "out": "2"
      },
      {
       "inp": [
        "4"
       ],
       "out": "0"
      },
      {
       "inp": [
        "7"
       ],
       "out": "Yok"
      }
     ],
     "exp": "Önce `in` ile kontrol et: listede olmayan bir değerde `index()` ValueError verir."
    },
    {
     "t": "code",
     "q": "`en_buyuk(liste)` adında bir fonksiyon yaz: listedeki en büyük sayıyı `max()` kullanmadan bulup döndürsün. Kullanıcıdan 4 sayı alıp listeye ekle, fonksiyonun sonucunu yazdır.",
     "sol": "def en_buyuk(liste):\n    b = liste[0]\n    for x in liste:\n        if x > b:\n            b = x\n    return b\n\nsayilar = []\nfor i in range(4):\n    sayilar.append(int(input()))\nprint(en_buyuk(sayilar))",
     "tests": [
      {
       "inp": [
        "3",
        "9",
        "2",
        "7"
       ],
       "out": "9"
      },
      {
       "inp": [
        "-5",
        "-2",
        "-8",
        "-3"
       ],
       "out": "-2"
      }
     ],
     "exp": "Başlangıç değeri 0 değil, listenin ilk elemanı olmalı; yoksa hepsi negatifken sonuç 0 çıkar."
    }
   ]
  },
  {
   "id": "demet",
   "title": "Demetler (tuple)",
   "desc": "Değiştirilemezlik, tek elemanlı demet, dilimleme, listeye çevirip düzenleme, birleştirme; değişken sayıda parametre (*).",
   "q": [
    {
     "t": "mc",
     "q": "Kodun çıktısı nedir?",
     "code": "x = (\"elma\")\nprint(type(x))",
     "opts": [
      "<class 'str'>",
      "<class 'tuple'>",
      "<class 'list'>",
      "<class 'set'>"
     ],
     "a": 0,
     "exp": "Tek elemanlı demette virgül şart: `(\"elma\",)`. Virgül yoksa parantezin etkisi olmaz ve tip str kalır."
    },
    {
     "t": "mc",
     "q": "Demetler için hangisi **yanlıştır**?",
     "opts": [
      "İndekslenebilir",
      "Aynı eleman birden fazla olabilir",
      "Elemanları sonradan değiştirilebilir",
      "Listelere göre daha hızlıdır"
     ],
     "a": 2,
     "exp": "Demet değiştirilemez. Sıralı ve indekslidir, tekrara izin verir ve üzerinde işlem yapmak listeden hızlıdır."
    },
    {
     "t": "mc",
     "q": "Kodun çıktısı nedir?",
     "code": "demet = (\"a\", \"b\", \"c\", \"d\", \"e\", \"f\", \"g\")\nprint(demet[-3:-1])",
     "opts": [
      "('e', 'f', 'g')",
      "('e', 'f')",
      "('f', 'g')",
      "('d', 'e')"
     ],
     "a": 1,
     "exp": "`[-x:-y]` ifadesinde -x dahil, -y dahil değil. -3 → e, -2 → f, -1 (g) alınmaz."
    },
    {
     "t": "mc",
     "q": "Kodun çıktısı nedir?",
     "code": "demet = (5, 3, 5, 8, 5)\nprint(demet.count(5), demet.index(8), len(demet))",
     "opts": [
      "3 4 5",
      "2 3 5",
      "3 3 4",
      "3 3 5"
     ],
     "a": 3,
     "exp": "5 üç kez geçiyor; 8'in indeksi 3 (0'dan sayılır); toplam 5 eleman var."
    },
    {
     "t": "mc",
     "q": "Bu kod çalıştırılınca ne olur?",
     "code": "demet = (\"kivi\", \"muz\")\ndemet[0] = \"elma\"\nprint(demet)",
     "err": "TypeError",
     "opts": [
      "('elma', 'muz') yazar",
      "('kivi', 'muz') yazar",
      "Hata verir (TypeError)",
      "('elma', 'kivi', 'muz') yazar"
     ],
     "a": 2,
     "exp": "Demetin elemanına yeni değer atanamaz. Değiştirmek için önce `list()` ile listeye çevirip sonra `tuple()` ile geri dönülür."
    },
    {
     "t": "mc",
     "q": "Kodun çıktısı nedir?",
     "code": "def goster(*ogrenciler):\n    print(type(ogrenciler))\n\ngoster(\"Yağmur\", \"Mert\", \"Gamze\")",
     "opts": [
      "<class 'str'>",
      "<class 'tuple'>",
      "<class 'list'>",
      "<class 'dict'>"
     ],
     "a": 1,
     "exp": "Tek yıldızlı parametre, gönderilen bütün değerleri bir **demette** toplar. İki yıldız (`**`) olsaydı sözlük olurdu."
    },
    {
     "t": "mc",
     "q": "Kodun çıktısı nedir?",
     "code": "demet = (1, 2, 3)\nliste = list(demet)\nliste.append(4)\nprint(demet, len(liste))",
     "opts": [
      "(1, 2, 3) 4",
      "(1, 2, 3, 4) 4",
      "(1, 2, 3) 3",
      "[1, 2, 3, 4] 4"
     ],
     "a": 0,
     "exp": "`list()` yeni bir liste oluşturur. 4 yalnız listeye eklenir, demet aynı kalır."
    },
    {
     "t": "fill",
     "q": "`demet` tek elemanlı bir tuple olsun. Boşluğa hangi işaret gelmeli?",
     "code": "demet = (\"elma\"____)\nprint(type(demet))",
     "ans": [
      ","
     ],
     "out": "<class 'tuple'>",
     "exp": "Tek elemanlı demette elemandan sonra virgül konur."
    },
    {
     "t": "fill",
     "q": "Demetin ikinci elemanı değiştirilecek. Boşluğa hangi fonksiyon gelmeli?",
     "code": "x = (\"kivi\", \"çilek\", \"muz\")\ny = ____(x)\ny[1] = \"avokado\"\nx = tuple(y)\nprint(x)",
     "ans": [
      "list"
     ],
     "out": "('kivi', 'avokado', 'muz')",
     "exp": "Demet → liste → değiştir → tekrar demet. Slayttaki dolaylı düzenleme yöntemi."
    },
    {
     "t": "fill",
     "q": "İki demet birleştirilsin. Boşluğa hangi operatör gelmeli?",
     "code": "demet1 = (\"A\", \"B\")\ndemet2 = (\"C\",)\ndemet3 = demet1 ____ demet2\nprint(demet3)",
     "ans": [
      "+"
     ],
     "out": "('A', 'B', 'C')",
     "exp": "`+` iki demeti uç uca ekleyip **yeni** bir demet oluşturur; eskileri değişmez."
    },
    {
     "t": "fill",
     "q": "Girilen isim demete eklensin. Boşluğa hangi operatör gelmeli?",
     "code": "demet = (\"Ali\", \"Ece\")\nisim = input()\ndemet ____ (isim,)\nprint(demet)",
     "ans": [
      "+="
     ],
     "inp": [
      "Can"
     ],
     "out": "('Ali', 'Ece', 'Can')",
     "exp": "Demette `append()` yok. `demet += (isim,)` eski demetle tek elemanlı yeni demeti birleştirir; virgülü unutma."
    },
    {
     "t": "fill",
     "q": "Demetin bütün elemanları alt alta yazılsın. Boşluğa ne gelmeli?",
     "code": "demet = (\"a\", \"b\", \"c\")\nfor x ____ demet:\n    print(x)",
     "ans": [
      "in"
     ],
     "out": "a\nb\nc",
     "exp": "`for x in demet:` her turda sıradaki elemanı x'e koyar. `in`, `if \"c\" in demet:` ile varlık kontrolünde de kullanılır."
    },
    {
     "t": "fill",
     "q": "Fonksiyon demetin ilk ve **son** elemanını döndürsün. Boşluğa ne gelmeli?",
     "code": "def ilk_son(demet):\n    return (demet[0], demet[____])\n\nprint(ilk_son((\"Ali\", \"Ece\", \"Can\")))",
     "ans": [
      "-1",
      "2",
      "len(demet)-1"
     ],
     "out": "('Ali', 'Can')",
     "exp": "-1 her uzunlukta son elemanı verir. 2 yalnızca üç elemanlı demette işe yarar."
    },
    {
     "t": "fill",
     "q": "İsimler önce listeye alınsın, sonra liste demete çevrilsin. Boşluğa hangi fonksiyon gelmeli?",
     "code": "liste = []\nfor i in range(3):\n    liste.append(input())\ndemet = ____(liste)\nprint(demet)",
     "ans": [
      "tuple"
     ],
     "inp": [
      "Ali",
      "Ece",
      "Can"
     ],
     "out": "('Ali', 'Ece', 'Can')",
     "exp": "`tuple(liste)` listeyi demete, `list(demet)` demeti listeye çevirir."
    },
    {
     "t": "code",
     "q": "Kullanıcıdan 3 isim al, bir demete ekle. Önce demeti, sonra eleman sayısını yazdır.",
     "sol": "demet = ()\nfor i in range(3):\n    isim = input()\n    demet += (isim,)\nprint(demet)\nprint(len(demet))",
     "tests": [
      {
       "inp": [
        "Ali",
        "Ece",
        "Can"
       ],
       "out": "('Ali', 'Ece', 'Can')\n3"
      },
      {
       "inp": [
        "x",
        "y",
        "z"
       ],
       "out": "('x', 'y', 'z')\n3"
      }
     ],
     "exp": "Alternatif: isimleri listeye `append` ile ekleyip sonunda `tuple(liste)` ile demete çevir."
    },
    {
     "t": "code",
     "q": "Kullanıcı `Exit` yazana kadar isim al ve demete ekle. Sonra ilk ve son elemandan oluşan yeni bir demet yazdır (hocanın Lab-2'sinden).",
     "sol": "demet = ()\nwhile True:\n    isim = input()\n    if isim == \"Exit\":\n        break\n    demet += (isim,)\nprint((demet[0], demet[-1]))",
     "tests": [
      {
       "inp": [
        "Ali",
        "Ece",
        "Can",
        "Exit"
       ],
       "out": "('Ali', 'Can')"
      },
      {
       "inp": [
        "Su",
        "Efe",
        "Exit"
       ],
       "out": "('Su', 'Efe')"
      }
     ],
     "exp": "`break`, eklemeden önce gelmeli; yoksa Exit de demete girer. İlk eleman `demet[0]`, son eleman `demet[-1]`."
    },
    {
     "t": "code",
     "q": "Kaç sayı gönderilirse gönderilsin hepsinin toplamını döndüren `topla(*sayilar)` fonksiyonunu yaz. Kullanıcıdan a ve b sayılarını al; önce `topla(a, b)`, sonra `topla(a, b, 10)` sonucunu yazdır.",
     "sol": "def topla(*sayilar):\n    toplam = 0\n    for s in sayilar:\n        toplam += s\n    return toplam\n\na = int(input())\nb = int(input())\nprint(topla(a, b))\nprint(topla(a, b, 10))",
     "tests": [
      {
       "inp": [
        "3",
        "4"
       ],
       "out": "7\n17"
      },
      {
       "inp": [
        "0",
        "-5"
       ],
       "out": "-5\n5"
      }
     ],
     "exp": "`sayilar` fonksiyonun içinde bir demettir, `for` ile gezilir. Yıldız yalnız tanımda yazılır."
    }
   ]
  },
  {
   "id": "kume",
   "title": "Kümeler (set)",
   "desc": "Tekrarsız veri, add / update, remove / discard, kesişim, fark, birleşim, alt küme; kümeyle çalışan fonksiyonlar.",
   "q": [
    {
     "t": "mc",
     "q": "Kodun çıktısı nedir?",
     "code": "kume = {1, 2, 2, 3, 3, 3}\nprint(len(kume))",
     "opts": [
      "6",
      "3",
      "2",
      "1"
     ],
     "a": 1,
     "exp": "Kümede her eleman bir kez bulunur; tekrarlar atılır: {1, 2, 3}."
    },
    {
     "t": "mc",
     "q": "Kodun çıktısı nedir?",
     "code": "x = {}\nprint(type(x))",
     "opts": [
      "<class 'set'>",
      "<class 'list'>",
      "<class 'tuple'>",
      "<class 'dict'>"
     ],
     "a": 3,
     "exp": "Boş süslü parantez **sözlük** oluşturur. Boş küme için `set()` yazılır."
    },
    {
     "t": "mc",
     "q": "Kodun çıktısı nedir?",
     "code": "a = {1, 2, 3}\nb = {3, 4}\nprint(a.intersection(b))",
     "opts": [
      "{3}",
      "{1, 2, 3, 4}",
      "{1, 2}",
      "{4}"
     ],
     "a": 0,
     "exp": "`intersection()` ortak elemanları verir. Birleşim `union()`, fark `difference()`."
    },
    {
     "t": "mc",
     "q": "Kümede **olmayan** bir elemanı silmeye çalışınca hata **vermeyen** metot hangisidir?",
     "opts": [
      "remove()",
      "del",
      "discard()",
      "add()"
     ],
     "a": 2,
     "exp": "İkisi de eleman siler; eleman yoksa `remove()` KeyError verir, `discard()` sessizce geçer."
    },
    {
     "t": "mc",
     "q": "Kodun çıktısı nedir?",
     "code": "a = {1, 2}\nprint(a.isdisjoint({3, 4}), a.issubset({1, 2, 3}))",
     "opts": [
      "True False",
      "True True",
      "False True",
      "False False"
     ],
     "a": 1,
     "exp": "`isdisjoint()` ortak eleman **yoksa** True verir. {1, 2}'nin bütün elemanları {1, 2, 3}'te olduğu için `issubset()` de True."
    },
    {
     "t": "mc",
     "q": "Kodun çıktısı nedir?",
     "code": "def farkli(liste):\n    return len(set(liste))\n\nprint(farkli([4, 4, 7, 9, 7]))",
     "opts": [
      "5",
      "2",
      "3",
      "{4, 7, 9}"
     ],
     "a": 2,
     "exp": "`set(liste)` tekrarları atar: {4, 7, 9}. Fonksiyon kümeyi değil, eleman sayısını döndürür."
    },
    {
     "t": "mc",
     "q": "Kodun çıktısı nedir?",
     "code": "a = {1, 2, 3}\nb = {3, 4}\na.update(b)\nprint(len(a), len(b))",
     "opts": [
      "5 2",
      "3 2",
      "4 4",
      "4 2"
     ],
     "a": 3,
     "exp": "`update()` a'yı değiştirir: {1, 2, 3, 4}. 3 zaten olduğu için yalnız 4 eklenir; b aynı kalır."
    },
    {
     "t": "fill",
     "q": "Kümeye tek bir eleman (4) eklensin. Boşluğa hangi metot gelmeli?",
     "code": "kume = {1, 2, 3}\nkume.____(4)\nprint(kume)",
     "ans": [
      "add"
     ],
     "out": "{1, 2, 3, 4}",
     "exp": "Kümede `append()` yoktur; tek eleman için `add()`, birden çok eleman için `update()`."
    },
    {
     "t": "fill",
     "q": "Listedeki bütün elemanlar kümeye eklensin. Boşluğa hangi metot gelmeli?",
     "code": "kume = {1, 2}\nliste = [2, 3, 4]\nkume.____(liste)\nprint(kume)",
     "ans": [
      "update"
     ],
     "out": "{1, 2, 3, 4}",
     "exp": "`update()` liste ya da demet alıp elemanlarını tek tek ekler. 2 zaten olduğu için tekrar eklenmez."
    },
    {
     "t": "fill",
     "q": "a'da olup b'de olmayan elemanlar bulunsun. Boşluğa hangi metot gelmeli?",
     "code": "a = {1, 4, 7}\nb = {1, 2, 3, 4}\nprint(a.____(b))",
     "ans": [
      "difference"
     ],
     "out": "{7}",
     "exp": "`a.difference(b)`: a'nın b'den farkı. Sıra önemlidir; `b.difference(a)` {2, 3} verir."
    },
    {
     "t": "fill",
     "q": "İki kümenin birleşimi **yeni** bir kümeye atansın. Boşluğa hangi metot gelmeli?",
     "code": "a = {1, 2}\nb = {2, 3}\nc = a.____(b)\nprint(c)",
     "ans": [
      "union"
     ],
     "out": "{1, 2, 3}",
     "exp": "`union()` yeni küme döndürür. `a.update(b)` ise a'nın kendisini değiştirir ve bir şey döndürmez."
    },
    {
     "t": "fill",
     "q": "Aranan isim kümede var mı? Boşluğa ne gelmeli?",
     "code": "isimler = {\"Ali\", \"Ece\", \"Can\"}\naranan = input()\nif aranan ____ isimler:\n    print(\"Var\")\nelse:\n    print(\"Yok\")",
     "ans": [
      "in"
     ],
     "inp": [
      "Ece"
     ],
     "out": "Var",
     "exp": "Kümede indeks olmadığı için `kume[0]` yazılamaz; varlık kontrolü `in` ile yapılır."
    },
    {
     "t": "fill",
     "q": "Fonksiyon iki kümenin **ortak** elemanlarını döndürsün. Boşluğa hangi metot gelmeli?",
     "code": "def ortaklar(a, b):\n    return a.____(b)\n\nprint(ortaklar({1, 2, 3}, {2, 3, 4}))",
     "ans": [
      "intersection"
     ],
     "out": "{2, 3}",
     "exp": "Kesişim `intersection()`. Fonksiyona küme de gönderilebilir; içeride küme olarak kalır."
    },
    {
     "t": "fill",
     "q": "a, b'nin bütün elemanlarını kapsıyor mu? Boşluğa hangi metot gelmeli?",
     "code": "a = {1, 2, 3, 4}\nb = {2, 3}\nprint(a.____(b))",
     "ans": [
      "issuperset"
     ],
     "out": "True",
     "exp": "`a.issuperset(b)`: a, b'yi kapsar mı? Aynı soruyu b'nin gözünden `b.issubset(a)` sorar."
    },
    {
     "t": "code",
     "q": "Kullanıcıdan 5 sayı al ve kaç **farklı** sayı girildiğini yazdır.",
     "sol": "kume = set()\nfor i in range(5):\n    kume.add(int(input()))\nprint(len(kume))",
     "tests": [
      {
       "inp": [
        "3",
        "3",
        "5",
        "7",
        "5"
       ],
       "out": "3"
      },
      {
       "inp": [
        "1",
        "2",
        "3",
        "4",
        "5"
       ],
       "out": "5"
      },
      {
       "inp": [
        "8",
        "8",
        "8",
        "8",
        "8"
       ],
       "out": "1"
      }
     ],
     "exp": "Küme tekrarları kendisi atar, `len()` farklı sayı adedini verir. Boş küme `set()`; `{}` yazarsan `add()` hata verir."
    },
    {
     "t": "code",
     "q": "Kullanıcıdan 3 isim alıp kümeye ekle, sonra aranacak ismi al. Varsa `Bulundu`, yoksa `Bulunamadı` yazdır (hocanın Lab-1'inden).",
     "sol": "isimler = set()\nfor i in range(3):\n    isimler.add(input())\naranan = input()\nif aranan in isimler:\n    print(\"Bulundu\")\nelse:\n    print(\"Bulunamadı\")",
     "tests": [
      {
       "inp": [
        "Ali",
        "Ece",
        "Can",
        "Ece"
       ],
       "out": "Bulundu"
      },
      {
       "inp": [
        "Ali",
        "Ece",
        "Can",
        "Su"
       ],
       "out": "Bulunamadı"
      }
     ],
     "exp": "Aranacak isim döngüden sonra, ayrı bir `input()` ile alınır."
    },
    {
     "t": "code",
     "q": "`ortak_sayisi(a, b)` adında bir fonksiyon yaz: iki kümede ortak kaç eleman olduğunu döndürsün. Kullanıcıdan birinci küme için 3, ikinci küme için 3 sayı al ve sonucu yazdır.",
     "sol": "def ortak_sayisi(a, b):\n    return len(a.intersection(b))\n\na = set()\nb = set()\nfor i in range(3):\n    a.add(int(input()))\nfor i in range(3):\n    b.add(int(input()))\nprint(ortak_sayisi(a, b))",
     "tests": [
      {
       "inp": [
        "1",
        "2",
        "3",
        "2",
        "3",
        "4"
       ],
       "out": "2"
      },
      {
       "inp": [
        "1",
        "2",
        "3",
        "7",
        "8",
        "9"
       ],
       "out": "0"
      }
     ],
     "exp": "Önce kesişim alınır, sonra `len()` ile sayılır. Ortak eleman yoksa boş kümenin uzunluğu 0'dır."
    }
   ]
  },
  {
   "id": "sozluk",
   "title": "Sözlükler (dictionary)",
   "desc": "Anahtar–değer, get, keys / values / items, pop, update, setdefault; kütüphaneler; isteğe bağlı parametre (**).",
   "q": [
    {
     "t": "mc",
     "q": "Kodun çıktısı nedir?",
     "code": "notlar = {\"Ali\": 70, \"Ece\": 85}\nnotlar[\"Ali\"] = 90\nprint(notlar)",
     "opts": [
      "{'Ali': 70, 'Ece': 85, 'Ali': 90}",
      "{'Ali': 70, 'Ece': 85}",
      "{'Ali': 90, 'Ece': 85}",
      "{'Ali': 160, 'Ece': 85}"
     ],
     "a": 2,
     "exp": "Anahtar zaten varsa değeri güncellenir, yoksa yeni öğe eklenir. Aynı anahtar iki kez bulunamaz."
    },
    {
     "t": "mc",
     "q": "Kodun çıktısı nedir?",
     "code": "sozluk = {\"Driver\": \"Sürücü\", \"Memory\": \"Hafıza\"}\nprint(sozluk.get(\"Mouse\", \"Bulunamadı\"))",
     "opts": [
      "Mouse",
      "Bulunamadı",
      "None",
      "Hafıza"
     ],
     "a": 1,
     "exp": "`get(anahtar, varsayılan)` anahtar yoksa ikinci değeri verir. `sozluk[\"Mouse\"]` yazılsaydı KeyError olurdu."
    },
    {
     "t": "mc",
     "q": "Kodun çıktısı nedir?",
     "code": "sayilar = {\"1\": \"bir\", \"2\": \"iki\"}\nsayilar.setdefault(\"8\", \"sekiz\")\nprint(len(sayilar))",
     "opts": [
      "3",
      "2",
      "8",
      "4"
     ],
     "a": 0,
     "exp": "`setdefault()` anahtar yoksa onu sözlüğe **ekler**; `get()` ise eklemez. Eleman sayısı 3 olur."
    },
    {
     "t": "mc",
     "q": "Sözlükteki **hem anahtarları hem değerleri** veren metot hangisidir?",
     "opts": [
      "keys()",
      "values()",
      "get()",
      "items()"
     ],
     "a": 3,
     "exp": "`keys()` yalnız anahtarları, `values()` yalnız değerleri, `items()` ikisini birlikte verir."
    },
    {
     "t": "mc",
     "q": "Vektör ve matris işlemleri için kullanılan, dizileri standart Python dizilerinden daha hızlı olan kütüphane hangisidir?",
     "opts": [
      "TensorFlow",
      "NumPy",
      "Turtle",
      "Random"
     ],
     "a": 1,
     "exp": "NumPy dizi ve matris işlemleri içindir. TensorFlow, Google'ın geliştirdiği makine öğrenimi kütüphanesidir."
    },
    {
     "t": "mc",
     "q": "Kodun çıktısı nedir?",
     "code": "def bilgi(**ogrenci):\n    print(\"Soyadı \" + ogrenci[\"soyad\"])\n\nbilgi(ad=\"John\", soyad=\"Smith\")",
     "opts": [
      "Soyadı John",
      "ad soyad",
      "Soyadı soyad",
      "Soyadı Smith"
     ],
     "a": 3,
     "exp": "İki yıldızlı parametre, gönderilenleri **sözlükte** toplar: {'ad': 'John', 'soyad': 'Smith'}. Değere anahtarla ulaşılır."
    },
    {
     "t": "mc",
     "q": "Kodun çıktısı nedir?",
     "code": "notlar = {\"Ali\": 70, \"Ece\": 85}\nprint(70 in notlar, \"Ece\" in notlar)",
     "opts": [
      "False True",
      "True True",
      "True False",
      "False False"
     ],
     "a": 0,
     "exp": "Sözlükte `in` **anahtarlara** bakar. 70 bir değer olduğu için False; değerlerde aramak için `70 in notlar.values()`."
    },
    {
     "t": "fill",
     "q": "Bütün notların toplamı bulunsun. Boşluğa hangi metot gelmeli?",
     "code": "notlar = {\"Ali\": 70, \"Ece\": 85, \"Can\": 45}\ntoplam = 0\nfor n in notlar.____():\n    toplam += n\nprint(toplam)",
     "ans": [
      "values"
     ],
     "out": "200",
     "exp": "Notlar değer kısmında: `values()`. `keys()` isimleri verirdi ve isim sayıyla toplanamazdı."
    },
    {
     "t": "fill",
     "q": "Her isim notuyla birlikte yazılsın. Boşluğa hangi metot gelmeli?",
     "code": "notlar = {\"Ali\": 70, \"Ece\": 85}\nfor ad, puan in notlar.____():\n    print(ad, puan)",
     "ans": [
      "items"
     ],
     "out": "Ali 70\nEce 85",
     "exp": "`items()` her turda (anahtar, değer) çifti verir; ikisi ayrı değişkenlere alınır."
    },
    {
     "t": "fill",
     "q": "Yalnızca \"Driver\" öğesi silinsin. Boşluğa hangi metot gelmeli?",
     "code": "sozluk = {\"Driver\": \"Sürücü\", \"Output\": \"Çıktı\"}\nsozluk.____(\"Driver\")\nprint(sozluk)",
     "ans": [
      "pop"
     ],
     "out": "{'Output': 'Çıktı'}",
     "exp": "`pop(anahtar)` tek öğe siler. `del sozluk[\"Driver\"]` da aynı işi yapar; `clear()` sözlüğün içini tamamen boşaltır."
    },
    {
     "t": "fill",
     "q": "Yeni notlar eskilerin üzerine yazılsın. Boşluğa hangi metot gelmeli?",
     "code": "notlar = {\"Ali\": 70, \"Ece\": 50}\nyeni = {\"Ece\": 60, \"Can\": 90}\nnotlar.____(yeni)\nprint(notlar)",
     "ans": [
      "update"
     ],
     "out": "{'Ali': 70, 'Ece': 60, 'Can': 90}",
     "exp": "`update()` ortak anahtarların değerini günceller, olmayanları ekler."
    },
    {
     "t": "fill",
     "q": "Girilen Türkçe kelime anahtar, İngilizcesi değer olsun. Boşluğa hangi değişken gelmeli?",
     "code": "sozluk = {}\ntr = input()\neng = input()\nsozluk[____] = eng\nprint(sozluk)",
     "ans": [
      "tr"
     ],
     "inp": [
      "masa",
      "table"
     ],
     "out": "{'masa': 'table'}",
     "exp": "`sozluk[anahtar] = değer`. Köşeli parantezin içine sıra numarası değil anahtar yazılır."
    },
    {
     "t": "fill",
     "q": "Fonksiyon `anahtar = değer` biçiminde istenen sayıda bilgi alabilsin. Boşluğa ne gelmeli?",
     "code": "def ogrenci_ekle(____bilgi):\n    print(bilgi[\"ad\"], bilgi[\"yas\"])\n\nogrenci_ekle(ad=\"Ece\", yas=20)",
     "ans": [
      "**"
     ],
     "out": "Ece 20",
     "exp": "`**` gönderilenleri sözlük yapar. Tek `*` demet yapar ve anahtarlı gönderimi kabul etmez."
    },
    {
     "t": "fill",
     "q": "Not varsa yazılsın, yoksa \"yok\" yazılsın; **sözlük hiç değişmesin**. Boşluğa hangi metot gelmeli?",
     "code": "notlar = {\"Ali\": 70}\nfor ad in [\"Ali\", \"Can\"]:\n    print(ad, notlar.____(ad, \"yok\"))\nprint(len(notlar))",
     "ans": [
      "get"
     ],
     "out": "Ali 70\nCan yok\n1",
     "exp": "`get()` yalnız okur. `setdefault()` Can'ı sözlüğe ekler (2), `pop()` Ali'yi siler (0)."
    },
    {
     "t": "code",
     "q": "Kullanıcıdan 2 kez Türkçe kelime ve İngilizcesini alıp sözlüğe ekle. Sonra bir Türkçe kelime al; varsa karşılığını, yoksa `Bulunamadı` yazdır (hocanın Lab-1'inden).",
     "sol": "sozluk = {}\nfor i in range(2):\n    tr = input()\n    sozluk[tr] = input()\nkelime = input()\nif kelime in sozluk:\n    print(sozluk[kelime])\nelse:\n    print(\"Bulunamadı\")",
     "tests": [
      {
       "inp": [
        "masa",
        "table",
        "kapı",
        "door",
        "kapı"
       ],
       "out": "door"
      },
      {
       "inp": [
        "masa",
        "table",
        "kapı",
        "door",
        "cam"
       ],
       "out": "Bulunamadı"
      }
     ],
     "exp": "Son dört satır yerine tek satır da olur: `print(sozluk.get(kelime, \"Bulunamadı\"))`."
    },
    {
     "t": "code",
     "q": "`notlar = {\"Ali\": 70, \"Ece\": 45, \"Can\": 50}` olsun. Notu 50 ve üstü olanların **isimlerini** alt alta yazdır.",
     "sol": "notlar = {\"Ali\": 70, \"Ece\": 45, \"Can\": 50}\nfor ad, puan in notlar.items():\n    if puan >= 50:\n        print(ad)",
     "tests": [
      {
       "inp": [],
       "out": "Ali\nCan"
      }
     ],
     "exp": "`for ad in notlar:` yazıp `notlar[ad] >= 50` ile de kontrol edebilirsin. 50 dahil olduğu için `>=`."
    },
    {
     "t": "code",
     "q": "`not_bul(sozluk, isim)` adında bir fonksiyon yaz: isim sözlükte varsa notunu, yoksa `Kayıt yok` metnini döndürsün. `notlar = {\"Ali\": 70, \"Ece\": 85}` için kullanıcıdan bir isim al ve sonucu yazdır.",
     "sol": "def not_bul(sozluk, isim):\n    if isim in sozluk:\n        return sozluk[isim]\n    else:\n        return \"Kayıt yok\"\n\nnotlar = {\"Ali\": 70, \"Ece\": 85}\nprint(not_bul(notlar, input()))",
     "tests": [
      {
       "inp": [
        "Ece"
       ],
       "out": "85"
      },
      {
       "inp": [
        "Can"
       ],
       "out": "Kayıt yok"
      }
     ],
     "exp": "Gövde tek satır da olabilir: `return sozluk.get(isim, \"Kayıt yok\")`."
    }
   ]
  },
  {
   "id": "fonksiyon",
   "title": "Fonksiyonlar",
   "desc": "def, return, parametre türleri (varsayılan, anahtarlı, * ve **), pass, özyineli fonksiyonlar; hocanın Lab sorusu.",
   "q": [
    {
     "t": "mc",
     "q": "`print()` ve `type()` gibi Python ile birlikte hazır gelen fonksiyonlara ne denir?",
     "opts": [
      "Özyineli fonksiyon",
      "Gömülü fonksiyon",
      "Parametresiz fonksiyon",
      "İsteğe bağlı fonksiyon"
     ],
     "a": 1,
     "exp": "Python'da iki tür fonksiyon vardır: hazır gelen **gömülü** fonksiyonlar ve bizim `def` ile oluşturduklarımız."
    },
    {
     "t": "mc",
     "q": "Kodun çıktısı nedir?",
     "code": "def toplama(sayi1=6, sayi2=8):\n    return sayi1 + sayi2\n\nprint(toplama(), toplama(4, 3), toplama(4))",
     "opts": [
      "14 7 12",
      "14 7 4",
      "0 7 12",
      "14 14 14"
     ],
     "a": 0,
     "exp": "Gönderilmeyen parametre varsayılan değerini kullanır: 6+8, 4+3, 4+8."
    },
    {
     "t": "mc",
     "q": "Kodun çıktısı nedir?",
     "code": "def topla(a, b):\n    toplam = a + b\n\nprint(topla(3, 4))",
     "opts": [
      "7",
      "0",
      "toplam",
      "None"
     ],
     "a": 3,
     "exp": "Toplam hesaplandı ama geri verilmedi. `return` olmayan fonksiyon `None` döndürür."
    },
    {
     "t": "mc",
     "q": "Kodun çıktısı nedir?",
     "code": "def fonksiyonum(ogrenci3, ogrenci2, ogrenci1):\n    print(\"En genç: \" + ogrenci3)\n\nfonksiyonum(ogrenci1=\"Yağmur\", ogrenci2=\"Mert\", ogrenci3=\"Gamze\")",
     "opts": [
      "En genç: Yağmur",
      "En genç: Mert",
      "En genç: Gamze",
      "En genç: ogrenci3"
     ],
     "a": 2,
     "exp": "`anahtar = değer` biçiminde gönderilince sıra önemsizdir; ogrenci3'e yazılan değer Gamze."
    },
    {
     "t": "mc",
     "q": "Bu kod çalıştırılınca ne olur?",
     "code": "def carp(a, b):\n    return a * b\n\nprint(carp(5))",
     "err": "TypeError",
     "opts": [
      "5 yazar",
      "Hata verir (TypeError)",
      "0 yazar",
      "None yazar"
     ],
     "a": 1,
     "exp": "İki parametre bekleniyor, bir değer gönderildi. `b`'nin varsayılan değeri olsaydı (`b=1`) hata olmazdı."
    },
    {
     "t": "mc",
     "q": "Kodun çıktısı nedir?",
     "code": "def f(n):\n    if n == 0:\n        return 0\n    return n + f(n - 1)\n\nprint(f(4))",
     "opts": [
      "4",
      "24",
      "10",
      "7"
     ],
     "a": 2,
     "exp": "Fonksiyon kendini çağırır: 4 + 3 + 2 + 1 + 0 = 10. n 0 olunca durur."
    },
    {
     "t": "mc",
     "q": "Özyineli (recursive) bir fonksiyonun sonsuza kadar kendini çağırmaması için ne gerekir?",
     "opts": [
      "Bir durma koşulu",
      "pass ifadesi",
      "En az iki parametre",
      "Bir while döngüsü"
     ],
     "a": 0,
     "exp": "Durma koşulu (ör. `if n == 0: return 0`) yoksa çağrılar bitmez ve Python RecursionError verir."
    },
    {
     "t": "fill",
     "q": "`yazdir` adında bir fonksiyon tanımlansın. Boşluğa hangi anahtar kelime gelmeli?",
     "code": "____ yazdir():\n    print(\"Temel Programlama I\")\n\nyazdir()",
     "ans": [
      "def"
     ],
     "out": "Temel Programlama I",
     "exp": "Tanımlama `def` ile yapılır. Son satır fonksiyonu çağırır; o olmazsa ekrana bir şey yazılmaz."
    },
    {
     "t": "fill",
     "q": "Fonksiyon toplamı geri döndürsün. Boşluğa ne gelmeli?",
     "code": "def toplama(sayi1, sayi2):\n    ____ sayi1 + sayi2\n\nprint(\"Sonuç :\", toplama(3, 4))",
     "ans": [
      "return"
     ],
     "out": "Sonuç : 7",
     "exp": "`return` değeri çağrıldığı yere verir, `print()` da onu yazar."
    },
    {
     "t": "fill",
     "q": "Fonksiyon istenen sayıda isim alabilsin ve isimler demet olarak gelsin. Boşluğa hangi işaret gelmeli?",
     "code": "def en_genc(____ogrenciler):\n    print(ogrenciler[2])\n\nen_genc(\"Yağmur\", \"Mert\", \"Gamze\")",
     "ans": [
      "*"
     ],
     "out": "Gamze",
     "exp": "Tek yıldız: değişken sayıda parametre, içeride demet. İki yıldız `anahtar = değer` çiftleri içindir."
    },
    {
     "t": "fill",
     "q": "Fonksiyonun içi sonra yazılacak; şimdilik boş geçilsin ve hata vermesin. Boşluğa bunun için kullanılan hangi ifade gelmeli?",
     "code": "def fonksiyonum():\n    ____\n\nfonksiyonum()\nprint(\"Program bitti\")",
     "ans": [
      "pass"
     ],
     "out": "Program bitti",
     "exp": "Fonksiyonun gövdesi boş olamaz. `pass` hiçbir şey yapmadan yeri doldurur."
    },
    {
     "t": "fill",
     "q": "Ülke gönderilmezse \"Türkiye\" kullanılsın. Boşluğa hangi işaret gelmeli?",
     "code": "def nereden(ulke____\"Türkiye\"):\n    print(\"Nereden:\", ulke)\n\nnereden(\"İsveç\")\nnereden()",
     "ans": [
      "="
     ],
     "out": "Nereden: İsveç\nNereden: Türkiye",
     "exp": "Varsayılan değer parametrenin yanında `=` ile verilir. `==` karşılaştırmadır, burada kullanılmaz."
    },
    {
     "t": "fill",
     "q": "Fibonacci'de her sayı kendinden önceki **iki** sayının toplamıdır. Boşluğa ne gelmeli?",
     "code": "def fibonacci(sayi):\n    if sayi == 0:\n        return 0\n    if sayi == 1:\n        return 1\n    return fibonacci(sayi - 1) + fibonacci(____)\n\nprint(fibonacci(7))",
     "ans": [
      "sayi-2"
     ],
     "out": "13",
     "exp": "Bir önceki `sayi-1`, iki önceki `sayi-2`. Dizi: 0, 1, 1, 2, 3, 5, 8, 13."
    },
    {
     "t": "fill",
     "q": "Girilen iki sayıyla dikdörtgenin alanı yazılsın. Boşluğa ne gelmeli?",
     "code": "def alan(en, boy):\n    return en * boy\n\nx = int(input())\ny = int(input())\nprint(____(x, y))",
     "ans": [
      "alan"
     ],
     "inp": [
      "3",
      "5"
     ],
     "out": "15",
     "exp": "Fonksiyon adıyla çağrılır. Gönderilen değişkenlerin adı (x, y) parametrelerle (en, boy) aynı olmak zorunda değil."
    },
    {
     "t": "code",
     "q": "`faktoriyel` adında tek parametreli bir fonksiyon yaz; içinde sadece faktöriyel hesabı yapılsın. Kullanıcıdan bir sayı al ve sonucu yazdır (hocanın Lab-1'i).",
     "sol": "def faktoriyel(sayi):\n    sonuc = 1\n    sayac = 1\n    while sayac <= sayi:\n        sonuc *= sayac\n        sayac += 1\n    return sonuc\n\nprint(faktoriyel(int(input())))",
     "tests": [
      {
       "inp": [
        "4"
       ],
       "out": "24"
      },
      {
       "inp": [
        "5"
       ],
       "out": "120"
      },
      {
       "inp": [
        "0"
       ],
       "out": "1"
      }
     ],
     "exp": "Çarpım 1'den başlar. `input()` ve `print()` fonksiyonun dışında kalmalı; soru bunu özellikle istiyor."
    },
    {
     "t": "code",
     "q": "`tek_cift(sayi)` adında bir fonksiyon yaz: sayı çiftse `Çift`, değilse `Tek` metnini **döndürsün**. Kullanıcıdan bir sayı al ve sonucu yazdır.",
     "sol": "def tek_cift(sayi):\n    if sayi % 2 == 0:\n        return \"Çift\"\n    else:\n        return \"Tek\"\n\nprint(tek_cift(int(input())))",
     "tests": [
      {
       "inp": [
        "8"
       ],
       "out": "Çift"
      },
      {
       "inp": [
        "3"
       ],
       "out": "Tek"
      },
      {
       "inp": [
        "0"
       ],
       "out": "Çift"
      }
     ],
     "exp": "Fonksiyonun içinde `print()` kullanıp dışarıda bir daha `print()` yazarsan ekrana fazladan None çıkar."
    },
    {
     "t": "code",
     "q": "Kendi kendini çağıran `us(taban, kuvvet)` fonksiyonunu yaz (`**` kullanma). Kullanıcıdan önce tabanı, sonra kuvveti al ve sonucu yazdır.",
     "sol": "def us(taban, kuvvet):\n    if kuvvet == 0:\n        return 1\n    return taban * us(taban, kuvvet - 1)\n\na = int(input())\nb = int(input())\nprint(us(a, b))",
     "tests": [
      {
       "inp": [
        "2",
        "5"
       ],
       "out": "32"
      },
      {
       "inp": [
        "7",
        "0"
       ],
       "out": "1"
      },
      {
       "inp": [
        "3",
        "3"
       ],
       "out": "27"
      }
     ],
     "exp": "Durma koşulu: kuvvet 0 ise sonuç 1. Her çağrıda kuvvet 1 azalır."
    }
   ]
  },
  {
   "id": "prova1",
   "title": "Final provası 1",
   "desc": "Bütün konular karışık: test, boşluk doldurma, kod yazma, fonksiyonlar ve geri sayım diyagramı.",
   "points": {
    "mc": 4,
    "fill": 5,
    "code": 10,
    "flow": 10
   },
   "q": [
    {
     "t": "mc",
     "q": "Hangisi indekslenebilir, tekrara izin verir ama **değiştirilemez**?",
     "opts": [
      "Liste",
      "Küme",
      "Demet",
      "Sözlük"
     ],
     "a": 2,
     "exp": "Liste değiştirilebilir; küme indekslenemez ve tekrara izin vermez; sözlükte aynı anahtar iki kez olamaz."
    },
    {
     "t": "mc",
     "q": "Kodun çıktısı nedir?",
     "code": "for i in range(10, 0, -3):\n    print(i, end=\" \")",
     "opts": [
      "10 7 4 1",
      "10 7 4 1 0",
      "10 7 4",
      "9 6 3 0"
     ],
     "a": 0,
     "exp": "10'dan başlar, 3'er azalır, 0'a gelmeden durur: 10, 7, 4, 1."
    },
    {
     "t": "mc",
     "q": "Kodun çıktısı nedir?",
     "code": "x = [1, 2, 3]\ny = x.copy()\ny.append(4)\nprint(len(x), len(y))",
     "opts": [
      "4 4",
      "3 3",
      "4 3",
      "3 4"
     ],
     "a": 3,
     "exp": "`copy()` bağımsız kopya verir; 4 yalnız y'ye eklenir. `y = x` yazılsaydı sonuç 4 4 olurdu."
    },
    {
     "t": "mc",
     "q": "Google'ın geliştirdiği, açık kaynaklı **makine öğrenimi** kütüphanesi hangisidir?",
     "opts": [
      "NumPy",
      "TensorFlow",
      "Pandas",
      "Turtle"
     ],
     "a": 1,
     "exp": "TensorFlow model oluşturma, eğitme ve uygulama araçları sunar. NumPy vektör ve matris işlemleri içindir."
    },
    {
     "t": "mc",
     "q": "Kodun çıktısı nedir?",
     "code": "def kontrol(x):\n    if x > 10:\n        return \"büyük\"\n    return \"küçük\"\n\nprint(kontrol(10))",
     "opts": [
      "büyük",
      "küçük",
      "büyük küçük",
      "None"
     ],
     "a": 1,
     "exp": "10 > 10 False olduğu için ilk `return` atlanır. Koşul doğru olsaydı fonksiyon orada biter, ikinci `return`e hiç gelmezdi."
    },
    {
     "t": "fill",
     "q": "Sayı 0'a eşitse \"Sıfır\" yazsın. Boşluğa ne gelmeli?",
     "code": "sayi = int(input())\nif sayi > 0:\n    print(\"Pozitif\")\n____ sayi == 0:\n    print(\"Sıfır\")\nelse:\n    print(\"Negatif\")",
     "ans": [
      "elif"
     ],
     "inp": [
      "0"
     ],
     "out": "Sıfır",
     "exp": "İkinci koşul için `elif`. `else` koşul almaz."
    },
    {
     "t": "fill",
     "q": "1'den girilen sayıya kadar (dahil) toplansın. Boşluğa ne gelmeli?",
     "code": "sayi = int(input())\ntoplam = 0\nfor x in range(1, ____):\n    toplam += x\nprint(toplam)",
     "ans": [
      "sayi+1",
      "1+sayi"
     ],
     "inp": [
      "4"
     ],
     "out": "10",
     "exp": "range'de bitiş dahil olmadığı için `sayi+1`. `sayi` yazılırsa sonuç 6 çıkar."
    },
    {
     "t": "fill",
     "q": "Listeden 3'er atlayarak eleman alınsın. Boşluğa hangi sayı gelmeli?",
     "code": "rakamlar = [0, 1, 2, 3, 4, 5, 6, 7, 8]\nprint(rakamlar[::____])",
     "ans": [
      "3"
     ],
     "out": "[0, 3, 6]",
     "exp": "Başlangıç ve bitiş boşsa bütün liste alınır; üçüncü değer adımdır."
    },
    {
     "t": "fill",
     "q": "Sözlüğün yalnızca anahtarları alt alta yazılsın. Boşluğa hangi metot gelmeli?",
     "code": "sozluk = {\"Computer\": \"Bilgisayar\", \"Output\": \"Çıktı\"}\nfor k in sozluk.____():\n    print(k)",
     "ans": [
      "keys"
     ],
     "out": "Computer\nOutput",
     "exp": "`keys()` anahtarları verir. `values()` Türkçe karşılıkları yazardı."
    },
    {
     "t": "fill",
     "q": "Boş bir küme oluşturulsun. Boşluğa hangi fonksiyon gelmeli?",
     "code": "kume = ____()\nkume.add(5)\nprint(kume)",
     "ans": [
      "set"
     ],
     "out": "{5}",
     "exp": "Boş küme yalnız `set()` ile oluşur; `{}` boş sözlüktür."
    },
    {
     "t": "fill",
     "q": "1, 2 ve 3'ün karelerinin toplamı bulunsun. Boşluğa hangi değişken gelmeli?",
     "code": "def kare(x):\n    return x * x\n\ntoplam = 0\nfor i in range(1, 4):\n    toplam += kare(____)\nprint(toplam)",
     "ans": [
      "i"
     ],
     "out": "14",
     "exp": "Döngü değişkeni i fonksiyona gönderilir: 1 + 4 + 9 = 14. x yalnız fonksiyonun içinde vardır."
    },
    {
     "t": "code",
     "q": "Üç kenar uzunluğu al. Üçgen oluşturuyorsa `Üçgen`, oluşturmuyorsa `Üçgen değil` yazdır (iki kenarın toplamı üçüncüden büyük olmalı).",
     "sol": "a = int(input())\nb = int(input())\nc = int(input())\nif a + b > c and a + c > b and b + c > a:\n    print(\"Üçgen\")\nelse:\n    print(\"Üçgen değil\")",
     "tests": [
      {
       "inp": [
        "3",
        "4",
        "5"
       ],
       "out": "Üçgen"
      },
      {
       "inp": [
        "1",
        "2",
        "8"
       ],
       "out": "Üçgen değil"
      },
      {
       "inp": [
        "9",
        "2",
        "3"
       ],
       "out": "Üçgen değil"
      }
     ],
     "exp": "Üç koşulun hepsi doğru olmalı: `and`. Slayttaki çözümde if satırının sonundaki `:` unutulmuş, sen unutma."
    },
    {
     "t": "code",
     "q": "Kullanıcıdan 3 sayı alıp listeye ekle ve ortalamalarını yazdır.",
     "sol": "liste = []\nfor i in range(3):\n    liste.append(int(input()))\ntoplam = 0\nfor x in liste:\n    toplam += x\nprint(toplam / len(liste))",
     "tests": [
      {
       "inp": [
        "10",
        "20",
        "30"
       ],
       "out": "20.0"
      },
      {
       "inp": [
        "1",
        "2",
        "2"
       ],
       "out": "1.6666666666666667"
      }
     ],
     "exp": "Toplamı eleman sayısına böl. `/` her zaman float verir, bu yüzden 20 değil 20.0 yazar."
    },
    {
     "t": "code",
     "q": "while döngüsüyle 0 girilene kadar sayı al, listeye ekle (0 hariç) ve listeyi yazdır.",
     "sol": "liste = []\nsayi = int(input())\nwhile sayi != 0:\n    liste.append(sayi)\n    sayi = int(input())\nprint(liste)",
     "tests": [
      {
       "inp": [
        "5",
        "8",
        "0"
       ],
       "out": "[5, 8]"
      },
      {
       "inp": [
        "1",
        "1",
        "2",
        "0"
       ],
       "out": "[1, 1, 2]"
      }
     ],
     "exp": "Önce ekle, sonra yeni sayı iste. Sıra ters olursa 0 da listeye girer."
    },
    {
     "t": "code",
     "q": "`fark(a, b)` adında bir fonksiyon yaz: büyük sayıdan küçüğü çıkarıp sonucu döndürsün. Kullanıcıdan iki sayı al ve farkı yazdır.",
     "sol": "def fark(a, b):\n    if a > b:\n        return a - b\n    return b - a\n\nx = int(input())\ny = int(input())\nprint(fark(x, y))",
     "tests": [
      {
       "inp": [
        "3",
        "10"
       ],
       "out": "7"
      },
      {
       "inp": [
        "10",
        "3"
       ],
       "out": "7"
      },
      {
       "inp": [
        "5",
        "5"
       ],
       "out": "0"
      }
     ],
     "exp": "İlk `return` çalışırsa fonksiyon biter, bu yüzden `else` yazmak şart değil."
    },
    {
     "t": "flow",
     "q": "Girilen pozitif N sayısından 1'e kadar geri sayan akış diyagramındaki boş kutuları doldur.",
     "blanks": [
      [
       "n"
      ],
      [
       "n=n-1",
       "n-=1"
      ],
      [
       "n>0",
       "n>=1",
       "n!=0",
       "0<n",
       "1<=n"
      ]
     ],
     "labels": [
      "Ekrana yazdırılan",
      "Azaltma işlemi",
      "Döngü koşulu"
     ],
     "exp": "Önce N yazılır, sonra 1 azaltılır. N>0 oldukça (E) yazdırma adımına dönülür; N 0 olunca (H) biter.",
     "svg": "<svg viewBox=\"0 0 460 414\" width=\"460\" xmlns=\"http://www.w3.org/2000/svg\" class=\"flow\" font-family=\"system-ui, sans-serif\" font-size=\"14\"><defs><marker id=\"ah\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto\"><path d=\"M0,0 L10,5 L0,10 z\" fill=\"#aeb4bd\"/></marker></defs><g stroke=\"#aeb4bd\" stroke-width=\"1.6\" fill=\"#252930\"><ellipse cx=\"170\" cy=\"40\" rx=\"50\" ry=\"18\"/><text x=\"170\" y=\"45\" text-anchor=\"middle\" stroke=\"none\" fill=\"#e4e6ea\">Başla</text><path d=\"M170,58 L170,84\" fill=\"none\" marker-end=\"url(#ah)\"/><polygon points=\"127.0,84 237.0,84 213.0,120 103.0,120\"/><text x=\"170\" y=\"107\" text-anchor=\"middle\" stroke=\"none\" fill=\"#e4e6ea\">N</text><path d=\"M170,120 L170,150\" fill=\"none\" marker-end=\"url(#ah)\"/><path d=\"M115.0,146 H225.0 V178 Q197.5,170 170,178 T115.0,178 Z\"/><text x=\"170\" y=\"169\" text-anchor=\"middle\" stroke=\"none\" fill=\"#8fb3d9\" font-weight=\"600\">(1)</text><path d=\"M170,178 L170,208\" fill=\"none\" marker-end=\"url(#ah)\"/><rect x=\"115.0\" y=\"208\" width=\"110\" height=\"36\"/><text x=\"170\" y=\"231\" text-anchor=\"middle\" stroke=\"none\" fill=\"#8fb3d9\" font-weight=\"600\">(2)</text><path d=\"M170,244 L170,270\" fill=\"none\" marker-end=\"url(#ah)\"/><polygon points=\"170,270 240,300 170,330 100,300\"/><text x=\"170\" y=\"305\" text-anchor=\"middle\" stroke=\"none\" fill=\"#8fb3d9\" font-weight=\"600\">(3)</text><path d=\"M100,300 L40,300 L40,168 L100,168\" fill=\"none\" marker-end=\"url(#ah)\"/><text x=\"84\" y=\"294\" font-size=\"12\" stroke=\"none\" fill=\"#aeb4bd\">E</text><text x=\"176\" y=\"344\" font-size=\"12\" stroke=\"none\" fill=\"#aeb4bd\">H</text><path d=\"M170,330 L170,356\" fill=\"none\" marker-end=\"url(#ah)\"/><ellipse cx=\"170\" cy=\"374\" rx=\"50\" ry=\"18\"/><text x=\"170\" y=\"379\" text-anchor=\"middle\" stroke=\"none\" fill=\"#e4e6ea\">Bitir</text></g></svg>",
     "svgFull": "<svg viewBox=\"0 0 460 414\" width=\"460\" xmlns=\"http://www.w3.org/2000/svg\" class=\"flow\" font-family=\"system-ui, sans-serif\" font-size=\"14\"><defs><marker id=\"ah\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto\"><path d=\"M0,0 L10,5 L0,10 z\" fill=\"#aeb4bd\"/></marker></defs><g stroke=\"#aeb4bd\" stroke-width=\"1.6\" fill=\"#252930\"><ellipse cx=\"170\" cy=\"40\" rx=\"50\" ry=\"18\"/><text x=\"170\" y=\"45\" text-anchor=\"middle\" stroke=\"none\" fill=\"#e4e6ea\">Başla</text><path d=\"M170,58 L170,84\" fill=\"none\" marker-end=\"url(#ah)\"/><polygon points=\"127.0,84 237.0,84 213.0,120 103.0,120\"/><text x=\"170\" y=\"107\" text-anchor=\"middle\" stroke=\"none\" fill=\"#e4e6ea\">N</text><path d=\"M170,120 L170,150\" fill=\"none\" marker-end=\"url(#ah)\"/><path d=\"M115.0,146 H225.0 V178 Q197.5,170 170,178 T115.0,178 Z\"/><text x=\"170\" y=\"169\" text-anchor=\"middle\" stroke=\"none\" fill=\"#e4e6ea\">N</text><path d=\"M170,178 L170,208\" fill=\"none\" marker-end=\"url(#ah)\"/><rect x=\"115.0\" y=\"208\" width=\"110\" height=\"36\"/><text x=\"170\" y=\"231\" text-anchor=\"middle\" stroke=\"none\" fill=\"#e4e6ea\">N=N-1</text><path d=\"M170,244 L170,270\" fill=\"none\" marker-end=\"url(#ah)\"/><polygon points=\"170,270 240,300 170,330 100,300\"/><text x=\"170\" y=\"305\" text-anchor=\"middle\" stroke=\"none\" fill=\"#e4e6ea\">N&gt;0</text><path d=\"M100,300 L40,300 L40,168 L100,168\" fill=\"none\" marker-end=\"url(#ah)\"/><text x=\"84\" y=\"294\" font-size=\"12\" stroke=\"none\" fill=\"#aeb4bd\">E</text><text x=\"176\" y=\"344\" font-size=\"12\" stroke=\"none\" fill=\"#aeb4bd\">H</text><path d=\"M170,330 L170,356\" fill=\"none\" marker-end=\"url(#ah)\"/><ellipse cx=\"170\" cy=\"374\" rx=\"50\" ry=\"18\"/><text x=\"170\" y=\"379\" text-anchor=\"middle\" stroke=\"none\" fill=\"#e4e6ea\">Bitir</text></g></svg>"
    }
   ]
  },
  {
   "id": "prova2",
   "title": "Final provası 2",
   "desc": "Bütün konular karışık: operatörler, iç içe döngü, koleksiyonlar, fonksiyonlar ve iki sayının farkı diyagramı.",
   "points": {
    "mc": 4,
    "fill": 5,
    "code": 10,
    "flow": 10
   },
   "q": [
    {
     "t": "mc",
     "q": "Kodun çıktısı nedir?",
     "code": "print(7 // 2, 7 % 2, type(6 / 2))",
     "opts": [
      "3 1 <class 'int'>",
      "3 1 <class 'float'>",
      "3.5 1 <class 'float'>",
      "1 3 <class 'int'>"
     ],
     "a": 1,
     "exp": "`//` tam bölüm 3, `%` kalan 1. `/` sonucu tam çıksa bile float'tır: 6 / 2 = 3.0."
    },
    {
     "t": "mc",
     "q": "Kodun çıktısı nedir?",
     "code": "for i in range(1, 3):\n    for j in range(1, 3):\n        print(i * j, end=\" \")",
     "opts": [
      "1 2 3 4",
      "1 4",
      "1 2 3 2 4 6",
      "1 2 2 4"
     ],
     "a": 3,
     "exp": "Dıştaki her tur için içteki baştan sona döner: 1×1, 1×2, 2×1, 2×2."
    },
    {
     "t": "mc",
     "q": "Kodun çıktısı nedir?",
     "code": "kisi = (\"Ece\", 20)\nad, yas = kisi\nprint(yas, ad)",
     "opts": [
      "20 Ece",
      "Ece 20",
      "('Ece', 20)",
      "yas ad"
     ],
     "a": 0,
     "exp": "Elemanlar sırayla değişkenlere dağıtılır: ad = Ece, yas = 20. Yazdırma sırası print'te verilen sıradır."
    },
    {
     "t": "mc",
     "q": "`liste.pop()` parantez içi boş kullanılırsa ne olur?",
     "opts": [
      "İlk eleman silinir",
      "Bütün liste silinir",
      "Son eleman silinir",
      "Hata verir"
     ],
     "a": 2,
     "exp": "Sıra numarası verilmezse son eleman silinir. `pop(0)` ilk elemanı siler."
    },
    {
     "t": "mc",
     "q": "Kodun çıktısı nedir?",
     "code": "def bilgi(**kisi):\n    return len(kisi)\n\nprint(bilgi(ad=\"Ece\", yas=20, sehir=\"İzmir\"))",
     "opts": [
      "1",
      "2",
      "6",
      "3"
     ],
     "a": 3,
     "exp": "`kisi` üç öğeli bir sözlük olur. `len()` anahtar–değer çiftlerini sayar: 3."
    },
    {
     "t": "fill",
     "q": "Demetin elemanları listeye eklensin. Boşluğa hangi metot gelmeli?",
     "code": "liste = [1, 2]\ndemet = (3, 4)\nliste.____(demet)\nprint(liste)",
     "ans": [
      "extend"
     ],
     "out": "[1, 2, 3, 4]",
     "exp": "`extend()` elemanları tek tek ekler. `append(demet)` yazılsaydı demet tek eleman olarak girerdi: [1, 2, (3, 4)]."
    },
    {
     "t": "fill",
     "q": "Sayı 0–10 aralığındaysa \"Aralıkta\" yazsın. Boşluğa hangi mantıksal operatör gelmeli?",
     "code": "deger = int(input())\nif deger >= 0 ____ deger <= 10:\n    print(\"Aralıkta\")\nelse:\n    print(\"Değil\")",
     "ans": [
      "and"
     ],
     "inp": [
      "25"
     ],
     "out": "Değil",
     "exp": "İki koşul aynı anda doğru olmalı: `and`. `or` yazılırsa her sayı \"Aralıkta\" çıkar."
    },
    {
     "t": "fill",
     "q": "a, b'nin alt kümesi mi? Boşluğa hangi metot gelmeli?",
     "code": "a = {1, 2}\nb = {1, 2, 3, 4}\nprint(a.____(b))",
     "ans": [
      "issubset"
     ],
     "out": "True",
     "exp": "`a.issubset(b)`: a'nın bütün elemanları b'de var mı? Tersi `b.issuperset(a)`."
    },
    {
     "t": "fill",
     "q": "\"Ece\" sözlükten silinsin. Boşluğa hangi komut gelmeli?",
     "code": "notlar = {\"Ali\": 70, \"Ece\": 85}\n____ notlar[\"Ece\"]\nprint(notlar)",
     "ans": [
      "del"
     ],
     "out": "{'Ali': 70}",
     "exp": "`del sozluk[anahtar]` tek öğeyi siler. `del notlar` yazılırsa sözlüğün kendisi silinir."
    },
    {
     "t": "fill",
     "q": "Listedeki her eleman sıra numarasıyla yazılsın. Boşluğa hangi fonksiyon gelmeli?",
     "code": "diller = [\"PHP\", \"SQL\"]\nx = 0\nwhile x < ____(diller):\n    print(x, diller[x])\n    x += 1",
     "ans": [
      "len"
     ],
     "out": "0 PHP\n1 SQL",
     "exp": "`len()` 2 verir, x 0 ve 1 değerlerini alır. `<=` yazılırsa olmayan 2. indekse gidilir ve IndexError olur."
    },
    {
     "t": "fill",
     "q": "Fonksiyonun parametresi eksik. Boşluğa ne gelmeli?",
     "code": "def ortalama(____):\n    toplam = 0\n    for n in notlar:\n        toplam += n\n    return toplam / len(notlar)\n\nprint(ortalama([60, 80, 100]))",
     "ans": [
      "notlar"
     ],
     "out": "80.0",
     "exp": "Gövdede kullanılan isim neyse parametre de o olmalı: `notlar`. Liste parametre olarak gönderilebilir."
    },
    {
     "t": "code",
     "q": "Üç not al (2 yazılı, 1 sözlü), ortalamayı hesapla. 50 ve üstüyse `Geçti`, değilse `Kaldı` yazdır.",
     "sol": "y1 = float(input())\ny2 = float(input())\ns = float(input())\nort = (y1 + y2 + s) / 3\nif ort >= 50:\n    print(\"Geçti\")\nelse:\n    print(\"Kaldı\")",
     "tests": [
      {
       "inp": [
        "40",
        "50",
        "60"
       ],
       "out": "Geçti"
      },
      {
       "inp": [
        "30",
        "45",
        "60"
       ],
       "out": "Kaldı"
      }
     ],
     "exp": "Toplama parantez içinde olmalı; yoksa yalnız son not 3'e bölünür."
    },
    {
     "t": "code",
     "q": "Kullanıcıdan bir n sayısı al. 1'den n'e kadar (dahil) olan **çift** sayıları bir listeye ekleyip listeyi yazdır.",
     "sol": "n = int(input())\nliste = []\nfor i in range(1, n + 1):\n    if i % 2 == 0:\n        liste.append(i)\nprint(liste)",
     "tests": [
      {
       "inp": [
        "7"
       ],
       "out": "[2, 4, 6]"
      },
      {
       "inp": [
        "10"
       ],
       "out": "[2, 4, 6, 8, 10]"
      },
      {
       "inp": [
        "1"
       ],
       "out": "[]"
      }
     ],
     "exp": "Kısa yol: `list(range(2, n + 1, 2))`."
    },
    {
     "t": "code",
     "q": "Kullanıcıdan 3 kez isim ve yaş alıp `{isim: yaş}` sözlüğü oluştur. Yaşların toplamını yazdır.",
     "sol": "kisiler = {}\nfor i in range(3):\n    ad = input()\n    kisiler[ad] = int(input())\ntoplam = 0\nfor yas in kisiler.values():\n    toplam += yas\nprint(toplam)",
     "tests": [
      {
       "inp": [
        "Ali",
        "20",
        "Ece",
        "22",
        "Can",
        "18"
       ],
       "out": "60"
      },
      {
       "inp": [
        "Su",
        "1",
        "Efe",
        "2",
        "Nil",
        "3"
       ],
       "out": "6"
      }
     ],
     "exp": "Yaşı `int()` ile sakla. Değerler üzerinde dönmek için `values()`."
    },
    {
     "t": "code",
     "q": "`say(liste, aranan)` adında bir fonksiyon yaz: aranan değerin listede kaç kez geçtiğini `count()` kullanmadan bulup döndürsün. `[3, 5, 3, 8, 3]` listesi için kullanıcıdan bir sayı al ve sonucu yazdır.",
     "sol": "def say(liste, aranan):\n    adet = 0\n    for x in liste:\n        if x == aranan:\n            adet += 1\n    return adet\n\nprint(say([3, 5, 3, 8, 3], int(input())))",
     "tests": [
      {
       "inp": [
        "3"
       ],
       "out": "3"
      },
      {
       "inp": [
        "8"
       ],
       "out": "1"
      },
      {
       "inp": [
        "4"
       ],
       "out": "0"
      }
     ],
     "exp": "`return adet` for'un dışında olmalı; içeride olursa ilk elemandan sonra fonksiyon biter."
    },
    {
     "t": "flow",
     "q": "Girilen iki sayının farkını (büyükten küçüğü çıkararak) bulan akış diyagramındaki boş kutuları doldur.",
     "blanks": [
      [
       "a>b",
       "a>=b",
       "b<a",
       "b<=a"
      ],
      [
       "f=a-b"
      ],
      [
       "f"
      ]
     ],
     "labels": [
      "Karar kutusundaki koşul",
      "E (evet) dalındaki işlem",
      "Ekrana yazdırılan"
     ],
     "exp": "A büyükse (E) F=A-B, değilse (H) F=B-A. İki dal birleşir ve F yazdırılır.",
     "svg": "<svg viewBox=\"0 0 460 486\" width=\"460\" xmlns=\"http://www.w3.org/2000/svg\" class=\"flow\" font-family=\"system-ui, sans-serif\" font-size=\"14\"><defs><marker id=\"ah\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto\"><path d=\"M0,0 L10,5 L0,10 z\" fill=\"#aeb4bd\"/></marker></defs><g stroke=\"#aeb4bd\" stroke-width=\"1.6\" fill=\"#252930\"><ellipse cx=\"170\" cy=\"40\" rx=\"50\" ry=\"18\"/><text x=\"170\" y=\"45\" text-anchor=\"middle\" stroke=\"none\" fill=\"#e4e6ea\">Başla</text><path d=\"M170,58 L170,84\" fill=\"none\" marker-end=\"url(#ah)\"/><polygon points=\"127.0,84 237.0,84 213.0,120 103.0,120\"/><text x=\"170\" y=\"107\" text-anchor=\"middle\" stroke=\"none\" fill=\"#e4e6ea\">A,B</text><path d=\"M170,120 L170,146\" fill=\"none\" marker-end=\"url(#ah)\"/><polygon points=\"170,146 240,176 170,206 100,176\"/><text x=\"170\" y=\"181\" text-anchor=\"middle\" stroke=\"none\" fill=\"#8fb3d9\" font-weight=\"600\">(1)</text><path d=\"M170,206 L170,234\" fill=\"none\" marker-end=\"url(#ah)\"/><text x=\"176\" y=\"220\" font-size=\"12\" stroke=\"none\" fill=\"#aeb4bd\">E</text><rect x=\"115.0\" y=\"234\" width=\"110\" height=\"36\"/><text x=\"170\" y=\"257\" text-anchor=\"middle\" stroke=\"none\" fill=\"#8fb3d9\" font-weight=\"600\">(2)</text><path d=\"M240,176 L360,176 L360,234\" fill=\"none\" marker-end=\"url(#ah)\"/><text x=\"246\" y=\"170\" font-size=\"12\" stroke=\"none\" fill=\"#aeb4bd\">H</text><rect x=\"305.0\" y=\"234\" width=\"110\" height=\"36\"/><text x=\"360\" y=\"257\" text-anchor=\"middle\" stroke=\"none\" fill=\"#e4e6ea\">F=B-A</text><circle cx=\"170\" cy=\"310\" r=\"6\"/><path d=\"M170,270 L170,304\" fill=\"none\" marker-end=\"url(#ah)\"/><path d=\"M360,270 L360,310 L176,310\" fill=\"none\" marker-end=\"url(#ah)\"/><path d=\"M170,316 L170,370\" fill=\"none\" marker-end=\"url(#ah)\"/><path d=\"M115.0,366 H225.0 V398 Q197.5,390 170,398 T115.0,398 Z\"/><text x=\"170\" y=\"389\" text-anchor=\"middle\" stroke=\"none\" fill=\"#8fb3d9\" font-weight=\"600\">(3)</text><path d=\"M170,398 L170,428\" fill=\"none\" marker-end=\"url(#ah)\"/><ellipse cx=\"170\" cy=\"446\" rx=\"50\" ry=\"18\"/><text x=\"170\" y=\"451\" text-anchor=\"middle\" stroke=\"none\" fill=\"#e4e6ea\">Bitir</text></g></svg>",
     "svgFull": "<svg viewBox=\"0 0 460 486\" width=\"460\" xmlns=\"http://www.w3.org/2000/svg\" class=\"flow\" font-family=\"system-ui, sans-serif\" font-size=\"14\"><defs><marker id=\"ah\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto\"><path d=\"M0,0 L10,5 L0,10 z\" fill=\"#aeb4bd\"/></marker></defs><g stroke=\"#aeb4bd\" stroke-width=\"1.6\" fill=\"#252930\"><ellipse cx=\"170\" cy=\"40\" rx=\"50\" ry=\"18\"/><text x=\"170\" y=\"45\" text-anchor=\"middle\" stroke=\"none\" fill=\"#e4e6ea\">Başla</text><path d=\"M170,58 L170,84\" fill=\"none\" marker-end=\"url(#ah)\"/><polygon points=\"127.0,84 237.0,84 213.0,120 103.0,120\"/><text x=\"170\" y=\"107\" text-anchor=\"middle\" stroke=\"none\" fill=\"#e4e6ea\">A,B</text><path d=\"M170,120 L170,146\" fill=\"none\" marker-end=\"url(#ah)\"/><polygon points=\"170,146 240,176 170,206 100,176\"/><text x=\"170\" y=\"181\" text-anchor=\"middle\" stroke=\"none\" fill=\"#e4e6ea\">A&gt;B</text><path d=\"M170,206 L170,234\" fill=\"none\" marker-end=\"url(#ah)\"/><text x=\"176\" y=\"220\" font-size=\"12\" stroke=\"none\" fill=\"#aeb4bd\">E</text><rect x=\"115.0\" y=\"234\" width=\"110\" height=\"36\"/><text x=\"170\" y=\"257\" text-anchor=\"middle\" stroke=\"none\" fill=\"#e4e6ea\">F=A-B</text><path d=\"M240,176 L360,176 L360,234\" fill=\"none\" marker-end=\"url(#ah)\"/><text x=\"246\" y=\"170\" font-size=\"12\" stroke=\"none\" fill=\"#aeb4bd\">H</text><rect x=\"305.0\" y=\"234\" width=\"110\" height=\"36\"/><text x=\"360\" y=\"257\" text-anchor=\"middle\" stroke=\"none\" fill=\"#e4e6ea\">F=B-A</text><circle cx=\"170\" cy=\"310\" r=\"6\"/><path d=\"M170,270 L170,304\" fill=\"none\" marker-end=\"url(#ah)\"/><path d=\"M360,270 L360,310 L176,310\" fill=\"none\" marker-end=\"url(#ah)\"/><path d=\"M170,316 L170,370\" fill=\"none\" marker-end=\"url(#ah)\"/><path d=\"M115.0,366 H225.0 V398 Q197.5,390 170,398 T115.0,398 Z\"/><text x=\"170\" y=\"389\" text-anchor=\"middle\" stroke=\"none\" fill=\"#e4e6ea\">F</text><path d=\"M170,398 L170,428\" fill=\"none\" marker-end=\"url(#ah)\"/><ellipse cx=\"170\" cy=\"446\" rx=\"50\" ry=\"18\"/><text x=\"170\" y=\"451\" text-anchor=\"middle\" stroke=\"none\" fill=\"#e4e6ea\">Bitir</text></g></svg>"
    }
   ]
  }
 ]
};
