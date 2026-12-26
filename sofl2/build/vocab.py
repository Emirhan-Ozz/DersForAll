# -*- coding: utf-8 -*-
"""Kelimeler menüsü. Her satır: "ingilizce = türkçe". [kelime] ve [tabir] başlıkları türü belirler.
make.py her ingilizce girişin o testin metninde geçip geçmediğini kontrol eder ("genel" ve "fiil" hariç).
"""

VOCAB = [
    ("genel", "Sınav dili", """
[tabir]
Are the sentences true or false? = Cümleler doğru mu, yanlış mı?
Choose the correct option. = Doğru seçeneği işaretle.
Read the text = Metni oku
You will hear a conversation. = Bir konuşma dinleyeceksin.
You will hear the recording twice. = Kaydı iki kez dinleyeceksin.
The text is mainly about ... = Metin esas olarak ... hakkındadır
Which of the following is TRUE? = Aşağıdakilerden hangisi doğrudur?
Which of the following is FALSE? = Aşağıdakilerden hangisi yanlıştır?
write a paragraph = bir paragraf yaz
using the information below = aşağıdaki bilgileri kullanarak
min. 120 words = en az 120 kelime
place to stay = kalınacak yer
[kelime]
sentence = cümle
option = seçenek, şık
transport = ulaşım
activities = etkinlikler
sightseeing = turistik yerleri gezme
"""),

    ("fiil", "Düzensiz fiiller (2. hâl)", """
[kelime]
be → was / were = olmak
have → had = sahip olmak
go → went = gitmek
come → came = gelmek
do → did = yapmak
make → made = yapmak, üretmek
take → took = almak, (fotoğraf) çekmek
get → got = almak, olmak
see → saw = görmek
eat → ate = yemek
drink → drank = içmek
buy → bought = satın almak
sell → sold = satmak
swim → swam = yüzmek
sleep → slept = uyumak
drive → drove = araba sürmek
ride → rode = (bisiklet, at, deve) binmek
fly → flew = uçmak
leave → left = ayrılmak
meet → met = tanışmak, buluşmak
know → knew = bilmek, tanımak
think → thought = düşünmek
say → said = söylemek
tell → told = anlatmak, söylemek
write → wrote = yazmak
read → read = okumak (yazılışı aynı, okunuşu "red")
build → built = inşa etmek
become → became = olmak, hâline gelmek
find → found = bulmak
forget → forgot = unutmak
wear → wore = giymek
sing → sang = şarkı söylemek
give → gave = vermek
teach → taught = öğretmek
begin → began = başlamak
stand → stood = ayakta durmak
"""),

    ("ornek", "Örnek final (hocanın)", """
[kelime]
supermarket = süpermarket
factory = fabrika
single = bekâr
electrical equipment = elektrikli aletler
art gallery = sanat galerisi
desert = çöl
cacti (cactus) = kaktüsler
ocean = okyanus
seafood = deniz ürünleri
sauce = sos
noodles = erişte, noodle
feature = özellik
sausage = sosis
atmosphere = atmosfer, ortam
capital = başkent
history = tarih
coast = kıyı
guesthouse = pansiyon
attraction = turistik yer
picnic = piknik
novel = roman
nurse = hemşire
pharmacy = eczane
poison = zehir
detective = dedektif
character = karakter
village = köy
archaeologist = arkeolog
play = tiyatro oyunu; oynamak
shy = utangaç
bear = ayı
baboon = babun (bir maymun türü)
pig = domuz
bin = çöp kutusu
veterinarian = veteriner
accident = kaza
dangerous = tehlikeli
surprising = şaşırtıcı
souvenir = hediyelik eşya
[tabir]
all around the world = dünyanın her yerinde
all over the world = dünyanın her yerinden
famous for = ... ile ünlü
famous with = ... arasında ünlü
live music = canlı müzik
next to = yanında
compared to = ... ile karşılaştırınca
full of = ... ile dolu
short city breaks = kısa şehir tatilleri
for every budget = her bütçeye uygun
got divorced = boşandı
at home = evde
too shy to perform = sahneye çıkamayacak kadar utangaç
detective stories = polisiye hikâyeler
look for food = yiyecek aramak
cause accidents = kazalara yol açmak
get hurt = yaralanmak, zarar görmek
near the beach = plajın yakınında
"""),

    ("final1", "Deneme finali 1", """
[kelime]
building = bina
library = kütüphane
empty = boş
wedding = düğün
architecture = mimarlık
ticket = bilet
seaside = deniz kenarı
windy = rüzgârlı
volcano = yanardağ
waterfall = şelale
scared = korkmuş
rent = kiralamak
camper van = karavan
driving licence = ehliyet
island = ada
northern lights = kuzey ışıkları
noisy = gürültülü
quiet = sessiz
cherry tree = kiraz ağacı
path = patika, yol
lake = göl
castle = kale
hill = tepe
journey = yolculuk
festival = festival
busiest = en yoğun, en kalabalık
expensive = pahalı
boarding school = yatılı okul
strict = sert, katı
oil company = petrol şirketi
pilot = pilot
actress = kadın oyuncu
hut = kulübe
pencil = kurşun kalem
traffic = trafik
rubbish = çöp
bridge = köprü
postman = postacı
visitor = ziyaretçi
electric = elektrikli
safely = güvenle
fountain = çeşme, havuz
hostel = hostel, ucuz konaklama yeri
postcard = kartpostal
[tabir]
a long time = uzun bir süre
all over Europe = Avrupa'nın her yerinde
in the middle of the city = şehrin ortasında
go ice skating = buz pateni yapmak
have picnics = piknik yapmak
washed the dishes = bulaşıkları yıkadı
all the way = bütün yol boyunca
under the ground = yerin altı
get dark = hava kararmak
half a million = yarım milyon
on holiday = tatilde
looked after = baktı, ilgilendi
came out = (kitap, film) çıktı, yayımlandı
all year = bütün yıl
gets busy = kalabalıklaşır
near the station = istasyonun yakınında
"""),

    ("final2", "Deneme finali 2", """
[kelime]
lighthouse = deniz feneri
great-grandfather = büyük dede (dedenin babası)
ship = gemi
prison = hapishane
unusual = sıra dışı
guest = misafir, konuk
receptionist = resepsiyonist
colourful = renkli
aunt = teyze, hala
sand = kum
jacket = ceket
jumper = kazak
camel = deve
tent = çadır
star = yıldız
mountain = dağ
window = pencere
passenger = yolcu
delicious = lezzetli
popular = popüler, sevilen
airport = havalimanı
metro = metro
arrive = varmak
bike path = bisiklet yolu
statue = heykel
surprised = şaşırmış
candle = mum
actor = oyuncu
film director = film yönetmeni
poor = fakir; zavallı
theatre = tiyatro
moustache = bıyık
walking stick = baston
sound = ses
kind = nazik, iyi kalpli; tür
clapped = alkışladı
temperature = sıcaklık
garage = garaj
vegetables = sebzeler
underground = yer altında(ki)
church = kilise
stone = taş
polar bear = kutup ayısı
neighbour = komşu
present = hediye
flight = uçuş
musical = müzikal
[tabir]
turned on the light = ışığı yaktı
turned it off = onu söndürdü, kapattı
in the daytime = gündüz vakti
Are you joking? = Şaka mı yapıyorsun?
Lucky you! = Ne şanslısın!
had to work = çalışmak zorundaydı
got off = (araçtan, hayvandan) indi
look out of the window = pencereden dışarı bakmak
make friends = arkadaş edinmek
24 hours a day = günde 24 saat
costs nothing = bedava
made people laugh = insanları güldürdü
for the first time = ilk kez
for the rest of his life = hayatının geri kalanı boyunca
grow vegetables = sebze yetiştirmek
take a boat tour = tekne turu yapmak
in the city centre = şehir merkezinde
"""),
]
