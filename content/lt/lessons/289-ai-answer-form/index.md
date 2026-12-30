---
# Pamoka: klausiant DI, iš karto pasakyti, kokio atsakymo reikia (DI klausia). Ne mokinio tekstas.
# Kodėl ši pamoka: be nurodymų DI dažnai atsako ilgai ir sudėtingais žodžiais. Kas pasako formą (kiek žingsnių, kokiais
#   žodžiais, sąrašu ar lentele), gauna atsakymą, kurį lengva sekti. 05 pamoka moko „Trumpiau“ po atsakymo; čia forma
#   pasakoma iš anksto ir keičiama toliau. Šalia – 05 (pirmasis klausimas), 13 (kiek pasitikėti DI), 255 (santrauka).
# Faktai: radiatoriaus nuorinimo žingsniai – įprasti (išjungti šildymą, palaukti, kol atvės, padėti indą ir skudurą,
#   raktu atsukti ventilį, kol pradės bėgti vanduo, užsukti). Šių prašymų „ChatGPT“ niekas nesiuntė – atsakymas gali
#   būti kitoks.
# Paveikslėliai: „ChatGPT“ piešiniai, bendri su kitomis pamokomis (media/shared/chatgpt/); pasitikrinimui – ilgas ir
#   trumpas atsakymas (media/shared/aianswer/).
# Faktai patikrinti 2026-12-28: „ChatGPT“ be paskyros – „OpenAI“ pagalba, „The ChatGPT home page“ (straipsnis
#   9125172): veikia Europoje, bet „some users may be asked to log in or sign up before sending a message“, todėl
#   „Paskyros dažniausiai nereikia“ ir patarimas „Prašoma prisijungti?“ lieka.
# 2026-12-28, pradedančiojo perėjimas: 3 žingsnis pasako, kad rašoma tame pačiame pokalbyje (mygtuko „Atidaryti“ jame nėra).
id: 289-ai-answer-form
status: published
unverified: "šių prašymų „ChatGPT“ niekas nesiuntė: tikrame ekrane nematyta, kaip DI atsako"
order: 558
group: ai
reviewed: 2026-12-27
title: Pasakykite DI, kokio atsakymo norite
summary: Atsakymas per ilgas ar per sudėtingas? Klausdami iš karto pasakykite, kaip atsakyti – kiek žingsnių ir kokiais žodžiais.
minutes: 4
recipe: how-to
level: confident
ai-stage: ask
teaches: [ai-answer-form]
uses: [copy-paste, ask-ai]
skills: {ai-answer-form: "Pasakyti DI, kokio atsakymo norite"}
platforms: [android, iphone, windows, mac, chromebook]
short:
  - Žemiau paspauskite **Atidaryti chatgpt.com**. Paskyros dažniausiai nereikia.
  - Parašykite klausimą ir iš karto pasakykite, kokio atsakymo norite.
  - 'Pavyzdžiui: „Atsakyk 5 trumpais sunumeruotais žingsniais, paprastais žodžiais.“'
  - 'Netinka? Parašykite, ką pakeisti: „Be angliškų žodžių“, „Sąrašu“, „Vienu sakiniu“.'
