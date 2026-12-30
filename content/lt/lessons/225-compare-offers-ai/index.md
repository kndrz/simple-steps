---
# Pamoka: mokinys su DI palygina du pasiūlymus, patikrina skaičius ir klausia pardavėjo, ko trūksta. Ne mokinio tekstas.
# Kodėl ši pamoka: telefono planai, remontas ar draudimas kiekvieno pardavėjo aprašyti vis kitaip. DI surikiuoja, žmogus
#   patikrina skaičius ir sprendžia pats. 11 pamokoje DI aiškina vieną sutartį, čia lyginami du pasiūlymai.
# Šaltiniai (atidaryti ir perskaityti 2026-12-26):
# - Lyginti ne tik mėnesio kainą: Ryšių reguliavimo tarnyba (RRT) pataria sąlygas palyginti „su kitų teikėjų siūlomomis
#   sąlygomis“ ir „Atkreipkite dėmesį ne tik į mėnesinę paslaugų kainą, bet ir į kitas paslaugų teikimo sąlygas“
#   (https://rrt.lt/veiklos-sritys/vartotoju-teisiu-apsauga/vartotoju-teises-ir-pareigos).
# - Ko klausti (5 žingsnio patarimas): RRT, 2026-07-29: „kainą be nuolaidos ir su nuolaida, minimalų naudojimosi
#   paslaugomis terminą, išsiaiškintų pasekmes, jei vartotojas nutrauktų sutartį prieš šį terminą“
#   (https://rrt.lt/naujienos/rrt-ka-butina-zinoti-sudarant-sutarti-telefonu).
# - Atsakymas raštu, medžiagų kaina: Naujosios Zelandijos vartotojų apsauga pataria prašyti „a detailed quote or estimate
#   in writing so you have evidence if anything goes wrong“; pasiūlyme turi būti „any other costs, eg materials“
#   (https://www.consumerprotection.govt.nz/general-help/guide-to-buying-smart/quotes-and-estimates).
# - DI klysta: „it can produce incorrect or misleading outputs“, „The model may express high confidence even in incorrect
#   answers“ (https://help.openai.com/en/articles/8313428-does-chatgpt-tell-the-truth); jo atsakymas – ne vienintelis
#   šaltinis (https://openai.com/policies/eu-terms-of-use/).
# - Be vardų ir numerių: „Please don't share any sensitive information in your conversations“, „we may use your content to
#   train our models“ (https://help.openai.com/en/articles/6783457-what-is-chatgpt).
# - Be paskyros: „ChatGPT can be used without an account in supported countries, including in Europe and the UK“; kai kurių
#   gali paprašyti prisijungti (https://help.openai.com/en/articles/9125172-how-can-i-use-chatgpt-without-an-account).
# Pasiūlymai ir pokalbis 1 žingsnyje – mūsų sugalvoti, ne DI atsakymas; žingsniai tai pasako. „ChatGPT“ nieko neklausėme.
# Skaičiai: A – 3 × 8 + 9 × 18 = 24 + 162 = 186 €; B – 12 × 13 + 10 = 156 + 10 = 166 €. A pigesnis pirmus 3 mėnesius, B – per
#   metus. Tyčia trūksta: A – sutarties trukmės, B – interneto kiekio. Keičiate pasiūlymus – keiskite ir 3 žingsnį.
# Prašome sąrašo, ne lentelės: telefone plati lentelė blogai skaitoma.
# Paveikslėliai – piešiniai be žodžių, bendri visoms kalboms, media/shared/chatgpt/: offers-ask-*.svg (DI sąrašas, laukelyje –
#   klausimas), offers-own-*.svg (prašymas pilkas, po juo apibrėžti du pasiūlymai), offers-missing-*.svg (sąrašas: 1 – skaičiai,
#   2 – pilka vieta be skaičiaus; skaičiai sugalvoti). 2 žingsnio piešiniai – iš 5 pamokos.
id: 225-compare-offers-ai
status: published
unverified: "šių prašymų „ChatGPT“ niekas nesiuntė: tikrame ekrane nematyta, ar DI rašo sąrašą be lentelės, parašo „nenurodyta“, nerekomenduoja ir teisingai suskaičiuoja 12 mėnesių kainą"
order: 494
group: talk
reviewed: 2026-12-26
title: Palyginkite du pasiūlymus su DI
summary: Du telefono planai ar du remonto pasiūlymai aprašyti skirtingai? DI parodys, kuo jie skiriasi ir ko trūksta. Sprendžiate jūs.
minutes: 5
recipe: how-to
level: confident
ai-stage: ask
teaches: [ai-compare]
uses: [copy-paste, ask-ai]
skills: {ai-compare: Palyginti du pasiūlymus padedant DI}
platforms: [android, iphone, windows, mac, chromebook]
short:
  - Žemiau paspauskite **Atidaryti chatgpt.com**. Paskyros dažniausiai nereikia.
  - 'Parašykite: „Palygink du pasiūlymus. Remkis tik jų tekstu. Ko trūksta, rašyk: nenurodyta. Nerekomenduok, kurį rinktis.“'
  - Po prašymu įrašykite abu pasiūlymus – be vardų, adresų, sutarčių ir sąskaitų numerių.
  - Paklauskite, kiek kiekvienas kainuotų per 12 mėnesių. Skaičius patikrinkite patys, DI gali suklysti.
  - Ko trūksta, paklauskite pardavėjo. Renkatės jūs.
