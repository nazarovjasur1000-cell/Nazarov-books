/* Nazarov books: kitoblar va do'kon sozlamalari.
   Kitob qo'shish: ro'yxat oxiriga yangi qator qo'shing (id takrorlanmasin).
   Kitob sotuvdan olish: "available": false. Rasm: covers/ papkasiga qo'ying va "img" ga yo'lini yozing. */

window.NB_CONFIG = {
  name: "Nazarov books",
  telegram: "Nazarov_J",                       // Telegram username, @ belgisiz. Bo'sh bo'lsa buyurtma tugmasi ishlamaydi.
  phone: "",                          // telefon raqam, masalan: "+998 90 123 45 67". Bo'sh bo'lsa ko'rsatilmaydi.
  address: "",
  hours: "",
  deliveryFee: 10000,                 // so'm
  freeFrom: 199900,                   // shu summadan yuqori buyurtmada yetkazish bepul
  deliveryDays: "2-3 kun",
  sample: true                        // true: sahifada \"namunaviy ma'lumot\" belgisi chiqadi. Haqiqiy ma'lumot kiritgach false qiling.
};

window.NB_GENRES = ["O'zbek adabiyoti", "Jahon adabiyoti", "Psixologiya", "Bilim va hayot", "San'at va til", "Moliya va texnika"];

