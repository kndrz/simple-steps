---
# Pamoka: paprašyti, kad DI prieš atsakydamas užduotų jums kelis klausimus (DI klausia). Ne mokinio tekstas.
# Kodėl ši pamoka: kai DI nežino, kam ir kokio patarimo reikia, jis spėja ir atsako bendrai. Kas leidžia jam pirma
#   paklausti, gauna patarimą pagal save. Šalia – 05 (pirmasis klausimas), 289 (pasakyti, kokio atsakymo norite).
# Faktai: tai prašymo būdas, ne programėlės funkcija; jokių mygtukų pavadinimų pamoka nemoko. Šių prašymų „ChatGPT“
#   niekas nesiuntė – atsakymas gali būti kitoks.
# Paveikslėliai: „ChatGPT“ piešiniai, bendri su kitomis pamokomis (media/shared/chatgpt/); pasitikrinimui – DI
#   klausimai ir jūsų atsakymai (media/shared/aiasks/).
# Faktai patikrinti 2026-12-28: „ChatGPT“ be paskyros – „OpenAI“ pagalba, „The ChatGPT home page“ (straipsnis
#   9125172): veikia Europoje, bet „some users may be asked to log in or sign up before sending a message“, todėl
#   „Paskyros dažniausiai nereikia“ ir patarimas „Prašoma prisijungti?“ lieka.
id: 299-ai-asks-first
status: published
unverified: "šių prašymų „ChatGPT“ niekas nesiuntė: tikrame ekrane nematyta, kaip DI klausia"
order: 568
group: ai
reviewed: 2026-12-27
title: Leiskite DI pirma jūsų paklausti
summary: Patarimas per bendras? Paprašykite, kad DI prieš atsakydamas užduotų jums kelis klausimus. Tada jis patars būtent jums, o ne bet kam.
minutes: 4
recipe: how-to
level: confident
ai-stage: ask
teaches: [ai-asks-first]
uses: [copy-paste, ask-ai]
skills: {ai-asks-first: Leisti DI pirma jūsų paklausti}
platforms: [android, iphone, windows, mac, chromebook]
short:
  - Žemiau paspauskite **Atidaryti chatgpt.com**. Paskyros dažniausiai nereikia.
  - 'Parašykite, ko norite, ir pridėkite: „Prieš patardamas užduok man 3 klausimus, po vieną.“'
  - Į kiekvieną klausimą atsakykite trumpai.
  - Gausite patarimą, pritaikytą jums, o ne bet kam.
