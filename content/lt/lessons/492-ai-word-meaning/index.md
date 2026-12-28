---
# DI pamoka: nežinomą žodį ar santrumpą DI paaiškina iš viso sakinio. Ne mokinio tekstas.
# Kodėl ši pamoka: laiške, sąskaitoje, skelbime ar sutartyje pasitaiko žodis ar santrumpa, kurios žmogus nežino
#   („kvorumas“, „d. d.“), o klausti kito nepatogu. Paieška pateikia daug reikšmių, o iš viso sakinio DI parenka tą,
#   kuri tinka, ir paaiškina paprastai. Pamokos 11 (sutartis), 25 (kopijuoti ir įklijuoti) ir 255 (santrauka) šalia;
#   255 – modelis.
# Pavyzdžiai sugalvoti: parduotuvės sakinys apie siuntimą ir namo susirinkimo skelbimo sakinys (be vardų ir adresų).
id: 492-ai-word-meaning
status: published
unverified: "šių prašymų „ChatGPT“ niekas nesiuntė: tikrame ekrane nematyta, kaip DI paaiškins santrumpas"
order: 761
group: ai
reviewed: 2026-12-28
title: Nesuprantate žodžio ar santrumpos? Paklauskite DI, ką tai reiškia
summary: Laiške ar sąskaitoje radote nežinomą žodį ar santrumpą? Paklauskite DI ir įklijuokite visą sakinį – iš jo DI supras, kuri reikšmė tinka, ir paaiškins paprastai.
minutes: 4
recipe: how-to
level: confident
ai-stage: ask
teaches: [ai-word-meaning]
uses: [copy-paste, ask-ai]
skills: {ai-word-meaning: Sužinoti žodžio ar santrumpos reikšmę padedant DI}
platforms: [android, iphone, windows, mac, chromebook]
short:
  - Žemiau paspauskite **Atidaryti chatgpt.com**. Paskyros dažniausiai nereikia.
  - 'Parašykite: „Paaiškink paprastai šį sakinį ir visas jo santrumpas:“, o po prašymu įklijuokite visą sakinį.'
  - Iš sakinio DI supras, kuri reikšmė tinka būtent čia.
  - Vardus, asmens kodus ir sąskaitų numerius prieš tai ištrinkite.
