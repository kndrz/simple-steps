---
# Pamoka: paprašyti DI nuorodų į šaltinius ir atidaryti vieną, kad pamatytumėte, ar ten tikrai taip parašyta. Ne
#   mokinio tekstas.
# Kodėl ši pamoka: 13 pamoka sako, kad DI gali klysti ir atsakymą verta patikrinti kitur, bet nemoko, kaip. Nuoroda į
#   šaltinį – greičiausias būdas. Šalia – 13 (kiek galima tikėti DI), 289 (pasakyti, kokio atsakymo norite), 05.
# Faktai (skaityta 2026-12-27): „OpenAI“ „Introducing ChatGPT search“ (2024-10-31): „Chats now include links to
#   sources“, o mygtukas „Sources“ po atsakymu atidaro šaltinių sąrašą; 2025-02-05 papildyta: paieška prieinama visiems
#   šalyse, kur veikia „ChatGPT“ (https://openai.com/index/introducing-chatgpt-search/). Mygtuko žodžių lietuviškai
#   nematėme, todėl pamoka jį aprašo pagal išvaizdą. Šio prašymo „ChatGPT“ niekas nesiuntė – nuorodos gali būti kitos.
# Paveikslėliai: „ChatGPT“ piešiniai, bendri su kitomis pamokomis (media/shared/chatgpt/); atsakymas su šaltinių
#   nuorodomis ir atidarytas puslapis (media/shared/aisources/).
# Dar kartą patikrinta 2026-12-28, „OpenAI“ pagalba „Searching the web with ChatGPT“ (straipsnis 9237897):
#   „People who are not signed in can also use web search“ (todėl „Paskyros dažniausiai nereikia“ tinka ir čia);
#   „Select a citation to open its source“; visus šaltinius rodo atsakymo meniu (•••) „View sources“, o „If the
#   response has a Sources button, you can select it instead“ – mygtuko po atsakymu gali ir nebūti (4 žingsnio
#   patarimas); jei DI atsakė nepaieškojęs – „ask it to search the web in a follow-up message“ (tas pats patarimas).
id: 319-ai-sources
status: published
unverified: "šio prašymo „ChatGPT“ niekas nesiuntė: tikrame ekrane nematyta, kokias nuorodas DI pateikia ir kaip lietuviškai vadinasi šaltinių mygtukas"
order: 588
group: ai
reviewed: 2026-12-27
title: Paklauskite DI, kur jis tai rado
summary: DI kartais klysta, nors kalba užtikrintai. Paprašykite nuorodų į šaltinius ir atidarykite vieną – pamatysite, ar ten tikrai taip parašyta.
minutes: 4
recipe: how-to
level: confident
ai-stage: check
teaches: [ai-sources]
uses: [copy-paste, ask-ai]
skills: {ai-sources: Paprašyti DI šaltinių ir patikrinti vieną}
platforms: [android, iphone, windows, mac, chromebook]
short:
  - Žemiau paspauskite **Atidaryti chatgpt.com**. Paskyros dažniausiai nereikia.
  - 'Po klausimu pridėkite: „Pridėk nuorodas į šaltinius.“'
  - Atsakyme paspauskite mažą nuorodą sakinio gale.
  - Atsidariusiame puslapyje raskite tą patį sakinį ar skaičių.
