---
# DI pamoka: DI paprastai paaiškina algalapio eilutes; vardas, asmens kodas ir sąskaitos numeris DI neduodami.
#   Ne mokinio tekstas.
# Kodėl ši pamoka: algalapyje daug santrumpų (GPM, VSD, PSD, NPD) ir išskaičiavimų; žmonės nežino, kodėl į sąskaitą
#   ateina mažiau nei priskaičiuota ir ko klausti buhalterijos. Užtenka DI duoti eilučių pavadinimus. Pamokos 06
#   (laiško nuotrauka DI) ir 255 (santrauka) šalia; 255 – modelis.
# Faktai (skaityta 2026-12-28): Darbo kodekso 148 str. 1 d. (https://www.lrvalstybe.lt/index.php/istatymai/straipsnis/148-straipsnis-informacija-apie-darbo-uzmokesti-ir-dirbta-darba):
#   „Darbdavys ne rečiau kaip kartą per mėnesį raštu ar elektroniniu būdu privalo darbuotojui pateikti informaciją“
#   apie apskaičiuotas, išmokėtas ir išskaičiuotas sumas ir dirbto darbo laiko trukmę, viršvalandžius – atskirai.
#   Žodis „algalapis“ – kaip trans.info straipsnyje „Negaunate algalapio?“ (2026). Santrumpos: GPM – gyventojų pajamų
#   mokestis, NPD – neapmokestinamasis pajamų dydis (VMI), VSD – valstybinio socialinio draudimo įmokos („Sodrai“:
#   pensijos, ligos, nedarbo išmokos), PSD – privalomojo sveikatos draudimo įmokos. Tarifų pamoka nemini: jie keičiasi.
# Pavyzdys sugalvotas: tik eilučių pavadinimai, be sumų, vardų ir kodų.
id: 503-ai-payslip
status: published
unverified: "šio prašymo „ChatGPT“ niekas nesiuntė: tikrame ekrane nematyta, kaip DI paaiškins eilutes"
order: 772
group: work
reviewed: 2026-12-28
title: Nesuprantate algalapio? DI paaiškins kiekvieną eilutę
summary: Algalapyje pilna santrumpų, o į sąskaitą ateina mažiau nei priskaičiuota? Užteks eilučių pavadinimų – DI paaiškins paprastai. Vardo ir asmens kodo jam neduokite.
minutes: 4
recipe: how-to
level: confident
ai-stage: ask
teaches: [ai-payslip]
uses: [copy-paste, ask-ai]
skills: {ai-payslip: Suprasti algalapį padedant DI}
platforms: [android, iphone, windows, mac, chromebook]
short:
  - Žemiau paspauskite **Atidaryti chatgpt.com**. Paskyros dažniausiai nereikia.
  - 'Parašykite: „Paaiškink paprastai šias algalapio eilutes.“ Po prašymu – eilučių pavadinimai, pavyzdžiui, GPM, VSD, PSD.'
  - Vardo, asmens kodo ir sąskaitos numerio DI neduokite.
  - Suma atrodo neteisinga? Darbe paklauskite buhalterijos – DI gali klysti.
