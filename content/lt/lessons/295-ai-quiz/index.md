---
# DI pamoka: DI klausinėja iš jūsų pačių teksto, kai mokotės egzaminui. Ne mokinio tekstas.
# Kodėl ši pamoka: vairavimo teorijos, darbų saugos ar kvalifikacijos egzaminas, kursai; suaugusiam mokytis vienam
# sunku, o DI gali klausti po vieną klausimą. Prašymas „tik iš šio teksto“ ir sakinys iš teksto padeda DI
# neišsigalvoti taisyklių ir moko patikrinti atsakymą. 213 ir 244 pamokos – vaidmenų žaidimai, 247 – namų darbai
# vaikui; ši – klausimai iš savo teksto. Sudaryta kaip 255 pamoka, su tais pačiais „ChatGPT“ piešiniais.
# Pavyzdinis tekstas – kaip naudotis gesintuvu (ištraukti kaištį, nukreipti į ugnies pagrindą, suspausti rankeną,
# judinti iš šono į šoną): bendra taisyklė, ne vienos šalies.
# Faktai, tikrinti 2026-12-28: „ChatGPT“ be paskyros – 05 pamokos antraštė (klausta gyvai 2026-12-23, neprisijungus).
# 2026-12-28, perėjus pamoką iš eilės: 4 žingsnio patarimas sako eilę (pirma įklijuoti prašymą, tada kopijuoti savo
#   tekstą – kitaip savo tekstas iškarpinėje pakeičia prašymą); tekstas po žingsnių sako, ką daryti su tekstu popieriuje.
id: 295-ai-quiz
status: published
unverified: "šio prašymo „ChatGPT“ niekas nesiuntė: tikrame ekrane nematyta, kokius klausimus DI užduos"
order: 564
group: life
reviewed: 2026-12-27
title: Mokotės egzaminui? DI paklausinės iš jūsų užrašų
summary: Laukia vairavimo teorijos ar kvalifikacijos egzaminas? DI užduos klausimus tik iš jūsų teksto, o kai suklysite, parodys, kas ten parašyta.
minutes: 5
recipe: how-to
level: confident
ai-stage: ask
teaches: [ai-quiz]
uses: [copy-paste, ask-ai]
skills: {ai-quiz: Mokytis iš savo teksto padedant DI}
platforms: [android, iphone, windows, mac, chromebook]
short:
  - Žemiau paspauskite **Atidaryti chatgpt.com**. Paskyros dažniausiai nereikia.
  - Parašykite „Užduok man po vieną klausimą tik iš šio teksto“, o žemiau įklijuokite savo tekstą.
  - Atsakykite į kiekvieną klausimą. DI pasakys, ar teisingai, ir parodys sakinį iš teksto.
  - Pabaigoje paprašykite dar kartą paklausti to, į ką atsakėte neteisingai.
