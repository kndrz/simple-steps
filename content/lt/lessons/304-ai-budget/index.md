---
# DI pamoka: DI sudaro mėnesio biudžetą iš apytikslių pajamų ir išlaidų. Ne mokinio tekstas.
# Kodėl ši pamoka: daug kas nežino, kur kas mėnesį dingsta pinigai, o lentelę sudaryti sunku; DI per minutę
# sugrupuoja išlaidas, parodo, kiek lieka, ir pasiūlo, kiek atidėti. Sudaryta kaip 255 pamoka, su tais pačiais
# „ChatGPT“ piešiniais (media/shared/chatgpt/).
# Privatumas: tik suapvalintos sumos, jokių banko išrašų, sąskaitų ar kortelių numerių (sakoma trumpojoje versijoje,
# patarime ir klausime). DI gali suklysti skaičiuodamas, todėl tekstas po žingsnių siunčia į 159 pamoką (skaičiuotuvas).
# Pavyzdys sugalvotas: 1200 € pajamų; 450 + 350 + 40 + 120 = 960 €, lieka 240 € (100 € atidėti, 140 € kitiems dalykams).
# 2 žingsnio prašyme dar 100 € smulkių išlaidų: 960 + 100 = 1060 €, lieka 140 € – tiek mokinys ir pasitikrina.
# Faktai, tikrinti 2026-12-28: 1200 € pajamų į rankas – daugiau už minimalią algą. Minimali mėnesinė alga
#   2026 m. – 1153 € popieriuje, 846 € į rankas; 2027 m. – 1245 € popieriuje, ne mažiau kaip 902 € į rankas:
#   https://socmin.lrv.lt/en/news/minimum-monthly-wage-to-increase-in-2027-a3P
#   „ChatGPT“ be paskyros – 05 pamokos antraštė (klausta gyvai 2026-12-23, neprisijungus).
# 2026-12-28, perėjus pamoką iš eilės: 2 žingsnis sako, kiek turi likti (mokinys iškart mato, ar DI suskaičiavo
#   teisingai); 3 žingsnio sakinyje nebėra ženklo €; 4 žingsnio tekste matyti, kad banko išrašo nereikia.
id: 304-ai-budget
status: published
unverified: "šio prašymo „ChatGPT“ niekas nesiuntė: tikrame ekrane nematyta, kokį biudžetą DI sudarys"
order: 573
group: life
reviewed: 2026-12-27
title: Kur dingsta pinigai? DI padės susiplanuoti mėnesį
summary: Atlyginimas baigiasi anksčiau nei mėnuo? Parašykite apytiksles sumas – DI sugrupuos išlaidas, parodys, kiek lieka, ir pasiūlys, kiek atidėti.
minutes: 5
recipe: how-to
level: confident
ai-stage: ask
teaches: [ai-budget]
uses: [copy-paste, ask-ai]
skills: {ai-budget: Susiplanuoti mėnesio išlaidas padedant DI}
platforms: [android, iphone, windows, mac, chromebook]
short:
  - Žemiau paspauskite **Atidaryti chatgpt.com**. Paskyros dažniausiai nereikia.
  - 'Parašykite apvaliais skaičiais, kiek gaunate ir kiek išleidžiate, ir paprašykite: „Sudaryk mano mėnesio biudžetą.“'
  - Banko išrašų ir sąskaitų numerių neįklijuokite – užtenka apytikslių sumų.
  - DI pasiūlys, kur sutaupyti, o ką keisti, spręskite patys.
