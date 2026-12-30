---
# DI pamoka: DI iš skelbimo duomenų sudaro klausimus pardavėjui ir sąrašą, ką patikrinti apžiūrint naudotą automobilį.
# Ne mokinio tekstas. Kodėl ši pamoka: perkant naudotą automobilį daug kas nežino, ko klausti ir į ką žiūrėti;
# DI per minutę pasiūlo klausimus, o automobilį vis tiek patikrina meistras. Sudaryta kaip 304 ir 255 pamokos,
# su tais pačiais „ChatGPT“ piešiniais (media/shared/chatgpt/).
# Privatumas: tik automobilio duomenys, be pardavėjo vardo ir telefono numerio (patarimas ir klausimas). DI automobilio
# nemato, todėl tekstas po žingsnių siunčia į servisą ir į 04 pamoką (sukčiai: nesiųsti pinigų iš anksto).
# Pavyzdys sugalvotas: 2014 m., 210 000 km, dyzelinis, 4500 €. Šalia: 225 (palyginti pasiūlymus su DI).
# Faktai, tikrinti 2026-12-28: pamoka nemini nė vieno registro, mokesčio ar istorijos tikrinimo svetainės – tikrinti
#   nebuvo ko. „ChatGPT“ be paskyros – 05 pamokos antraštė (klausta gyvai 2026-12-23, neprisijungus).
# 2026-12-28, perėjus pamoką iš eilės: prašoma parašyti ir markę (be jos DI klausimai bendri); 4 žingsnio tekste
#   matyti, kad vardų ir numerių nereikia; santrauka nebesiūlo įklijuoti viso skelbimo (jame – pardavėjo telefonas).
id: 313-ai-used-car
status: published
unverified: "šio prašymo „ChatGPT“ niekas nesiuntė: tikrame ekrane nematyta, kokius klausimus DI pasiūlys"
order: 582
group: life
reviewed: 2026-12-27
title: Perkate naudotą automobilį? DI sudarys klausimus pardavėjui
summary: Nežinote, ko klausti pardavėjo ir į ką žiūrėti apžiūrint? Parašykite automobilio duomenis iš skelbimo – DI pasiūlys, ko paklausti ir ką patikrinti.
minutes: 5
recipe: how-to
level: confident
ai-stage: ask
teaches: [ai-used-car]
uses: [copy-paste, ask-ai]
skills: {ai-used-car: Pasiruošti naudoto automobilio pirkimui padedant DI}
platforms: [android, iphone, windows, mac, chromebook]
short:
  - Žemiau paspauskite **Atidaryti chatgpt.com**. Paskyros dažniausiai nereikia.
  - 'Parašykite markę, metus, ridą, kurą ir kainą iš skelbimo ir paklauskite: „Ko klausti pardavėjo ir ką patikrinti apžiūrint?“'
  - DI automobilio nemato. Prieš pirkdami nuvežkite jį į servisą patikrinti.