open: https://chatgpt.com
steps:
  - title: 'Pažiūrėkite: algalapio eilutės'
    kind: read
    text: Šį pokalbį sugalvojome mes, DI gali atsakyti kitaip. Užteko eilučių pavadinimų – nei vardo, nei sumų DI nereikėjo.
    example:
      app: Mūsų sugalvotas pavyzdys
      turns:
        - me: 'Paaiškink paprastai šias algalapio eilutes: Priskaičiuota, GPM, VSD, PSD, Išmokėti.'
        - ai: |
            „Priskaičiuota“ – visas atlyginimas prieš mokesčius. „GPM“ – gyventojų pajamų mokestis. „VSD“ – įmokos „Sodrai“: iš jų mokamos pensijos, ligos ir nedarbo išmokos. „PSD“ – sveikatos draudimas, iš jo apmokamas gydymas. „Išmokėti“ – tiek ateis į jūsų sąskaitą.
  - title: Išbandykite mūsų pavyzdį
    kind: do
    only: [android, iphone]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      „ChatGPT“ paaiškins mūsų sugalvoto algalapio eilutes.
    there: Ten palaikykite pirštą ant laukelio, paspauskite **Įklijuoti**, tada rodyklę.
    prompt: |
      Paaiškink paprastai šias algalapio eilutes ir kodėl išmokama mažiau nei priskaičiuota: Priskaičiuota, NPD, GPM, VSD, PSD, Išmokėti.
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
      „ChatGPT“ paaiškins mūsų sugalvoto algalapio eilutes.
    there: Spustelėkite laukelį. Laikydami nuspaustą Ctrl („Mac“ – Cmd), paspauskite V, tada Enter.
    prompt: |
      Paaiškink paprastai šias algalapio eilutes ir kodėl išmokama mažiau nei priskaičiuota: Priskaičiuota, NPD, GPM, VSD, PSD, Išmokėti.
    image:
      src: media/shared/chatgpt/type.svg
      alt: '„ChatGPT“ puslapis, adreso eilutėje – chatgpt.com. Padidėjusiame teksto laukelyje – kelios teksto eilutės, laukelis apibrėžtas.'
    tip: Nieko neatsirado? Pirmiausia paspauskite **1. Kopijuoti**, tada vėl spustelėkite laukelį ir įklijuokite. Prašoma prisijungti? Užteks nemokamos paskyros.
  - title: Patikrinkite ir pataisykite
    kind: do
    only: [android, iphone]
    text: |
      Atsakyme turėtų būti: GPM – pajamų mokestis, VSD – įmokos „Sodrai“, o NPD – dalis atlyginimo, nuo kurios mokesčio nemokate. Neaišku? Laukelyje (1) parašykite: „Paaiškink pavyzdžiu.“ Paspauskite rodyklę (2).
    image:
      src: media/shared/chatgpt/lang-reply-phone.svg
      alt: '„ChatGPT“ telefone, viršuje – chatgpt.com. Pokalbis trumpomis eilutėmis. Dešinėje padidinta: 1 – laukelyje įrašytas trumpas atsakymas, 2 – apvalus mygtukas su rodykle.'
    tip: Norite sužinoti daugiau? Parašykite „Kodėl GPM kas mėnesį vis kitoks?“.
  - title: Patikrinkite ir pataisykite
    kind: do
    only: [windows, mac, chromebook]
    text: |
      Atsakyme turėtų būti: GPM – pajamų mokestis, VSD – įmokos „Sodrai“, o NPD – dalis atlyginimo, nuo kurios mokesčio nemokate. Neaišku? Laukelyje (1) parašykite: „Paaiškink pavyzdžiu.“ Paspauskite rodyklę (2).
    image:
      src: media/shared/chatgpt/lang-reply-computer.svg
      alt: '„ChatGPT“ puslapis, adreso eilutėje – chatgpt.com. Pokalbis trumpomis eilutėmis. 1 – laukelyje įrašytas trumpas atsakymas, 2 – apvalus mygtukas su rodykle.'
    tip: Norite sužinoti daugiau? Parašykite „Kodėl GPM kas mėnesį vis kitoks?“.
  - title: Dabar – jūsų algalapis
    kind: do
    sensitive: true
    only: [android, iphone]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      Vardo, asmens kodo ir sąskaitos numerio DI neduokite – užteks eilučių pavadinimų.
    there: Ten įklijuokite prašymą, po juo parašykite eilučių pavadinimus ir paspauskite rodyklę.
    prompt: 'Paaiškink paprastai šias algalapio eilutes:'
    image:
      src: media/shared/chatgpt/lang-own-phone.svg
      alt: '„ChatGPT“ telefone, viršuje – chatgpt.com. Dešinėje laukelis padidintas: viršuje pilkos prašymo eilutės, po jomis apibrėžta jūsų parašyta eilutė.'
    tip: Suma atrodo neteisinga? Darbe paklauskite buhalterijos – DI gali klysti.
  - title: Dabar – jūsų algalapis
    kind: do
    sensitive: true
    only: [windows, mac, chromebook]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      Vardo, asmens kodo ir sąskaitos numerio DI neduokite – užteks eilučių pavadinimų.
    there: Ten įklijuokite prašymą, po juo parašykite eilučių pavadinimus ir paspauskite Enter.
    prompt: 'Paaiškink paprastai šias algalapio eilutes:'
    image:
      src: media/shared/chatgpt/lang-own-computer.svg
      alt: '„ChatGPT“ puslapis, adreso eilutėje – chatgpt.com. Teksto laukelyje viršuje pilkos prašymo eilutės, po jomis apibrėžta jūsų parašyta eilutė.'
    tip: Suma atrodo neteisinga? Darbe paklauskite buhalterijos – DI gali klysti.
---
Algalapio negaunate? Paprašykite: darbdavys privalo bent kartą per mėnesį pranešti, kiek valandų dirbote ir kiek jums priskaičiavo, išskaičiavo ir išmokėjo.

Neaiškus visas laiškas iš įstaigos? Padės pamoka [„Nufotografuokite laišką ir paklauskite DI“](lesson:06-letter-photo).
