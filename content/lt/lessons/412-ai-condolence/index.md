---
# Pamoka: užuojautos žinutė, parašyta su DI (DI kuria). Ne mokinio tekstas.
# Kodėl ši pamoka: žmonės atideda užuojautą draugui ar kolegai, nes bijo parašyti netinkamai. DI pasiūlo kelis
#   paprastus sakinius, o jūs pridedate savo prisiminimą ir patikrinate vardą. Pavyzdyje DI prideda tai, ko
#   nežinote („jį mylėjo visi“), todėl pamoka moko tokius sakinius ištrinti. Šalia – 280 (tostas), 178 (atvirukas),
#   400 ir 405 (tas pats modelis), 13 (kiek galima tikėti DI).
# Faktai: išorinių faktų nėra. Šių prašymų „ChatGPT“ niekas nesiuntė – atsakymas gali būti kitoks nei 1 žingsnio
#   pavyzdys. Vardas pavyzdyje išgalvotas.
# Paveikslėliai: „ChatGPT“ piešiniai, bendri su kitomis pamokomis (media/shared/chatgpt/), su tų pamokų alt.
id: 412-ai-condolence
status: published
unverified: "šių prašymų „ChatGPT“ niekas nesiuntė: tikrame ekrane nematyta, kokią užuojautą DI parašo"
order: 681
group: talk
reviewed: 2026-12-28
title: Norite pareikšti užuojautą, bet trūksta žodžių? DI pasiūlys pradžią
summary: Parašykite DI, kam ir dėl ko reiškiate užuojautą. Jis pasiūlys kelis paprastus sakinius, o jūs pridėsite savo prisiminimą.
minutes: 3
recipe: how-to
level: confident
ai-stage: create
teaches: [ai-condolence]
uses: [copy-paste, ask-ai]
skills: {ai-condolence: Parašyti užuojautą padedant DI}
platforms: [android, iphone, windows, mac, chromebook]
short:
  - Žemiau paspauskite **Atidaryti chatgpt.com**. Paskyros dažniausiai nereikia.
  - 'Parašykite: „Padėk parašyti trumpą užuojautą.“ Pridėkite, kam ir dėl ko.'
  - Ko nežinote, ištrinkite. Pridėkite savo prisiminimą.
  - Prieš siųsdami patikrinkite vardą.
