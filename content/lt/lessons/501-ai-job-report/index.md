---
# DI pamoka: baigus darbą, DI iš meistro užrašų parašo trumpą ataskaitą klientui. Ne mokinio tekstas.
# Kodėl ši pamoka: meistrai, baigę darbą, viską klientui pasakoja skubėdami prie durų, o šis pusę pamiršta. Trumpa
#   rašytinė ataskaita (kas padaryta, kokios dalys pakeistos, ką stebėti, kada skambinti) atrodo profesionaliai ir
#   sutaupo skambučių. Pamokos 09 (kainos pasiūlymas iš užrašų) ir 270 (priminimas apie mokėjimą) šalia; 270 – modelis.
# Pavyzdys sugalvotas: pakeistas automatinis jungiklis elektros skydelyje ir du lizdai virtuvėje (be vardų, adresų
#   ir kainų).
id: 501-ai-job-report
status: published
unverified: "šio prašymo „ChatGPT“ niekas nesiuntė: tikrame ekrane nematyta, kokią ataskaitą DI parašys"
order: 770
group: work
reviewed: 2026-12-28
title: Darbas baigtas? DI parašys trumpą ataskaitą klientui
summary: Baigę darbą, viską klientui pasakojate skubėdami? Užsirašykite kelis žodžius, o DI sudės juos į tvarkingą ataskaitą – kas padaryta ir ką stebėti.
minutes: 5
recipe: how-to
level: confident
ai-stage: create
teaches: [ai-job-report]
uses: [copy-paste, ask-ai]
skills: {ai-job-report: Parašyti klientui ataskaitą padedant DI}
platforms: [android, iphone, windows, mac, chromebook]
short:
  - Žemiau paspauskite **Atidaryti chatgpt.com**. Paskyros dažniausiai nereikia.
  - 'Parašykite: „Iš mano užrašų parašyk trumpą ataskaitą klientui.“ Po prašymu parašykite, ką padarėte ir ką klientui stebėti.'
  - Palyginkite su užrašais. Ko nedarėte – ištrinkite.
  - Kliento vardą ir adresą įrašykite patys – DI jų nereikia.
