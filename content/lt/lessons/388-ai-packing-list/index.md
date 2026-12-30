---
# Pamoka: sąrašas, ką pasiimti į kelionę, sudarytas su DI (DI kuria). Ne mokinio tekstas.
# Kodėl ši pamoka: prieš kelionę ar komandiruotę dažnai pamirštamas įkroviklis, vaistai ar dokumentai; iš kelių faktų
#   DI per minutę sudaro sąrašą pagal grupes. DI nežino, kokius vaistus vartojate ar ko reikia jūsų darbui, todėl
#   pamoka moko tai pridėti patiems. Šalia – 371 ir 280 (tas pats modelis), 274 (valgiaraštis ir pirkinių sąrašas),
#   115 (pirkinių sąrašas telefone), 13 (kiek galima tikėti DI).
# Faktai: DI gali suklysti (13 pamoka), todėl tekstas ragina sąrašą peržiūrėti; ką galima vežtis lėktuve, sako oro
#   linijų svetainė, ne DI. Šių prašymų „ChatGPT“ niekas nesiuntė – atsakymas gali būti kitoks nei 1 žingsnio pavyzdys.
# Paveikslėliai: „ChatGPT“ piešiniai, bendri su kitomis pamokomis (media/shared/chatgpt/), su 280 pamokos alt.
# Faktai, tikrinti 2026-12-28: „ChatGPT“ be paskyros – 05 pamokos antraštė (klausta gyvai 2026-12-23, neprisijungus);
#   po atsakymu pirmas ženklas – „Kopijuoti atsakymą“ (du lapeliai) – 07 pamokos antraštė (perskaityta gyvai 2026-12-24).
# 2026-12-28, perėjus pamoką iš eilės: 1 žingsnis nebekartoja pavyzdžio užrašo; patarimai sako, kuo nukopijuoti
#   sąrašą; pasitikrinime – įtikimesni neteisingi atsakymai.
id: 388-ai-packing-list
status: published
unverified: "šių prašymų „ChatGPT“ niekas nesiuntė: tikrame ekrane nematyta, kokį sąrašą DI sudaro"
order: 657
group: life
reviewed: 2026-12-28
title: Ruošiatės į kelionę? DI sudarys sąrašą, ką pasiimti
summary: Parašykite DI, kur, kada ir kiek dienų keliaujate. Jis sudarys sąrašą pagal grupes. Peržiūrėkite jį ir pridėkite, ko DI negalėjo žinoti.
minutes: 4
recipe: how-to
level: confident
ai-stage: create
teaches: [ai-packing-list]
uses: [copy-paste, ask-ai]
skills: {ai-packing-list: Sudaryti kelionės daiktų sąrašą padedant DI}
platforms: [android, iphone, windows, mac, chromebook]
short:
  - Žemiau paspauskite **Atidaryti chatgpt.com**. Paskyros dažniausiai nereikia.
  - 'Parašykite: „Sudaryk trumpą sąrašą, ką pasiimti į kelionę.“'
  - Pridėkite, kur, kada ir kiek dienų keliaujate, kas važiuoja ir kuo.
  - Peržiūrėkite sąrašą. Savo vaistus ir darbo daiktus pridėkite patys.