open: https://chatgpt.com
steps:
  - title: 'Pažiūrėkite: klausimai iš teksto'
    kind: read
    text: DI klausia tik iš jūsų teksto, o kai suklystate, parodo, kas ten parašyta.
    example:
      app: Mūsų sugalvotas pavyzdys
      turns:
        - me: 'Užduok man po vieną klausimą iš šio teksto. Tekstas: ištraukite gesintuvo kaištį, nukreipkite žarną į ugnies pagrindą, suspauskite rankeną, judinkite žarną į šonus.'
        - ai: Kur reikia nukreipti gesintuvo žarną?
        - me: Į liepsnų viršų.
        - ai: 'Neteisingai. Tekste parašyta: „nukreipkite žarną į ugnies pagrindą“. Kitas klausimas: ką reikia padaryti pirmiausia?'
  - title: Išbandykite mūsų pavyzdį
    kind: do
    only: [android, iphone]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      „ChatGPT“ užduos klausimą iš pavyzdinio teksto ir palauks jūsų atsakymo.
    there: Ten palaikykite pirštą ant laukelio, paspauskite **Įklijuoti**, tada rodyklę.
    prompt: 'Užduok man po vieną klausimą tik iš šio teksto. Palauk mano atsakymo, tada pasakyk, ar teisingai, ir parodyk sakinį iš teksto. Tekstas: Kaip naudotis gesintuvu. Ištraukite apsauginį kaištį. Nukreipkite žarną į ugnies pagrindą. Suspauskite rankeną. Judinkite žarną iš šono į šoną, kol ugnis užges.'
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
      „ChatGPT“ užduos klausimą iš pavyzdinio teksto ir palauks jūsų atsakymo.
    there: Spustelėkite laukelį. Laikydami nuspaustą Ctrl („Mac“ – Cmd), paspauskite V, tada Enter.
    prompt: 'Užduok man po vieną klausimą tik iš šio teksto. Palauk mano atsakymo, tada pasakyk, ar teisingai, ir parodyk sakinį iš teksto. Tekstas: Kaip naudotis gesintuvu. Ištraukite apsauginį kaištį. Nukreipkite žarną į ugnies pagrindą. Suspauskite rankeną. Judinkite žarną iš šono į šoną, kol ugnis užges.'
    image:
      src: media/shared/chatgpt/type.svg
      alt: '„ChatGPT“ puslapis, adreso eilutėje – chatgpt.com. Padidėjusiame teksto laukelyje – kelios teksto eilutės, laukelis apibrėžtas.'
    tip: Nieko neatsirado? Pirmiausia paspauskite **1. Kopijuoti**, tada vėl spustelėkite laukelį ir įklijuokite. Prašoma prisijungti? Užteks nemokamos paskyros.
  - title: Atsakykite
    kind: do
    only: [android, iphone]
    text: |
      Laukelyje (1) trumpai parašykite atsakymą į DI klausimą. Paspauskite rodyklę (2) – DI pasakys, ar teisingai, ir užduos kitą klausimą.
    image:
      src: media/shared/chatgpt/lang-reply-phone.svg
      alt: '„ChatGPT“ telefone, viršuje – chatgpt.com. Pokalbis trumpomis eilutėmis. Dešinėje padidinta: 1 – laukelyje įrašytas trumpas atsakymas, 2 – apvalus mygtukas su rodykle.'
    tip: Nežinote atsakymo? Parašykite „Nežinau“ – DI parodys, kur tekste atsakymas.
  - title: Atsakykite
    kind: do
    only: [windows, mac, chromebook]
    text: |
      Laukelyje (1) trumpai parašykite atsakymą į DI klausimą. Paspauskite rodyklę (2) – DI pasakys, ar teisingai, ir užduos kitą klausimą.
    image:
      src: media/shared/chatgpt/lang-reply-computer.svg
      alt: '„ChatGPT“ puslapis, adreso eilutėje – chatgpt.com. Pokalbis trumpomis eilutėmis. 1 – laukelyje įrašytas trumpas atsakymas, 2 – apvalus mygtukas su rodykle.'
    tip: Nežinote atsakymo? Parašykite „Nežinau“ – DI parodys, kur tekste atsakymas.
  - title: Dabar – jūsų tekstas
    kind: do
    only: [android, iphone]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      Po prašymu įklijuokite ar parašykite tekstą, kurio mokotės.
    there: Ten įklijuokite prašymą, po juo – savo tekstą, ir paspauskite rodyklę.
    prompt: 'Užduok man po vieną klausimą tik iš šio teksto. Palauk mano atsakymo, tada pasakyk, ar teisingai, ir parodyk sakinį iš teksto. Klausk, kol parašysiu „Užteks“. Tekstas:'
    image:
      src: media/shared/chatgpt/lang-own-phone.svg
      alt: '„ChatGPT“ telefone, viršuje – chatgpt.com. Dešinėje laukelis padidintas: viršuje pilkos prašymo eilutės, po jomis apibrėžta jūsų parašyta eilutė.'
    tip: Tekstas kitoje programėlėje? Pirma įklijuokite prašymą, bet dar nesiųskite. Tada toje programėlėje nukopijuokite tekstą, grįžkite į „ChatGPT“ ir įklijuokite jį po prašymu.
  - title: Dabar – jūsų tekstas
    kind: do
    only: [windows, mac, chromebook]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      Po prašymu įklijuokite ar parašykite tekstą, kurio mokotės.
    there: Ten įklijuokite prašymą, po juo – savo tekstą, ir paspauskite Enter.
    prompt: 'Užduok man po vieną klausimą tik iš šio teksto. Palauk mano atsakymo, tada pasakyk, ar teisingai, ir parodyk sakinį iš teksto. Klausk, kol parašysiu „Užteks“. Tekstas:'
    image:
      src: media/shared/chatgpt/lang-own-computer.svg
      alt: '„ChatGPT“ puslapis, adreso eilutėje – chatgpt.com. Teksto laukelyje viršuje pilkos prašymo eilutės, po jomis apibrėžta jūsų parašyta eilutė.'
    tip: Tekstas laiške ar kitame lange? Pirma įklijuokite prašymą, bet Enter dar nespauskite. Tada laiške ar kitame lange nukopijuokite tekstą, grįžkite į „ChatGPT“ ir įklijuokite jį po prašymu.
---
Žodžiai „tik iš šio teksto“ ir prašymas parodyti sakinį iš teksto padeda, kad DI nieko neišsigalvotų. Vis tiek, jei atsakymas atrodo keistas, susiraskite tą sakinį savo tekste. Kodėl DI kartais klysta, paaiškinta pamokoje [„Kiek galima tikėti DI“](lesson:13-what-is-ai).

Ilgą tekstą geriau įklijuoti dalimis, po vieną skyrių. Tekstas popieriuje? Perrašykite tik tą pastraipą, kurios mokotės. Kai baigsite, parašykite: „Paklausk dar kartą to, į ką atsakiau neteisingai.“

Tikri egzamino klausimai gali būti kitokie, todėl išspręskite ir oficialius pavyzdinius testus, jei jų yra.
