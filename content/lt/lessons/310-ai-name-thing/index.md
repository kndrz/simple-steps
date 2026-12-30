---
# Pamoka: nežinote, kaip vadinasi daiktas ar detalė – apibūdinkite jį DI ir paprašykite kelių pavadinimų, kad
#   rastumėte jį parduotuvėje ar internete. Ne mokinio tekstas.
# Kodėl ši pamoka: be pavadinimo nepadeda nei paieška, nei pardavėjas. DI iš aprašymo pasiūlo kelis pavadinimus, o
#   juos jau galima įrašyti į paiešką. Šalia – 05 (pirmasis klausimas), 97 (fotoaparatu sužinoti, kas tai), 289
#   (pasakyti, kokio atsakymo norite).
# Faktai: tai prašymo būdas, ne programėlės funkcija; jokių mygtukų pavadinimų pamoka nemoko. Šio prašymo „ChatGPT“
#   niekas nesiuntė – atsakymas gali būti kitoks. Pavyzdys – radiatoriaus nuorinimo raktelis.
# Paveikslėliai: „ChatGPT“ piešiniai, bendri su kitomis pamokomis (media/shared/chatgpt/); pasitikrinimui – daiktas
#   ir DI atsakymas (media/shared/ainame/).
# Faktai patikrinti 2026-12-28: „ChatGPT“ be paskyros – „OpenAI“ pagalba, „The ChatGPT home page“ (straipsnis
#   9125172): veikia Europoje, bet „some users may be asked to log in or sign up before sending a message“, todėl
#   „Paskyros dažniausiai nereikia“ ir patarimas „Prašoma prisijungti?“ lieka.
# 2026-12-28, pradedančiojo perėjimas: 3 žingsnis – mūsų pavyzdys, mokinys daikto neturi, todėl jis ne klausia
#   „Pavadinimas netinka?“, o duoda parašyti vieną patikslinimą.
id: 310-ai-name-thing
status: published
unverified: "šio prašymo „ChatGPT“ niekas nesiuntė: tikrame ekrane nematyta, kokius pavadinimus DI pasiūlo"
order: 579
group: ai
reviewed: 2026-12-27
title: Sužinokite, kaip vadinasi daiktas
summary: Nežinote detalės ar įrankio pavadinimo? Apibūdinkite daiktą DI – jis pasiūlys pavadinimus, pagal kuriuos daiktą rasite.
minutes: 4
recipe: how-to
level: confident
ai-stage: ask
teaches: [ai-name-thing]
uses: [copy-paste, ask-ai]
skills: {ai-name-thing: Sužinoti daikto pavadinimą iš aprašymo}
platforms: [android, iphone, windows, mac, chromebook]
short:
  - Žemiau paspauskite **Atidaryti chatgpt.com**. Paskyros dažniausiai nereikia.
  - 'Apibūdinkite daiktą: dydį, formą, iš ko pagamintas ir kam naudojamas.'
  - 'Pridėkite: „Pasiūlyk 3 galimus pavadinimus.“'
  - Pavadinimą įrašykite į paiešką ir palyginkite daiktą su nuotraukomis.
