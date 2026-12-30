---
# DI pamoka: DI parašo trumpą darbo skelbimą pagalbininkui; žmogus prideda užmokestį ir kontaktus, prašo įgūdžių, ne
#   amžiaus ar lyties. Ne mokinio tekstas.
# Kodėl ši pamoka: meistrams ir mažoms įmonėms sezonui ar vienam darbui reikia pagalbininko, o skelbimą parašyti sunku;
#   neaiškus skelbimas atveda netinkamų žmonių, o „jaunas vyras“ skelbime – draudžiamas. Pamokos 246 (skelbimas apie
#   paslaugas) ir 398 (motyvacinis laiškas) šalia; 270 – modelis.
# Faktai (skaityta 2026-12-28): Lygių galimybių kontrolieriaus 2024-03-29 sprendimas dėl skelbimo, kuriame ieškota
#   „merginos / moters“ „iki 45 m.“ (https://lygybe.lt/wp-content/uploads/2024/04/sprendimas_del_galimos_diskriminacijos_amziaus_ir_lyties_pagrindais.pdf):
#   Lygių galimybių įstatymo 11 str. – „skelbimuose priimti į darbą, valstybės tarnybą arba mokytis draudžiama nurodyti
#   reikalavimus“, teikiančius pirmenybę dėl amžiaus ir kitų pagrindų; Moterų ir vyrų lygių galimybių įstatymo 16 str.
#   draudžia skelbimus, „suteikiančius pirmenybę vienai iš lyčių“.
# Pavyzdys sugalvotas: pagalbininkas plytelių klojimo darbams vasarą Kaune, 12 eurų už valandą (be vardų ir telefonų).
id: 504-ai-helper-ad
status: published
unverified: "šio prašymo „ChatGPT“ niekas nesiuntė: tikrame ekrane nematyta, kokį skelbimą DI parašys"
order: 773
group: work
reviewed: 2026-12-28
title: Reikia pagalbininko? DI parašys darbo skelbimą
summary: Ieškote žmogaus sezonui ar vienam darbui? Parašykite, ką reikės daryti, kada, kur ir už kiek, o DI sudės tai į trumpą skelbimą. Nurodykite, kokių įgūdžių reikia, o ne amžių.
minutes: 5
recipe: how-to
level: confident
ai-stage: create
teaches: [ai-helper-ad]
uses: [copy-paste, ask-ai]
skills: {ai-helper-ad: Parašyti darbo skelbimą padedant DI}
platforms: [android, iphone, windows, mac, chromebook]
short:
  - Žemiau paspauskite **Atidaryti chatgpt.com**. Paskyros dažniausiai nereikia.
  - 'Parašykite: „Parašyk trumpą darbo skelbimą, nieko nepridėk.“ Po prašymu nurodykite darbą, laiką, vietą, reikalingus įgūdžius ir užmokestį.'
  - Nurodykite, kokių įgūdžių reikia, o ne amžių ar lytį – jų skelbime nurodyti negalima.
  - Telefono numerį įrašykite patys, kai skelbimą nukopijuosite.
