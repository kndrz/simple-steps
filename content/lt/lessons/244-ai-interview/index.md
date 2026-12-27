---
# Pamoka: DI vaidina darbdavį, užduoda po vieną klausimą ir po kiekvieno atsakymo trumpai pataria. Ne mokinio tekstas.
# Kodėl ši pamoka: prieš darbo pokalbį daug kas jaudinasi, o repetuoti nėra su kuo. Kaimynės: 213 (pokalbis su DI
#   užsienio kalba, iš jos – žingsnių sandara), 145 (gyvenimo aprašymas su DI).
# Šaltiniai (atidaryti ir perskaityti 2026-12-27):
# - Be paskyros: „ChatGPT can be used without an account in supported countries, including in Europe and the UK“; kai kurių
#   gali paprašyti prisijungti (https://help.openai.com/en/articles/9125172-how-can-i-use-chatgpt-without-an-account).
# - DI klysta: „it can produce incorrect or misleading outputs“
#   (https://help.openai.com/en/articles/8313428-does-chatgpt-tell-the-truth). Todėl 3 klausimas: DI patarimas sakyti tai,
#   kas netiesa, netinka.
# - Ką parašote DI, saugoma įmonėje (13 pamoka), todėl vardo, asmens kodo ir telefono nerašyti, kaip 145 pamokoje.
# Pokalbis 1 žingsnyje – mūsų sugalvotas, ne DI atsakymas; žingsnis tai pasako. „ChatGPT“ nieko neklausėme.
# Pavyzdžiai – iš AGENTS.md auditorijos: mechanikas (pavyzdys) ir pardavėjas statybinių prekių parduotuvėje (bandymas).
# Paveikslėliai – iš 213 ir 239 pamokų (media/shared/chatgpt/): phone-paste.svg, type.svg, lang-reply-*.svg,
#   lang-own-*.svg.
id: 244-ai-interview
status: published
unverified: "šių prašymų „ChatGPT“ niekas nesiuntė: tikrame ekrane nematyta, ar DI klausia po vieną klausimą ir po kiekvieno atsakymo pataria"
order: 513
group: work
reviewed: 2026-12-27
title: Repetuokite darbo pokalbį su DI
summary: Laukia darbo pokalbis? DI suvaidins darbdavį, užduos dažnus klausimus ir patars, kaip atsakyti geriau.
minutes: 5
recipe: how-to
level: confident
ai-stage: ask
teaches: [ai-interview]
uses: [copy-paste, ask-ai]
skills: {ai-interview: Repetuoti darbo pokalbį su DI}
platforms: [android, iphone, windows, mac, chromebook]
short:
  - Žemiau paspauskite **Atidaryti chatgpt.com**. Paskyros dažniausiai nereikia.
  - 'Parašykite: „Tu – darbdavys, aš – kandidatas. Klausk po vieną klausimą ir po mano atsakymo trumpai patark.“ Pridėkite, koks tai darbas.'
  - Atsakykite taip, kaip atsakytumėte tikrame pokalbyje. Nežinote, ką sakyti? Paprašykite pavyzdžio.
  - Vardo, asmens kodo ir telefono DI nerašykite.
