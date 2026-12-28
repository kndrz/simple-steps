---
# DI pamoka (kūryba): trumpas skelbimas apie savo paslaugas – vietos grupei, skelbimų svetainei ar lapeliui. Ne mokinio tekstas.
# Kodėl ši pamoka: darbo temų pamokų mažiausiai (work – 6), o daug pradedančiųjų dirba sau: taiso, pjauna žolę, siuva.
#   Kaimynės: 12 (DI rašo skundą), 145 (gyvenimo aprašymas su DI), 244 (darbo pokalbis su DI).
# Svarbiausia: DI gali pridėti to, ko nedarote (1 žingsnio pavyzdyje – pavaros). Todėl prašyme – „Nepridėk nieko, ko
#   neparašiau“, o 3 žingsnis moko perskaityti ir pataisyti. Telefono numerio DI nereikia: jį įrašote patys.
# Paveikslėliai – esami „ChatGPT“ piešiniai (media/shared/chatgpt/), kaip 244 ir 245 pamokose.
# 2026-12-28, perėjus pamoką kaip naujokui: pabaigos tekstas pasako, kuo skelbimą nukopijuoti (du lapeliai po
#   atsakymu, kaip 7, 9 ir 10 pamokose).
id: 246-ai-ad
status: published
unverified: "šių prašymų „ChatGPT“ niekas nesiuntė: tikrame ekrane nematyta, ar DI laikosi 60 žodžių ir nieko neprideda"
order: 515
group: work
reviewed: 2026-12-27
title: Skelbimą apie jūsų paslaugas parašys DI
summary: Siūlote paslaugas, bet nežinote, kaip parašyti skelbimą? Parašykite DI, ką darote, kur, kada ir už kiek – jis sudėlios trumpą tekstą.
minutes: 5
recipe: how-to
level: confident
ai-stage: create
teaches: [ai-ad]
uses: [copy-paste, ask-ai]
skills: {ai-ad: Parašyti skelbimą padedant DI}
platforms: [android, iphone, windows, mac, chromebook]
short:
  - Žemiau paspauskite **Atidaryti chatgpt.com**. Paskyros dažniausiai nereikia.
  - 'Parašykite: „Parašyk trumpą, paprastą skelbimą be šauktukų. Nepridėk nieko, ko neparašiau.“ Pridėkite, ką darote, kur, kada ir už kiek.'
  - Perskaitykite atsakymą. DI pridėjo tai, ko nedarote? Paprašykite tai ištrinti.
  - Telefono numerį įrašykite patys, kai skelbimą nusikopijuosite.
