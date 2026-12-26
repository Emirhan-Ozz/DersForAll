# -*- coding: utf-8 -*-
"""SoFL 1115 final çalışma sitesinin tüm içeriği.

`python build/make.py` bu dosyadan assets/data.js ve audio-src/scripts.json üretir.
Soru: (soru, şıklar, doğru indeks, açıklama). TF sorularında şıklar ["TRUE", "FALSE"].

Final formatı (hocanın örneği): Section 1 = iki kişilik diyalog (10 D/Y), Section 2 = iki kişilik
diyalog (5 abc), 4 okuma metni (5+5 D/Y, 5+5 abc), writing = birinin tatili, en az 120 kelime.
"""
from ornek_metin import METIN

TF = ["TRUE", "FALSE"]
T, F = 0, 1

# Sesler (edge-tts). Anlatıcının sesi hiçbir konuşmacıda kullanılmaz.
# Her diyalogda bir erkek + bir kadın sesi ve farklı aksan var, karışmasınlar diye.
NARRATOR = "en-GB-OliverNeural"


def tf(q, a, exp):
    return {"q": q, "opts": TF, "a": a, "exp": exp}


def mc(q, opts, a, exp):
    return {"q": q, "opts": opts, "a": a, "exp": exp}


EXAMS = []

# ---------------------------------------------------------------------------
# ÖRNEK FİNAL (hocanın örnek sınavı, birebir)
# ---------------------------------------------------------------------------
EXAMS.append({
    "id": "ornek",
    "title": "Örnek final (hocanın)",
    "desc": "Hocanın verdiği örnek final, birebir. Dinleme kaydı hocanın kendi kaydı.",
    "featured": True,
    "listening": {
        "audio": "audio/ornek.mp3",
        "audioNote": "Hocanın kaydı: iki bölüm tek dosyada (11:12). Section 2, 4:29'da başlıyor.",
        "sections": [
            {
                "title": "Section 1",
                "instr": "ARE THE SENTENCES TRUE OR FALSE? LISTEN TO JASON AND ANGELES TALKING ABOUT BUILDINGS. CHOOSE THE CORRECT OPTION.",
                "questions": [
                    tf("The Hoover Building is now a supermarket.", T, "Jason binayı gösterip \"that's a supermarket\" diyor."),
                    tf("The Hoover Building was a factory in the 1930s.", T, "1930'larda fabrika olarak planlanmış, yıllarca fabrika olarak kullanılmış."),
                    tf("Jason’s grandfather worked in the building when he was single.", F, "\"after he married my grandmother\": evlendikten sonra çalışmış, yani bekâr değildi."),
                    tf("Jason’s grandfather produces electrical equipment in the building now.", F, "Geçmişte üretiyordu (\"produced\"), çok uzun zaman önce işi bırakmış. Zamana dikkat: produces / produced."),
                    tf("The Hoover Building opened as a supermarket 13 years ago.", F, "\"about 30 years ago\". Klasik tuzak: thirteen (13) / thirty (30)."),
                    tf("Reina Sofia is an art gallery in Madrid.", T, "Angeles: Madrid'de, \"it's an art gallery now\"."),
                    tf("Jason visited Reina Sofia last year.", T, "Jason geçen yıl Madrid'deyken gezmiş."),
                    tf("Angeles studied modern art.", T, "Angeles modern sanat okuduğunu söylüyor, bu yüzden galeriye sık gidiyor."),
                    tf("Reina Sofia was a hospital in the past and doctors and nurses lived there.", T, "Eskiden hastaneymiş; doktorlar ve hemşireler orada hem yaşamış hem çalışmış."),
                    tf("Reina Sofia opened as a gallery in 1980.", F, "1980'de dönüştürmeye başlamışlar, galeri 1992'de açılmış. İki tarih verilince hangisinin sorulduğuna bak."),
                ],
            },
            {
                "title": "Section 2",
                "instr": "LISTEN TO SIMON AND MARK TALKING ABOUT A TRIP. CHOOSE THE CORRECT OPTION.",
                "questions": [
                    mc("When Simon was younger, he ______.", ["never took vacations with his parents", "enjoyed travelling alone very much", "travelled to many places with his family"], 2, "Ailesiyle tatile çıkıp çıkmadığı soruluyor, \"I went to many places\" diyor."),
                    mc("Baja is ______.", ["on the west of Mexico", "above California", "on the south side of Mexico"], 0, "\"it's on the west side of Mexico\". California'nın altında (güneyinde), ama Meksika'nın batısında."),
                    mc("Which of the following is FALSE about Baja?", ["It is a desert close to the ocean.", "The water comes from the lake.", "There are a lot of cacti on the desert."], 1, "Mavi su okyanustan geliyor; karada su yok, göl de yok."),
                    mc("______ drove 2,000 kilometres.", ["Simon", "Simon’s parents", "Simon and his parents"], 1, "Önce \"I drove\" diyor, sonra düzeltiyor: çok küçükmüş, ailesi sürmüş. Konuşmacının kendini düzeltmesi sık tuzak."),
                    mc("They stayed in Baja for ______.", ["six days", "a long time", "six weeks"], 2, "Süre sorulunca \"Six weeks\" diyor. \"a long time\" da geçiyor ama tam cevap altı hafta."),
                ],
            },
        ],
    },
    "reading": [
        {
            "title": "TEXT 1 — Top 5 food markets",
            "body": METIN[0],
            "questions": [
                tf("There is only seafood in St. Lawrence food market.", F, "\"every kind of meat and seafood\": et de var. \"only\" görünce dikkat."),
                tf("Castries Market has a special hot sauce.", T, "\"try the special sauce – it’s very hot!\""),
                tf("Kreta Ayer Wet Market has only noodles.", F, "\"There is a lot of different food\". Noodle sadece kahvaltı önerisi."),
                tf("La Vucciria is different from many food markets in the world.", T, "Canlı müzik var ve \"There aren’t many markets in the world with live music\"."),
                tf("The food in Borough Market finishes quickly before afternoon.", T, "\"There isn’t much food for sale after 10 a.m.\""),
            ],
        },
        {
            "title": "TEXT 2 — Dublin",
            "body": METIN[1],
            "questions": [
                tf("You can easily go to Dublin Airport from the city centre.", T, "Sadece 10 km: \"it is very easy to reach by bus or taxi\"."),
                tf("Grafton Street is full of restaurants, pubs and cafés.", F, "Bu Temple Bar'ın özelliği. Grafton Street'te mağazalar ve sokak müzisyenleri var."),
                tf("There is a zoo in Phoenix Park.", T, "\"Dublin also has a zoo inside the park.\""),
                tf("It often rains during the summer in Dublin.", T, "\"Dublin is not very hot in summer, and it is often rainy\"."),
                tf("Dublin is a nice city to visit and it is really cheap.", F, "İlk yarı doğru ama \"Dublin is not a very cheap city\". Cümlenin bir yarısı yanlışsa hepsi FALSE."),
            ],
        },
        {
            "title": "TEXT 3 — Agatha Christie",
            "body": METIN[2],
            "questions": [
                mc("The text is mainly about ______.", ["the works and life of Agatha Christie", "why Agatha Christie wrote detective stories", "Agatha Christie’s childhood and family life"], 0, "Metin hem hayatını hem eserlerini anlatıyor. Diğer şıklar yalnızca bir parçası."),
                mc("When she was a child, Agatha Christie ______.", ["hated reading and writing short stories", "studied music with her mother at home", "never went to school like other children"], 2, "\"She did not go to school like most children\". Müziği ergenken çalıştı, okumayı seviyordu."),
                mc("In 1919, ______.", ["Agatha worked in a hospital", "Agatha’s daughter was born", "Agatha Christie got married"], 1, "\"In 1919, she had a daughter named Rosalind.\" Evlilik 1914'te."),
                mc("Hercule Poirot is ______.", ["the name of a detective novel", "a Belgian detective character", "Agatha Christie’s first husband"], 1, "\"her famous character, Hercule Poirot, a Belgian detective\"."),
                mc("Which of the following is FALSE about Agatha Christie?", ["She continued writing until she died in 1976.", "Her second husband was an archaeologist.", "She only wrote novels and short stories."], 2, "\"She also wrote plays, including The Mousetrap\": oyun da yazdı."),
            ],
        },
        {
            "title": "TEXT 4 — Big Animals in Cities",
            "body": METIN[3],
            "src": "Written by Robin Newton, taken from British Council LearnEnglish Teens, simplified by CMDO.",
            "questions": [
                mc("When the waiter saw the bear, ______.", ["he took it to the mountains", "he called the police", "he talked to a veterinarian"], 1, "\"a waiter saw the bear and called the police\". Dağa götüren polis ve veteriner."),
                mc("In Vancouver, ______.", ["you cannot give food to big animals", "people do not like bears in the city", "it is not normal to see a bear in the city"], 2, "\"In Vancouver, it is surprising to see a bear\"."),
                mc("Why do big animals come to cities?", ["They need new home.", "They look for food.", "They look for water."], 1, "\"Big animals usually come into cities to find food.\""),
                mc("Which of the following is FALSE about pigs in Berlin?", ["You can see them in parks.", "Some people help them.", "They go into houses."], 2, "Evlere giren babunlar (Cape Town). Domuzlar parklara, bahçelere ve sokaklara giriyor."),
                mc("Which of the following is TRUE about Moscow?", ["You can see dogs in different parts of the city.", "Everybody likes street dogs in Moscow.", "There are small houses for dogs in parks."], 0, "Parklarda, eski evlerde, pazarlarda ve istasyonlarda yaşıyorlar. \"Many people\" var, \"everybody\" değil; küçük evler parklarda değil insanların bahçelerinde."),
            ],
        },
    ],
    "writing": {
        "name": "Sarah’s holiday",
        "info": [
            ["Place & Time", "Barcelona, Spain / last summer (in July)", ["Barcelona", "summer|July"]],
            ["People & Transport", "with her two best friends / by plane", ["friends", "plane|flew"]],
            ["Place to stay & Time", "a small hotel near the beach / for five days", ["hotel", "five days"]],
            ["Activities", "walk around the city / swim in the sea / take lots of photos / buy souvenirs", ["walked", "swam", "took", "bought"]],
            ["Food & Drink", "eat traditional Spanish food (paella and tapas) / drink fresh orange juice", ["ate", "paella|tapas", "drank", "orange juice"]],
            ["Sightseeing", "see famous buildings (Sagrada Família) and beautiful parks (Park Güell)", ["saw|visited", "Sagrada", "Park G"]],
        ],
        "model": "Last summer, Sarah had a wonderful holiday in Barcelona, Spain. She went there in July with her two best friends. They travelled by plane and the flight was short. They stayed in a small hotel near the beach for five days. The hotel was cheap but very clean. Every morning, they walked around the city and took lots of photos. In the afternoons, they swam in the sea because the weather was hot and sunny. They also bought some souvenirs for their families. Sarah loved the food in Barcelona. They ate traditional Spanish food, like paella and tapas, and they drank fresh orange juice every day. They also went sightseeing. They saw famous buildings, like the Sagrada Família, and beautiful parks, like Park Güell. Sarah was a little tired at the end of the holiday, but she was very happy. She wants to go to Barcelona again next year.",
    },
})