open: https://chatgpt.com
steps:
  - title: 'Pažiūrėkite: vieno mėnesio planas'
    kind: read
    text: DI sudeda išlaidas, parodo, kiek lieka, ir pasiūlo, kiek atidėti.
    example:
      app: Mūsų sugalvotas pavyzdys
      turns:
        - me: Gaunu 1200 €. Butui ir komunalinėms – 450, maistui – 350, telefonui ir internetui – 40, kurui – 120. Sudaryk mėnesio biudžetą.
        - ai: |
            - Išlaidos: butas 450 €, maistas 350 €, telefonas ir internetas 40 €, kuras 120 €. Iš viso 960 €.
            - Lieka 240 €.
            - Siūlau 100 € kas mėnesį atidėti netikėtoms išlaidoms, o 140 € palikti dovanoms ir laisvalaikiui.
  - title: Išbandykite mūsų pavyzdį
    kind: do
    only: [android, iphone]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      „ChatGPT“ sudarys biudžetą iš pavyzdinių sumų. Pasitikrinkite: turi likti 140 €.
    there: Ten palaikykite pirštą ant laukelio, paspauskite **Įklijuoti**, tada rodyklę.
    prompt: 'Mano pajamos – 1200 € per mėnesį. Išlaidos: butas ir komunalinės paslaugos – 450 €, maistas – 350 €, telefonas ir internetas – 40 €, kuras – 120 €, smulkios išlaidos – apie 100 €. Sudaryk mano mėnesio biudžetą: sugrupuok išlaidas, parodyk, kiek lieka, ir pasiūlyk, kiek atidėti. Rašyk trumpai, sąrašu.'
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
      „ChatGPT“ sudarys biudžetą iš pavyzdinių sumų. Pasitikrinkite: turi likti 140 €.
    there: Spustelėkite laukelį. Laikydami nuspaustą Ctrl („Mac“ – Cmd), paspauskite V, tada Enter.
    prompt: 'Mano pajamos – 1200 € per mėnesį. Išlaidos: butas ir komunalinės paslaugos – 450 €, maistas – 350 €, telefonas ir internetas – 40 €, kuras – 120 €, smulkios išlaidos – apie 100 €. Sudaryk mano mėnesio biudžetą: sugrupuok išlaidas, parodyk, kiek lieka, ir pasiūlyk, kiek atidėti. Rašyk trumpai, sąrašu.'
    image:
      src: media/shared/chatgpt/type.svg
      alt: '„ChatGPT“ puslapis, adreso eilutėje – chatgpt.com. Padidėjusiame teksto laukelyje – kelios teksto eilutės, laukelis apibrėžtas.'
    tip: Nieko neatsirado? Pirmiausia paspauskite **1. Kopijuoti**, tada vėl spustelėkite laukelį ir įklijuokite. Prašoma prisijungti? Užteks nemokamos paskyros.
  - title: Paklauskite, ko nežinote
    kind: do
    only: [android, iphone]
    text: |
      Laukelyje (1) parašykite, pavyzdžiui: „Kaip per metus sutaupyti 1000 eurų?“ Paspauskite rodyklę (2) – DI pataisys planą.
    image:
      src: media/shared/chatgpt/lang-reply-phone.svg
      alt: '„ChatGPT“ telefone, viršuje – chatgpt.com. Pokalbis trumpomis eilutėmis. Dešinėje padidinta: 1 – laukelyje įrašytas trumpas atsakymas, 2 – apvalus mygtukas su rodykle.'
    tip: 'Kur nors išleidžiate per daug? Parašykite: „Maistui išleidžiu per daug – kaip sutaupyti?“'
  - title: Paklauskite, ko nežinote
    kind: do
    only: [windows, mac, chromebook]
    text: |
      Laukelyje (1) parašykite, pavyzdžiui: „Kaip per metus sutaupyti 1000 eurų?“ Paspauskite rodyklę (2) – DI pataisys planą.
    image:
      src: media/shared/chatgpt/lang-reply-computer.svg
      alt: '„ChatGPT“ puslapis, adreso eilutėje – chatgpt.com. Pokalbis trumpomis eilutėmis. 1 – laukelyje įrašytas trumpas atsakymas, 2 – apvalus mygtukas su rodykle.'
    tip: 'Kur nors išleidžiate per daug? Parašykite: „Maistui išleidžiu per daug – kaip sutaupyti?“'
  - title: Dabar – jūsų mėnuo
    kind: do
    only: [android, iphone]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      Po prašymu parašykite apvalias sumas: kiek gaunate ir kiek išleidžiate. Banko išrašo nereikia.
    there: Ten įklijuokite prašymą, po juo parašykite savo sumas ir paspauskite rodyklę.
    prompt: 'Sudaryk mano mėnesio biudžetą: sugrupuok išlaidas, parodyk, kiek lieka, ir pasiūlyk, kiek atidėti. Rašyk trumpai, sąrašu, be įžangos. Mano pajamos ir išlaidos per mėnesį:'
    image:
      src: media/shared/chatgpt/lang-own-phone.svg
      alt: '„ChatGPT“ telefone, viršuje – chatgpt.com. Dešinėje laukelis padidintas: viršuje pilkos prašymo eilutės, po jomis apibrėžta jūsų parašyta eilutė.'
    tip: Banko išrašo neįklijuokite – jame yra sąskaitos numeris ir visi jūsų pirkiniai. Užtenka apytikslių sumų.
  - title: Dabar – jūsų mėnuo
    kind: do
    only: [windows, mac, chromebook]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      Po prašymu parašykite apvalias sumas: kiek gaunate ir kiek išleidžiate. Banko išrašo nereikia.
    there: Ten įklijuokite prašymą, po juo parašykite savo sumas ir paspauskite Enter.
    prompt: 'Sudaryk mano mėnesio biudžetą: sugrupuok išlaidas, parodyk, kiek lieka, ir pasiūlyk, kiek atidėti. Rašyk trumpai, sąrašu, be įžangos. Mano pajamos ir išlaidos per mėnesį:'
    image:
      src: media/shared/chatgpt/lang-own-computer.svg
      alt: '„ChatGPT“ puslapis, adreso eilutėje – chatgpt.com. Teksto laukelyje viršuje pilkos prašymo eilutės, po jomis apibrėžta jūsų parašyta eilutė.'
    tip: Banko išrašo neįklijuokite – jame yra sąskaitos numeris ir visi jūsų pirkiniai. Užtenka apytikslių sumų.
---
DI skaičiuoja greitai, bet kartais suklysta. Sumas perskaičiuokite telefono skaičiuotuvu. Kaip tai padaryti, rodo pamoka [„Skaičiuotuvas telefone – procentai ir padalinta sąskaita“](lesson:159-calculator).

DI nežino, kas jums svarbu, todėl jo pasiūlymai – tik pradžia. Ką keisti, spręskite patys. Planą išsisaugokite ir mėnesio pabaigoje palyginkite su tuo, kiek iš tikrųjų išleidote.
