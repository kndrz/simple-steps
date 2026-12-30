---
# Pamoka: DI ištaiso jūsų teksto klaidas, o žodžiai lieka jūsų. Ne mokinio tekstas.
# Kodėl ši pamoka: daug kas neparašo oficialaus laiško ar skelbimo, nes bijo klaidų. 7 ir 10 pamokose tekstą rašo DI, čia –
#   pats žmogus, DI tik taiso.
# Šaltiniai (kūrėjų puslapiai, atidaryti ir perskaityti 2026-12-26):
# - Be paskyros: „ChatGPT can be used without an account in supported countries, including in Europe and the UK“; „some users
#   may be asked to log in or sign up before sending a message“ (https://help.openai.com/en/articles/9125172-how-can-i-use-chatgpt-without-an-account).
# - Kodėl prašome taisyti tik klaidas: paprašytas patobulinti tekstą „ChatGPT“ keičia ir jo stilių: „Revise: Improve clarity,
#   flow, tone, and length“; apie skaičius: „Verify facts if the content references specific numbers“; rezultatas – „a draft
#   you'll review“ (https://openai.com/academy/writing/). „OpenAI“ puslapio, kuriame būtų žodis į žodį mūsų prašymas,
#   neradome: jis mūsų.
# - DI klysta: „Output may not always be accurate“, „You must evaluate Output for accuracy“ prieš naudojant ar siunčiant
#   (https://openai.com/policies/eu-terms-of-use/); „it might sound confident—even when it's wrong“
#   (https://help.openai.com/en/articles/8313428-does-chatgpt-tell-the-truth).
# - Be vardų ir numerių: „Please don't share any sensitive information in your conversations“
#   (https://help.openai.com/en/articles/6783457-what-is-chatgpt).
# - Du lapeliai po atsakymu: perskaityta tikrame puslapyje 2026-12-24, žr. 7 pamoką. Įklijavimas – kaip 5 pamokoje.
# Skelbimas apie kėdes ir dviratis 1 žingsnyje – mūsų sugalvoti, ne DI atsakymai; 1 žingsnis tai pasako. „ChatGPT“ nieko
#   neklausėme, todėl jo atsakymo pamoka nerodo.
# Skelbime tyčia yra 5 klaidos, 3 žingsnis jas išvardija. Keičiate skelbimą – keiskite ir 3 žingsnį.
# Paveikslėliai – piešiniai be žodžių, bendri visoms kalboms, media/shared/chatgpt/: fix-check-*.svg (atsakymas: tekstas ir
#   pakeitimų sąrašas), fix-own-*.svg (prašymas pilkas, savas tekstas apibrėžtas), fix-send-*.svg (du lapeliai, tada
#   laiškas su sąrašu, kurį reikia ištrinti). 2 žingsnio piešiniai – iš 5 pamokos.
id: 203-ai-fix-text
status: published
unverified: "šio prašymo „ChatGPT“ niekas nesiuntė: tikrame ekrane nematyta, ar DI ras visas 5 klaidas, ar tekstas bus pirmas, o pakeitimų sąrašas po juo, ir ar du lapeliai nukopijuoja abu"
order: 473
group: talk
reviewed: 2026-12-26
title: DI ištaisys jūsų teksto klaidas
summary: Laišką ar skelbimą parašote patys. DI ištaiso klaidas ir parodo, ką pakeitė, o žodžiai lieka jūsų.
minutes: 5
recipe: how-to
level: confident
ai-stage: create
teaches: [ai-fix-text]
uses: [copy-paste, ask-ai]
skills: {ai-fix-text: Ištaisyti savo teksto klaidas padedant DI}
platforms: [android, iphone, windows, mac, chromebook]
short:
  - Žemiau paspauskite **Atidaryti chatgpt.com**. Paskyros dažniausiai nereikia.
  - 'Parašykite: „Pataisyk tik klaidas. Nekeisk nei prasmės, nei stiliaus. Surašyk, ką pakeitei.“'
  - Po prašymu parašykite savo tekstą – be vardų, adresų, asmens kodų ir sąskaitų numerių.
  - Atsakymą palyginkite su savo tekstu. Nepatinka pakeitimas? Palikite savo žodį.
  - DI gali praleisti klaidą ar pakeisti skaičių. Vardus, datas ir sumas patikrinkite patys.