open: https://chatgpt.com
steps:
  - title: Ką parašyti skelbime?
    kind: read
    text: Vasarai ieškote pagalbininko plytelių klojimo darbams. Kuris skelbimas atves tinkamą žmogų?
    compare:
      - text: '„Ieškau pagalbininko plytelėms kloti Kaune, birželį–rugpjūtį, I–V nuo 8 iki 17 valandos. Reikia mokėti dirbti elektriniais įrankiais. 12 eurų už valandą.“'
        why: Tinka. Aišku, koks darbas, kada, kur, kokių įgūdžių reikia ir kiek mokama.
        good: true
      - text: '„Reikia darbininko. Skambinti.“'
        why: Neaišku, koks darbas ir kiek mokama – skambins visi iš eilės.
        good: false
      - text: '„Ieškau jauno vaikino iki 30 metų.“'
        why: Amžius ir lytis darbo nedirba. Be to, Lietuvoje to skelbime rašyti negalima.
        good: false
  - title: Išbandykite mūsų pavyzdį
    kind: do
    only: [android, iphone]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      „ChatGPT“ parašys skelbimą pagal mūsų sugalvotą darbą.
    there: Ten palaikykite pirštą ant laukelio, paspauskite **Įklijuoti**, tada rodyklę.
    prompt: |
      Parašyk trumpą darbo skelbimą. Nieko nepridėk ir neminėk amžiaus ar lyties. Darbas: pagalbininkas plytelių klojimo darbams. Kada: birželis–rugpjūtis, I–V nuo 8 iki 17 valandos. Kur: Kaunas. Reikia: mokėti dirbti elektriniais įrankiais. Užmokestis: 12 eurų už valandą.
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
      „ChatGPT“ parašys skelbimą pagal mūsų sugalvotą darbą.
    there: Spustelėkite laukelį. Laikydami nuspaustą Ctrl („Mac“ – Cmd), paspauskite V, tada Enter.
    prompt: |
      Parašyk trumpą darbo skelbimą. Nieko nepridėk ir neminėk amžiaus ar lyties. Darbas: pagalbininkas plytelių klojimo darbams. Kada: birželis–rugpjūtis, I–V nuo 8 iki 17 valandos. Kur: Kaunas. Reikia: mokėti dirbti elektriniais įrankiais. Užmokestis: 12 eurų už valandą.
    image:
      src: media/shared/chatgpt/type.svg
      alt: '„ChatGPT“ puslapis, adreso eilutėje – chatgpt.com. Padidėjusiame teksto laukelyje – kelios teksto eilutės, laukelis apibrėžtas.'
    tip: Nieko neatsirado? Pirmiausia paspauskite **1. Kopijuoti**, tada vėl spustelėkite laukelį ir įklijuokite. Prašoma prisijungti? Užteks nemokamos paskyros.
  - title: Patikrinkite ir pataisykite
    kind: do
    only: [android, iphone]
    text: |
      Patikrinkite laiką ir užmokestį: birželis–rugpjūtis, 12 eurų už valandą. DI pridėjo, ko nesiūlote? Laukelyje (1) parašykite: „Ištrink tai, ko neparašiau.“ Paspauskite rodyklę (2).
    image:
      src: media/shared/chatgpt/lang-reply-phone.svg
      alt: '„ChatGPT“ telefone, viršuje – chatgpt.com. Pokalbis trumpomis eilutėmis. Dešinėje padidinta: 1 – laukelyje įrašytas trumpas atsakymas, 2 – apvalus mygtukas su rodykle.'
    tip: DI parašė „jauno“ ar „vyro“? Ištrinkite – svarbu tik tai, ką žmogus moka daryti.
  - title: Patikrinkite ir pataisykite
    kind: do
    only: [windows, mac, chromebook]
    text: |
      Patikrinkite laiką ir užmokestį: birželis–rugpjūtis, 12 eurų už valandą. DI pridėjo, ko nesiūlote? Laukelyje (1) parašykite: „Ištrink tai, ko neparašiau.“ Paspauskite rodyklę (2).
    image:
      src: media/shared/chatgpt/lang-reply-computer.svg
      alt: '„ChatGPT“ puslapis, adreso eilutėje – chatgpt.com. Pokalbis trumpomis eilutėmis. 1 – laukelyje įrašytas trumpas atsakymas, 2 – apvalus mygtukas su rodykle.'
    tip: DI parašė „jauno“ ar „vyro“? Ištrinkite – svarbu tik tai, ką žmogus moka daryti.
  - title: Dabar – jūsų skelbimas
    kind: do
    only: [android, iphone]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      Telefono numerio DI neduokite – įrašysite patys, kai skelbimą nukopijuosite.
    there: Ten įklijuokite prašymą, po juo parašykite apie darbą ir paspauskite rodyklę.
    prompt: 'Parašyk trumpą darbo skelbimą. Nieko nepridėk ir neminėk amžiaus ar lyties. Darbas, kada, kur, reikalingi įgūdžiai ir užmokestis:'
    image:
      src: media/shared/chatgpt/lang-own-phone.svg
      alt: '„ChatGPT“ telefone, viršuje – chatgpt.com. Dešinėje laukelis padidintas: viršuje pilkos prašymo eilutės, po jomis apibrėžta jūsų parašyta eilutė.'
    tip: Palaikykite pirštą ant skelbimo, nukopijuokite jį ir įklijuokite į skelbimų svetainę ar žinutę pažįstamiems.
  - title: Dabar – jūsų skelbimas
    kind: do
    only: [windows, mac, chromebook]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      Telefono numerio DI neduokite – įrašysite patys, kai skelbimą nukopijuosite.
    there: Ten įklijuokite prašymą, po juo parašykite apie darbą ir paspauskite Enter.
    prompt: 'Parašyk trumpą darbo skelbimą. Nieko nepridėk ir neminėk amžiaus ar lyties. Darbas, kada, kur, reikalingi įgūdžiai ir užmokestis:'
    image:
      src: media/shared/chatgpt/lang-own-computer.svg
      alt: '„ChatGPT“ puslapis, adreso eilutėje – chatgpt.com. Teksto laukelyje viršuje pilkos prašymo eilutės, po jomis apibrėžta jūsų parašyta eilutė.'
    tip: Skelbimą nukopijuokite ir įklijuokite į skelbimų svetainę ar laišką pažįstamiems.
---
Norite skelbimo apie savo paslaugas? Padės pamoka [„Skelbimą apie jūsų paslaugas parašys DI“](lesson:246-ai-ad).

Skelbime parašykite, kaip su jumis susisiekti, bet savo namų adreso neskelbkite – susitikite darbo vietoje.