open: https://chatgpt.com
steps:
  - title: Kodėl verta apibūdinti
    kind: read
    text: DI nemato jūsų daikto. Kuo daugiau apie jį papasakosite, tuo tiksliau jis atspės pavadinimą.
    compare:
      - text: „Kaip vadinasi ta detalė?“
        why: DI nežino, apie kokią detalę kalbate. Jis gali tik spėlioti.
        good: false
      - text: „Kaip vadinasi mažas metalinis raktelis su keturkampe skylute? Juo iš radiatoriaus išleidžiamas oras. Pasiūlyk 3 pavadinimus.“
        why: Tinka. DI žino dydį, formą ir paskirtį, todėl atspės tiksliai.
        good: true
  - title: Išbandykite mūsų pavyzdį
    kind: do
    only: [android, iphone]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      Paklauskite „ChatGPT“, kaip vadinasi radiatoriaus raktelis.
    there: Ten palaikykite pirštą ant laukelio ir paspauskite **Įklijuoti**. Tada paspauskite rodyklę.
    prompt: 'Kaip vadinasi mažas metalinis raktelis su keturkampe skylute gale? Juo iš radiatoriaus išleidžiamas oras. Pasiūlyk 3 galimus pavadinimus, kuriais galėčiau jo ieškoti parduotuvėje.'
    image:
      src: media/shared/chatgpt/phone-paste.svg
      alt: '„ChatGPT“ telefone, viršuje – chatgpt.com. Pirštas laikomas ant teksto laukelio. Dešinėje padidinta: mažame tamsiame meniu virš piršto apibrėžtas pirmasis pasirinkimas – įklijuoti.'
      marked: [Įklijuoti]
    tip: Meniu neatsirado? Paspauskite laukelį vieną kartą, tada vėl palaikykite pirštą. Prašoma prisijungti? Užteks nemokamos paskyros.
  - title: Išbandykite mūsų pavyzdį
    kind: do
    only: [windows, mac, chromebook]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      Paklauskite „ChatGPT“, kaip vadinasi radiatoriaus raktelis.
    there: Spustelėkite laukelį. Laikydami nuspaustą Ctrl („Mac“ – Cmd), paspauskite V, tada Enter.
    prompt: 'Kaip vadinasi mažas metalinis raktelis su keturkampe skylute gale? Juo iš radiatoriaus išleidžiamas oras. Pasiūlyk 3 galimus pavadinimus, kuriais galėčiau jo ieškoti parduotuvėje.'
    image:
      src: media/shared/chatgpt/type.svg
      alt: '„ChatGPT“ puslapis, adreso eilutėje – chatgpt.com. Padidėjusiame teksto laukelyje – kelios teksto eilutės, laukelis apibrėžtas.'
    tip: Nieko neatsirado? Pirmiausia paspauskite **1. Kopijuoti**, tada vėl spustelėkite laukelį ir įklijuokite. Prašoma prisijungti? Užteks nemokamos paskyros.
  - title: Patikslinkite
    kind: do
    only: [android, iphone]
    text: |
      Tarkime, pavadinimas netinka. Laukelyje (1) parašykite, kuo daiktas kitoks: „Ne, jis ilgesnis, su rankenėle.“ Paspauskite rodyklę (2).
    image:
      src: media/shared/chatgpt/lang-reply-phone.svg
      alt: '„ChatGPT“ telefone, viršuje – chatgpt.com. Pokalbis trumpomis eilutėmis. Dešinėje padidinta: 1 – laukelyje įrašytas trumpas atsakymas, 2 – apvalus mygtukas su rodykle.'
    tip: Pavadinimą įrašykite į paiešką ir palyginkite nuotraukas – DI kartais klysta, nors kalba užtikrintai.
  - title: Patikslinkite
    kind: do
    only: [windows, mac, chromebook]
    text: |
      Tarkime, pavadinimas netinka. Laukelyje (1) parašykite, kuo daiktas kitoks: „Ne, jis ilgesnis, su rankenėle.“ Paspauskite rodyklę (2).
    image:
      src: media/shared/chatgpt/lang-reply-computer.svg
      alt: '„ChatGPT“ puslapis, adreso eilutėje – chatgpt.com. Pokalbis trumpomis eilutėmis. 1 – laukelyje įrašytas trumpas atsakymas, 2 – apvalus mygtukas su rodykle.'
    tip: Pavadinimą įrašykite į paiešką ir palyginkite nuotraukas – DI kartais klysta, nors kalba užtikrintai.
  - title: Dabar – jūsų daiktas
    kind: do
    only: [android, iphone]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      Paklauskite apie daiktą, kurio pavadinimo nežinote.
    there: Ten įklijuokite prašymą, po juo apibūdinkite daiktą ir paspauskite rodyklę.
    prompt: 'Nežinau, kaip vadinasi šis daiktas. Pasiūlyk 3 galimus pavadinimus, kuriais galėčiau jo ieškoti parduotuvėje ar internete. Daiktas:'
    image:
      src: media/shared/chatgpt/fix-own-phone.svg
      alt: '„ChatGPT“ telefone, viršuje – chatgpt.com. Dešinėje laukelis padidintas: viršuje pilkos prašymo eilutės, po jomis apibrėžtas jūsų parašytas tekstas.'
    tip: 'Pasakykite dydį, formą, spalvą, iš ko daiktas pagamintas ir kur jį matėte, pavyzdžiui: „po virtuvės kriaukle“.'
  - title: Dabar – jūsų daiktas
    kind: do
    only: [windows, mac, chromebook]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      Paklauskite apie daiktą, kurio pavadinimo nežinote.
    there: Ten įklijuokite prašymą, po juo apibūdinkite daiktą ir paspauskite Enter.
    prompt: 'Nežinau, kaip vadinasi šis daiktas. Pasiūlyk 3 galimus pavadinimus, kuriais galėčiau jo ieškoti parduotuvėje ar internete. Daiktas:'
    image:
      src: media/shared/chatgpt/fix-own-computer.svg
      alt: '„ChatGPT“ puslapis, adreso eilutėje – chatgpt.com. Teksto laukelyje viršuje pilkos prašymo eilutės, po jomis apibrėžtas jūsų parašytas tekstas.'
    tip: 'Pasakykite dydį, formą, spalvą, iš ko daiktas pagamintas ir kur jį matėte, pavyzdžiui: „po virtuvės kriaukle“.'
---
Daiktas prieš akis? Greičiau bus jį nufotografuoti. Kaip tai padaryti, rodo pamoka [„Telefono fotoaparatu sužinokite, kas tai“](lesson:97-camera-search). Kaip iš karto pasakyti DI, kokio atsakymo norite, rodo pamoka [„Pasakykite DI, kokio atsakymo norite“](lesson:289-ai-answer-form). Pirmą kartą kalbatės su DI? Pradėkite nuo pamokos [„Pirmasis klausimas dirbtiniam intelektui“](lesson:05-first-ai-question).