open: https://chatgpt.com
steps:
  - title: 'Pažiūrėkite: pataisyta ar perrašyta'
    kind: read
    text: 'Prašykite taisyti tik klaidas, kitaip DI gali perrašyti viską savaip. Štai mūsų sugalvotas pavyzdys. Žmogus parašė: „Dviratis geras tik reikia pakeisti padangas.“'
    compare:
      - text: Dviratis geras, tik reikia pakeisti padangas.
        why: Pridėtas tik kablelis. Žodžiai ir mintis liko to žmogaus.
        good: true
      - text: Puikios būklės dviratis, kurį tikrai verta įsigyti!
        why: Klaidų nėra, bet dingo padangos. Pirkėjas apie jas nesužinos.
        good: false
  - title: Pataisykite mūsų skelbimą
    kind: do
    only: [android, iphone]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      Skelbime tyčia palikome 5 klaidas. „ChatGPT“ jį pataisys per kelias sekundes.
    there: Ten palaikykite pirštą ant laukelio, spauskite **Įklijuoti** ir rodyklę.
    prompt: |
      Pataisyk tik klaidas. Nekeisk nei prasmės, nei stiliaus. Pirma parašyk pataisytą tekstą, po juo surašyk, ką pakeitei.
      Mano tekstas: „Parduodu keturias kėdes kurios stovėjo virtuvėje. Kėdės tvirtos, tik vieną truputi subraižyta. Atsiimti galima šeštadieni nuo 10 valandos. Jei domina parašykite.“
    image:
      src: media/shared/chatgpt/phone-paste.svg
      alt: '„ChatGPT“ telefone, viršuje – chatgpt.com. Pirštas laikomas ant teksto laukelio. Dešinėje padidinta: mažame tamsiame meniu virš piršto apibrėžtas pirmasis pasirinkimas – įklijuoti.'
      marked: [Įklijuoti]
    tip: Meniu neatsirado? Paspauskite laukelį vieną kartą, tada vėl palaikykite pirštą. Prašoma prisijungti? Užteks nemokamos paskyros.
  - title: Pataisykite mūsų skelbimą
    kind: do
    only: [windows, mac, chromebook]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      Skelbime tyčia palikome 5 klaidas. „ChatGPT“ jį pataisys per kelias sekundes.
    there: Ten spustelėkite laukelį. Laikydami nuspaustą Ctrl („Mac“ – Cmd), spauskite V, tada Enter.
    prompt: |
      Pataisyk tik klaidas. Nekeisk nei prasmės, nei stiliaus. Pirma parašyk pataisytą tekstą, po juo surašyk, ką pakeitei.
      Mano tekstas: „Parduodu keturias kėdes kurios stovėjo virtuvėje. Kėdės tvirtos, tik vieną truputi subraižyta. Atsiimti galima šeštadieni nuo 10 valandos. Jei domina parašykite.“
    image:
      src: media/shared/chatgpt/type.svg
      alt: '„ChatGPT“ puslapis, adreso eilutėje – chatgpt.com. Padidėjusiame teksto laukelyje – kelios teksto eilutės, laukelis apibrėžtas.'
    tip: Nieko neatsirado? Pirmiausia paspauskite **1. Kopijuoti**, tada vėl spustelėkite laukelį ir įklijuokite. Prašoma prisijungti? Užteks nemokamos paskyros.
  - title: Palyginkite, kas pakeista
    kind: do
    only: [android, iphone]
    text: 'Ar tekste (1) liko keturios kėdės, šeštadienis ir 10 valanda? Sąraše (2) ieškokite mūsų klaidų. Turi būti: „kėdes, kurios“, „viena“, „truputį“, „šeštadienį“, „domina, parašykite“.'
    image:
      src: media/shared/chatgpt/fix-check-phone.svg
      alt: '„ChatGPT“ telefone, viršuje – chatgpt.com. Dešinėje atsakymas padidintas. 1 – apibrėžtas pataisytas tekstas, 2 – po juo apibrėžtas pakeitimų sąrašas: senas žodis, rodyklė, naujas žodis.'
    tip: Praleido klaidą? Tame pačiame pokalbyje parašykite, kurią. Pakeitė daugiau? Parašykite „Palik mano žodžius, taisyk tik klaidas“.
  - title: Palyginkite, kas pakeista
    kind: do
    only: [windows, mac, chromebook]
    text: 'Ar tekste (1) liko keturios kėdės, šeštadienis ir 10 valanda? Sąraše (2) ieškokite mūsų klaidų. Turi būti: „kėdes, kurios“, „viena“, „truputį“, „šeštadienį“, „domina, parašykite“.'
    image:
      src: media/shared/chatgpt/fix-check-computer.svg
      alt: '„ChatGPT“ puslapis, adreso eilutėje – chatgpt.com. 1 – apibrėžtas pataisytas tekstas, 2 – po juo apibrėžtas pakeitimų sąrašas: senas žodis, rodyklė, naujas žodis.'
    tip: Praleido klaidą? Tame pačiame pokalbyje parašykite, kurią. Pakeitė daugiau? Parašykite „Palik mano žodžius, taisyk tik klaidas“.
  - title: Dabar – jūsų tekstas
    kind: do
    only: [android, iphone]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      Nerašykite vardų, adresų, asmens kodų ir sąskaitų numerių.
    there: Ten įklijuokite prašymą, po juo parašykite savo tekstą ir spauskite rodyklę.
    prompt: 'Pataisyk tik klaidas. Nekeisk nei prasmės, nei stiliaus. Pirma parašyk pataisytą tekstą, po juo surašyk, ką pakeitei. Mano tekstas:'
    image:
      src: media/shared/chatgpt/fix-own-phone.svg
      alt: '„ChatGPT“ telefone, viršuje – chatgpt.com. Dešinėje laukelis padidintas: viršuje pilkos prašymo eilutės, po jomis apibrėžtas jūsų parašytas tekstas.'
    tip: Tekstas jau parašytas kitur? Pirma įklijuokite prašymą. Tada nukopijuokite savo tekstą, įklijuokite po prašymu ir ištrinkite vardus bei numerius. Neturite teksto? Parašykite du sakinius apie daiktą, kurį parduotumėte.
  - title: Dabar – jūsų tekstas
    kind: do
    only: [windows, mac, chromebook]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      Nerašykite vardų, adresų, asmens kodų ir sąskaitų numerių.
    there: Ten įklijuokite prašymą, po juo parašykite savo tekstą ir paspauskite Enter.
    prompt: 'Pataisyk tik klaidas. Nekeisk nei prasmės, nei stiliaus. Pirma parašyk pataisytą tekstą, po juo surašyk, ką pakeitei. Mano tekstas:'
    image:
      src: media/shared/chatgpt/fix-own-computer.svg
      alt: '„ChatGPT“ puslapis, adreso eilutėje – chatgpt.com. Teksto laukelyje viršuje pilkos prašymo eilutės, po jomis apibrėžtas jūsų parašytas tekstas.'
    tip: Tekstas jau parašytas kitur? Pirma įklijuokite prašymą. Tada nukopijuokite savo tekstą, įklijuokite po prašymu ir ištrinkite vardus bei numerius. Neturite teksto? Parašykite du sakinius apie daiktą, kurį parduotumėte.
  - title: Patikrinkite ir naudokite
    kind: do
    only: [android, iphone]
    away: true
    text: Po atsakymu spauskite du lapelius (1) ir įklijuokite tekstą į laišką ar skelbimą. Ištrinkite pakeitimų sąrašą (2), įrašykite vardus. Patikrinkite datas ir sumas, pažiūrėkite, ar mintis liko jūsų.
    image:
      src: media/shared/chatgpt/fix-send-phone.svg
      alt: 'Du telefonai. Pirmame – „ChatGPT“ atsakymas, 1 – du lapeliai po juo, padidinti ir apibrėžti. Antrame – laiškas su įklijuotu tekstu, 2 – apibrėžtas pakeitimų sąrašas, kurį reikia ištrinti.'
    tip: 'Nepatinka pakeistas žodis? Įrašykite savo. Norėdami įklijuoti, palaikykite pirštą ant rašymo laukelio ir paspauskite **Įklijuoti**.'
  - title: Patikrinkite ir naudokite
    kind: do
    only: [windows, mac, chromebook]
    away: true
    text: Po atsakymu spauskite du lapelius (1) ir įklijuokite tekstą į laišką ar skelbimą. Ištrinkite pakeitimų sąrašą (2), įrašykite vardus. Patikrinkite datas ir sumas, pažiūrėkite, ar mintis liko jūsų.
    image:
      src: media/shared/chatgpt/fix-send-computer.svg
      alt: 'Du langai kompiuteryje. Pirmame – „ChatGPT“ atsakymas, 1 – du lapeliai po juo, padidinti ir apibrėžti. Antrame – laiškas su įklijuotu tekstu, 2 – apibrėžtas pakeitimų sąrašas, kurį reikia ištrinti.'
    tip: 'Nepatinka pakeistas žodis? Įrašykite savo. Norėdami įklijuoti, spustelėkite rašymo laukelį ir, laikydami nuspaustą Ctrl („Mac“ – Cmd), paspauskite V.'
---
Laišką įstaigai, skelbimą ar žinutę mokytojui rašote patys, savais žodžiais, o DI ištaiso tik klaidas.

DI gali klaidą praleisti arba pakeisti tai, ko neprašėte. Todėl prieš siųsdami tekstą dar kartą perskaitykite patys.
