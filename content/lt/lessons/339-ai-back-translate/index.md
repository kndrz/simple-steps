---
# DI pamoka: patikrinti DI vertimą – naujame pokalbyje išversti jį atgal į lietuvių kalbą ir palyginti.
#   Ne mokinio tekstas.
# Kodėl ši pamoka: žinutė nuomotojui, klientui ar kaimynui užsienyje gali išeiti su kita prasme, o kalbos nemokantis
#   to nepastebės. Vertimas atgal naujame pokalbyje parodo, ar prasmė išliko (ai-stage check, kaip 319 ir 329).
# Faktai:
# - Naujas pokalbis: mygtukas „Atidaryti chatgpt.com“ atidaro pradžios puslapį naujoje kortelėje – tai naujas
#   pokalbis, ankstesnio pokalbio teksto jame nėra.
# - DI klysta: „Sometimes, it might sound confident—even when it's wrong“ (OpenAI pagalba 8313428, kaip 261 pamokoje).
# - 1 žingsnio vertimai atgal – mūsų sugalvoti; žingsnis tai pasako.
# Paveikslėliai: „ChatGPT“ piešiniai – iš 203, 145 ir 329 pamokų (media/shared/chatgpt/); praktikos piešinys –
#   media/shared/backtr/.
# Patikrinta 2026-12-28, „OpenAI“ pagalba „The ChatGPT home page“ (straipsnis 9125172): be paskyros „ChatGPT“ veikia
#   Europoje, bet „some users may be asked to log in or sign up before sending a message“; „While logged out, you
#   can only have one conversation at a time. If you have an existing chat, your current chat will no longer be
#   accessible once you start a new chat.“ Todėl pasitikrinimo atsakymas nebeteigia, kad senas pokalbis lieka.
#   Nepatikrinta tikrame ekrane: ar neprisijungus mygtukas „Atidaryti chatgpt.com“ naujame skirtuke visada rodo
#   tuščią naują pokalbį (žr. pirmą punktą aukščiau).
# 2026-12-28, pradedančiojo perėjimas: kopijavimo ženklas vadinamas „ženklas su dviem lapeliais“; savo žinutės
#   žingsnis vienu sakiniu pasako sąskaitos numerio DI nerašyti (pavyzdyje prašoma grąžinti užstatą į sąskaitą).
id: 339-ai-back-translate
status: published
unverified: "šių prašymų „ChatGPT“ niekas nesiuntė: tikrame ekrane nematyta, kaip DI išvers pavyzdį ir kaip – atgal"
order: 608
group: ai
reviewed: 2026-12-28
title: Patikrinkite DI vertimą – išverskite jį atgal
summary: Kalbos nemokate, o žinutę išvertė DI? Naujame pokalbyje paprašykite išversti ją atgal į lietuvių kalbą ir palyginkite.
minutes: 4
recipe: how-to
level: confident
ai-stage: check
teaches: [ai-back-translate]
uses: [copy-paste, ask-ai]
skills: {ai-back-translate: Patikrinti DI vertimą išvertus jį atgal}
platforms: [android, iphone, windows, mac, chromebook]
short:
  - Žemiau paspauskite **Atidaryti chatgpt.com** ir paprašykite išversti žinutę.
  - Nukopijuokite vertimą.
  - Vėl paspauskite **Atidaryti chatgpt.com** – atsidarys naujas pokalbis. Parašykite „Išversk į lietuvių kalbą:“ ir įklijuokite vertimą.
  - Prasmė ta pati? Siųskite. Pasikeitė? Paprašykite DI pataisyti vertimą.