open: https://chatgpt.com
steps:
  - title: 'Pažiūrėkite: pokalbis dėl darbo'
    kind: read
    text: Šį pokalbį sugalvojome mes, DI gali atsakyti kitaip. DI klausia kaip darbdavys, o po atsakymo pasako, ką pridėti.
    example:
      app: Mūsų sugalvotas pavyzdys
      turns:
        - me: Būk darbdavys. Noriu dirbti mechaniku autoservise. Klausk po vieną klausimą.
        - ai: Kodėl norite dirbti pas mus?
        - me: Moku taisyti mašinas.
        - ai: |
            Gerai, bet pridėkite pavyzdį: „Dešimt metų prižiūriu visus šeimos automobilius.“

            Kitas klausimas: ką darytumėte, jei klientas būtų nepatenkintas?
  - title: Pabandykite su mūsų pavyzdžiu
    kind: do
    only: [android, iphone]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      „ChatGPT“ bus statybinių prekių parduotuvės darbdavys, o jūs – kandidatas į pardavėjo vietą.
    there: Ten palaikykite pirštą ant laukelio, paspauskite **Įklijuoti**, tada rodyklę.
    prompt: Padėk man pasiruošti darbo pokalbiui. Tu – statybinių prekių parduotuvės darbdavys, aš – kandidatas į pardavėjo vietą. Užduok po vieną klausimą ir palauk mano atsakymo. Po kiekvieno atsakymo trumpai pasakyk, kas buvo gerai ir ką pagerinti. Pradėk.
    image:
      src: media/shared/chatgpt/phone-paste.svg
      alt: '„ChatGPT“ telefone, viršuje – chatgpt.com. Pirštas laikomas ant teksto laukelio. Dešinėje padidinta: mažame tamsiame meniu virš piršto apibrėžtas pirmasis pasirinkimas – įklijuoti.'
      marked: [Įklijuoti]
    tip: Meniu neatsirado? Paspauskite laukelį vieną kartą, tada vėl palaikykite pirštą. Prašo prisijungti? Užteks nemokamos paskyros.
  - title: Pabandykite su mūsų pavyzdžiu
    kind: do
    only: [windows, mac, chromebook]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      „ChatGPT“ bus statybinių prekių parduotuvės darbdavys, o jūs – kandidatas į pardavėjo vietą.
    there: Spustelėkite laukelį. Laikydami nuspaustą Ctrl („Mac“ – Cmd), paspauskite V, tada Enter.
    prompt: Padėk man pasiruošti darbo pokalbiui. Tu – statybinių prekių parduotuvės darbdavys, aš – kandidatas į pardavėjo vietą. Užduok po vieną klausimą ir palauk mano atsakymo. Po kiekvieno atsakymo trumpai pasakyk, kas buvo gerai ir ką pagerinti. Pradėk.
    image:
      src: media/shared/chatgpt/type.svg
      alt: '„ChatGPT“ puslapis, adreso eilutėje – chatgpt.com. Padidėjusiame teksto laukelyje – kelios teksto eilutės, laukelis apibrėžtas.'
    tip: Nieko neatsirado? Pirmiausia paspauskite **1. Kopijuoti**, tada vėl spustelėkite laukelį ir įklijuokite. Prašo prisijungti? Užteks nemokamos paskyros.
  - title: Atsakykite į klausimą
    kind: do
    only: [android, iphone]
    text: |
      Laukelyje (1) parašykite atsakymą taip, kaip sakytumėte tikrame pokalbyje. Paspauskite rodyklę (2). DI pasakys, ką pagerinti, ir užduos kitą klausimą.
    image:
      src: media/shared/chatgpt/lang-reply-phone.svg
      alt: '„ChatGPT“ telefone, viršuje – chatgpt.com. Pokalbis trumpomis eilutėmis. Dešinėje padidinta: 1 – laukelyje įrašytas trumpas atsakymas, 2 – apvalus mygtukas su rodykle.'
    tip: Nežinote, ką atsakyti? Parašykite „Parodyk gero atsakymo pavyzdį“. Klausimai per sunkūs? Parašykite „Lengviau“.
  - title: Atsakykite į klausimą
    kind: do
    only: [windows, mac, chromebook]
    text: |
      Laukelyje (1) parašykite atsakymą taip, kaip sakytumėte tikrame pokalbyje. Paspauskite rodyklę (2). DI pasakys, ką pagerinti, ir užduos kitą klausimą.
    image:
      src: media/shared/chatgpt/lang-reply-computer.svg
      alt: '„ChatGPT“ puslapis, adreso eilutėje – chatgpt.com. Pokalbis trumpomis eilutėmis. 1 – laukelyje įrašytas trumpas atsakymas, 2 – apvalus mygtukas su rodykle.'
    tip: Nežinote, ką atsakyti? Parašykite „Parodyk gero atsakymo pavyzdį“. Klausimai per sunkūs? Parašykite „Lengviau“.
  - title: Dabar – jūsų darbas
    kind: do
    only: [android, iphone]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      Parašykite pareigas ir ką ten reikės daryti. Vardo, asmens kodo ir telefono nerašykite.
    there: Ten įklijuokite prašymą, po juo parašykite savo darbą ir paspauskite rodyklę.
    prompt: 'Padėk man pasiruošti darbo pokalbiui. Tu – darbdavys, aš – kandidatas. Užduok po vieną klausimą ir palauk mano atsakymo. Po kiekvieno atsakymo trumpai pasakyk, kas buvo gerai ir ką pagerinti. Darbas, į kurį kandidatuoju:'
    image:
      src: media/shared/chatgpt/lang-own-phone.svg
      alt: '„ChatGPT“ telefone, viršuje – chatgpt.com. Dešinėje laukelis padidintas: viršuje pilkos prašymo eilutės, po jomis apibrėžta jūsų parašyta eilutė.'
    tip: 'Pavyzdžiui: „Sandėlio darbas, prekių priėmimas, pamainomis.“ Turite darbo skelbimą? Įklijuokite jo tekstą, tik be vardų ir telefonų.'
  - title: Dabar – jūsų darbas
    kind: do
    only: [windows, mac, chromebook]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      Parašykite pareigas ir ką ten reikės daryti. Vardo, asmens kodo ir telefono nerašykite.
    there: Ten įklijuokite prašymą, po juo parašykite savo darbą ir paspauskite Enter.
    prompt: 'Padėk man pasiruošti darbo pokalbiui. Tu – darbdavys, aš – kandidatas. Užduok po vieną klausimą ir palauk mano atsakymo. Po kiekvieno atsakymo trumpai pasakyk, kas buvo gerai ir ką pagerinti. Darbas, į kurį kandidatuoju:'
    image:
      src: media/shared/chatgpt/lang-own-computer.svg
      alt: '„ChatGPT“ puslapis, adreso eilutėje – chatgpt.com. Teksto laukelyje viršuje pilkos prašymo eilutės, po jomis apibrėžta jūsų parašyta eilutė.'
    tip: 'Pavyzdžiui: „Sandėlio darbas, prekių priėmimas, pamainomis.“ Turite darbo skelbimą? Įklijuokite jo tekstą, tik be vardų ir telefonų.'
---
Tikrame pokalbyje klausimai bus kitokie, bet repetavę kalbėsite drąsiau. Atsakymus pasakykite ir garsiai – taip lengviau rasti žodžius.

DI patarimai – ne taisyklės, o DI gali ir suklysti. Sakykite tik tai, kas tiesa. Gyvenimo aprašymą parašyti padės pamoka [„Gyvenimo aprašymas – padės DI“](lesson:145-cv-with-ai).
