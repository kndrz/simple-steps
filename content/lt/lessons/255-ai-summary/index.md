---
# DI pamoka: ilgą tekstą DI sutrumpina iki kelių punktų. Ne mokinio tekstas.
# Kodėl ši pamoka: ilgas laiškas iš mokyklos ar namo administratoriaus, paslaugos sąlygos, straipsnis – DI pasako, kas
# svarbiausia. DI gali praleisti ar supainioti datą ar sumą, todėl pamoka moko jas patikrinti pačiame tekste.
# Pamokos 11 (sutartis), 25 (kopijuoti ir įklijuoti) ir 203 (klaidos) šalia; 203 – modelis.
# Pavyzdžiai sugalvoti: mokyklos laiškas apie ekskursiją ir namo administratoriaus pranešimas (be vardų ir adresų).
# Faktai patikrinti 2026-12-28: „ChatGPT“ be paskyros – „OpenAI“ pagalba, „The ChatGPT home page“ (straipsnis
# 9125172): veikia Europoje, bet „some users may be asked to log in or sign up before sending a message“, todėl
# „Paskyros dažniausiai nereikia“ ir patarimas „Prašoma prisijungti?“ lieka.
# 2026-12-28, pradedančiojo perėjimas: asmens kodus galima ištrinti tik įklijavus tekstą, todėl „prieš siųsdami“,
# ne „prieš įklijuodami“; savo teksto žingsnio patarimas pasako, kaip tekstą nukopijuoti kitur (25 pamokos
# mokinys gali būti dar nedaręs) ir kad prašymą reikia įklijuoti pirma.
id: 255-ai-summary
status: published
unverified: "šio prašymo „ChatGPT“ niekas nesiuntė: tikrame ekrane nematyta, ar DI paliks visas datas ir sumas"
order: 524
group: ai
reviewed: 2026-12-27
title: Ilgas tekstas? DI pasakys, kas svarbiausia
summary: Ilgas laiškas ar skelbimas? DI sutrumpins jį iki kelių punktų, o datas ir sumas patikrinsite patys.
minutes: 5
recipe: how-to
level: confident
ai-stage: ask
teaches: [ai-summary]
uses: [copy-paste, ask-ai]
skills: {ai-summary: Sutrumpinti ilgą tekstą padedant DI}
platforms: [android, iphone, windows, mac, chromebook]
short:
  - Žemiau paspauskite **Atidaryti chatgpt.com**. Paskyros dažniausiai nereikia.
  - 'Parašykite: „Sutrumpink iki 5 punktų. Datas, laikus ir sumas palik tikslias.“ Po prašymu įklijuokite tekstą.'
  - Prieš siųsdami ištrinkite asmens kodus ir sąskaitų numerius.
  - Datas ir sumas patikrinkite pačiame tekste – DI gali suklysti.
