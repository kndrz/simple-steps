---
# Pamoka: DI sudaro vienos dienos išvykos planą, o mokinys jį patikrina žemėlapyje. Ne mokinio tekstas.
# Kodėl ši pamoka: DI per minutę pasiūlo dienos planą, bet gali įrašyti vietą, kurios nėra ar kuri tą dieną nedirba, ir
#   per trumpą kelią. Faktus duoda žemėlapis ir vietos svetainė. 39 (kelias), 117 (darbo laikas) – kaimynės.
# Šaltiniai (kūrėjų puslapiai, atidaryti ir perskaityti 2026-12-26):
# - Kelionės planas – vienas iš „ChatGPT“ naudojimo būdų: „I am doing a day trip out there from Buenos Aires“
#   (https://chatgpt.com/use-cases/travel-and-exploration/). „OpenAI“ kelionių planavimo puslapis pataria: „Check current
#   prices, hours, and availability with providers before booking“, o kelionės laiką ir kainas vadina apytiksliais
#   (https://chatgpt.com/ask/travel/trip-planner/825468064863/). Mūsų prašymas – mūsų.
# - DI klysta: „Sometimes, it might sound confident—even when it's wrong“
#   (https://help.openai.com/en/articles/8313428-does-chatgpt-tell-the-truth).
# - Paieška internete: veikia ir neprisijungus, atsakymas gali turėti nuorodų į šaltinius, bet „Search results and
#   citations can be incomplete, outdated, or incorrect“ (https://help.openai.com/en/articles/9237897-chatgpt-search).
# - Be paskyros: „ChatGPT can be used without an account in supported countries, including in Europe and the UK“; kai
#   kurių gali paprašyti prisijungti (https://help.openai.com/en/articles/9125172-how-can-i-use-chatgpt-without-an-account).
# - „Google“ žemėlapiai, vietos paieška: „Android“ – paieškos laukelis viršuje; vietos informacija – „adresą, pašto kodą,
#   darbo laiką, telefono numerį, svetainę ir įvertinimus ar atsiliepimus“; kompiuteryje – pavadinimas ir „Enter“
#   (https://support.google.com/maps/answer/3092445?hl=lt, „Android“ ir kompiuterio skirtukai).
# - „Google“ žemėlapiai, kelias: mygtukas „Nuorodos“; „Android“ pradžia – „Jūsų vieta“, viršuje ją galima pakeisti;
#   kompiuteryje įvedamas pradinis taškas ir kelionės tikslas, prie maršruto rodoma apskaičiuota trukmė
#   (https://support.google.com/maps/answer/144339?hl=lt, „Android“ ir kompiuterio skirtukai).
#   Kompiuterio skirtukas perskaitytas dar kartą 2026-12-28: „Nuorodos“, „Įveskite pradinį tašką ir kelionės tikslą“,
#   „viršuje spustelėkite Jūsų vieta“. 4 žingsnyje „Android“ programėlė vadinama „Žemėlapiai“, kaip 39 pamokoje.
# - „iPhone“, „Žemėlapiai“: vietos kortelėje – adresas, telefonas, svetainė, toliau „slinkite žemyn“
#   (https://support.apple.com/lt-lt/guide/iphone/iph8c9c2528b/ios; darbo laiko puslapis nemini); maršruto nurodymų
#   mygtukas (https://support.apple.com/lt-lt/guide/iphone/ipha84a94043/ios); kelionės laikas gali kisti dėl eismo (ten
#   pat); pradžia keičiama ją palietus (https://support.apple.com/lt-lt/guide/iphone/iph837d13d03/ios).
# - Per šventes darbo laikas gali skirtis, savininkas jį nurodo atskirai
#   (https://support.google.com/business/answer/6303076?hl=en).
# Pokalbis 1 žingsnyje – mūsų sugalvotas, ne DI atsakymas; žingsnis ir pokalbio antraštė tai pasako. „ChatGPT“ nieko
#   neklausėme. Tikro darbo laiko ir bilietų kainų pamokoje nėra tyčia: jie keičiasi.
# Paveikslėliai – piešiniai be žodžių, bendri visoms kalboms, media/shared/chatgpt/: trip-own-*.svg (prašymas pilkas, po
#   juo apibrėžta sava eilutė), trip-change-*.svg (planas su trimis smeigtukais, laukelyje – trumpas pakeitimas),
#   trip-place-*.svg (žemėlapio paieška ir vietos kortelė su darbo laiko eilute), trip-way-*.svg (maršruto mygtukas ir
#   kelionės laikas). Telefonai 4 ir 5 žingsnyje priartinti, todėl jų viršus ar apačia netelpa.
id: 224-day-trip-ai
status: published
unverified: "šio prašymo „ChatGPT“ niekas nesiuntė: tikrame ekrane nematyta, kaip atrodo planas ir ar DI rašo tikslius pavadinimus. Žemėlapių ekranai nubraižyti pagal „Google“ ir „Apple“ pagalbos puslapius: nematyta darbo laiko eilutė (kompiuteryje – ir jos vieta), kur rodomas kelionės laikas ir kaip lietuviškai vadinasi žemėlapių skirtukas"
order: 493
group: talk
reviewed: 2026-12-26
title: Suplanuokite dienos išvyką su DI
summary: DI pasiūlys dienos planą su trimis sustojimais. Žemėlapyje patikrinsite, ar vietos dirba ir kiek truks kelias.
minutes: 5
recipe: how-to
level: confident
ai-stage: ask
teaches: [plan-trip]
uses: [copy-paste, ask-ai, opening-hours, find-way]
skills: {plan-trip: Suplanuoti išvyką su DI ir patikrinti planą}
platforms: [android, iphone, windows, mac, chromebook]
short:
  - Žemiau paspauskite **Atidaryti chatgpt.com**. Paskyros dažniausiai nereikia.
  - 'Parašykite: „Suplanuok vienos dienos išvyką su 3 sustojimais“. Pridėkite, iš kur, į kur, kada, kuo ir su kuo vyksite.'
  - Planas netinka? Paprašykite vieno pakeitimo, pavyzdžiui, „Mažiau vaikščioti“.
  - DI gali suklysti. Žemėlapyje patikrinkite, ar kiekviena vieta tikrai yra, ar tą dieną dirba ir kiek truks kelias.
  - Planą užsirašykite. Prieš išvykdami darbo laiką patikrinkite dar kartą.