open: https://chatgpt.com
steps:
  - title: Kokia ataskaita padeda klientui?
    kind: read
    text: Pakeitėte automatinį jungiklį elektros skydelyje ir du lizdus virtuvėje. Kurią žinutę gavęs klientas žinos, kas padaryta ir ką stebėti?
    compare:
      - text: '„Pakeistas automatinis jungiklis skydelyje ir du lizdai virtuvėje. Jei jungiklis vėl išsijungs, paskambinkite.“'
        why: Tinka. Aišku, kas padaryta, ką stebėti ir kada skambinti.
        good: true
      - text: '„Viskas sutvarkyta.“'
        why: Klientas nežinos, kas daryta ir ką stebėti.
        good: false
      - text: '„Pakeistas C16 automatinis jungiklis, sumontuoti du nauji lizdai su įžeminimu, išmatuota izoliacijos varža.“'
        why: Per daug techninių žodžių, o ką stebėti – neparašyta.
        good: false
  - title: Išbandykite mūsų pavyzdį
    kind: do
    only: [android, iphone]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      „ChatGPT“ parašys ataskaitą pagal mūsų sugalvotus užrašus.
    there: Ten palaikykite pirštą ant laukelio, paspauskite **Įklijuoti**, tada rodyklę.
    prompt: |
      Iš mano užrašų parašyk trumpą ataskaitą klientui: kas padaryta, ką stebėti ir kada man skambinti. Paprastais žodžiais, iki 6 sakinių, nieko nepridėk. Užrašai: pakeistas automatinis jungiklis skydelyje, pakeisti du lizdai virtuvėje, laidas koridoriuje senas – per metus verta keisti, jei jungiklis vėl išsijungs – skambinti.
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
      „ChatGPT“ parašys ataskaitą pagal mūsų sugalvotus užrašus.
    there: Spustelėkite laukelį. Laikydami nuspaustą Ctrl („Mac“ – Cmd), paspauskite V, tada Enter.
    prompt: |
      Iš mano užrašų parašyk trumpą ataskaitą klientui: kas padaryta, ką stebėti ir kada man skambinti. Paprastais žodžiais, iki 6 sakinių, nieko nepridėk. Užrašai: pakeistas automatinis jungiklis skydelyje, pakeisti du lizdai virtuvėje, laidas koridoriuje senas – per metus verta keisti, jei jungiklis vėl išsijungs – skambinti.
    image:
      src: media/shared/chatgpt/type.svg
      alt: '„ChatGPT“ puslapis, adreso eilutėje – chatgpt.com. Padidėjusiame teksto laukelyje – kelios teksto eilutės, laukelis apibrėžtas.'
    tip: Nieko neatsirado? Pirmiausia paspauskite **1. Kopijuoti**, tada vėl spustelėkite laukelį ir įklijuokite. Prašoma prisijungti? Užteks nemokamos paskyros.
  - title: Patikrinkite ir pataisykite
    kind: do
    only: [android, iphone]
    text: |
      Palyginkite su užrašais: jungiklis, du lizdai, senas laidas. DI pridėjo, ko nedarėte? Laukelyje (1) parašykite: „Ištrink tai, ko nėra užrašuose.“ Paspauskite rodyklę (2).
    image:
      src: media/shared/chatgpt/lang-reply-phone.svg
      alt: '„ChatGPT“ telefone, viršuje – chatgpt.com. Pokalbis trumpomis eilutėmis. Dešinėje padidinta: 1 – laukelyje įrašytas trumpas atsakymas, 2 – apvalus mygtukas su rodykle.'
    tip: Per ilga? Parašykite „Trumpiau, iki 4 sakinių“.
  - title: Patikrinkite ir pataisykite
    kind: do
    only: [windows, mac, chromebook]
    text: |
      Palyginkite su užrašais: jungiklis, du lizdai, senas laidas. DI pridėjo, ko nedarėte? Laukelyje (1) parašykite: „Ištrink tai, ko nėra užrašuose.“ Paspauskite rodyklę (2).
    image:
      src: media/shared/chatgpt/lang-reply-computer.svg
      alt: '„ChatGPT“ puslapis, adreso eilutėje – chatgpt.com. Pokalbis trumpomis eilutėmis. 1 – laukelyje įrašytas trumpas atsakymas, 2 – apvalus mygtukas su rodykle.'
    tip: Per ilga? Parašykite „Trumpiau, iki 4 sakinių“.
  - title: Dabar – jūsų darbas
    kind: do
    only: [android, iphone]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      Kliento vardo ir adreso DI neduokite – juos įrašysite patys.
    there: Ten įklijuokite prašymą, po juo parašykite savo užrašus ir paspauskite rodyklę.
    prompt: 'Iš mano užrašų parašyk trumpą ataskaitą klientui: kas padaryta, ką stebėti ir kada man skambinti. Paprastais žodžiais, iki 6 sakinių, nieko nepridėk. Užrašai:'
    image:
      src: media/shared/chatgpt/lang-own-phone.svg
      alt: '„ChatGPT“ telefone, viršuje – chatgpt.com. Dešinėje laukelis padidintas: viršuje pilkos prašymo eilutės, po jomis apibrėžta jūsų parašyta eilutė.'
    tip: Palaikykite pirštą ant ataskaitos, nukopijuokite ją ir įklijuokite į žinutę ar laišką klientui.
  - title: Dabar – jūsų darbas
    kind: do
    only: [windows, mac, chromebook]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      Kliento vardo ir adreso DI neduokite – juos įrašysite patys.
    there: Ten įklijuokite prašymą, po juo parašykite savo užrašus ir paspauskite Enter.
    prompt: 'Iš mano užrašų parašyk trumpą ataskaitą klientui: kas padaryta, ką stebėti ir kada man skambinti. Paprastais žodžiais, iki 6 sakinių, nieko nepridėk. Užrašai:'
    image:
      src: media/shared/chatgpt/lang-own-computer.svg
      alt: '„ChatGPT“ puslapis, adreso eilutėje – chatgpt.com. Teksto laukelyje viršuje pilkos prašymo eilutės, po jomis apibrėžta jūsų parašyta eilutė.'
    tip: Ataskaitą nukopijuokite ir įklijuokite į laišką klientui.
---
Kainos pasiūlymą prieš darbą DI taip pat parašys iš užrašų. Kaip to paprašyti, rodo pamoka [„Kainos pasiūlymas iš jūsų užrašų“](lesson:09-quote-invoice).

Klientas vis dar nesumokėjo? Mandagų priminimą parašyti padės pamoka [„Klientas nesumokėjo? DI parašys mandagų priminimą“](lesson:270-payment-reminder).
