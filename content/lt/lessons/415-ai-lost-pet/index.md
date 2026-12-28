---
# Pamoka: dingusio augintinio skelbimas, parašytas su DI (DI kuria), ir netikri „radėjai“. Ne mokinio tekstas.
# Kodėl ši pamoka: dingus šuniui ar katei skelbimo reikia greitai, o susijaudinus sunku aiškiai parašyti. DI per
#   minutę sudeda trumpą skelbimą: kas, kur, kada, kaip atrodo, kam skambinti. Į tokius skelbimus atsiliepia ir
#   sukčiai: prašo pinigų iš anksto arba kodo iš SMS, o nuotraukos neatsiunčia. Pavyzdyje DI prideda tai, ko
#   niekas neprašė (šuo „draugiškas“, nors šeimininkas rašė, kad jis bijo), todėl pamoka moko tokias eilutes ištrinti.
#   Šalia – 399 (šuniukas internetu), 405 (atmintinė kaimynui, tas pats modelis), 311 (kodas, kuriuo vagiama paskyra).
# Faktai (skaityta 2026-12-28):
# - BBB „Lost pet? Watch out for this scam text message“ (2025-05-14,
#   https://www.bbb.org/article/scams/8612-lost-pet-watch-out-for-this-scam-text-message): po skelbimo „radėjas“
#   rašo, kad rado augintinį; paprašytas nuotraukos ar aprašymo, išsisukinėja; prašo pinigų ar dovanų kortelės.
#   Patarimai: skelbime nerašyti išskirtinio ženklo ir pagal jį patikrinti radėją, prašyti naujos nuotraukos,
#   nepažįstamiems nemokėti.
# - News 5 Cleveland apie BBB įspėjimą (2022-02-08,
#   https://www.news5cleveland.com/money/consumer/cleveland-bbb-issue-warning-of-missing-pet-scam-using-google-voice):
#   „radėjas“ prašė leisti atsiųsti šešių skaitmenų kodą, „kad patikrintų, ar šuo jos“; taip sukčiai susieja svetimą
#   telefono numerį su savo paskyra. Atsisakymas susitikti viešoje vietoje – sukčiaus ženklas.
# - Šių prašymų „ChatGPT“ niekas nesiuntė – atsakymas gali būti kitoks nei 1 žingsnio pavyzdys. Vardas išgalvotas.
# Paveikslėliai: „ChatGPT“ piešiniai, bendri su kitomis pamokomis (media/shared/chatgpt/), su tų pamokų alt.
id: 415-ai-lost-pet
status: published
unverified: "šių prašymų „ChatGPT“ niekas nesiuntė: tikrame ekrane nematyta, kokį skelbimą DI parašo"
order: 684
group: life
reviewed: 2026-12-28
title: Dingo šuo ar katė? DI greitai parašys skelbimą
summary: Parašykite DI, kur ir kada dingo augintinis ir kaip jis atrodo. DI sudės aiškų skelbimą. Vieną ženklą pasilikite sau – pagal jį atpažinsite tikrąjį radėją.
minutes: 3
recipe: how-to
level: confident
ai-stage: create
teaches: [ai-lost-pet]
uses: [copy-paste, ask-ai]
skills: {ai-lost-pet: Parašyti dingusio augintinio skelbimą padedant DI}
platforms: [android, iphone, windows, mac, chromebook]
short:
  - Žemiau paspauskite **Atidaryti chatgpt.com**. Paskyros dažniausiai nereikia.
  - 'Parašykite: „Parašyk trumpą skelbimą apie dingusį augintinį.“ Pridėkite, kur ir kada jis dingo ir kaip atrodo.'
  - Vieno ženklo nerašykite – pagal jį atpažinsite tikrąjį radėją.
  - „Radėjas“ prašo pinigų iš anksto ar kodo iš SMS? Tai sukčius.
