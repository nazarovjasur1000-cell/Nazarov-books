# Nazarov books

Toshkent bo'ylab yetkazib beriladigan onlayn kitob do'koni. Oddiy statik sayt (HTML, CSS, JS), serversiz va kutubxonasiz. GitHub Pages'da ishlaydi.

## Fayllar

- `index.html` sayt (ko'rinish va ishlash mantig'i)
- `data.js` kitoblar ro'yxati va do'kon sozlamalari (shu faylni tahrirlaysiz)
- `covers/` kitob muqovalari

## Qanday ishlaydi

Mijoz katalogdan kitob tanlaydi, savatchaga qo'shadi, ism, telefon va manzilni yozadi. Sayt tayyor buyurtma matnini tuzadi va Telegram'ni shu matn bilan ochadi. Buyurtma Telegram'da yuborilgach qabul qilinadi. Onlayn to'lov hozircha yo'q.

## Sozlash (`data.js`)

1. `telegram`: Telegram username'ingiz, `@` belgisiz. Bo'sh qolsa, buyurtma tugmasi o'rniga ogohlantirish chiqadi.
2. `phone`, `address`, `hours`: "Biz haqimizda" sahifasi va pastki qism uchun.
3. `deliveryFee`, `freeFrom`, `deliveryDays`: yetkazib berish narxi, bepul chegarasi va muddati.
4. `sample`: haqiqiy ma'lumot kiritgach `false` qiling, tepadagi "namunaviy ma'lumot" yozuvi yo'qoladi.

## Kitob qo'shish yoki olib tashlash

- Yangi kitob: `NB_BOOKS` ro'yxatining oxiriga yangi qator qo'shing (`id` takrorlanmasin). Muqova rasmini `covers/` papkasiga qo'yib, `img` maydoniga yo'lini yozing. `w` va `h` ixtiyoriy.
- Sotuvdan vaqtincha olish: `"available": false`.
- Janrlar ro'yxati `NB_GENRES` da.

## GitHub Pages

Repo sozlamalarida **Settings → Pages → Deploy from a branch → main → / (root)**.

## Ma'lumotlar

Hozirgi kitoblar, narxlar va tavsiflar namunaviy (demo). Haqiqiy ma'lumotlar bilan almashtiring.