open: https://chatgpt.com
steps:
  - title: 'Pažiūrėkite: diena Birštone'
    kind: read
    text: 'Šį pokalbį sugalvojome mes. DI duoda idėjų, bet du dalykus patikrinkite žemėlapyje: ar vieta tą dieną dirba ir kiek truks kelias.'
    example:
      app: Mūsų sugalvotas pavyzdys
      turns:
        - me: 'Suplanuok šeštadienį Birštone su 3 sustojimais. Važiuosime dviese, automobiliu. Mažai vaikščioti, nebrangiai.'
        - ai: |
            1. Pasivaikščiojimas prie Nemuno.

            2. Pietūs kavinėje. Nuo upės – 5 minutės pėsčiomis.

            3. Muziejus. Šeštadienį jis dirba.
  - title: 'Paprašykite „ChatGPT“ plano'
    kind: do
    only: [android, iphone]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: 'Prašymo gale prirašykite, iš kur, į kur ir kada vyksite: „Iš Kauno į Birštoną, šeštadienį“.'
    there: 'Ten palaikykite pirštą ant laukelio, paspauskite **Įklijuoti**, o prirašę paspauskite rodyklę.'
    prompt: 'Suplanuok vienos dienos išvyką su 3 sustojimais ir pietumis. Važiuosime dviese, automobiliu. Norime mažai vaikščioti ir išleisti nedaug. Parašyk tikslius vietų pavadinimus ir kiek laiko truks kelias. Planas tebūna trumpas. Iš kur, į kur ir kada:'
    image:
      src: media/shared/chatgpt/trip-own-phone.svg
      alt: '„ChatGPT“ telefone, viršuje – chatgpt.com. Dešinėje laukelis padidintas: viršuje pilkos prašymo eilutės, po jomis apibrėžta jūsų parašyta eilutė.'
    tip: 'Vyksite autobusu ar su vaikais? Pakeiskite žodžius „automobiliu“ ir „dviese“. Užtenka miesto, namų adreso nereikia. Prašoma prisijungti? Užteks nemokamos paskyros.'
  - title: 'Paprašykite „ChatGPT“ plano'
    kind: do
    only: [windows, mac, chromebook]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: 'Prašymo gale prirašykite, iš kur, į kur ir kada vyksite: „Iš Kauno į Birštoną, šeštadienį“.'
    there: 'Spustelėkite laukelį. Laikydami Ctrl („Mac“ – Cmd), paspauskite V. Prirašę – Enter.'
    prompt: 'Suplanuok vienos dienos išvyką su 3 sustojimais ir pietumis. Važiuosime dviese, automobiliu. Norime mažai vaikščioti ir išleisti nedaug. Parašyk tikslius vietų pavadinimus ir kiek laiko truks kelias. Planas tebūna trumpas. Iš kur, į kur ir kada:'
    image:
      src: media/shared/chatgpt/trip-own-computer.svg
      alt: '„ChatGPT“ puslapis, adreso eilutėje – chatgpt.com. Teksto laukelyje viršuje pilkos prašymo eilutės, po jomis apibrėžta jūsų parašyta eilutė.'
    tip: 'Vyksite autobusu ar su vaikais? Pakeiskite žodžius „automobiliu“ ir „dviese“. Užtenka miesto, namų adreso nereikia. Prašoma prisijungti? Užteks nemokamos paskyros.'
  - title: 'Paprašykite vieno pakeitimo'
    kind: do
    only: [android, iphone]
    text: 'Laukelyje parašykite, ką pakeisti (1), pavyzdžiui, „Mažiau vaikščioti“ arba „Lis, reikia vietų po stogu“. Paspauskite rodyklę (2).'
    image:
      src: media/shared/chatgpt/trip-change-phone.svg
      alt: '„ChatGPT“ telefone, viršuje – chatgpt.com. Pokalbyje – planas su trimis smeigtukais. Dešinėje padidinta: 1 – laukelyje įrašytas trumpas pakeitimas, 2 – apvalus mygtukas su rodykle.'
    tip: 'Planas jau tinka? Vis tiek išbandykite: parašykite „Pakeisk antrą vietą kita“. DI prisimena pokalbį, todėl viso prašymo kartoti nereikia.'
  - title: 'Paprašykite vieno pakeitimo'
    kind: do
    only: [windows, mac, chromebook]
    text: 'Laukelyje parašykite, ką pakeisti (1), pavyzdžiui, „Mažiau vaikščioti“ arba „Lis, reikia vietų po stogu“. Paspauskite rodyklę (2).'
    image:
      src: media/shared/chatgpt/trip-change-computer.svg
      alt: '„ChatGPT“ puslapis, adreso eilutėje – chatgpt.com. Pokalbyje – planas su trimis smeigtukais. 1 – laukelyje įrašytas trumpas pakeitimas, 2 – apvalus mygtukas su rodykle.'
    tip: 'Planas jau tinka? Vis tiek išbandykite: parašykite „Pakeisk antrą vietą kita“. DI prisimena pokalbį, todėl viso prašymo kartoti nereikia.'
  - title: 'Patikrinkite kiekvieną vietą'
    kind: do
    only: [android]
    away: true
    text: |
      Atidarykite programėlę „Žemėlapiai“. Viršuje parašykite vietą iš plano ir miestą (1). Paspauskite darbo laiko eilutę (2) ir raskite savo dieną.

      Vietos nėra ar ji nedirba? Paprašykite DI kitos. Laiką patikrinkite ir vietos svetainėje.
    image:
      src: media/shared/chatgpt/trip-place-android.svg
      alt: 'Du priartinti „Android“ telefonai. 1 – žemėlapio viršuje apibrėžtas paieškos laukelis su įrašytais žodžiais. 2 – vietos kortelėje po pavadinimu apibrėžta darbo laiko eilutė.'
    tip: 'Vietos svetainę rasite toje pačioje kortelėje, slinkę ją žemyn. Darbo laiko nėra? Paskambinkite.'
  - title: 'Patikrinkite kiekvieną vietą'
    kind: do
    only: [iphone]
    away: true
    text: |
      Atidarykite programėlę „Žemėlapiai“. Apačioje parašykite vietą iš plano ir miestą (1). Paspauskite darbo laiko eilutę (2) ir raskite savo dieną.

      Vietos nėra ar ji nedirba? Paprašykite DI kitos. Laiką patikrinkite ir vietos svetainėje.
    image:
      src: media/shared/chatgpt/trip-place-iphone.svg
      alt: 'Du priartinti „iPhone“ telefonai. 1 – žemėlapio apačioje apibrėžtas paieškos laukelis su įrašytais žodžiais. 2 – vietos kortelėje po pavadinimu apibrėžta darbo laiko eilutė.'
    tip: 'Vietos svetainę rasite toje pačioje kortelėje, slinkę ją žemyn. Darbo laiko nėra? Paskambinkite.'
  - title: 'Patikrinkite kiekvieną vietą'
    kind: do
    only: [windows, mac, chromebook]
    open: {url: https://www.google.com/maps, name: Google Žemėlapiai}
    text: |
      „Google Žemėlapiai“ parodys, ar vieta yra. Nėra ar tą dieną nedirba? Paprašykite DI kitos.
    there: 'Ten parašykite vietą ir miestą (1), paspauskite Enter ir raskite, kada tą dieną dirba (2).'
    image:
      src: media/shared/chatgpt/trip-place-computer.svg
      alt: 'Žemėlapis naršyklėje, adreso eilutėje – google.com/maps. 1 – viršuje kairėje apibrėžtas paieškos laukelis su įrašytais žodžiais. 2 – po vietos pavadinimu apibrėžta darbo laiko eilutė.'
    tip: 'Laiką patikrinkite ir vietos svetainėje: jos ieškokite po darbo laiku. Darbo laiko nėra? Paskambinkite.'
  - title: 'Patikrinkite kelią ir užsirašykite'
    kind: do
    only: [android]
    away: true
    text: |
      Toje pačioje kortelėje paspauskite **Nuorodos** (1). Pažiūrėkite, kiek truks kelias (2). Per ilgai? Vieną vietą išbraukite.

      Planą užsirašykite arba padarykite ekrano kopiją. Prieš išvykdami darbo laiką patikrinkite dar kartą.
    image:
      src: media/shared/chatgpt/trip-way-android.svg
      alt: 'Du priartinti „Android“ telefonai. 1 – vietos kortelėje apibrėžtas mėlynas mygtukas su rodykle rombe. 2 – po žemėlapiu su maršrutu apibrėžtas kelionės laikas prie laikrodžio ženklo.'
      marked: [Nuorodos]
    tip: 'Kelias rodomas nuo ten, kur esate. Norite kelio tarp dviejų plano vietų? Viršuje paspauskite „Jūsų vieta“ ir įrašykite pirmąją.'
  - title: 'Patikrinkite kelią ir užsirašykite'
    kind: do
    only: [iphone]
    away: true
    text: |
      Toje pačioje kortelėje paspauskite mėlyną mygtuką su automobiliu (1). Pažiūrėkite, kiek truks kelias (2). Per ilgai? Vieną vietą išbraukite.

      Planą užsirašykite arba padarykite ekrano kopiją. Prieš išvykdami darbo laiką patikrinkite dar kartą.
    image:
      src: media/shared/chatgpt/trip-way-iphone.svg
      alt: 'Du priartinti „iPhone“ telefonai. 1 – vietos kortelėje apibrėžtas mėlynas mygtukas su automobiliu. 2 – prie pirmo maršruto apibrėžtas kelionės laikas prie laikrodžio ženklo.'
    tip: 'Kelias rodomas nuo ten, kur esate. Norite kelio tarp dviejų plano vietų? Paspauskite maršruto pradžią ir įrašykite pirmąją.'
  - title: 'Patikrinkite kelią ir užsirašykite'
    kind: do
    only: [windows, mac, chromebook]
    text: |
      Prie vietos paspauskite **Nuorodos** (1) ir įrašykite, iš kur vyksite (2). Pažiūrėkite, kiek truks kelias (3). Per ilgai? Vieną vietą išbraukite.

      Planą užsirašykite ant popieriaus. Prieš išvykdami darbo laiką patikrinkite dar kartą.
    image:
      src: media/shared/chatgpt/trip-way-computer.svg
      alt: 'Du naršyklės langai, adresas – google.com/maps. Apibrėžta: 1 – mėlynas apskritas mygtukas su rodykle rombe, 2 – pradžios laukelis viršuje, 3 – kelionės laikas prie laikrodžio ženklo.'
      marked: [Nuorodos]
    tip: 'Taip sužinosite ir kelią tarp dviejų vietų: į pradžios laukelį įrašykite pirmąją. Viršuje pasirinkite, kuo vyksite: automobiliu, autobusu ar pėsčiomis.'
---
DI duoda idėjų, o žemėlapis ir vietos svetainė – faktus. Per šventes darbo laikas gali skirtis, tada geriau paskambinkite.

Daugiau apie tai sužinosite pamokose [„Raskite kelią telefonu“](lesson:39-find-way) ir [„Pažiūrėkite darbo laiką prieš eidami“](lesson:117-opening-hours).