open: https://chatgpt.com
steps:
  - title: 'Pažiūrėkite: užuojauta kolegei'
    kind: read
    text: Šį pokalbį sugalvojome mes – DI gali atsakyti kitaip. Kad tėtį mylėjo visi, jūs nežinote. Tai DI pridėjo pats – tokius sakinius ištrinkite.
    example:
      app: Mūsų sugalvotas pavyzdys
      turns:
        - me: 'Padėk parašyti trumpą užuojautą kolegei Rasai. Mirė jos tėtis. Pažinojau jį mažai, bet užėjęs pas mus į darbą jis visada linksmai pasisveikindavo.'
        - ai: |
            Miela Rasa,

            nuoširdžiai užjaučiu dėl tėčio netekties. Prisimenu, kaip užėjęs pas mus jis visada linksmai pasisveikindavo. **Jį mylėjo visi, kurie jį pažinojo.**

            Jei ko nors prireiks, esu šalia.
  - title: Išbandykite mūsų pavyzdį
    kind: do
    only: [android, iphone]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      „ChatGPT“ parašys užuojautą mūsų sugalvotai kolegei. Pažiūrėkite, kas išeis.
    there: Ten palaikykite pirštą ant laukelio ir paspauskite **Įklijuoti**. Tada paspauskite rodyklę.
    prompt: 'Padėk parašyti trumpą užuojautą kolegei Rasai. Mirė jos tėtis. Pažinojau jį mažai, bet užėjęs pas mus į darbą jis visada linksmai pasisveikindavo.'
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
      „ChatGPT“ parašys užuojautą mūsų sugalvotai kolegei. Pažiūrėkite, kas išeis.
    there: Spustelėkite laukelį. Laikydami nuspaustą Ctrl („Mac“ – Cmd), paspauskite V, tada Enter.
    prompt: 'Padėk parašyti trumpą užuojautą kolegei Rasai. Mirė jos tėtis. Pažinojau jį mažai, bet užėjęs pas mus į darbą jis visada linksmai pasisveikindavo.'
    image:
      src: media/shared/chatgpt/type.svg
      alt: '„ChatGPT“ puslapis, adreso eilutėje – chatgpt.com. Padidėjusiame teksto laukelyje – kelios teksto eilutės, laukelis apibrėžtas.'
    tip: Nieko neatsirado? Pirmiausia paspauskite **1. Kopijuoti**, tada vėl spustelėkite laukelį ir įklijuokite. Prašoma prisijungti? Užteks nemokamos paskyros.
  - title: Paprašykite trumpiau
    kind: do
    only: [android, iphone]
    text: |
      Per ilga? Laukelyje (1) parašykite: „Parašyk trumpiau, dviem sakiniais.“ Paspauskite rodyklę (2).
    image:
      src: media/shared/chatgpt/phone-shorter.svg
      alt: '„ChatGPT“ telefone, viršuje – chatgpt.com. Dešinėje padidinta: po pirmuoju atsakymu 1 žymi laukelyje įrašytą, dar neišsiųstą prašymą, 2 – apvalų mygtuką su rodykle.'
    tip: Trumpa užuojauta – nieko blogo. Svarbu, kad žodžiai būtų nuoširdūs.
  - title: Paprašykite trumpiau
    kind: do
    only: [windows, mac, chromebook]
    text: |
      Per ilga? Laukelyje (1) parašykite: „Parašyk trumpiau, dviem sakiniais.“ Paspauskite rodyklę (2).
    image:
      src: media/shared/chatgpt/shorter.svg
      alt: '„ChatGPT“ kompiuterio naršyklėje, viršuje – chatgpt.com. Po pirmuoju atsakymu 1 žymi laukelyje įrašytą, dar neišsiųstą prašymą, 2 – apvalų mygtuką su rodykle.'
    tip: Trumpa užuojauta – nieko blogo. Svarbu, kad žodžiai būtų nuoširdūs.
  - title: Dabar – jūsų užuojauta
    kind: do
    only: [android, iphone]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      Parašykite, kam ir dėl ko reiškiate užuojautą.
    there: Ten įklijuokite prašymą, po juo parašykite, kam ir dėl ko, ir paspauskite rodyklę.
    prompt: 'Padėk parašyti trumpą, paprastą užuojautą. Kam ir dėl ko:'
    image:
      src: media/shared/chatgpt/fix-own-phone.svg
      alt: '„ChatGPT“ telefone, viršuje – chatgpt.com. Dešinėje laukelis padidintas: viršuje pilkos prašymo eilutės, po jomis apibrėžtas jūsų parašytas tekstas.'
    tip: Po atsakymu paspauskite du lapelius ir įklijuokite užuojautą žinutėje tam žmogui. Pridėkite savo prisiminimą ir patikrinkite vardą.
  - title: Dabar – jūsų užuojauta
    kind: do
    only: [windows, mac, chromebook]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      Parašykite, kam ir dėl ko reiškiate užuojautą.
    there: Ten įklijuokite prašymą, po juo parašykite, kam ir dėl ko, ir paspauskite Enter.
    prompt: 'Padėk parašyti trumpą, paprastą užuojautą. Kam ir dėl ko:'
    image:
      src: media/shared/chatgpt/fix-own-computer.svg
      alt: '„ChatGPT“ puslapis, adreso eilutėje – chatgpt.com. Teksto laukelyje viršuje pilkos prašymo eilutės, po jomis apibrėžtas jūsų parašytas tekstas.'
    tip: Po atsakymu paspauskite du lapelius ir įklijuokite užuojautą žinutėje tam žmogui. Pridėkite savo prisiminimą ir patikrinkite vardą.
---
Užuojautai nereikia gražių žodžių – užtenka kelių nuoširdžių sakinių. Jūsų prisiminimas apie žmogų reiškia daugiau nei bet kokia frazė.

Kada DI galima tikėti, rodo pamoka [„Kiek galima tikėti DI“](lesson:13-what-is-ai).