open: https://chatgpt.com
steps:
  - title: 'Pažiūrėkite: dingo šuo'
    kind: read
    text: Šį pokalbį sugalvojome mes – DI gali atsakyti kitaip. Kad šuo draugiškas, niekas nerašė – DI tai pridėjo pats. Tokias eilutes ištrinkite.
    example:
      app: Mūsų sugalvotas pavyzdys
      turns:
        - me: 'Parašyk trumpą skelbimą apie dingusį šunį. Vardas Reksas, rudas, vidutinio dydžio, su raudonu antkakliu. Dingo šeštadienio vakarą prie ežero. Jis bijo nepažįstamų, todėl jo nevaikykite. Skambinti [telefono numeris].'
        - ai: |
            **DINGO ŠUO**

            Šeštadienio vakarą prie ežero dingo Reksas – rudas, vidutinio dydžio šuo su raudonu antkakliu. **Jis labai draugiškas ir mėgsta vaikus.**

            Jis bijo nepažįstamų, todėl nevaikykite jo. Pamatę skambinkite [telefono numeris].
  - title: Išbandykite mūsų pavyzdį
    kind: do
    only: [android, iphone]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      „ChatGPT“ parašys skelbimą apie mūsų sugalvotą šunį. Pažiūrėkite, kas išeis.
    there: Ten palaikykite pirštą ant laukelio ir paspauskite **Įklijuoti**. Tada paspauskite rodyklę.
    prompt: 'Parašyk trumpą skelbimą apie dingusį šunį. Vardas Reksas, rudas, vidutinio dydžio, su raudonu antkakliu. Dingo šeštadienio vakarą prie ežero. Jis bijo nepažįstamų, todėl jo nevaikykite. Skambinti [telefono numeris].'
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
      „ChatGPT“ parašys skelbimą apie mūsų sugalvotą šunį. Pažiūrėkite, kas išeis.
    there: Spustelėkite laukelį. Laikydami nuspaustą Ctrl („Mac“ – Cmd), paspauskite V, tada Enter.
    prompt: 'Parašyk trumpą skelbimą apie dingusį šunį. Vardas Reksas, rudas, vidutinio dydžio, su raudonu antkakliu. Dingo šeštadienio vakarą prie ežero. Jis bijo nepažįstamų, todėl jo nevaikykite. Skambinti [telefono numeris].'
    image:
      src: media/shared/chatgpt/type.svg
      alt: '„ChatGPT“ puslapis, adreso eilutėje – chatgpt.com. Padidėjusiame teksto laukelyje – kelios teksto eilutės, laukelis apibrėžtas.'
    tip: Nieko neatsirado? Pirmiausia paspauskite **1. Kopijuoti**, tada vėl spustelėkite laukelį ir įklijuokite. Prašoma prisijungti? Užteks nemokamos paskyros.
  - title: Dabar – jūsų skelbimas
    kind: do
    only: [android, iphone]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      Vieno ženklo, pavyzdžiui, dėmės ar randelio, nerašykite. Pagal jį atpažinsite tikrąjį radėją.
    there: Ten įklijuokite prašymą, po juo parašykite, kas ir kur dingo, ir paspauskite rodyklę.
    prompt: 'Parašyk trumpą skelbimą apie dingusį augintinį. Kas, kur ir kada dingo, kaip atrodo:'
    image:
      src: media/shared/chatgpt/fix-own-phone.svg
      alt: '„ChatGPT“ telefone, viršuje – chatgpt.com. Dešinėje laukelis padidintas: viršuje pilkos prašymo eilutės, po jomis apibrėžtas jūsų parašytas tekstas.'
    tip: Namų adreso nereikia – užteks telefono numerio. Po atsakymu paspauskite du lapelius ir įklijuokite skelbimą ten, kur jį skelbsite.
  - title: Dabar – jūsų skelbimas
    kind: do
    only: [windows, mac, chromebook]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      Vieno ženklo, pavyzdžiui, dėmės ar randelio, nerašykite. Pagal jį atpažinsite tikrąjį radėją.
    there: Ten įklijuokite prašymą, po juo parašykite, kas ir kur dingo, ir paspauskite Enter.
    prompt: 'Parašyk trumpą skelbimą apie dingusį augintinį. Kas, kur ir kada dingo, kaip atrodo:'
    image:
      src: media/shared/chatgpt/fix-own-computer.svg
      alt: '„ChatGPT“ puslapis, adreso eilutėje – chatgpt.com. Teksto laukelyje viršuje pilkos prašymo eilutės, po jomis apibrėžtas jūsų parašytas tekstas.'
    tip: Namų adreso nereikia – užteks telefono numerio. Po atsakymu paspauskite du lapelius ir įklijuokite skelbimą ten, kur jį skelbsite.
  - title: Atsiliepė „radėjas“?
    kind: read
    text: Paprašykite naujos nuotraukos ir paklauskite apie ženklą, kurio nerašėte. Kuris „radėjas“ tikras?
    compare:
      - text: Prašo pinigų „veterinarui“ – tik tada grąžins šunį
        why: Sukčiaus ženklas. Iš anksto nemokėkite.
        good: false
      - text: Prašo pasakyti kodą iš SMS, „kad įsitikintų, jog šuo jūsų“
        why: Šitaip vagiamos paskyros. Kodo niekam nesakykite.
        good: false
      - text: Atsiunčia naują nuotrauką ir žino ženklą, kurio nerašėte
        why: Panašu į tikrą radėją. Susitikite viešoje vietoje.
        good: true
---
Skelbimą išspausdinkite ir priklijuokite netoli vietos, kur augintinis dingo. Tekstą įkelkite ir į savo vietovės grupes socialiniuose tinkluose.

Kaip sukčiai kodu iš SMS užvaldo paskyrą, rodo pamoka [Prašoma balsuoti konkurse? Taip vagiamos „WhatsApp“ paskyros](lesson:311-vote-scam).
