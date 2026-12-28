---
# DI pamoka: renkantis telefoną ar nešiojamąjį kompiuterį, DI pagal poreikius ir kainą pasiūlo tris modelius, o kainą ir
#   patogumą žmogus patikrina parduotuvėje. Ne mokinio tekstas.
# Kodėl ši pamoka: parduotuvėje lentynos pilnos panašių modelių, o skaičiai (GB, mAh, colių) nieko nesako. Pardavėjas
#   dažnai siūlo brangesnį. DI iš paprastų žodžių („daug skambinu, baterija dviem dienoms“) padaro trumpą sąrašą su
#   pliusais ir minusais. DI gali nežinoti naujausių modelių ir kainų, todėl pamoka moko juos patikrinti parduotuvėje.
#   Pamokos 225 (du pasiūlymai), 313 (naudotas automobilis) ir 255 (santrauka) šalia; 313 – modelis.
# Pavyzdžiai sugalvoti: telefonas iki 250 eurų ir nešiojamasis kompiuteris iki 600 eurų; modelių pavadinimai pakeisti
#   raidėmis.
id: 494-ai-choose-device
status: published
unverified: "šių prašymų „ChatGPT“ niekas nesiuntė: tikrame ekrane nematyta, kokius modelius DI pasiūlys"
order: 763
group: life
reviewed: 2026-12-28
title: Renkatės naują telefoną ar kompiuterį? DI pasiūlys tris, o jūs patikrinsite
summary: Nežinote, kurį telefoną ar nešiojamąjį kompiuterį pirkti? Parašykite DI, kam jį naudosite ir kiek norite išleisti – DI pasiūlys tris ir parašys, kuo kiekvienas geras. Kainą patikrinkite parduotuvėje.
minutes: 5
recipe: how-to
level: confident
ai-stage: ask
teaches: [ai-choose-device]
uses: [copy-paste, ask-ai]
skills: {ai-choose-device: Išsirinkti telefoną ar kompiuterį padedant DI}
platforms: [android, iphone, windows, mac, chromebook]
short:
  - Žemiau paspauskite **Atidaryti chatgpt.com**. Paskyros dažniausiai nereikia.
  - 'Parašykite, kam naudosite įrenginį ir kiek norite išleisti. Tada paprašykite: „Pasiūlyk 3 modelius ir parašyk, kuo kiekvienas geras ir kuo prastesnis.“'
  - DI gali nežinoti naujausių modelių ir kainų. Patikrinkite juos parduotuvėje.
  - Prieš pirkdami palaikykite įrenginį rankose.