open: https://chatgpt.com
steps:
  - title: 'Pažiūrėkite: savaitgalis prie jūros'
    kind: read
    text: DI nežino, kokius vaistus vartojate kasdien, todėl įrašė tik įprastus. Savuosius pridėkite patys.
    example:
      app: Mūsų sugalvotas pavyzdys
      turns:
        - me: 'Sudaryk trumpą sąrašą, ką pasiimti: dvi dienos prie jūros liepą, važiuojame dviese automobiliu.'
        - ai: |
            - **Dokumentai:** asmens tapatybės kortelė, vairuotojo pažymėjimas, banko kortelė.
            - **Drabužiai:** maudymosi kostiumėlis, šiltas megztinis vakarui, kepurė.
            - **Vaistai:** pleistrai, vaistai nuo galvos skausmo.
            - **Kita:** telefono įkroviklis, akiniai ir kremas nuo saulės, rankšluosčiai.
  - title: Išbandykite mūsų pavyzdį
    kind: do
    only: [android, iphone]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      „ChatGPT“ sudarys sąrašą mūsų sugalvotai kelionei. Pažiūrėkite, ką jis parašys.
    there: Ten palaikykite pirštą ant laukelio ir paspauskite **Įklijuoti**. Tada paspauskite rodyklę.
    prompt: 'Sudaryk trumpą sąrašą, ką pasiimti į kelionę. Suskirstyk jį į grupes: dokumentai, drabužiai, vaistai, kita. Kelionė: dvi dienos prie jūros liepą, važiuojame dviese automobiliu.'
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
      „ChatGPT“ sudarys sąrašą mūsų sugalvotai kelionei. Pažiūrėkite, ką jis parašys.
    there: Spustelėkite laukelį. Laikydami nuspaustą Ctrl („Mac“ – Cmd), paspauskite V, tada Enter.
    prompt: 'Sudaryk trumpą sąrašą, ką pasiimti į kelionę. Suskirstyk jį į grupes: dokumentai, drabužiai, vaistai, kita. Kelionė: dvi dienos prie jūros liepą, važiuojame dviese automobiliu.'
    image:
      src: media/shared/chatgpt/type.svg
      alt: '„ChatGPT“ puslapis, adreso eilutėje – chatgpt.com. Padidėjusiame teksto laukelyje – kelios teksto eilutės, laukelis apibrėžtas.'
    tip: Nieko neatsirado? Pirmiausia paspauskite **1. Kopijuoti**, tada vėl spustelėkite laukelį ir įklijuokite. Prašoma prisijungti? Užteks nemokamos paskyros.
  - title: Paprašykite pataisyti
    kind: do
    only: [android, iphone]
    text: |
      Orų prognozė žada lietų? Laukelyje (1) parašykite: „Pridėk daiktų lietingai dienai.“ Paspauskite rodyklę (2).
    image:
      src: media/shared/chatgpt/lang-reply-phone.svg
      alt: '„ChatGPT“ telefone, viršuje – chatgpt.com. Pokalbis trumpomis eilutėmis. Dešinėje padidinta: 1 – laukelyje įrašytas trumpas prašymas, 2 – apvalus mygtukas su rodykle.'
    tip: Norite sąrašą išsaugoti? Po atsakymu paspauskite du lapelius ir įklijuokite jį į telefono užrašus.
  - title: Paprašykite pataisyti
    kind: do
    only: [windows, mac, chromebook]
    text: |
      Orų prognozė žada lietų? Laukelyje (1) parašykite: „Pridėk daiktų lietingai dienai.“ Paspauskite rodyklę (2).
    image:
      src: media/shared/chatgpt/lang-reply-computer.svg
      alt: '„ChatGPT“ puslapis, adreso eilutėje – chatgpt.com. Pokalbis trumpomis eilutėmis. 1 – laukelyje įrašytas trumpas prašymas, 2 – apvalus mygtukas su rodykle.'
    tip: Norite sąrašą atsispausdinti? Po atsakymu paspauskite du lapelius ir įklijuokite jį į dokumentą.
  - title: Dabar – jūsų kelionė
    kind: do
    only: [android, iphone]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      Parašykite, kur, kada ir kiek dienų keliaujate, kas važiuoja ir kuo.
    there: Ten įklijuokite prašymą, po juo parašykite apie kelionę ir paspauskite rodyklę.
    prompt: 'Sudaryk trumpą sąrašą, ką pasiimti į kelionę. Suskirstyk jį į grupes: dokumentai, drabužiai, vaistai, kita. Kur, kada, kiek dienų, kas važiuoja ir kuo:'
    image:
      src: media/shared/chatgpt/fix-own-phone.svg
      alt: '„ChatGPT“ telefone, viršuje – chatgpt.com. Dešinėje laukelis padidintas: viršuje pilkos prašymo eilutės, po jomis apibrėžtas jūsų parašytas tekstas.'
    tip: Peržiūrėkite sąrašą. Savo vaistus, akinius ar darbo įrankius pridėkite patys.
  - title: Dabar – jūsų kelionė
    kind: do
    only: [windows, mac, chromebook]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      Parašykite, kur, kada ir kiek dienų keliaujate, kas važiuoja ir kuo.
    there: Ten įklijuokite prašymą, po juo parašykite apie kelionę ir paspauskite Enter.
    prompt: 'Sudaryk trumpą sąrašą, ką pasiimti į kelionę. Suskirstyk jį į grupes: dokumentai, drabužiai, vaistai, kita. Kur, kada, kiek dienų, kas važiuoja ir kuo:'
    image:
      src: media/shared/chatgpt/fix-own-computer.svg
      alt: '„ChatGPT“ puslapis, adreso eilutėje – chatgpt.com. Teksto laukelyje viršuje pilkos prašymo eilutės, po jomis apibrėžtas jūsų parašytas tekstas.'
    tip: Peržiūrėkite sąrašą. Savo vaistus, akinius ar darbo įrankius pridėkite patys.
---
Sąrašo prireiks ne tik atostogoms: paprašykite jo ruošdamiesi į komandiruotę, žygį ar ligoninę.

Skrendate? Ką galima vežtis rankiniame bagaže, tikrinkite oro bendrovės svetainėje – DI gali suklysti. Kada DI galima tikėti, rodo pamoka [„Kiek galima tikėti DI“](lesson:13-what-is-ai).