open: https://chatgpt.com
steps:
  - title: Tas pats klausimas – kitas atsakymas
    kind: read
    text: Kai nepasakote, kokio atsakymo reikia, DI sprendžia pats. Dažnai parašo ilgą tekstą sudėtingais žodžiais.
    compare:
      - text: „Kaip nuorinti radiatorių?“
        why: DI pats nuspręs, kiek ir kaip rašyti. Gali parašyti ilgą tekstą.
        good: false
      - text: „Kaip nuorinti radiatorių? Atsakyk 5 trumpais sunumeruotais žingsniais, paprastais žodžiais.“
        why: Tinka. Gausite trumpus žingsnius, pagal kuriuos patogu dirbti.
        good: true
  - title: Išbandykite mūsų pavyzdį
    kind: do
    only: [android, iphone]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      Paklauskite „ChatGPT“ apie radiatorių ir pasakykite, kokio atsakymo norite.
    there: Ten palaikykite pirštą ant laukelio ir paspauskite **Įklijuoti**. Tada paspauskite rodyklę.
    prompt: 'Kaip nuorinti radiatorių? Atsakyk 5 trumpais sunumeruotais žingsniais, paprastais žodžiais, be angliškų terminų.'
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
      Paklauskite „ChatGPT“ apie radiatorių ir pasakykite, kokio atsakymo norite.
    there: Spustelėkite laukelį. Laikydami nuspaustą Ctrl („Mac“ – Cmd), paspauskite V, tada Enter.
    prompt: 'Kaip nuorinti radiatorių? Atsakyk 5 trumpais sunumeruotais žingsniais, paprastais žodžiais, be angliškų terminų.'
    image:
      src: media/shared/chatgpt/type.svg
      alt: '„ChatGPT“ puslapis, adreso eilutėje – chatgpt.com. Padidėjusiame teksto laukelyje – kelios teksto eilutės, laukelis apibrėžtas.'
    tip: Nieko neatsirado? Pirmiausia paspauskite **1. Kopijuoti**, tada vėl spustelėkite laukelį ir įklijuokite. Prašoma prisijungti? Užteks nemokamos paskyros.
  - title: Paprašykite kitokio atsakymo
    kind: do
    only: [android, iphone]
    text: |
      Tame pačiame pokalbyje, laukelyje (1), parašykite: „Kokių įrankių reikės? Parašyk trumpu sąrašu.“ Paspauskite rodyklę (2).
    image:
      src: media/shared/chatgpt/lang-reply-phone.svg
      alt: '„ChatGPT“ telefone, viršuje – chatgpt.com. Pokalbis trumpomis eilutėmis. Dešinėje padidinta: 1 – laukelyje įrašytas trumpas prašymas, 2 – apvalus mygtukas su rodykle.'
    tip: 'Dar kelios frazės: „Vienu sakiniu“, „Lentele“, „Su pavyzdžiu“, „Paaiškink kaip pradedančiajam“.'
  - title: Paprašykite kitokio atsakymo
    kind: do
    only: [windows, mac, chromebook]
    text: |
      Tame pačiame pokalbyje, laukelyje (1), parašykite: „Kokių įrankių reikės? Parašyk trumpu sąrašu.“ Paspauskite rodyklę (2).
    image:
      src: media/shared/chatgpt/lang-reply-computer.svg
      alt: '„ChatGPT“ puslapis, adreso eilutėje – chatgpt.com. Pokalbis trumpomis eilutėmis. 1 – laukelyje įrašytas trumpas prašymas, 2 – apvalus mygtukas su rodykle.'
    tip: 'Dar kelios frazės: „Vienu sakiniu“, „Lentele“, „Su pavyzdžiu“, „Paaiškink kaip pradedančiajam“.'
  - title: Dabar – jūsų klausimas
    kind: do
    only: [android, iphone]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      Paklauskite apie tai, ką norite padaryti ar suprasti. Prašymo žodžius keiskite, kaip patogu.
    there: Ten įklijuokite prašymą, po juo parašykite klausimą ir paspauskite rodyklę.
    prompt: 'Atsakyk trumpai, sunumeruotais žingsniais, paprastais žodžiais, be angliškų terminų. Mano klausimas:'
    image:
      src: media/shared/chatgpt/fix-own-phone.svg
      alt: '„ChatGPT“ telefone, viršuje – chatgpt.com. Dešinėje laukelis padidintas: viršuje pilkos prašymo eilutės, po jomis apibrėžtas jūsų parašytas tekstas.'
    tip: DI kartais klysta, nors kalba užtikrintai. Svarbius dalykus, ypač apie sveikatą ir pinigus, pasitikrinkite.
  - title: Dabar – jūsų klausimas
    kind: do
    only: [windows, mac, chromebook]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      Paklauskite apie tai, ką norite padaryti ar suprasti. Prašymo žodžius keiskite, kaip patogu.
    there: Ten įklijuokite prašymą, po juo parašykite klausimą ir paspauskite Enter.
    prompt: 'Atsakyk trumpai, sunumeruotais žingsniais, paprastais žodžiais, be angliškų terminų. Mano klausimas:'
    image:
      src: media/shared/chatgpt/fix-own-computer.svg
      alt: '„ChatGPT“ puslapis, adreso eilutėje – chatgpt.com. Teksto laukelyje viršuje pilkos prašymo eilutės, po jomis apibrėžtas jūsų parašytas tekstas.'
    tip: DI kartais klysta, nors kalba užtikrintai. Svarbius dalykus, ypač apie sveikatą ir pinigus, pasitikrinkite.
---
Kokio atsakymo norite, galite pasakyti bet kada tame pačiame pokalbyje – DI prisimena, apie ką kalbėjote. Pirmą kartą kalbatės su DI? Pradėkite nuo pamokos [„Pirmasis klausimas dirbtiniam intelektui“](lesson:05-first-ai-question).