open: https://chatgpt.com
steps:
  - title: 'Pažiūrėkite: klausimai pardavėjui'
    kind: read
    text: DI pasiūlo, ko paklausti telefonu dar prieš važiuojant apžiūrėti.
    example:
      app: Mūsų sugalvotas pavyzdys
      turns:
        - me: Perku naudotą automobilį iš skelbimo – 2014 metų, 210 000 km, dyzelinis, 4500 €. Ko paklausti pardavėjo telefonu?
        - ai: |
            - Ar yra serviso knygelė ar remonto sąskaitos?
            - Kada buvo keisti paskirstymo diržas ir alyva?
            - Ar automobilis buvo daužtas?
            - Ar galiu jį nuvežti patikrinti į servisą?
  - title: Išbandykite mūsų pavyzdį
    kind: do
    only: [android, iphone]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      „ChatGPT“ pasiūlys klausimus pagal pavyzdinį skelbimą.
    there: Ten palaikykite pirštą ant laukelio, paspauskite **Įklijuoti**, tada rodyklę.
    prompt: 'Perku naudotą automobilį iš skelbimo: 2014 metų, 210 000 km, dyzelinis, kaina 4500 €. Kokius klausimus užduoti pardavėjui telefonu prieš važiuojant apžiūrėti? Ir ką patikrinti apžiūrint? Rašyk trumpai, dviem sąrašais.'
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
      „ChatGPT“ pasiūlys klausimus pagal pavyzdinį skelbimą.
    there: Spustelėkite laukelį. Laikydami nuspaustą Ctrl („Mac“ – Cmd), paspauskite V, tada Enter.
    prompt: 'Perku naudotą automobilį iš skelbimo: 2014 metų, 210 000 km, dyzelinis, kaina 4500 €. Kokius klausimus užduoti pardavėjui telefonu prieš važiuojant apžiūrėti? Ir ką patikrinti apžiūrint? Rašyk trumpai, dviem sąrašais.'
    image:
      src: media/shared/chatgpt/type.svg
      alt: '„ChatGPT“ puslapis, adreso eilutėje – chatgpt.com. Padidėjusiame teksto laukelyje – kelios teksto eilutės, laukelis apibrėžtas.'
    tip: Nieko neatsirado? Pirmiausia paspauskite **1. Kopijuoti**, tada vėl spustelėkite laukelį ir įklijuokite. Prašoma prisijungti? Užteks nemokamos paskyros.
  - title: Paklauskite, ko nežinote
    kind: do
    only: [android, iphone]
    text: |
      Laukelyje (1) parašykite, pavyzdžiui: „Kaip suprasti, ar rida neatsukta?“ Paspauskite rodyklę (2) – DI paaiškins.
    image:
      src: media/shared/chatgpt/lang-reply-phone.svg
      alt: '„ChatGPT“ telefone, viršuje – chatgpt.com. Pokalbis trumpomis eilutėmis. Dešinėje padidinta: 1 – laukelyje įrašytas trumpas atsakymas, 2 – apvalus mygtukas su rodykle.'
    tip: 'Nesuprantate žodžio? Parašykite: „Paaiškink paprastai, kas yra paskirstymo diržas.“'
  - title: Paklauskite, ko nežinote
    kind: do
    only: [windows, mac, chromebook]
    text: |
      Laukelyje (1) parašykite, pavyzdžiui: „Kaip suprasti, ar rida neatsukta?“ Paspauskite rodyklę (2) – DI paaiškins.
    image:
      src: media/shared/chatgpt/lang-reply-computer.svg
      alt: '„ChatGPT“ puslapis, adreso eilutėje – chatgpt.com. Pokalbis trumpomis eilutėmis. 1 – laukelyje įrašytas trumpas atsakymas, 2 – apvalus mygtukas su rodykle.'
    tip: 'Nesuprantate žodžio? Parašykite: „Paaiškink paprastai, kas yra paskirstymo diržas.“'
  - title: Dabar – jūsų automobilis
    kind: do
    only: [android, iphone]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      Po prašymu parašykite markę, metus, ridą, kurą ir kainą. Vardų ir numerių nereikia.
    there: Ten įklijuokite prašymą, po juo parašykite duomenis ir paspauskite rodyklę.
    prompt: 'Perku naudotą automobilį. Kokius klausimus užduoti pardavėjui telefonu ir ką patikrinti apžiūrint? Rašyk trumpai, dviem sąrašais, be įžangos. Duomenys iš skelbimo:'
    image:
      src: media/shared/chatgpt/lang-own-phone.svg
      alt: '„ChatGPT“ telefone, viršuje – chatgpt.com. Dešinėje laukelis padidintas: viršuje pilkos prašymo eilutės, po jomis apibrėžta jūsų parašyta eilutė.'
    tip: Pardavėjo vardo, telefono ir automobilio valstybinio numerio DI nereikia – užtenka duomenų iš skelbimo.
  - title: Dabar – jūsų automobilis
    kind: do
    only: [windows, mac, chromebook]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      Po prašymu parašykite markę, metus, ridą, kurą ir kainą. Vardų ir numerių nereikia.
    there: Ten įklijuokite prašymą, po juo parašykite duomenis ir paspauskite Enter.
    prompt: 'Perku naudotą automobilį. Kokius klausimus užduoti pardavėjui telefonu ir ką patikrinti apžiūrint? Rašyk trumpai, dviem sąrašais, be įžangos. Duomenys iš skelbimo:'
    image:
      src: media/shared/chatgpt/lang-own-computer.svg
      alt: '„ChatGPT“ puslapis, adreso eilutėje – chatgpt.com. Teksto laukelyje viršuje pilkos prašymo eilutės, po jomis apibrėžta jūsų parašyta eilutė.'
    tip: Pardavėjo vardo, telefono ir automobilio valstybinio numerio DI nereikia – užtenka duomenų iš skelbimo.
---
DI automobilio nemato ir nežino, ar pardavėjas sako tiesą. Prieš pirkdami nuvežkite automobilį į servisą – meistras pastebės tai, ko nepastebėsite jūs.

Kol automobilio nematėte, pinigų nesiųskite. Kaip atpažinti sukčius, rodo pamoka [„Sukčiai: kaip juos atpažinti“](lesson:04-scams). Renkatės iš kelių automobilių? Kaip juos palyginti, rodo pamoka [„Palyginkite du pasiūlymus su DI“](lesson:225-compare-offers-ai).