open: https://chatgpt.com
steps:
  - title: 'Pažiūrėkite: skelbimas apie dviračių taisymą'
    kind: read
    text: Šį pokalbį sugalvojome mes, DI gali atsakyti kitaip. Atkreipkite dėmesį – DI pridėjo pavarų reguliavimą, nors apie jį niekas nerašė. Tokius dalykus ištrinkite.
    example:
      app: Mūsų sugalvotas pavyzdys
      turns:
        - me: Parašyk trumpą skelbimą. Taisau dviračius, keičiu padangas ir grandines. Dirbu vakarais ir šeštadieniais, kaina nuo 10 eurų.
        - ai: |
            Sugedo dviratis? Sutaisysiu.

            Keičiu padangas ir grandines, sureguliuoju pavaras. Dirbu vakarais ir šeštadieniais. Kaina – nuo 10 eurų.
  - title: Išbandykite mūsų pavyzdį
    kind: do
    only: [android, iphone]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      „ChatGPT“ parašys skelbimą žmogui, kuris pjauna žolę ir genėja krūmus.
    there: Ten palaikykite pirštą ant laukelio, paspauskite **Įklijuoti**, tada rodyklę.
    prompt: Parašyk trumpą skelbimą vietos „Facebook“ grupei. Pjaunu žolę ir genėju krūmus. Dirbu darbo dienomis po 17 val. ir savaitgaliais. Kaina – nuo 20 eurų už valandą. Rašyk paprastai, be šauktukų, iki 60 žodžių. Nepridėk nieko, ko neparašiau.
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
      „ChatGPT“ parašys skelbimą žmogui, kuris pjauna žolę ir genėja krūmus.
    there: Spustelėkite laukelį. Laikydami nuspaustą Ctrl („Mac“ – Cmd), paspauskite V, tada Enter.
    prompt: Parašyk trumpą skelbimą vietos „Facebook“ grupei. Pjaunu žolę ir genėju krūmus. Dirbu darbo dienomis po 17 val. ir savaitgaliais. Kaina – nuo 20 eurų už valandą. Rašyk paprastai, be šauktukų, iki 60 žodžių. Nepridėk nieko, ko neparašiau.
    image:
      src: media/shared/chatgpt/type.svg
      alt: '„ChatGPT“ puslapis, adreso eilutėje – chatgpt.com. Padidėjusiame teksto laukelyje – kelios teksto eilutės, laukelis apibrėžtas.'
    tip: Nieko neatsirado? Pirmiausia paspauskite **1. Kopijuoti**, tada vėl spustelėkite laukelį ir įklijuokite. Prašoma prisijungti? Užteks nemokamos paskyros.
  - title: Patikrinkite kiekvieną faktą
    kind: do
    only: [android, iphone]
    text: |
      Perskaitykite skelbimą. DI pridėjo tai, ko nesiūlote? Laukelyje (1) parašykite, ką pakeisti, pavyzdžiui, „Ištrink garantiją“. Paspauskite rodyklę (2).
    image:
      src: media/shared/chatgpt/lang-reply-phone.svg
      alt: '„ChatGPT“ telefone, viršuje – chatgpt.com. Pokalbis trumpomis eilutėmis. Dešinėje padidinta: 1 – laukelyje įrašytas trumpas atsakymas, 2 – apvalus mygtukas su rodykle.'
    tip: Tekstas per ilgas ar per daug pagražintas? Parašykite „Trumpiau ir paprasčiau“.
  - title: Patikrinkite kiekvieną faktą
    kind: do
    only: [windows, mac, chromebook]
    text: |
      Perskaitykite skelbimą. DI pridėjo tai, ko nesiūlote? Laukelyje (1) parašykite, ką pakeisti, pavyzdžiui, „Ištrink garantiją“. Paspauskite rodyklę (2).
    image:
      src: media/shared/chatgpt/lang-reply-computer.svg
      alt: '„ChatGPT“ puslapis, adreso eilutėje – chatgpt.com. Pokalbis trumpomis eilutėmis. 1 – laukelyje įrašytas trumpas atsakymas, 2 – apvalus mygtukas su rodykle.'
    tip: Tekstas per ilgas ar per daug pagražintas? Parašykite „Trumpiau ir paprasčiau“.
  - title: Dabar – jūsų paslauga
    kind: do
    only: [android, iphone]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      Parašykite, ką darote, kur, kada ir už kiek. Telefono numerio ir asmens kodo nerašykite.
    there: Ten įklijuokite prašymą, po juo parašykite apie savo paslaugą ir paspauskite rodyklę.
    prompt: 'Parašyk trumpą skelbimą apie mano paslaugą. Rašyk paprastai, be šauktukų, iki 60 žodžių. Nepridėk nieko, ko neparašiau. Mano paslauga:'
    image:
      src: media/shared/chatgpt/lang-own-phone.svg
      alt: '„ChatGPT“ telefone, viršuje – chatgpt.com. Dešinėje laukelis padidintas: viršuje pilkos prašymo eilutės, po jomis apibrėžta jūsų parašyta eilutė.'
    tip: 'Pavyzdžiui: „Siuvu ir taisau drabužius Alytuje. Kelnių sutrumpinimas – 8 eurai.“ Telefono numerį pridėsite patys, kai skelbimą nusikopijuosite.'
  - title: Dabar – jūsų paslauga
    kind: do
    only: [windows, mac, chromebook]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      Parašykite, ką darote, kur, kada ir už kiek. Telefono numerio ir asmens kodo nerašykite.
    there: Ten įklijuokite prašymą, po juo parašykite apie savo paslaugą ir paspauskite Enter.
    prompt: 'Parašyk trumpą skelbimą apie mano paslaugą. Rašyk paprastai, be šauktukų, iki 60 žodžių. Nepridėk nieko, ko neparašiau. Mano paslauga:'
    image:
      src: media/shared/chatgpt/lang-own-computer.svg
      alt: '„ChatGPT“ puslapis, adreso eilutėje – chatgpt.com. Teksto laukelyje viršuje pilkos prašymo eilutės, po jomis apibrėžta jūsų parašyta eilutė.'
    tip: 'Pavyzdžiui: „Siuvu ir taisau drabužius Alytuje. Kelnių sutrumpinimas – 8 eurai.“ Telefono numerį pridėsite patys, kai skelbimą nusikopijuosite.'
---
Po atsakymu paspauskite du lapelius – taip skelbimą nukopijuosite. Įklijuokite jį ten, kur skelbsite: vietos grupėje ar skelbimų svetainėje. Po juo įrašykite savo telefono numerį. Skelbimą galite ir atsispausdinti skelbimų lentai.

Rašykite tik tai, kas tiesa: jei skelbimas pažada daugiau, nei darote, klientas nusivils. Kaip nusikopijuoti tekstą, rodo pamoka [„Nukopijuokite ir įklijuokite“](lesson:25-copy-paste).