# ---------------------------------------------------------------------------
# DENEME FİNALİ 1
# ---------------------------------------------------------------------------
EXAMS.append({
    "id": "final1",
    "title": "Deneme finali 1",
    "desc": "Dinleme: eski binalar, karavanla İzlanda. Okuma: parklar, Edinburgh, Roald Dahl, arabasız kasabalar. Writing: Tom’un Roma tatili.",
    "listening": {
        "sections": [
            {
                "title": "Section 1",
                "instr": "ARE THE SENTENCES TRUE OR FALSE? LISTEN TO OLIVER AND MARTA TALKING ABOUT BUILDINGS. CHOOSE THE CORRECT OPTION.",
                "voices": {"Marta": "en-GB-HollieNeural", "Oliver": "en-US-AndrewNeural"},
                "script": [
                    ["Marta", "What a beautiful building! What is it, Oliver?"],
                    ["Oliver", "That's Kingsway Station. Well, it was a train station. Now it's the city library."],
                    ["Marta", "A library? Really? It doesn't look like a library!"],
                    ["Oliver", "I know. They built it as a train station in the 1890s, so it was a station for about ninety years."],
                    ["Marta", "Wow. So no trains stop here now?"],
                    ["Oliver", "No. The last train left in 1984. You know, my grandmother worked here. She sold tickets in the 1960s, before she married my grandfather."],
                    ["Marta", "Oh, that's lovely."],
                    ["Oliver", "Yes, and she met him here! He took the same train every morning."],
                    ["Marta", "What a nice story! And when did it open as a library?"],
                    ["Oliver", "Only about twelve years ago. The building was empty for a long time."],
                    ["Marta", "That's interesting. There's a building like that in Lisbon, in my city. It's called the Rosa. It's a hotel now."],
                    ["Oliver", "The Rosa? I know it! I stayed there two years ago, when I was in Lisbon for a friend's wedding. The rooms are amazing."],
                    ["Marta", "Yes, I love that building. I studied architecture at university, and we visited the Rosa in our first year."],
                    ["Oliver", "And what was it before?"],
                    ["Marta", "It was a chocolate factory. About two hundred people worked there. They made chocolate and sold it all over Europe."],
                    ["Oliver", "A chocolate factory! So that's why there was free chocolate in my room!"],
                    ["Marta", "Exactly! They closed the factory in 1995, and then the hotel opened in 2008."],
                ],
                "questions": [
                    tf("Kingsway Station is a library now.", T, "\"it was a train station. Now it's the city library.\""),
                    tf("You can take a train from Kingsway Station today.", F, "\"The last train left in 1984.\" Artık tren durmuyor."),
                    tf("Oliver’s grandmother worked at the station when she was single.", T, "\"before she married my grandfather\": evlenmeden önce, yani bekârken."),
                    tf("Oliver’s grandmother met her husband at the station.", T, "\"she met him here! He took the same train every morning.\""),
                    tf("The library opened about twenty years ago.", F, "\"about twelve years ago\". twelve (12) / twenty (20) tuzağı."),
                    tf("The Rosa is a hotel in Lisbon.", T, "Marta kendi şehri Lizbon'dan söz ediyor: \"It's a hotel now.\""),
                    tf("Oliver stayed at the Rosa last year.", F, "\"I stayed there two years ago\"."),
                    tf("Marta studied architecture at university.", T, "\"I studied architecture at university\"."),
                    tf("The Rosa was a school in the past.", F, "\"It was a chocolate factory.\" Üniversite, Marta'nın okuduğu yer; tuzak orada."),
                    tf("The Rosa opened as a hotel in 1995.", F, "1995'te fabrika kapandı, otel 2008'de açıldı."),
                ],
            },
            {
                "title": "Section 2",
                "instr": "LISTEN TO LAURA AND BEN TALKING ABOUT A TRIP. CHOOSE THE CORRECT OPTION.",
                "voices": {"Ben": "en-US-ChristopherNeural", "Laura": "en-IE-EmilyNeural"},
                "script": [
                    ["Ben", "Laura, when you were a child, did you go on holiday with your family?"],
                    ["Laura", "Yes, every summer. We usually went to the seaside, but one holiday was very different."],
                    ["Ben", "Oh really? Where did you go?"],
                    ["Laura", "We went to Iceland."],
                    ["Ben", "Iceland? Wow! Isn't it very cold there?"],
                    ["Laura", "Well, we went in July, so it wasn't very cold. It was about thirteen degrees, but it was really windy."],
                    ["Ben", "And what does it look like?"],
                    ["Laura", "It's green and black. There are mountains, volcanoes and big waterfalls, but there aren't many trees."],
                    ["Ben", "Volcanoes? Were you scared?"],
                    ["Laura", "No, I wasn't. But my little brother was!"],
                    ["Ben", "How did you travel around?"],
                    ["Laura", "My parents rented a camper van. You know, a small van with beds in it."],
                    ["Ben", "So you didn't stay in hotels?"],
                    ["Laura", "No, never. We slept in the van every night. My parents cooked, and my brother and I washed the dishes."],
                    ["Ben", "Did your dad drive the van?"],
                    ["Laura", "He wanted to, but he forgot his driving licence at home! So my mum drove all the way. There's one big road around the island. It's about one thousand three hundred kilometres."],
                    ["Ben", "Oh no! Your poor mum! What do you remember most about the trip?"],
                    ["Laura", "The hot pools. The water comes from under the ground and it's warm, so you can swim outside when it's cold. And the sun! In July, it doesn't get dark at night. We played football outside at eleven o'clock at night!"],
                    ["Ben", "That sounds amazing. How long did you stay?"],
                    ["Laura", "Ten days. I wanted to stay for a month!"],
                    ["Ben", "So, do you want to go back?"],
                    ["Laura", "Yes, I do. But next time I want to go in winter, because I want to see the northern lights."],
                    ["Ben", "Well, call me when you go. I want to come too!"],
                    ["Laura", "OK!"],
                ],
                "questions": [
                    mc("When Laura was a child, her family usually went to ______.", ["the mountains", "the seaside", "Iceland"], 1, "\"We usually went to the seaside, but one holiday was very different.\" İzlanda bir kerelik."),
                    mc("In July, the weather in Iceland was ______.", ["very cold", "hot and sunny", "windy"], 2, "\"it wasn't very cold ... but it was really windy\"."),
                    mc("Which of the following is FALSE about Iceland?", ["There are a lot of trees.", "There are volcanoes.", "There are big waterfalls."], 0, "\"there aren't many trees\". Yanlış olanı soruyor."),
                    mc("______ drove the camper van.", ["Laura’s mother", "Laura’s father", "Laura’s parents"], 0, "Babası ehliyetini evde unutmuş: \"So my mum drove all the way.\" Karavanı ikisi kiraladı ama anne sürdü."),
                    mc("They stayed in Iceland for ______.", ["a month", "eleven days", "ten days"], 2, "\"Ten days. I wanted to stay for a month!\" Bir ay isteğiydi; on bir, gece futbol oynadıkları saat."),
                ],
            },
        ],
    },
    "reading": [
        {
            "title": "TEXT 1 — Top 5 city parks",
            "body": [
                "Big cities are noisy and busy, but most of them have a quiet, green place in the middle. Here are five of the best city parks in the world! Central Park, in New York, is more than 160 years old. Millions of people visit it every year. In summer you can listen to free concerts, and in winter you can go ice skating. Next, there is Ueno Park in Tokyo, Japan. There are about 1,000 cherry trees here, and in spring they are all pink and white. Families bring food and have picnics under the trees. There is also a zoo and there are some great museums in the park. Stanley Park in Vancouver, Canada is next to the sea. There is a nine-kilometre path around the park, and you can walk or cycle there. Don’t have a bike? No problem, there are bike shops near the park. Ibirapuera Park in São Paulo, Brazil is a good place for people who love art and music. It has museums and a big concert hall, and some of the concerts are free. Finally, there is Hyde Park in London, England. You can go to a café by the lake, take a boat or swim there. Some people even swim in the lake on Christmas morning, and the water is really cold!",
            ],
            "questions": [
                tf("You can go ice skating in Central Park all year.", F, "\"in winter you can go ice skating\": sadece kışın. \"all year\" yanlış yapıyor."),
                tf("The trees in Ueno Park change colour in spring.", T, "\"in spring they are all pink and white\"."),
                tf("You can only walk on the path around Stanley Park.", F, "\"you can walk or cycle there\". \"only\" tuzak."),
                tf("You have to pay for all the concerts in Ibirapuera Park.", F, "\"some of the concerts are free\"."),
                tf("Some people swim in Hyde Park in winter.", T, "\"Some people even swim in the lake on Christmas morning\": Noel kışın."),
            ],
        },
        {
            "title": "TEXT 2 — Edinburgh",
            "body": [
                "Edinburgh is the capital city of Scotland. It is in the east of the country, near the sea. It is not a very big city. About half a million people live there, but every year millions of tourists visit it because it is beautiful and full of history.",
                "Edinburgh Airport is about 13 kilometres from the city centre. You can take a bus or a tram to the centre, and it takes about half an hour. There are also trains from London, and the journey is about four and a half hours.",
                "There are many interesting places to see in Edinburgh. The most famous one is Edinburgh Castle. It is on a high rock in the middle of the city, so you can see it from many different streets. From the castle, you can walk down the Royal Mile, an old street with small shops, cafés and restaurants. If you want to buy clothes, go to Princes Street. It has many big shops and a lovely garden.",
                "The National Museum of Scotland is a great place for a rainy day, and it is free. If you like walking, you can climb Arthur’s Seat. It is a big hill in a park near the city centre. It takes about an hour, and you can see all the city and the sea from the top.",
                "August is the busiest month in Edinburgh because there is a big festival. Actors, musicians and dancers come from all over the world, and there are shows in theatres, in cafés and on the streets. It is difficult to find a hotel room in August, and the rooms are very expensive.",
                "The weather in Edinburgh is often cold and windy, and it is not very hot in summer. Take a jacket with you! But the people are friendly, the streets are beautiful, and there is always something to do.",
            ],
            "questions": [
                tf("More than one million people live in Edinburgh.", F, "\"About half a million people live there\". Milyonlar olan turist sayısı."),
                tf("You can take a tram from the airport to the city centre.", T, "\"You can take a bus or a tram to the centre\"."),
                tf("The Royal Mile is the best place to buy clothes.", F, "Kıyafet için Princes Street öneriliyor. Royal Mile'da küçük dükkânlar, kafeler, restoranlar var."),
                tf("You don’t pay to visit the National Museum of Scotland.", T, "\"it is free\"."),
                tf("It is easy to find a cheap hotel room in August.", F, "Festival yüzünden \"It is difficult to find a hotel room in August, and the rooms are very expensive.\""),
            ],
        },
        {
            "title": "TEXT 3 — Roald Dahl",
            "body": [
                "Roald Dahl was a famous British writer. He was born in 1916 in Cardiff, Wales, but his parents were from Norway. When he was only three years old, his father died, and his mother looked after the family alone. Roald loved his mother’s stories about Norway. Every summer, the family went there on holiday.",
                "Roald went to a boarding school in England when he was nine. He did not like it because the teachers were very strict and he missed his family. But there was one good thing: a chocolate company sometimes sent new chocolate bars to the school, and the students tried them. Years later, he remembered this and wrote Charlie and the Chocolate Factory.",
                "After school, he did not go to university. He wanted to travel, so he worked for an oil company in Africa. When the Second World War started, he became a pilot. In 1940, his plane crashed in the desert and he was in hospital for months. His first story was about his life as a pilot.",
                "In 1953, he married an American actress, Patricia Neal, and they had five children. Every night, he told his children stories before they went to sleep. Some of these stories became books. James and the Giant Peach came out in 1961, and Matilda came out in 1988.",
                "Roald Dahl wrote his books in a small hut in his garden. He always sat in the same old chair and wrote with a yellow pencil. Nobody cleaned the hut, and his children could not go in! He died in 1990, when he was 74. Today, children all over the world read his books, and many of them are also films.",
            ],
            "questions": [
                mc("The text is mainly about ______.", ["Roald Dahl’s job in Africa", "the life of a famous writer", "how to write books for children"], 1, "Doğumundan ölümüne hayatı anlatılıyor. Afrika sadece bir paragrafta geçiyor."),
                mc("When Roald was a child, he ______.", ["lived with his father in Norway", "enjoyed his time at boarding school", "went to Norway in the summers"], 2, "\"Every summer, the family went there on holiday.\" Babası o üç yaşındayken öldü, okulu sevmedi."),
                mc("In 1940, ______.", ["he had a plane accident", "he got married", "he started working in Africa"], 0, "\"In 1940, his plane crashed in the desert\". Evlilik 1953'te."),
                mc("Patricia Neal was ______.", ["a character in a book", "Roald Dahl’s mother", "an actress from the USA"], 2, "\"he married an American actress, Patricia Neal\"."),
                mc("Which of the following is FALSE about Roald Dahl?", ["He studied at university after school.", "He told stories to his children at night.", "He wrote his books in the garden."], 0, "\"After school, he did not go to university.\" Bahçedeki kulübede yazıyordu."),
            ],
        },
        {
            "title": "TEXT 4 — Towns without Cars",
            "body": [
                "Can you imagine a town with no cars? No traffic, no noise and no car parks! In most places this is impossible, but in some towns around the world people live without cars every day. How do they go to work, carry their shopping or visit their friends?",
                "Mackinac Island is a small island in the north of the USA. There are no cars there because in 1898 people said cars were dangerous for their horses. Today, about 500 people live on the island all year. They walk, ride bikes or use horses. In winter there is a lot of snow, so they use snowmobiles. Horses even carry the rubbish and the hotel guests’ bags!",
                "Giethoorn is a village in the Netherlands. In the old part of the village there are no roads for cars, only water and small paths. People travel by boat, and there are more than 170 small bridges. Even the postman comes by boat! The village is very quiet in the mornings, but in summer it gets busy because thousands of tourists come to see it.",
                "Zermatt is a town in the mountains of Switzerland. Visitors cannot drive into the town. They leave their cars in the next village and take a train for 12 minutes. In Zermatt, there are small electric taxis and buses, so the air is very clean. People come here to ski in winter and to walk in the mountains in summer.",
                "Life without cars is not always easy. It is slow, and sometimes you have to carry heavy bags. But people in these towns say that they are healthy and happy, and their children can play safely in the streets.",
            ],
            "questions": [
                mc("There are no cars on Mackinac Island because ______.", ["people thought cars were bad for the horses", "there is a lot of snow all year", "cars are very expensive there"], 0, "\"people said cars were dangerous for their horses\"."),
                mc("In Giethoorn, ______.", ["there are no bridges", "the postman uses a boat", "it is quiet all summer"], 1, "\"Even the postman comes by boat!\" 170'ten fazla köprü var, yazın kalabalık."),
                mc("How do visitors get to Zermatt?", ["By car", "By electric taxi", "By train"], 2, "Arabayı yan köyde bırakıp \"take a train for 12 minutes\". Elektrikli taksiler kasabanın içinde."),
                mc("Which of the following is FALSE about Zermatt?", ["The air is clean.", "It is next to the sea.", "People ski there in winter."], 1, "\"a town in the mountains of Switzerland\"."),
                mc("Which of the following is TRUE according to the text?", ["Life in these towns is always easy.", "Only tourists walk in these towns.", "Children can play in the streets in these towns."], 2, "\"their children can play safely in the streets\". \"Life without cars is not always easy.\""),
            ],
        },
    ],
    "writing": {
        "name": "Tom’s holiday",
        "info": [
            ["Place & Time", "Rome, Italy / last spring (in April)", ["Rome", "spring|April"]],
            ["People & Transport", "with his cousin / by train", ["cousin", "train"]],
            ["Place to stay & Time", "a cheap hostel near the station / for four days", ["hostel", "four days"]],
            ["Activities", "rent bikes / visit museums / meet new people / buy postcards", ["rented", "visited", "met", "bought"]],
            ["Food & Drink", "eat pizza and ice cream / drink Italian coffee", ["ate", "pizza", "drank", "coffee"]],
            ["Sightseeing", "see famous places (the Colosseum) and old fountains (the Trevi Fountain)", ["saw|visited", "Colosseum", "Trevi"]],
        ],
        "model": "Last spring, Tom had a great holiday in Rome, Italy. He went there in April with his cousin. They travelled by train and the journey was long, but it was fun. They stayed in a cheap hostel near the station for four days. The hostel was small, but it was clean and friendly. They met new people there and talked to them every evening. On the first day, they rented bikes and rode around the city. The weather was warm and sunny. They also visited two museums and bought postcards for their friends. The food was delicious. They ate pizza and ice cream every day, and they drank Italian coffee in small cafés. They saw famous places, like the Colosseum, and old fountains, like the Trevi Fountain. Tom took a photo in front of the fountain. He was sad on the last day because he didn't want to go home. He had a wonderful time in Rome.",
    },
})