open: https://chatgpt.com
steps:
  - title: Kas liko po vertimo?
    kind: read
    text: 'Rašote nuomotojui užsienyje: „Prašau grąžinti užstatą už butą.“ DI išvertė į anglų kalbą. Naujame pokalbyje vertimas išverstas atgal. Štai du mūsų sugalvoti rezultatai.'
    compare:
      - text: 'Atgal: „Prašau grąžinti užstatą už butą.“'
        why: Prasmė ta pati – vertimą galite siųsti.
        good: true
      - text: 'Atgal: „Prašau grąžinti įkeistą butą.“'
        why: Prasmė pasikeitė – nuomotojas nesupras, ko prašote. Paprašykite DI pataisyti.
        good: false
  - title: Išverskite mūsų pavyzdį
    kind: do
    only: [android, iphone]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      Mūsų pavyzdys – žinutė nuomotojui. DI ją išvers į anglų kalbą.
    there: Ten palaikykite pirštą ant laukelio, paspauskite **Įklijuoti**, tada rodyklę.
    prompt: 'Išversk į anglų kalbą, atsakyk tik vertimu: Laba diena, išsikraustau birželio 30 dieną. Prašau grąžinti užstatą už butą į mano sąskaitą.'
    image:
      src: media/shared/chatgpt/phone-paste.svg
      alt: '„ChatGPT“ telefone, viršuje – chatgpt.com. Pirštas laikomas ant teksto laukelio. Dešinėje padidinta: mažame tamsiame meniu virš piršto apibrėžtas pirmasis pasirinkimas – įklijuoti.'
      marked: [Įklijuoti]
    tip: Meniu neatsirado? Paspauskite laukelį vieną kartą, tada vėl palaikykite pirštą. Prašoma prisijungti? Užteks nemokamos paskyros.
  - title: Išverskite mūsų pavyzdį
    kind: do
    only: [windows, mac, chromebook]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      Mūsų pavyzdys – žinutė nuomotojui. DI ją išvers į anglų kalbą.
    there: Ten spustelėkite laukelį. Laikydami nuspaustą Ctrl („Mac“ – Cmd), spauskite V, tada Enter.
    prompt: 'Išversk į anglų kalbą, atsakyk tik vertimu: Laba diena, išsikraustau birželio 30 dieną. Prašau grąžinti užstatą už butą į mano sąskaitą.'
    image:
      src: media/shared/chatgpt/type.svg
      alt: '„ChatGPT“ puslapis, adreso eilutėje – chatgpt.com. Padidėjusiame teksto laukelyje – kelios teksto eilutės, laukelis apibrėžtas.'
    tip: Nieko neatsirado? Pirmiausia paspauskite **1. Kopijuoti**, tada vėl spustelėkite laukelį ir įklijuokite. Prašoma prisijungti? Užteks nemokamos paskyros.
  - title: Nukopijuokite vertimą
    kind: do
    away: true
    only: [android, iphone]
    text: Po atsakymu paspauskite ženklą su dviem lapeliais – vertimas nukopijuotas.
    image:
      src: media/shared/chatgpt/phone-copy.svg
      alt: '„ChatGPT“ telefone, viršuje – chatgpt.com. Dešinėje padidinta: po atsakymu – eilė mažų ženklų. Apibrėžtas pirmasis, du lapeliai.'
  - title: Nukopijuokite vertimą
    kind: do
    away: true
    only: [windows, mac, chromebook]
    text: Po atsakymu spustelėkite ženklą su dviem lapeliais – vertimas nukopijuotas.
    image:
      src: media/shared/chatgpt/copy.svg
      alt: '„ChatGPT“ kompiuterio naršyklėje, viršuje – chatgpt.com. Po atsakymu – eilė mažų ženklų. Apibrėžtas pirmasis, du lapeliai.'
  - title: Išverskite atgal naujame pokalbyje
    kind: do
    only: [android, iphone]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      Naujame pokalbyje DI matys tik vertimą ir išvers tai, kas jame parašyta.
    there: Ten parašykite „Išversk į lietuvių kalbą:“, įklijuokite vertimą ir paspauskite rodyklę.
    image:
      src: media/shared/chatgpt/phone-paste.svg
      alt: '„ChatGPT“ telefone, viršuje – chatgpt.com. Pirštas laikomas ant teksto laukelio. Dešinėje padidinta: mažame tamsiame meniu virš piršto apibrėžtas pirmasis pasirinkimas – įklijuoti.'
    tip: Žodžiai šiek tiek kitokie? Nieko tokio. Svarbu, kad sutaptų prasmė, datos ir skaičiai.
  - title: Išverskite atgal naujame pokalbyje
    kind: do
    only: [windows, mac, chromebook]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      Naujame pokalbyje DI matys tik vertimą ir išvers tai, kas jame parašyta.
    there: Ten parašykite „Išversk į lietuvių kalbą:“, įklijuokite vertimą ir paspauskite Enter.
    image:
      src: media/shared/chatgpt/type.svg
      alt: '„ChatGPT“ puslapis, adreso eilutėje – chatgpt.com. Padidėjusiame teksto laukelyje – kelios teksto eilutės, laukelis apibrėžtas.'
    tip: Žodžiai šiek tiek kitokie? Nieko tokio. Svarbu, kad sutaptų prasmė, datos ir skaičiai.
  - title: Dabar – jūsų žinutė
    kind: do
    only: [android, iphone]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      Sugalvokite žinutę, kurią siųsite kita kalba. Sąskaitos numerį įrašysite vėliau patys.
    there: Ten įklijuokite prašymą, po juo parašykite savo žinutę ir paspauskite rodyklę.
    prompt: 'Išversk į anglų kalbą. Rašyk paprastai ir mandagiai, atsakyk tik vertimu:'
    image:
      src: media/shared/chatgpt/fix-own-phone.svg
      alt: '„ChatGPT“ telefone, viršuje – chatgpt.com. Dešinėje laukelis padidintas: viršuje pilkos prašymo eilutės, po jomis apibrėžtas jūsų parašytas tekstas.'
    tip: Tada patikrinkite kaip pavyzdyje – naujame pokalbyje išverskite atgal. Reikia kitos kalbos? Vietoje „anglų“ parašykite, pavyzdžiui, „vokiečių“.
  - title: Dabar – jūsų žinutė
    kind: do
    only: [windows, mac, chromebook]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      Sugalvokite žinutę, kurią siųsite kita kalba. Sąskaitos numerį įrašysite vėliau patys.
    there: Ten įklijuokite prašymą, po juo parašykite savo žinutę ir paspauskite Enter.
    prompt: 'Išversk į anglų kalbą. Rašyk paprastai ir mandagiai, atsakyk tik vertimu:'
    image:
      src: media/shared/chatgpt/fix-own-computer.svg
      alt: '„ChatGPT“ puslapis, adreso eilutėje – chatgpt.com. Teksto laukelyje viršuje pilkos prašymo eilutės, po jomis apibrėžtas jūsų parašytas tekstas.'
    tip: Tada patikrinkite kaip pavyzdyje – naujame pokalbyje išverskite atgal. Reikia kitos kalbos? Vietoje „anglų“ parašykite, pavyzdžiui, „vokiečių“.
---
Vertimas atgal – ne garantija. Bet jis greitai parodo didelę klaidą: pakeistą dieną, skaičių ar žodį. Labai svarbus tekstas – sutartis, skundas, laiškas gydytojui? Parodykite jį kalbą mokančiam žmogui.