open: https://chatgpt.com
steps:
  - title: 'Pažiūrėkite: telefonas pagal poreikius'
    kind: read
    text: Šį pokalbį sugalvojome mes, o modelių pavadinimus pakeitėme raidėmis. DI gali atsakyti kitaip ir nežinoti naujausių modelių ar kainų.
    example:
      app: Mūsų sugalvotas pavyzdys
      turns:
        - me: 'Renkuosi telefoną iki 250 eurų. Daug skambinu, fotografuoju, o baterija turi laikyti dvi dienas. Pasiūlyk 3 modelius ir parašyk, kuo kiekvienas geras ir kuo prastesnis.'
        - ai: |
            - A – akumuliatorius laiko dvi dienas, ekranas didelis; tamsoje fotografuoja prasčiau.
            - B – geriausia kamera iš trijų; akumuliatoriaus užtenka maždaug dienai.
            - C – mažas ir lengvas; ekranas mažesnis.

            Parduotuvėje patikrinkite kainą ir tai, ar telefonas patogus rankoje.
  - title: Išbandykite mūsų pavyzdį
    kind: do
    only: [android, iphone]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      „ChatGPT“ pasiūlys tris nešiojamuosius kompiuterius pagal mūsų sugalvotus poreikius.
    there: Ten palaikykite pirštą ant laukelio, paspauskite **Įklijuoti**, tada rodyklę.
    prompt: |
      Renkuosi nešiojamąjį kompiuterį iki 600 eurų. Jo reikės el. paštui, dokumentams ir vaizdo skambučiams. Svarbu, kad ekranas būtų didelis, o kompiuteris veiktų tyliai. Pasiūlyk 3 modelius ir kiekvienam parašyk, kuo jis geras ir kuo prastesnis. Pabaigoje parašyk, ką patikrinti parduotuvėje.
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
      „ChatGPT“ pasiūlys tris nešiojamuosius kompiuterius pagal mūsų sugalvotus poreikius.
    there: Spustelėkite laukelį. Laikydami nuspaustą Ctrl („Mac“ – Cmd), paspauskite V, tada Enter.
    prompt: |
      Renkuosi nešiojamąjį kompiuterį iki 600 eurų. Jo reikės el. paštui, dokumentams ir vaizdo skambučiams. Svarbu, kad ekranas būtų didelis, o kompiuteris veiktų tyliai. Pasiūlyk 3 modelius ir kiekvienam parašyk, kuo jis geras ir kuo prastesnis. Pabaigoje parašyk, ką patikrinti parduotuvėje.
    image:
      src: media/shared/chatgpt/type.svg
      alt: '„ChatGPT“ puslapis, adreso eilutėje – chatgpt.com. Padidėjusiame teksto laukelyje – kelios teksto eilutės, laukelis apibrėžtas.'
    tip: Nieko neatsirado? Pirmiausia paspauskite **1. Kopijuoti**, tada vėl spustelėkite laukelį ir įklijuokite. Prašoma prisijungti? Užteks nemokamos paskyros.
  - title: Ar viskas tinka?
    kind: do
    only: [android, iphone]
    text: |
      Patikrinkite, ar visi trys kainuoja iki 600 eurų ir ar pabaigoje yra sąrašas, ką patikrinti parduotuvėje. Ko trūksta, parašykite laukelyje (1) ir paspauskite rodyklę (2).
    image:
      src: media/shared/chatgpt/lang-reply-phone.svg
      alt: '„ChatGPT“ telefone, viršuje – chatgpt.com. Pokalbis trumpomis eilutėmis. Dešinėje padidinta: 1 – laukelyje įrašytas trumpas atsakymas, 2 – apvalus mygtukas su rodykle.'
    tip: Nesuprantate kurio nors žodžio? Paprašykite DI paaiškinti jį paprastai.
  - title: Ar viskas tinka?
    kind: do
    only: [windows, mac, chromebook]
    text: |
      Patikrinkite, ar visi trys kainuoja iki 600 eurų ir ar pabaigoje yra sąrašas, ką patikrinti parduotuvėje. Ko trūksta, parašykite laukelyje (1) ir paspauskite rodyklę (2).
    image:
      src: media/shared/chatgpt/lang-reply-computer.svg
      alt: '„ChatGPT“ puslapis, adreso eilutėje – chatgpt.com. Pokalbis trumpomis eilutėmis. 1 – laukelyje įrašytas trumpas atsakymas, 2 – apvalus mygtukas su rodykle.'
    tip: Nesuprantate kurio nors žodžio? Paprašykite DI paaiškinti jį paprastai.
  - title: Dabar – jūsų pirkinys
    kind: do
    only: [android, iphone]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      Pagalvokite, kam naudosite įrenginį ir kiek norite išleisti. Vardo ir adreso nereikia.
    there: Įklijuokite prašymą, po juo parašykite, ko reikia ir už kiek, ir paspauskite rodyklę.
    prompt: 'Pasiūlyk 3 modelius ir kiekvienam parašyk, kuo jis geras ir kuo prastesnis. Pabaigoje parašyk, ką patikrinti parduotuvėje. Ko man reikia:'
    image:
      src: media/shared/chatgpt/lang-own-phone.svg
      alt: '„ChatGPT“ telefone, viršuje – chatgpt.com. Dešinėje laukelis padidintas: viršuje pilkos prašymo eilutės, po jomis apibrėžta jūsų įklijuota eilutė.'
    tip: Turite seną įrenginį? Parašykite, kuo jis netiko – pasiūlymai bus tikslesni.
  - title: Dabar – jūsų pirkinys
    kind: do
    only: [windows, mac, chromebook]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      Pagalvokite, kam naudosite įrenginį ir kiek norite išleisti. Vardo ir adreso nereikia.
    there: Įklijuokite prašymą, po juo parašykite, ko reikia ir už kiek, ir paspauskite Enter.
    prompt: 'Pasiūlyk 3 modelius ir kiekvienam parašyk, kuo jis geras ir kuo prastesnis. Pabaigoje parašyk, ką patikrinti parduotuvėje. Ko man reikia:'
    image:
      src: media/shared/chatgpt/lang-own-computer.svg
      alt: '„ChatGPT“ puslapis, adreso eilutėje – chatgpt.com. Teksto laukelyje viršuje pilkos prašymo eilutės, po jomis apibrėžta jūsų įklijuota eilutė.'
    tip: Turite seną įrenginį? Parašykite, kuo jis netiko – pasiūlymai bus tikslesni.
---
DI parduotuvės nemato, o kainos ir modeliai keičiasi. Prieš pirkdami patikrinkite kainą parduotuvėje ar jos svetainėje ir palaikykite įrenginį rankose.

Renkatės iš dviejų konkrečių pasiūlymų? Padės pamoka [„Palyginkite du pasiūlymus su DI“](lesson:225-compare-offers-ai).