open: https://chatgpt.com
steps:
  - title: 'Pažiūrėkite: santrumpa sakinyje'
    kind: read
    text: Šį pokalbį sugalvojome mes, DI gali atsakyti kitaip. Gavęs visą sakinį, DI paaiškino ne tik santrumpą, bet ir ką visas sakinys reiškia jums.
    example:
      app: Mūsų sugalvotas pavyzdys
      turns:
        - me: 'Paaiškink paprastai šį sakinį ir visas jo santrumpas: „Prekė bus išsiųsta per 2 d. d. nuo apmokėjimo.“'
        - ai: |
            „D. d.“ – darbo dienos. Prekę išsiųs per dvi darbo dienas po to, kai sumokėsite. Šeštadienis, sekmadienis ir šventės neskaičiuojami: sumokėjus penktadienį, ją išsiųs iki antradienio.
  - title: Išbandykite mūsų sakinį
    kind: do
    only: [android, iphone]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      „ChatGPT“ paaiškins sakinį iš namo susirinkimo skelbimo.
    there: Ten palaikykite pirštą ant laukelio, paspauskite **Įklijuoti**, tada rodyklę.
    prompt: |
      Paaiškink paprastai šį sakinį ir visas jo santrumpas: „Jei nebus kvorumo, susirinkimas bus kartojamas po 2 sav.“
    image:
      src: media/shared/chatgpt/phone-paste.svg
      alt: '„ChatGPT“ telefone, viršuje – chatgpt.com. Pirštas laikomas ant teksto laukelio. Dešinėje padidinta: mažame tamsiame meniu virš piršto apibrėžtas pirmasis pasirinkimas – įklijuoti.'
      marked: [Įklijuoti]
    tip: Meniu neatsirado? Paspauskite laukelį vieną kartą, tada vėl palaikykite pirštą. Prašoma prisijungti? Užteks nemokamos paskyros.
  - title: Išbandykite mūsų sakinį
    kind: do
    only: [windows, mac, chromebook]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      „ChatGPT“ paaiškins sakinį iš namo susirinkimo skelbimo.
    there: Spustelėkite laukelį. Laikydami nuspaustą Ctrl („Mac“ – Cmd), paspauskite V, tada Enter.
    prompt: |
      Paaiškink paprastai šį sakinį ir visas jo santrumpas: „Jei nebus kvorumo, susirinkimas bus kartojamas po 2 sav.“
    image:
      src: media/shared/chatgpt/type.svg
      alt: '„ChatGPT“ puslapis, adreso eilutėje – chatgpt.com. Padidėjusiame teksto laukelyje – kelios teksto eilutės, laukelis apibrėžtas.'
    tip: Nieko neatsirado? Pirmiausia paspauskite **1. Kopijuoti**, tada vėl spustelėkite laukelį ir įklijuokite. Prašoma prisijungti? Užteks nemokamos paskyros.
  - title: Ar dabar aišku?
    kind: do
    only: [android, iphone]
    text: |
      Atsakyme turėtų būti: kvorumas – kiek mažiausiai žmonių turi ateiti, kad susirinkimas galiotų, o „sav.“ – savaitės. Vis tiek neaišku? Parašykite „Paaiškink dar paprasčiau“ (1) ir paspauskite rodyklę (2).
    image:
      src: media/shared/chatgpt/lang-reply-phone.svg
      alt: '„ChatGPT“ telefone, viršuje – chatgpt.com. Pokalbis trumpomis eilutėmis. Dešinėje padidinta: 1 – laukelyje įrašytas trumpas atsakymas, 2 – apvalus mygtukas su rodykle.'
    tip: Norite pavyzdžio? Parašykite „Paaiškink su pavyzdžiu“.
  - title: Ar dabar aišku?
    kind: do
    only: [windows, mac, chromebook]
    text: |
      Atsakyme turėtų būti: kvorumas – kiek mažiausiai žmonių turi ateiti, kad susirinkimas galiotų, o „sav.“ – savaitės. Vis tiek neaišku? Parašykite „Paaiškink dar paprasčiau“ (1) ir paspauskite rodyklę (2).
    image:
      src: media/shared/chatgpt/lang-reply-computer.svg
      alt: '„ChatGPT“ puslapis, adreso eilutėje – chatgpt.com. Pokalbis trumpomis eilutėmis. 1 – laukelyje įrašytas trumpas atsakymas, 2 – apvalus mygtukas su rodykle.'
    tip: Norite pavyzdžio? Parašykite „Paaiškink su pavyzdžiu“.
  - title: Dabar – jūsų sakinys
    kind: do
    sensitive: true
    only: [android, iphone]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      Prieš įklijuodami ištrinkite vardus, asmens kodus ir sąskaitų numerius.
    there: Ten įklijuokite prašymą, po juo – visą savo sakinį, ir paspauskite rodyklę.
    prompt: 'Paaiškink paprastai šį sakinį ir visas jo santrumpas:'
    image:
      src: media/shared/chatgpt/lang-own-phone.svg
      alt: '„ChatGPT“ telefone, viršuje – chatgpt.com. Dešinėje laukelis padidintas: viršuje pilkos prašymo eilutės, po jomis apibrėžta jūsų įklijuota eilutė.'
    tip: Sakinys kitoje programėlėje? Ten jį nukopijuokite, grįžkite į „ChatGPT“ ir įklijuokite po prašymu.
  - title: Dabar – jūsų sakinys
    kind: do
    sensitive: true
    only: [windows, mac, chromebook]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      Prieš įklijuodami ištrinkite vardus, asmens kodus ir sąskaitų numerius.
    there: Ten įklijuokite prašymą, po juo – visą savo sakinį, ir paspauskite Enter.
    prompt: 'Paaiškink paprastai šį sakinį ir visas jo santrumpas:'
    image:
      src: media/shared/chatgpt/lang-own-computer.svg
      alt: '„ChatGPT“ puslapis, adreso eilutėje – chatgpt.com. Teksto laukelyje viršuje pilkos prašymo eilutės, po jomis apibrėžta jūsų įklijuota eilutė.'
    tip: Sakinys laiške ar kitame lange? Ten jį nukopijuokite, grįžkite į „ChatGPT“ ir įklijuokite po prašymu.
---
Neaiškus visas ilgas laiškas? DI jį sutrumpins iki kelių punktų – tai rodo pamoka [„Ilgas tekstas? DI pasakys, kas svarbiausia“](lesson:255-ai-summary).

Laiškas apie sveikatą, pinigus ar sutartį? DI paaiškinimą pasitikslinkite ir pas laiško siuntėją.