open: https://chatgpt.com
steps:
  - title: Kodėl verta leisti DI paklausti
    kind: read
    text: DI nežino, kam jums to reikia ir kiek galite išleisti. Jei nepasakote, jis spėja.
    compare:
      - text: „Kokį nešiojamąjį kompiuterį pirkti?“
        why: DI nežino, ko jums reikia. Patarimas bus bendras.
        good: false
      - text: „Noriu nusipirkti nešiojamąjį kompiuterį. Prieš patardamas užduok man 3 klausimus, po vieną.“
        why: Tinka. DI pirma sužinos, ko jums reikia, ir tik tada patars.
        good: true
  - title: Išbandykite mūsų pavyzdį
    kind: do
    only: [android, iphone]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      Paklauskite „ChatGPT“ apie nešiojamąjį kompiuterį ir leiskite jam pirma paklausti.
    there: Ten palaikykite pirštą ant laukelio ir paspauskite **Įklijuoti**. Tada paspauskite rodyklę.
    prompt: 'Noriu nusipirkti nešiojamąjį kompiuterį. Prieš patardamas užduok man 3 klausimus, po vieną, ir lauk mano atsakymų.'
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
      Paklauskite „ChatGPT“ apie nešiojamąjį kompiuterį ir leiskite jam pirma paklausti.
    there: Spustelėkite laukelį. Laikydami nuspaustą Ctrl („Mac“ – Cmd), paspauskite V, tada Enter.
    prompt: 'Noriu nusipirkti nešiojamąjį kompiuterį. Prieš patardamas užduok man 3 klausimus, po vieną, ir lauk mano atsakymų.'
    image:
      src: media/shared/chatgpt/type.svg
      alt: '„ChatGPT“ puslapis, adreso eilutėje – chatgpt.com. Padidėjusiame teksto laukelyje – kelios teksto eilutės, laukelis apibrėžtas.'
    tip: Nieko neatsirado? Pirmiausia paspauskite **1. Kopijuoti**, tada vėl spustelėkite laukelį ir įklijuokite. Prašoma prisijungti? Užteks nemokamos paskyros.
  - title: Atsakykite į klausimus
    kind: do
    only: [android, iphone]
    text: |
      DI užduos pirmą klausimą. Laukelyje (1) trumpai atsakykite, pavyzdžiui, „Laiškams ir nuotraukoms“. Paspauskite rodyklę (2). Taip atsakykite į visus tris.
    image:
      src: media/shared/chatgpt/lang-reply-phone.svg
      alt: '„ChatGPT“ telefone, viršuje – chatgpt.com. Pokalbis trumpomis eilutėmis. Dešinėje padidinta: 1 – laukelyje įrašytas trumpas atsakymas, 2 – apvalus mygtukas su rodykle.'
    tip: 'Nežinote, ką atsakyti? Parašykite: „Nežinau – pasiūlyk, kas dažniausiai tinka.“ DI klausia visko iš karto? Parašykite: „Klausk po vieną.“'
  - title: Atsakykite į klausimus
    kind: do
    only: [windows, mac, chromebook]
    text: |
      DI užduos pirmą klausimą. Laukelyje (1) trumpai atsakykite, pavyzdžiui, „Laiškams ir nuotraukoms“. Paspauskite rodyklę (2). Taip atsakykite į visus tris.
    image:
      src: media/shared/chatgpt/lang-reply-computer.svg
      alt: '„ChatGPT“ puslapis, adreso eilutėje – chatgpt.com. Pokalbis trumpomis eilutėmis. 1 – laukelyje įrašytas trumpas atsakymas, 2 – apvalus mygtukas su rodykle.'
    tip: 'Nežinote, ką atsakyti? Parašykite: „Nežinau – pasiūlyk, kas dažniausiai tinka.“ DI klausia visko iš karto? Parašykite: „Klausk po vieną.“'
  - title: Dabar – jūsų klausimas
    kind: do
    only: [android, iphone]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      Paklauskite apie tai, kas priklauso nuo jūsų poreikių: apie pirkinį, kelionę ar dovaną.
    there: Ten įklijuokite prašymą, po juo parašykite, ko norite, ir paspauskite rodyklę.
    prompt: 'Prieš patardamas užduok man 3 klausimus, po vieną, ir lauk mano atsakymų. Mano klausimas:'
    image:
      src: media/shared/chatgpt/fix-own-phone.svg
      alt: '„ChatGPT“ telefone, viršuje – chatgpt.com. Dešinėje laukelis padidintas: viršuje pilkos prašymo eilutės, po jomis apibrėžtas jūsų parašytas tekstas.'
    tip: DI kartais klysta, nors kalba užtikrintai. Svarbius dalykus, ypač apie sveikatą ir pinigus, pasitikrinkite.
  - title: Dabar – jūsų klausimas
    kind: do
    only: [windows, mac, chromebook]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      Paklauskite apie tai, kas priklauso nuo jūsų poreikių: apie pirkinį, kelionę ar dovaną.
    there: Ten įklijuokite prašymą, po juo parašykite, ko norite, ir paspauskite Enter.
    prompt: 'Prieš patardamas užduok man 3 klausimus, po vieną, ir lauk mano atsakymų. Mano klausimas:'
    image:
      src: media/shared/chatgpt/fix-own-computer.svg
      alt: '„ChatGPT“ puslapis, adreso eilutėje – chatgpt.com. Teksto laukelyje viršuje pilkos prašymo eilutės, po jomis apibrėžtas jūsų parašytas tekstas.'
    tip: DI kartais klysta, nors kalba užtikrintai. Svarbius dalykus, ypač apie sveikatą ir pinigus, pasitikrinkite.
---
Klausimų skaičių keiskite, kaip patogu: „užduok 5 klausimus“ arba „klausk, kol suprasi“. Kaip iš karto pasakyti, kokio atsakymo norite, rodo pamoka [„Pasakykite DI, kokio atsakymo norite“](lesson:289-ai-answer-form). Pirmą kartą kalbatės su DI? Pradėkite nuo pamokos [„Pirmasis klausimas dirbtiniam intelektui“](lesson:05-first-ai-question).