# ---------------------------------------------------------------------------
# DENEME FİNALİ 2
# ---------------------------------------------------------------------------
EXAMS.append({
    "id": "final2",
    "title": "Deneme finali 2",
    "desc": "Dinleme: sıra dışı oteller, Sahra Çölü. Okuma: tren yolculukları, Kopenhag, Charlie Chaplin, zor yerlerde yaşam. Writing: Emma’nın New York tatili.",
    "listening": {
        "sections": [
            {
                "title": "Section 1",
                "instr": "ARE THE SENTENCES TRUE OR FALSE? LISTEN TO ADAM AND LUCIA TALKING ABOUT UNUSUAL HOTELS. CHOOSE THE CORRECT OPTION.",
                "voices": {"Adam": "en-US-ChristopherNeural", "Lucia": "en-US-AriaNeural"},
                "script": [
                    ["Adam", "Lucia, look at this photo. Do you know what this is?"],
                    ["Lucia", "Hmm. It's a lighthouse, isn't it?"],
                    ["Adam", "Well, it was a lighthouse. Now it's a small hotel."],
                    ["Lucia", "A hotel in a lighthouse? That's so cool! Where is it?"],
                    ["Adam", "It's in Scotland, near my parents' village. They built it in 1875, and my great-grandfather worked there in the 1920s. He lived there with his wife and their three children."],
                    ["Lucia", "Wow! What did he do?"],
                    ["Adam", "He turned on the light every evening and helped the ships. It was a hard job because he worked at night and slept in the daytime."],
                    ["Lucia", "And does the light still work?"],
                    ["Adam", "No, they turned it off in 1990. The hotel opened about fifteen years ago."],
                    ["Lucia", "How many rooms are there?"],
                    ["Adam", "Only five. It's quite expensive, but breakfast is free, and you can see the sea from every room."],
                    ["Lucia", "You know, there's an unusual hotel in my town too, in the north of Spain. It was a prison!"],
                    ["Adam", "A prison? Are you joking?"],
                    ["Lucia", "No, I'm not! It was a prison for a hundred years, and it closed in 1985. Now it's a cheap hotel for young people. Most of the guests are students."],
                    ["Adam", "Did you stay there?"],
                    ["Lucia", "No, but I worked there last summer. I was a receptionist."],
                    ["Adam", "Really? Are the rooms small?"],
                    ["Lucia", "Yes, they're very small, but they're clean and colourful. And the old kitchen is a café now. Their hot chocolate is great!"],
                    ["Adam", "OK, now I want to stay in a prison!"],
                ],
                "questions": [
                    tf("The lighthouse in the photo is a hotel now.", T, "\"it was a lighthouse. Now it's a small hotel.\""),
                    tf("Adam’s great-grandfather lived in the lighthouse alone.", F, "\"He lived there with his wife and their three children.\""),
                    tf("Adam’s great-grandfather worked in the daytime.", F, "\"he worked at night and slept in the daytime\"."),
                    tf("The light in the lighthouse still works.", F, "\"No, they turned it off in 1990.\""),
                    tf("Guests don’t pay for breakfast in the lighthouse hotel.", T, "\"breakfast is free\"."),
                    tf("There are fifteen rooms in the lighthouse hotel.", F, "\"Only five.\" On beş, otelin kaç yıl önce açıldığı: five / fifteen tuzağı."),
                    tf("The hotel in Lucia’s town was a prison in the past.", T, "\"It was a prison for a hundred years\"."),
                    tf("The prison closed in 1985.", T, "\"it closed in 1985\"."),
                    tf("Lucia worked in the hotel last summer.", T, "\"I worked there last summer. I was a receptionist.\""),
                    tf("The rooms in the old prison are big and colourful.", F, "Renkliler ama \"very small\". Yarısı yanlışsa FALSE."),
                ],
            },
            {
                "title": "Section 2",
                "instr": "LISTEN TO KEVIN AND NINA TALKING ABOUT A TRIP. CHOOSE THE CORRECT OPTION.",
                "voices": {"Kevin": "en-US-AndrewNeural", "Nina": "en-AU-NatashaNeural"},
                "script": [
                    ["Kevin", "Nina, what was your best holiday when you were younger?"],
                    ["Nina", "That's easy. My trip to Morocco with my aunt."],
                    ["Kevin", "With your aunt? Not with your parents?"],
                    ["Nina", "No. My parents had to work that summer, so my aunt took me with her. I was thirteen."],
                    ["Kevin", "Lucky you! Where in Morocco did you go?"],
                    ["Nina", "First, we stayed in Marrakesh for two days. Then we went to the desert, the Sahara. It's in the south of the country."],
                    ["Kevin", "The Sahara! What was it like?"],
                    ["Nina", "Orange! There was only sand. No trees, no houses, no roads, nothing."],
                    ["Kevin", "And it was very hot, right?"],
                    ["Nina", "Well, in the daytime, yes. It was about thirty-five degrees. But at night it was really cold. I wore my jacket and two jumpers!"],
                    ["Kevin", "Really? I didn't know that. How did you get to the desert?"],
                    ["Nina", "By bus. It took ten hours, because the roads in the mountains are very slow. And then, for the last hour, we rode camels."],
                    ["Kevin", "You rode a camel? Was it fun?"],
                    ["Nina", "For me, yes. But my aunt hated it! She got off and walked next to her camel."],
                    ["Kevin", "Ha ha! Poor woman. And where did you sleep?"],
                    ["Nina", "In a big tent, with a family from the desert. They cooked dinner for us, and after dinner they played music and we all danced."],
                    ["Kevin", "That sounds wonderful. What do you remember most?"],
                    ["Nina", "The sky at night. There are no lights in the desert, so you can see thousands of stars."],
                    ["Kevin", "How long did you stay in the desert?"],
                    ["Nina", "Only three nights. But the whole holiday was nine days."],
                    ["Kevin", "And do you want to go again?"],
                    ["Nina", "Definitely. But this time, without my aunt!"],
                ],
                "questions": [
                    mc("Nina went to Morocco ______.", ["with her aunt", "with her parents", "alone"], 0, "\"My trip to Morocco with my aunt.\" Ailesi çalışmak zorundaydı."),
                    mc("At night, the desert was ______.", ["about 35 degrees", "very windy", "really cold"], 2, "\"at night it was really cold\". 35 derece gündüzdü."),
                    mc("Which of the following is FALSE about Nina’s trip?", ["She stayed in Marrakesh first.", "She went to the desert by plane.", "She slept in a tent."], 1, "Çöle otobüsle gitti: \"By bus. It took ten hours\"."),
                    mc("______ didn’t like riding a camel.", ["Nina", "Nina’s aunt", "The family from the desert"], 1, "\"my aunt hated it!\" Nina için eğlenceliydi."),
                    mc("They stayed in the desert for ______.", ["two days", "nine days", "three nights"], 2, "\"Only three nights.\" İki gün Marakeş, dokuz gün bütün tatil."),
                ],
            },
        ],
    },
    "reading": [
        {
            "title": "TEXT 1 — Top 5 train journeys",
            "body": [
                "Planes are fast, but trains are more fun! You can relax, meet new people and look out of the window. Here are five of the best train journeys in the world. The West Highland Line in Scotland goes from Glasgow to the sea. It goes past lakes and mountains, and over a famous bridge. You can see this bridge in the Harry Potter films. The Glacier Express in Switzerland is an express train, but it is very slow! It travels through the mountains for eight hours and goes over 291 bridges. The windows are really big, so take your camera. The Trans-Siberian Railway in Russia is the longest train line in the world. It goes from Moscow to Vladivostok, and the journey takes about seven days. People sleep, eat and make friends on the train. The Ghan crosses Australia from the south to the north. It is nearly 3,000 kilometres long. The train stops on the way and passengers can visit the desert. The tickets are expensive, but the food is delicious. Finally, the Eastern Express in Turkey goes from Ankara to Kars, and it takes about a day. It is very popular with young people in winter because everything outside is white with snow. Buy your ticket early, because there aren’t many tickets left in January!",
            ],
            "questions": [
                tf("There is a bridge from the Harry Potter films on the West Highland Line.", T, "\"You can see this bridge in the Harry Potter films.\""),
                tf("The Glacier Express is a very fast train.", F, "Adı express ama \"it is very slow!\""),
                tf("The Trans-Siberian journey takes about one week.", T, "\"about seven days\" = bir hafta. Farklı kelimeyle aynı anlam."),
                tf("Passengers can’t get off the Ghan before the last station.", F, "\"The train stops on the way and passengers can visit the desert.\""),
                tf("The Eastern Express is popular only in summer.", F, "\"very popular with young people in winter\"."),
            ],
        },
        {
            "title": "TEXT 2 — Copenhagen",
            "body": [
                "Copenhagen is the capital city of Denmark. It is on the east coast of the country, on an island. More than 600,000 people live in the city. It is not as big as London or Paris, but many people say it is one of the best cities to live in.",
                "The airport is only eight kilometres from the city centre. You can take the metro, and you are in the centre in about 15 minutes. The metro works 24 hours a day, so it is not a problem if your plane arrives at night.",
                "The most popular way to travel in Copenhagen is by bike. There are more bikes than cars in the city! People cycle to work, to school and to the supermarket, even when it rains or snows. Visitors can rent bikes too, and there are safe bike paths everywhere.",
                "There are a lot of things to see. Nyhavn is an old street next to the water, with colourful houses, cafés and boats. Tivoli Gardens is a famous park in the city centre. It opened in 1843, and it has games, restaurants and beautiful flowers. The Little Mermaid is a statue by the sea. Thousands of tourists visit it every day, but some of them are surprised because it is very small.",
                "In summer, the days are long and people swim in the clean water in the middle of the city. In winter, it is dark and cold, and people stay at home with candles, hot drinks and good friends. Danish people have a special word for this: hygge.",
                "Copenhagen is an expensive city. A coffee or a sandwich costs a lot, and hotels are not cheap. But some museums are free one day a week, and walking around the city costs nothing!",
            ],
            "questions": [
                tf("You can take the metro from the airport at night.", T, "\"The metro works 24 hours a day\"."),
                tf("People in Copenhagen don’t cycle in bad weather.", F, "\"even when it rains or snows\": kötü havada da biniyorlar."),
                tf("Tivoli Gardens is outside the city.", F, "\"a famous park in the city centre\"."),
                tf("The Little Mermaid is a very big statue.", F, "\"some of them are surprised because it is very small\"."),
                tf("You can swim in the city in summer.", T, "\"people swim in the clean water in the middle of the city\"."),
            ],
        },
        {
            "title": "TEXT 3 — Charlie Chaplin",
            "body": [
                "Charlie Chaplin was a famous actor and film director. He was born in London in 1889. His parents were singers, but the family was very poor. His father left home when Charlie was a small child, and his mother was often ill. Charlie and his brother Sydney sometimes lived in a home for poor children.",
                "Charlie started working in the theatre when he was a child. He danced, sang and made people laugh. In 1910, he went to the USA with a theatre group. People there loved him, and a few years later he started making films. In 1914, he played “the Tramp” for the first time. The Tramp was a poor but kind man with a small moustache, a black hat, big shoes and a walking stick. Soon, everybody in the world knew him.",
                "At that time, films had no sound, so Charlie told his stories with his face and his body. He did not only act. He also wrote and directed his films, and he even wrote music for them. In 1919, he started a film company with three friends. His most famous films are The Kid, Modern Times and The Great Dictator.",
                "In 1943, he married Oona O’Neill. She was his fourth wife, and they had eight children. In the 1950s, the family left the USA and moved to a big house in Switzerland. Charlie lived there for the rest of his life.",
                "In 1972, he went back to the USA and got a special Oscar. The people in the theatre stood up and clapped for twelve minutes! Charlie Chaplin died on Christmas Day in 1977. He was 88 years old. Today, people still watch his films and laugh.",
            ],
            "questions": [
                mc("The text is mainly about ______.", ["the history of films in the USA", "Charlie Chaplin’s life and work", "Charlie Chaplin’s wives and children"], 1, "Çocukluğundan ölümüne hayatı ve filmleri anlatılıyor."),
                mc("When Charlie was a child, ______.", ["his family was rich", "he lived in the USA", "he worked in the theatre"], 2, "\"Charlie started working in the theatre when he was a child.\" Ailesi çok fakirdi, ABD'ye 1910'da gitti."),
                mc("“The Tramp” was ______.", ["a character in his films", "his brother’s name", "a theatre in London"], 0, "\"In 1914, he played 'the Tramp' for the first time.\" Bir film karakteri."),
                mc("In the 1950s, Charlie ______.", ["got a special Oscar", "moved to Switzerland", "married Oona O’Neill"], 1, "\"In the 1950s, the family left the USA and moved to a big house in Switzerland.\" Oscar 1972, evlilik 1943."),
                mc("Which of the following is FALSE about Charlie Chaplin?", ["He wrote music for his films.", "He had eight children with Oona.", "He was only an actor."], 2, "\"He did not only act. He also wrote and directed his films\"."),
            ],
        },
        {
            "title": "TEXT 4 — Extreme Places to Live",
            "body": [
                "Some places are too hot, too cold or too dark, but people still live there. How do they do it? Here are three towns with very difficult weather.",
                "Oymyakon is a small village in the east of Russia. About 500 people live there, and it is one of the coldest places in the world. In winter, the temperature is often -50 ºC. Schools only close when it is colder than -52 ºC! People keep their cars in warm garages, because the cars don’t start in the cold. It is very difficult to grow vegetables there, so people eat a lot of meat and fish.",
                "Coober Pedy is a town in the desert in Australia. In summer, it is sometimes more than 45 ºC. So, what do people do? They live under the ground! More than half of the people have underground houses, because it is about 24 ºC there all year. There are also underground shops, hotels and churches. The first people came here in 1915 to look for opals, a kind of beautiful stone, and people still find them today.",
                "Longyearbyen is a town on an island in the north of Norway. From November to January, the sun never comes up, and it is dark all day. In summer, it is the opposite: the sun never goes down. There are polar bears near the town, so it is dangerous to walk outside the town alone. Another interesting thing is that people cannot have cats there, because cats are dangerous for the birds.",
                "Life is not easy in these places, but many people do not want to leave. They say that their towns are quiet, the neighbours are friendly and they always help each other.",
            ],
            "questions": [
                mc("In Oymyakon, schools close when it is ______.", ["-50 ºC", "colder than -52 ºC", "dark all day"], 1, "\"Schools only close when it is colder than -52 ºC!\" -50 sıradan bir kış günü."),
                mc("Why do people in Coober Pedy live under the ground?", ["Because it is not very hot there.", "Because houses are cheaper there.", "Because there are dangerous animals outside."], 0, "Dışarısı 45 derece, yerin altı \"about 24 ºC there all year\"."),
                mc("In Longyearbyen, ______.", ["it is dark in summer", "you can see polar bears in the shops", "you cannot have a cat"], 2, "\"people cannot have cats there, because cats are dangerous for the birds\". Karanlık olan kış."),
                mc("Which of the following is FALSE about Coober Pedy?", ["It is in the desert.", "All the people live underground.", "There are hotels under the ground."], 1, "\"More than half of the people\": yarısından fazlası, hepsi değil. \"All\" tuzak."),
                mc("People in these three towns ______.", ["often like living there", "all want to move to big cities", "don’t know their neighbours"], 0, "\"many people do not want to leave\". Komşular yardımsever."),
            ],
        },
    ],
    "writing": {
        "name": "Emma’s holiday",
        "info": [
            ["Place & Time", "New York, USA / last winter (in December)", ["New York", "winter|December"]],
            ["People & Transport", "with her parents and brother / by plane", ["parents", "brother", "plane|flew"]],
            ["Place to stay & Time", "a big hotel in the city centre / for a week", ["hotel", "week|seven days"]],
            ["Activities", "go ice skating / watch a musical / take a boat tour / buy presents", ["went ice skating|ice skating|skated", "watched|saw a musical", "took", "bought"]],
            ["Food & Drink", "eat hamburgers and cheesecake / drink hot chocolate", ["ate", "hamburger|cheesecake", "drank", "hot chocolate"]],
            ["Sightseeing", "see famous places (the Statue of Liberty) and tall buildings (the Empire State Building)", ["saw|visited", "Statue of Liberty", "Empire State"]],
        ],
        "model": "Last winter, Emma had a fantastic holiday in New York, USA. She went there in December with her parents and her brother. They travelled by plane, and the flight was very long. They stayed in a big hotel in the city centre for a week. Their room was on the twentieth floor, so they saw all the city lights at night. It was very cold and it snowed a lot, but they were not bored. They went ice skating in Central Park and they watched a musical on Broadway. They also took a boat tour and bought presents for their friends. They ate hamburgers and cheesecake, and they drank hot chocolate because the weather was cold. They saw famous places, like the Statue of Liberty, and tall buildings, like the Empire State Building. Emma liked the Statue of Liberty most. It was the best holiday of her life, and she wants to visit New York again.",
    },
})