window.NB_BOOKS = [
  {"id": 1, "title": "Andijon hikoyalari", "author": "Abdulla Qahhor", "genre": "O'zbek adabiyoti", "price": 70000, "available": true, "img": "covers/01.jpg", "w": 186, "h": 187, "desc": "Kichik hikoyalar to'plami: shahar hayoti, oddiy odamlar va ularning qismati."},
  {"id": 2, "title": "Qutlug' qon", "author": "Oybek", "genre": "O'zbek adabiyoti", "price": 45000, "available": true, "img": "covers/02.jpg", "w": 187, "h": 187, "desc": "Tarixiy roman: og'ir davrdagi oddiy odamlarning kurashi va sinovlari."},
  {"id": 3, "title": "Shum bola", "author": "G'afur G'ulom", "genre": "O'zbek adabiyoti", "price": 80000, "available": true, "img": "covers/03.jpg", "w": 211, "h": 187, "desc": "Bolalik xotiralariga asoslangan hajviy va mehrli qissa."},
  {"id": 4, "title": "Yulduzli tunlar", "author": "Mirtemir", "genre": "O'zbek adabiyoti", "price": 55000, "available": true, "img": "covers/04.jpg", "w": 189, "h": 187, "desc": "She'rlar to'plami: tabiat, sevgi va tun go'zalligi haqida."},
  {"id": 5, "title": "Dengiz chiroqlari", "author": "Hamid Olimjon", "genre": "O'zbek adabiyoti", "price": 90000, "available": true, "img": "covers/05.jpg", "w": 191, "h": 187, "desc": "She'riy to'plam: dengiz, kuch va umid mavzusida."},
  {"id": 6, "title": "O'tkan kunlar", "author": "Ibrohim Rahimov", "genre": "O'zbek adabiyoti", "price": 65000, "available": true, "img": "covers/06.jpg", "w": 186, "h": 180, "desc": "O'tgan kunlar, sevgi va burch haqida o'ylantiradigan asar."},
  {"id": 7, "title": "Sariq devni minish", "author": "Abdulla Qahhor", "genre": "O'zbek adabiyoti", "price": 40000, "available": true, "img": "covers/07.jpg", "w": 195, "h": 180, "desc": "Satirik roman: kulgi orqali hayotdagi muhim savollar."},
  {"id": 8, "title": "Kecha va kunduz", "author": "Cho'lpon", "genre": "O'zbek adabiyoti", "price": 75000, "available": true, "img": "covers/08.jpg", "w": 198, "h": 180, "desc": "Tarixiy roman: o'zgarish davridagi inson taqdirlari."},
  {"id": 9, "title": "Mehribon xalqim", "author": "Ulug'bek Hamdam", "genre": "O'zbek adabiyoti", "price": 50000, "available": true, "img": "covers/09.jpg", "w": 194, "h": 180, "desc": "Xalq va yurt haqida iliq, ommabop kitob."},
  {"id": 10, "title": "Besh bolali oila", "author": "To'xta Boboyev", "genre": "O'zbek adabiyoti", "price": 85000, "available": true, "img": "covers/10.jpg", "w": 191, "h": 180, "desc": "Katta oila hayoti haqida mehrli va kulgili hikoya."},
  {"id": 11, "title": "Dunyoning ishlari", "author": "O'tkir Hoshimov", "genre": "O'zbek adabiyoti", "price": 60000, "available": true, "img": "covers/11.jpg", "w": 193, "h": 184, "desc": "Hayot, oila va insoniy qadriyatlar haqida mehrli hikoyalar."},
  {"id": 12, "title": "Sariq bola", "author": "Asqad Muxtor", "genre": "O'zbek adabiyoti", "price": 35000, "available": true, "img": "covers/12.jpg", "w": 191, "h": 184, "desc": "Bolalik va o'smirlik haqida samimiy qissa."},
  {"id": 13, "title": "Oqshom sirlari", "author": "Erkin Azam", "genre": "O'zbek adabiyoti", "price": 70000, "available": true, "img": "covers/13.jpg", "w": 195, "h": 184, "desc": "Tun va sirlar, jumboq va sarguzasht sevuvchilar uchun."},
  {"id": 14, "title": "Sevgi maktubi", "author": "Zulfiya", "genre": "O'zbek adabiyoti", "price": 45000, "available": true, "img": "covers/14.jpg", "w": 198, "h": 184, "desc": "Sevgi, intizorlik va xatlar haqida she'riy kitob."},
  {"id": 15, "title": "Toshkent imsollari", "author": "Abdulla Qahhor", "genre": "O'zbek adabiyoti", "price": 80000, "available": true, "img": "covers/15.jpg", "w": 187, "h": 184, "desc": "Toshkent hayoti va shahar odamlari haqida hikoyalar."},
  {"id": 16, "title": "O'tkan kunlar", "author": "A. Qodiriy", "genre": "O'zbek adabiyoti", "price": 55000, "available": true, "img": "covers/16.jpg", "w": 193, "h": 172, "desc": "O'zbek adabiyotining mashhur tarixiy romani: sevgi va taqdir hikoyasi."},
  {"id": 17, "title": "Mehr asrari", "author": "I. Rahimov", "genre": "O'zbek adabiyoti", "price": 90000, "available": true, "img": "covers/17.jpg", "w": 186, "h": 172, "desc": "Mehr, oila va ichki dunyo haqida o'quvchini o'ylatadigan asar."},
  {"id": 18, "title": "Urush va tinchlik", "author": "Lev Tolstoy", "genre": "Jahon adabiyoti", "price": 65000, "available": true, "img": "covers/18.jpg", "w": 206, "h": 172, "desc": "Jahon adabiyotining buyuk romani: urush va tinch hayot ichidagi insonlar."},
  {"id": 19, "title": "Jinoyat va jazo", "author": "Fyodor Dostoyevskiy", "genre": "Jahon adabiyoti", "price": 40000, "available": true, "img": "covers/19.jpg", "w": 187, "h": 172, "desc": "Vijdon, ruhiy zo'riqish va jazo haqida klassik roman."},
  {"id": 20, "title": "Tom Soyerning sarguzashtlari", "author": "Mark Tven", "genre": "Jahon adabiyoti", "price": 75000, "available": true, "img": "covers/20.jpg", "w": 192, "h": 172, "desc": "Bolalik, o'yin va sarguzasht haqida kulgili klassik asar."},
  {"id": 21, "title": "IT", "author": "Stefen King", "genre": "Jahon adabiyoti", "price": 50000, "available": true, "img": "covers/21.jpg", "w": 188, "h": 149, "desc": "Qo'rquv va do'stlik haqida mashhur dahshat romani."},
  {"id": 22, "title": "Da Vinci kodi", "author": "Dan Brown", "genre": "Jahon adabiyoti", "price": 85000, "available": true, "img": "covers/22.jpg", "w": 194, "h": 149, "desc": "Sirli ishoralar va jumboqlarga to'la sarguzasht roman."},
  {"id": 23, "title": "Garri Potter va sehrgar toshi", "author": "J.K. Rowling", "genre": "Jahon adabiyoti", "price": 60000, "available": true, "img": "covers/23.jpg", "w": 197, "h": 149, "desc": "Sehr maktabiga kirgan bola haqida mashhur fantastik qissa."},
  {"id": 24, "title": "1984", "author": "Jorj Orvel", "genre": "Jahon adabiyoti", "price": 35000, "available": true, "img": "covers/24.jpg", "w": 193, "h": 149, "desc": "Nazorat va erkinlik haqida mashhur antiutopik roman."},
  {"id": 25, "title": "Kichkina prins", "author": "Antoine de Saint-Exupéry", "genre": "Jahon adabiyoti", "price": 70000, "available": true, "img": "covers/25.jpg", "w": 192, "h": 149, "desc": "Do'stlik va muhabbat haqida kattalar ham sevadigan ertak."},
  {"id": 26, "title": "Bizning baxtimiz", "author": "Nodirbek Hayitmetov", "genre": "O'zbek adabiyoti", "price": 45000, "available": true, "img": "covers/26.jpg", "w": 193, "h": 150, "desc": "Oddiy kundalik baxt haqida hikoyalar."},
  {"id": 27, "title": "Ikki eshik orasi", "author": "O'tkir Hoshimov", "genre": "O'zbek adabiyoti", "price": 80000, "available": true, "img": "covers/27.jpg", "w": 192, "h": 150, "desc": "Hayotdagi tanlov va qaror haqida roman."},
  {"id": 28, "title": "Ot kishining orzusi", "author": "To'xta Boboyev", "genre": "O'zbek adabiyoti", "price": 55000, "available": true, "img": "covers/28.jpg", "w": 201, "h": 150, "desc": "Ot, sadoqat va orzu haqida samimiy hikoya."},
  {"id": 29, "title": "Inson baxti", "author": "G'afur G'ulom", "genre": "O'zbek adabiyoti", "price": 90000, "available": true, "img": "covers/29.jpg", "w": 192, "h": 150, "desc": "Baxt nima ekanligi haqida o'ylantiruvchi hikoyalar."},
  {"id": 30, "title": "Sohibqiron izidan", "author": "Erkin A'zam", "genre": "O'zbek adabiyoti", "price": 65000, "available": true, "img": "covers/30.jpg", "w": 186, "h": 150, "desc": "Tarixiy shaxs izidan borgan sayohat va mulohazalar."},
  {"id": 31, "title": "Bahor kelganda", "author": "Shukur Xolmirzayev", "genre": "O'zbek adabiyoti", "price": 40000, "available": true, "img": "covers/31.jpg", "w": 193, "h": 105, "desc": "Bahor, qishloq hayoti va yangi umidlar haqida."},
  {"id": 32, "title": "Qora buloq", "author": "Hasan Murod", "genre": "O'zbek adabiyoti", "price": 75000, "available": true, "img": "covers/32.jpg", "w": 198, "h": 105, "desc": "Tabiat va sirlar fonidagi sarguzasht."},
  {"id": 33, "title": "Yolg'iz yurak", "author": "Rauf Parfi", "genre": "O'zbek adabiyoti", "price": 50000, "available": true, "img": "covers/33.jpg", "w": 190, "h": 105, "desc": "Yolg'izlik va sevgi haqida she'rlar."},
  {"id": 34, "title": "O'zingizni anglang", "author": "Kichik psixologiya", "genre": "Psixologiya", "price": 85000, "available": true, "img": "covers/34.jpg", "w": 197, "h": 105, "desc": "O'zini tushunish va ichki muvozanat haqida qo'llanma."},
  {"id": 35, "title": "Maqsad sari birga", "author": "Motivatsiya", "genre": "Psixologiya", "price": 60000, "available": true, "img": "covers/35.jpg", "w": 186, "h": 105, "desc": "Maqsad qo'yish va unga bosqichma-bosqich yetish bo'yicha kitob."},
  {"id": 36, "title": "Baxt sirlari", "author": "Odam psixologiyasi", "genre": "Psixologiya", "price": 35000, "available": true, "img": "covers/36.jpg", "w": 194, "h": 100, "desc": "Baxtli bo'lish odatlari haqida oddiy tilda yozilgan kitob."},
  {"id": 37, "title": "Sog'lom hayot: baxt kaliti", "author": "Salomatlik kitobi", "genre": "Bilim va hayot", "price": 70000, "available": true, "img": "covers/37.jpg", "w": 199, "h": 100, "desc": "Sog'lom ovqatlanish va kundalik odatlar bo'yicha maslahatlar."},
  {"id": 38, "title": "O'zbekiston tarixi", "author": "Tarix", "genre": "Bilim va hayot", "price": 45000, "available": true, "img": "covers/38.jpg", "w": 191, "h": 100, "desc": "Qadimdan hozirgi kungacha tarix bo'yicha ommabop kitob."},
  {"id": 39, "title": "Tabiat mo'jizalari", "author": "Tabiat", "genre": "Bilim va hayot", "price": 80000, "available": true, "img": "covers/39.jpg", "w": 195, "h": 100, "desc": "Tog'lar, ko'llar va jonivorlar haqida rasmli kitob."},
  {"id": 40, "title": "Kelajak texnologiyalari", "author": "Fan va texnika", "genre": "Moliya va texnika", "price": 55000, "available": true, "img": "covers/40.jpg", "w": 185, "h": 100, "desc": "Sun'iy intellekt va yangi texnologiyalar haqida oddiy tilda."},
  {"id": 41, "title": "Mazali taomlar", "author": "Pishiriqlar kitobi", "genre": "Bilim va hayot", "price": 90000, "available": true, "img": "covers/41.jpg", "w": 195, "h": 99, "desc": "Kundalik va bayram taomlari retseptlari."},
  {"id": 42, "title": "Mevali bog'lar", "author": "Bog'dorchilik", "genre": "Bilim va hayot", "price": 65000, "available": true, "img": "covers/42.jpg", "w": 200, "h": 99, "desc": "Mevali daraxtlar parvarishi bo'yicha amaliy qo'llanma."},
  {"id": 43, "title": "Dunyo sayohati", "author": "Sayohat", "genre": "Bilim va hayot", "price": 40000, "available": true, "img": "covers/43.jpg", "w": 195, "h": 99, "desc": "Sayohatga tayyorgarlik va qiziqarli yo'nalishlar haqida."},
  {"id": 44, "title": "Adabiyot olami", "author": "Adabiyot nazariyasi", "genre": "San'at va til", "price": 75000, "available": true, "img": "covers/44.jpg", "w": 186, "h": 99, "desc": "Adabiyot nazariyasi asoslari va janrlar haqida."},
  {"id": 45, "title": "O'zbek tili: millat boyligi", "author": "Til rivojlanishi", "genre": "San'at va til", "price": 50000, "available": true, "img": "covers/45.jpg", "w": 188, "h": 99, "desc": "Ona tili, uning boyligi va to'g'ri qo'llanishi haqida."},
  {"id": 46, "title": "Pulni boshqarish san'ati", "author": "Moliya savodxonligi", "genre": "Moliya va texnika", "price": 85000, "available": true, "img": "covers/46.jpg", "w": 197, "h": 130, "desc": "Shaxsiy byudjet va jamg'arma bo'yicha amaliy kitob."},
  {"id": 47, "title": "Internet imkoniyatlari", "author": "Kompyuter texnologiyalari", "genre": "Moliya va texnika", "price": 60000, "available": true, "img": "covers/47.jpg", "w": 200, "h": 130, "desc": "Internetdan foydali va xavfsiz foydalanish bo'yicha qo'llanma."},
  {"id": 48, "title": "Go'zallik kadri", "author": "Fotografiya san'ati", "genre": "San'at va til", "price": 35000, "available": true, "img": "covers/48.jpg", "w": 194, "h": 130, "desc": "Fotografiya asoslari: yorug'lik, kompozitsiya va rakurs."},
  {"id": 49, "title": "Musiqa olami", "author": "Musiqa", "genre": "San'at va til", "price": 70000, "available": true, "img": "covers/49.jpg", "w": 186, "h": 130, "desc": "Musiqa tarixi va tinglash madaniyati haqida."},
  {"id": 50, "title": "Sog'lom hayot uchun sport", "author": "Sport", "genre": "Bilim va hayot", "price": 45000, "available": true, "img": "covers/50.jpg", "w": 187, "h": 130, "desc": "Kundalik mashqlar va sport odatlari bo'yicha qo'llanma."}
];