open: https://chatgpt.com
steps:
  - title: 'Pažiūrėkite: ilgas laiškas trumpai'
    kind: read
    text: Šį pokalbį sugalvojome mes, DI gali atsakyti kitaip. Iš ilgo mokyklos laiško DI paliko tik tai, ką reikia žinoti ir padaryti.
    example:
      app: Mūsų sugalvotas pavyzdys
      turns:
        - me: 'Sutrumpink iki 3 punktų: „Gerbiami tėveliai, gegužės 15 d. trečiokai vyks į ekskursiją… (dar 20 eilučių)“'
        - ai: |
            - Ekskursija – gegužės 15 d., išvykstame 8 val. nuo mokyklos.
            - Kaina – 25 eurai, sumokėti iki gegužės 8 d.
            - Vaikui reikės pietų ir patogių batų.
  - title: Išbandykite mūsų skelbimą
    kind: do
    only: [android, iphone]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      „ChatGPT“ sutrumpins namo administratoriaus skelbimą.
    there: Ten palaikykite pirštą ant laukelio, paspauskite **Įklijuoti**, tada rodyklę.
    prompt: |
      Sutrumpink šį tekstą iki 3 punktų. Datas, laikus ir sumas palik tikslias.
      Tekstas: „Gerbiami gyventojai, birželio 10 d. nuo 9 iki 15 val. remontuosime vamzdyną, todėl karšto vandens nebus. Birželio 20 d. 18 val. laiptinėje vyks susirinkimas dėl stogo remonto. Remontas vienam butui kainuotų apie 120 eurų. Negalite atvykti? Nuomonę parašykite iki birželio 18 d.“
    image:
      src: media/shared/chatgpt/phone-paste.svg
      alt: '„ChatGPT“ telefone, viršuje – chatgpt.com. Pirštas laikomas ant teksto laukelio. Dešinėje padidinta: mažame tamsiame meniu virš piršto apibrėžtas pirmasis pasirinkimas – įklijuoti.'
      marked: [Įklijuoti]
    tip: Meniu neatsirado? Paspauskite laukelį vieną kartą, tada vėl palaikykite pirštą. Prašoma prisijungti? Užteks nemokamos paskyros.
  - title: Išbandykite mūsų skelbimą
    kind: do
    only: [windows, mac, chromebook]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      „ChatGPT“ sutrumpins namo administratoriaus skelbimą.
    there: Spustelėkite laukelį. Laikydami nuspaustą Ctrl („Mac“ – Cmd), paspauskite V, tada Enter.
    prompt: |
      Sutrumpink šį tekstą iki 3 punktų. Datas, laikus ir sumas palik tikslias.
      Tekstas: „Gerbiami gyventojai, birželio 10 d. nuo 9 iki 15 val. remontuosime vamzdyną, todėl karšto vandens nebus. Birželio 20 d. 18 val. laiptinėje vyks susirinkimas dėl stogo remonto. Remontas vienam butui kainuotų apie 120 eurų. Negalite atvykti? Nuomonę parašykite iki birželio 18 d.“
    image:
      src: media/shared/chatgpt/type.svg
      alt: '„ChatGPT“ puslapis, adreso eilutėje – chatgpt.com. Padidėjusiame teksto laukelyje – kelios teksto eilutės, laukelis apibrėžtas.'
    tip: Nieko neatsirado? Pirmiausia paspauskite **1. Kopijuoti**, tada vėl spustelėkite laukelį ir įklijuokite. Prašoma prisijungti? Užteks nemokamos paskyros.
  - title: Patikrinkite datas ir sumas
    kind: do
    only: [android, iphone]
    text: |
      Palyginkite punktus su skelbimu. Turi būti birželio 10 d. nuo 9 iki 15 val., birželio 20 d. 18 val., 120 eurų ir birželio 18 d. Ko nors trūksta? Laukelyje (1) parašykite, pavyzdžiui, „Trūksta birželio 18 d.“, ir spauskite rodyklę (2).
    image:
      src: media/shared/chatgpt/lang-reply-phone.svg
      alt: '„ChatGPT“ telefone, viršuje – chatgpt.com. Pokalbis trumpomis eilutėmis. Dešinėje padidinta: 1 – laukelyje įrašytas trumpas atsakymas, 2 – apvalus mygtukas su rodykle.'
    tip: Punktai per ilgi? Parašykite „Trumpiau ir paprasčiau“.
  - title: Patikrinkite datas ir sumas
    kind: do
    only: [windows, mac, chromebook]
    text: |
      Palyginkite punktus su skelbimu. Turi būti birželio 10 d. nuo 9 iki 15 val., birželio 20 d. 18 val., 120 eurų ir birželio 18 d. Ko nors trūksta? Laukelyje (1) parašykite, pavyzdžiui, „Trūksta birželio 18 d.“, ir spauskite rodyklę (2).
    image:
      src: media/shared/chatgpt/lang-reply-computer.svg
      alt: '„ChatGPT“ puslapis, adreso eilutėje – chatgpt.com. Pokalbis trumpomis eilutėmis. 1 – laukelyje įrašytas trumpas atsakymas, 2 – apvalus mygtukas su rodykle.'
    tip: Punktai per ilgi? Parašykite „Trumpiau ir paprasčiau“.
  - title: Dabar – jūsų tekstas
    kind: do
    only: [android, iphone]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      Įklijavę tekstą, prieš siųsdami ištrinkite asmens kodus ir sąskaitų numerius.
    there: Ten įklijuokite prašymą, po juo – savo tekstą, ir paspauskite rodyklę.
    prompt: 'Sutrumpink šį tekstą iki 5 punktų. Datas, laikus ir sumas palik tikslias. Tekstas:'
    image:
      src: media/shared/chatgpt/lang-own-phone.svg
      alt: '„ChatGPT“ telefone, viršuje – chatgpt.com. Dešinėje laukelis padidintas: viršuje pilkos prašymo eilutės, po jomis apibrėžta jūsų įklijuota eilutė.'
    tip: Tekstas laiške ar kitoje programėlėje? Pirma įklijuokite prašymą. Tada ten palaikykite pirštą ant teksto, patempkite žymeklius iki jo pradžios ir galo ir spauskite **Kopijuoti**. Grįžkite į „ChatGPT“ ir įklijuokite po prašymu.
  - title: Dabar – jūsų tekstas
    kind: do
    only: [windows, mac, chromebook]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      Įklijavę tekstą, prieš siųsdami ištrinkite asmens kodus ir sąskaitų numerius.
    there: Ten įklijuokite prašymą, po juo – savo tekstą, ir paspauskite Enter.
    prompt: 'Sutrumpink šį tekstą iki 5 punktų. Datas, laikus ir sumas palik tikslias. Tekstas:'
    image:
      src: media/shared/chatgpt/lang-own-computer.svg
      alt: '„ChatGPT“ puslapis, adreso eilutėje – chatgpt.com. Teksto laukelyje viršuje pilkos prašymo eilutės, po jomis apibrėžta jūsų įklijuota eilutė.'
    tip: Tekstas laiške ar kitame lange? Pirma įklijuokite prašymą. Tada ten pažymėkite tekstą pele ir, laikydami nuspaustą Ctrl („Mac“ – Cmd), paspauskite C. Grįžkite į „ChatGPT“ ir įklijuokite po prašymu.
---
Trumpinti verta ilgus laiškus, pranešimus ir straipsnius. Sutartį, kurią pasirašysite, perskaitykite visą – kaip DI padeda ją suprasti, rodo [pamoka apie sutartis](lesson:11-explain-document).

DI gali praleisti ar supainioti datą, laiką ar sumą. Prieš ką nors darydami juos patikrinkite pačiame tekste.