open: https://chatgpt.com
steps:
  - title: 'Pažiūrėkite: kuris remontas pigesnis?'
    kind: read
    text: Kuris pigesnis, dar neaišku. Pasiūlyme A nenurodyta, kiek kainuos detalės, todėl to reikia paklausti meistro.
    example:
      app: Mūsų sugalvotas pavyzdys
      turns:
        - me: 'Palygink. A: skalbimo mašinos remontas 60 €, detalės atskirai. B: skalbimo mašinos remontas 90 € su detalėmis, garantija 6 mėn.'
        - ai: |
            - Kaina: A – 60 €, B – 90 €.
            - Detalės: A – **kaina nenurodyta**, B – įskaičiuotos.
            - Garantija: A – **nenurodyta**, B – 6 mėn.
  - title: Išbandykite mūsų pasiūlymus
    kind: do
    only: [android, iphone]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      „ChatGPT“ palygins du mūsų sugalvotus telefono planus. A iš pradžių pigesnis. O per metus?
    there: Ten palaikykite pirštą ant laukelio ir paspauskite **Įklijuoti**. Tada paspauskite rodyklę.
    prompt: |
      Palygink du pasiūlymus. Remkis tik jų tekstu. Ko trūksta, rašyk „nenurodyta“. Nerekomenduok, kurį rinktis. Rašyk sąrašą, ne lentelę: kaina, trukmė, kas įskaičiuota, kuo skiriasi.
      Planas A: pirmus 3 mėnesius – po 8 €, vėliau – po 18 € per mėnesį. Prijungimas nemokamas. 20 GB interneto.
      Planas B: 13 € per mėnesį. Prijungimas – 10 € vieną kartą. Internetas įskaičiuotas. Sutartis – 12 mėnesių.
    image:
      src: media/shared/chatgpt/phone-paste.svg
      alt: '„ChatGPT“ telefone, viršuje – chatgpt.com. Pirštas laikomas ant teksto laukelio. Dešinėje padidinta: mažame tamsiame meniu virš piršto apibrėžtas pirmasis pasirinkimas – įklijuoti.'
      marked: [Įklijuoti]
    tip: Meniu neatsirado? Paspauskite laukelį vieną kartą, tada vėl palaikykite pirštą. Prašoma prisijungti? Užteks nemokamos paskyros.
  - title: Išbandykite mūsų pasiūlymus
    kind: do
    only: [windows, mac, chromebook]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      „ChatGPT“ palygins du mūsų sugalvotus telefono planus. A iš pradžių pigesnis. O per metus?
    there: Spustelėkite laukelį. Laikydami nuspaustą Ctrl („Mac“ – Cmd), paspauskite V, tada Enter.
    prompt: |
      Palygink du pasiūlymus. Remkis tik jų tekstu. Ko trūksta, rašyk „nenurodyta“. Nerekomenduok, kurį rinktis. Rašyk sąrašą, ne lentelę: kaina, trukmė, kas įskaičiuota, kuo skiriasi.
      Planas A: pirmus 3 mėnesius – po 8 €, vėliau – po 18 € per mėnesį. Prijungimas nemokamas. 20 GB interneto.
      Planas B: 13 € per mėnesį. Prijungimas – 10 € vieną kartą. Internetas įskaičiuotas. Sutartis – 12 mėnesių.
    image:
      src: media/shared/chatgpt/type.svg
      alt: '„ChatGPT“ puslapis, adreso eilutėje – chatgpt.com. Padidėjusiame teksto laukelyje – kelios teksto eilutės, laukelis apibrėžtas.'
    tip: Nieko neatsirado? Pirmiausia paspauskite **1. Kopijuoti**, tada vėl spustelėkite laukelį ir įklijuokite. Prašoma prisijungti? Užteks nemokamos paskyros.
  - title: Paklauskite, kiek kainuos per metus
    kind: do
    only: [android, iphone]
    text: |
      Laukelyje (1) parašykite: „Kiek kiekvienas kainuotų per 12 mėnesių? Parodyk skaičiavimą.“ Paspauskite rodyklę (2).

      Turi būti: A – 186 €, B – 166 €. Kitus skaičius palyginkite su pasiūlymais savo žinutėje.
    image:
      src: media/shared/chatgpt/offers-ask-phone.svg
      alt: '„ChatGPT“ telefone, viršuje – chatgpt.com. Dešinėje padidinta: atsakymo sąrašas, po juo 1 – laukelyje įrašytas klausimas, 2 – apvalus mygtukas su rodykle.'
    tip: 'A: 3 × 8 + 9 × 18 = 186. B: 12 × 13 + 10 = 166. DI gavo kitaip? Parašykite jam, kur klaida. „Nenurodyta“ turi būti prie A sutarties trukmės ir B interneto kiekio.'
  - title: Paklauskite, kiek kainuos per metus
    kind: do
    only: [windows, mac, chromebook]
    text: |
      Laukelyje (1) parašykite: „Kiek kiekvienas kainuotų per 12 mėnesių? Parodyk skaičiavimą.“ Paspauskite rodyklę (2).

      Turi būti: A – 186 €, B – 166 €. Kitus skaičius palyginkite su pasiūlymais savo žinutėje.
    image:
      src: media/shared/chatgpt/offers-ask-computer.svg
      alt: '„ChatGPT“ puslapis, adreso eilutėje – chatgpt.com. Atsakymas – sąrašas. Po juo 1 – laukelyje įrašytas klausimas, 2 – apvalus mygtukas su rodykle.'
    tip: 'A: 3 × 8 + 9 × 18 = 186. B: 12 × 13 + 10 = 166. DI gavo kitaip? Parašykite jam, kur klaida. „Nenurodyta“ turi būti prie A sutarties trukmės ir B interneto kiekio.'
  - title: Dabar – jūsų pasiūlymai
    kind: do
    only: [android, iphone]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      Vardų, adresų, sutarčių ir sąskaitų numerių pokalbyje su „ChatGPT“ nerašykite.
    there: Ten įklijuokite prašymą, po juo parašykite abu pasiūlymus ir paspauskite rodyklę.
    prompt: 'Palygink du pasiūlymus. Remkis tik jų tekstu. Ko trūksta, rašyk „nenurodyta“. Nerekomenduok, kurį rinktis. Rašyk sąrašą, ne lentelę: kaina, trukmė, kas įskaičiuota, kuo skiriasi. Pasiūlymai:'
    image:
      src: media/shared/chatgpt/offers-own-phone.svg
      alt: '„ChatGPT“ telefone, viršuje – chatgpt.com. Dešinėje laukelis padidintas: viršuje pilkos prašymo eilutės, po jomis apibrėžti du jūsų parašyti pasiūlymai.'
    tip: Pasiūlymas ilgas? Užtenka kainų, trukmės ir to, kas įskaičiuota. Neturite dviejų? Perrašykite du planus iš reklamų ar svetainių. Mokėsite kas mėnesį? Vėl paklauskite, kiek kainuotų per 12 mėnesių.
  - title: Dabar – jūsų pasiūlymai
    kind: do
    only: [windows, mac, chromebook]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      Vardų, adresų, sutarčių ir sąskaitų numerių pokalbyje su „ChatGPT“ nerašykite.
    there: Ten įklijuokite prašymą, po juo parašykite abu pasiūlymus ir paspauskite Enter.
    prompt: 'Palygink du pasiūlymus. Remkis tik jų tekstu. Ko trūksta, rašyk „nenurodyta“. Nerekomenduok, kurį rinktis. Rašyk sąrašą, ne lentelę: kaina, trukmė, kas įskaičiuota, kuo skiriasi. Pasiūlymai:'
    image:
      src: media/shared/chatgpt/offers-own-computer.svg
      alt: '„ChatGPT“ puslapis, adreso eilutėje – chatgpt.com. Teksto laukelyje viršuje pilkos prašymo eilutės, po jomis apibrėžti du jūsų parašyti pasiūlymai.'
    tip: Pasiūlymas ilgas? Užtenka kainų, trukmės ir to, kas įskaičiuota. Neturite dviejų? Perrašykite du planus iš reklamų ar svetainių. Mokėsite kas mėnesį? Vėl paklauskite, kiek kainuotų per 12 mėnesių.
  - title: Patikrinkite ir klauskite pardavėjo
    kind: do
    only: [android, iphone]
    text: |
      Kiekvieną skaičių (1) suraskite savo pasiūlymuose. Kur parašyta „nenurodyta“ (2), to paklauskite pardavėjo ir paprašykite atsakyti raštu.

      DI tik sudėlioja pasiūlymus greta. Kurį rinktis, sprendžiate jūs.
    image:
      src: media/shared/chatgpt/offers-missing-phone.svg
      alt: '„ChatGPT“ telefone, viršuje – chatgpt.com. Dešinėje atsakymo sąrašas padidintas: 1 – apibrėžti abiejų pasiūlymų skaičiai, 2 – apibrėžta pilka vieta, kur antrojo pasiūlymo skaičiaus nėra.'
    tip: 'Ko dar paklausti: kiek kainuos pasibaigus nuolaidai? Kuriam laikui įsipareigoju? Kas bus, jei sutartį nutrauksiu anksčiau?'
  - title: Patikrinkite ir klauskite pardavėjo
    kind: do
    only: [windows, mac, chromebook]
    text: |
      Kiekvieną skaičių (1) suraskite savo pasiūlymuose. Kur parašyta „nenurodyta“ (2), to paklauskite pardavėjo ir paprašykite atsakyti raštu.

      DI tik sudėlioja pasiūlymus greta. Kurį rinktis, sprendžiate jūs.
    image:
      src: media/shared/chatgpt/offers-missing-computer.svg
      alt: '„ChatGPT“ puslapis, adreso eilutėje – chatgpt.com. Atsakymas – sąrašas: 1 – apibrėžti abiejų pasiūlymų skaičiai, 2 – apibrėžta pilka vieta, kur antrojo pasiūlymo skaičiaus nėra.'
    tip: 'Ko dar paklausti: kiek kainuos pasibaigus nuolaidai? Kuriam laikui įsipareigoju? Kas bus, jei sutartį nutrauksiu anksčiau?'
---
Du pasiūlymus lyginti lengviau, kai jie surašyti vienodai. Tą padaro DI.

Mažesnė pirmo mėnesio kaina dar nereiškia, kad per metus mokėsite mažiau. Skaičius patikrinkite, trūkstamų dalykų paklauskite, o rinkitės patys.