open: https://chatgpt.com
steps:
  - title: Kodėl verta prašyti šaltinių
    kind: read
    text: DI kartais suklysta ar net ką nors išsigalvoja, bet vis tiek kalba užtikrintai. Pagal nuorodą į šaltinį galite pasitikrinti patys.
    compare:
      - text: „Kaip dažnai reikia keisti dantų šepetėlį?“
        why: Atsakymą gausite, bet nežinosite, iš kur jis.
        good: false
      - text: „Kaip dažnai reikia keisti dantų šepetėlį? Atsakyk trumpai ir pridėk nuorodas į šaltinius.“
        why: Tinka. Prie atsakymo bus nuorodos, kurias galėsite atidaryti.
        good: true
  - title: Išbandykite mūsų pavyzdį
    kind: do
    only: [android, iphone]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      Paklauskite „ChatGPT“, kaip dažnai keisti dantų šepetėlį.
    there: Ten palaikykite pirštą ant laukelio ir paspauskite **Įklijuoti**. Tada paspauskite rodyklę.
    prompt: 'Kaip dažnai reikia keisti dantų šepetėlį? Atsakyk trumpai ir pridėk nuorodas į šaltinius, kur tai parašyta.'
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
      Paklauskite „ChatGPT“, kaip dažnai keisti dantų šepetėlį.
    there: Spustelėkite laukelį. Laikydami nuspaustą Ctrl („Mac“ – Cmd), paspauskite V, tada Enter.
    prompt: 'Kaip dažnai reikia keisti dantų šepetėlį? Atsakyk trumpai ir pridėk nuorodas į šaltinius, kur tai parašyta.'
    image:
      src: media/shared/chatgpt/type.svg
      alt: '„ChatGPT“ puslapis, adreso eilutėje – chatgpt.com. Padidėjusiame teksto laukelyje – kelios teksto eilutės, laukelis apibrėžtas.'
    tip: Nieko neatsirado? Pirmiausia paspauskite **1. Kopijuoti**, tada vėl spustelėkite laukelį ir įklijuokite. Prašoma prisijungti? Užteks nemokamos paskyros.
  - title: Atidarykite šaltinį
    kind: do
    only: [android, iphone]
    text: Atsakyme, sakinio gale, paspauskite mažą nuorodą su svetainės pavadinimu (1). Visas nuorodas parodo mygtukas po atsakymu (2).
    image:
      src: media/shared/aisources/links-phone.svg
      alt: '„ChatGPT“ telefone, viršuje – chatgpt.com. Atsakymo eilučių gale – mažos nuorodos su spalvotu tašku. Dešinėje padidinta: 1 – nuoroda su raudonu tašku, 2 – po atsakymu mygtukas su trimis apskritimais.'
    tip: 'Nuorodų nėra? Parašykite: „Paieškok internete ir pridėk nuorodas į šaltinius.“ Mygtuko po atsakymu nėra? Užtenka nuorodų, kurios yra sakinių gale.'
  - title: Atidarykite šaltinį
    kind: do
    only: [windows, mac, chromebook]
    text: Atsakyme, sakinio gale, spustelėkite mažą nuorodą su svetainės pavadinimu (1). Visas nuorodas parodo mygtukas po atsakymu (2).
    image:
      src: media/shared/aisources/links-computer.svg
      alt: '„ChatGPT“ puslapis, adreso eilutėje – chatgpt.com. Atsakymo eilučių gale – mažos nuorodos su spalvotu tašku. 1 – nuoroda su raudonu tašku, 2 – po atsakymu mygtukas su trimis apskritimais.'
    tip: 'Nuorodų nėra? Parašykite: „Paieškok internete ir pridėk nuorodas į šaltinius.“ Mygtuko po atsakymu nėra? Užtenka nuorodų, kurios yra sakinių gale.'
  - title: Raskite tą patį sakinį
    kind: do
    text: Atsidariusiame puslapyje raskite sakinį ar skaičių, kurį minėjo DI (1). Nerandate arba parašyta kitaip? Tuo sakiniu nepasikliaukite ir atidarykite kitą nuorodą.
    image:
      src: media/shared/aisources/page.svg
      alt: 'Interneto puslapis: viršuje raudonas ženklas ir pavadinimas, žemiau pilkos teksto eilutės. 1 – apibrėžta viena eilutė, pažymėta geltonai.'
    tip: Puslapis ilgas? Žodį jame greitai rasite per paiešką. Kaip ieškoti, rodo pamoka „Raskite žodį ilgame puslapyje“.
  - title: Dabar – jūsų klausimas
    kind: do
    only: [android, iphone]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      Paklauskite to, ką jums svarbu žinoti tiksliai.
    there: Ten įklijuokite prašymą, po juo parašykite savo klausimą ir paspauskite rodyklę.
    prompt: 'Atsakyk trumpai ir pridėk nuorodas į šaltinius, kur tai parašyta. Mano klausimas:'
    image:
      src: media/shared/chatgpt/fix-own-phone.svg
      alt: '„ChatGPT“ telefone, viršuje – chatgpt.com. Dešinėje laukelis padidintas: viršuje pilkos prašymo eilutės, po jomis apibrėžtas jūsų parašytas tekstas.'
    tip: Šaltinių ypač verta prašyti, kai kalbama apie sveikatą, pinigus ar dokumentus.
  - title: Dabar – jūsų klausimas
    kind: do
    only: [windows, mac, chromebook]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      Paklauskite to, ką jums svarbu žinoti tiksliai.
    there: Ten įklijuokite prašymą, po juo parašykite savo klausimą ir paspauskite Enter.
    prompt: 'Atsakyk trumpai ir pridėk nuorodas į šaltinius, kur tai parašyta. Mano klausimas:'
    image:
      src: media/shared/chatgpt/fix-own-computer.svg
      alt: '„ChatGPT“ puslapis, adreso eilutėje – chatgpt.com. Teksto laukelyje viršuje pilkos prašymo eilutės, po jomis apibrėžtas jūsų parašytas tekstas.'
    tip: Šaltinių ypač verta prašyti, kai kalbama apie sveikatą, pinigus ar dokumentus.
---
Nuoroda dar negarantuoja tiesos: pažiūrėkite, kieno tai puslapis. Gydytojų, bankų ar valstybės įstaigų puslapiais paprastai galima pasikliauti labiau nei atsitiktiniu tinklaraščiu. Kodėl DI klysta, paaiškinta pamokoje [„Kiek galima tikėti DI“](lesson:13-what-is-ai). Kaip iš karto pasakyti, kokio atsakymo norite, rodo pamoka [„Pasakykite DI, kokio atsakymo norite“](lesson:289-ai-answer-form).
