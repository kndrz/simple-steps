---
# Pamoka: skelbimas apie parduodamą daiktą su DI pagalba (DI kuria). Ne mokinio tekstas.
# Kodėl ši pamoka: senas dviratis, vežimėlis ar įrankiai stovi nenaudojami, o skelbimo rašyti nesinori; DI iš kelių
#   faktų parašo aiškų skelbimą. DI linkęs pagražinti („puikios būklės“), todėl pamoka moko išbraukti, kas netiesa.
#   Šalia – 162 (pardavimo apgaulė), 280 (tostas su DI, tas pats modelis), 13 (kiek pasitikėti DI).
# Faktai: DI gali prisigalvoti smulkmenų (13 pamoka), todėl prašymas sako „nieko nepridėk“, o tekstas ragina tikrinti.
#   Šių prašymų „ChatGPT“ niekas nesiuntė – atsakymas gali būti kitoks nei 1 žingsnio pavyzdys.
# Paveikslėliai: „ChatGPT“ piešiniai, bendri su kitomis pamokomis (media/shared/chatgpt/), su 280 pamokos alt.
# Faktai, tikrinti 2026-12-28: „ChatGPT“ be paskyros – 05 pamokos antraštė (klausta gyvai 2026-12-23, neprisijungus);
#   po atsakymu pirmas ženklas – „Kopijuoti atsakymą“ (du lapeliai) – 07 pamokos antraštė (perskaityta gyvai 2026-12-24).
# 2026-12-28, perėjus pamoką iš eilės: 1 žingsnis nebekartoja pavyzdžio užrašo; 4 žingsnio patarimas sako, kaip
#   skelbimą perkelti į skelbimų svetainę; nuorodoje po žingsnių nebėra kabučių kabutėse.
id: 371-ai-sale-ad
status: published
unverified: "šių prašymų „ChatGPT“ niekas nesiuntė: tikrame ekrane nematyta, kokį skelbimą DI parašo"
order: 640
group: life
reviewed: 2026-12-28
title: Parduodate nebereikalingą daiktą? Skelbimą padės parašyti DI
summary: Dviratis, vežimėlis ar įrankiai? Parašykite DI, kas tai, kokios būklės ir už kiek parduodate. Tada patikrinkite, ar jis nieko neprisigalvojo.
minutes: 4
recipe: how-to
level: confident
ai-stage: create
teaches: [ai-sale-ad]
uses: [copy-paste, ask-ai]
skills: {ai-sale-ad: Parašyti skelbimą apie parduodamą daiktą padedant DI}
platforms: [android, iphone, windows, mac, chromebook]
short:
  - Žemiau paspauskite **Atidaryti chatgpt.com**. Paskyros dažniausiai nereikia.
  - 'Parašykite: „Padėk parašyti trumpą skelbimą. Rašyk tik tai, ką pasakiau.“'
  - Pridėkite, kas tai, kokios būklės, kokie trūkumai ir kokia kaina.
  - Perskaitykite ir išbraukite tai, kas netiesa. Namų adreso skelbime nerašykite.
open: https://chatgpt.com
steps:
  - title: 'Pažiūrėkite: skelbimas apie dviratį'
    kind: read
    text: DI pats pridėjo „puikios būklės“, nors ant rėmo yra įbrėžimų. Tokius žodžius išbraukite.
    example:
      app: Mūsų sugalvotas pavyzdys
      turns:
        - me: 'Padėk parašyti trumpą skelbimą. Parduodu vyrišką dviratį: 28 colių ratai, 7 pavaros, važinėtas 3 metus, ant rėmo keli įbrėžimai. Kaina – 120 €.'
        - ai: |
            Parduodamas **puikios būklės** vyriškas dviratis. Ratai – 28 colių, 7 pavaros, važinėtas 3 metus. Ant rėmo yra keli įbrėžimai. Kaina – 120 €.
  - title: Išbandykite mūsų pavyzdį
    kind: do
    only: [android, iphone]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      „ChatGPT“ parašys skelbimą apie mūsų sugalvotą dviratį. Pažiūrėkite, ką parašys.
    there: Ten palaikykite pirštą ant laukelio ir paspauskite **Įklijuoti**. Tada paspauskite rodyklę.
    prompt: 'Padėk parašyti trumpą, aiškų skelbimą apie daiktą, kurį parduodu. Rašyk tik tai, ką pasakiau, nieko nepridėk. Daiktas: vyriškas dviratis, 28 colių ratai, 7 pavaros, važinėtas 3 metus, ant rėmo keli įbrėžimai. Kaina – 120 €.'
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
      „ChatGPT“ parašys skelbimą apie mūsų sugalvotą dviratį. Pažiūrėkite, ką parašys.
    there: Spustelėkite laukelį. Laikydami nuspaustą Ctrl („Mac“ – Cmd), paspauskite V, tada Enter.
    prompt: 'Padėk parašyti trumpą, aiškų skelbimą apie daiktą, kurį parduodu. Rašyk tik tai, ką pasakiau, nieko nepridėk. Daiktas: vyriškas dviratis, 28 colių ratai, 7 pavaros, važinėtas 3 metus, ant rėmo keli įbrėžimai. Kaina – 120 €.'
    image:
      src: media/shared/chatgpt/type.svg
      alt: '„ChatGPT“ puslapis, adreso eilutėje – chatgpt.com. Padidėjusiame teksto laukelyje – kelios teksto eilutės, laukelis apibrėžtas.'
    tip: Nieko neatsirado? Pirmiausia paspauskite **1. Kopijuoti**, tada vėl spustelėkite laukelį ir įklijuokite. Prašoma prisijungti? Užteks nemokamos paskyros.
  - title: Paprašykite pavadinimo
    kind: do
    only: [android, iphone]
    text: |
      Skelbimui reikia ir trumpo pavadinimo. Laukelyje (1) parašykite: „Sugalvok trumpą skelbimo pavadinimą.“ Paspauskite rodyklę (2).
    image:
      src: media/shared/chatgpt/lang-reply-phone.svg
      alt: '„ChatGPT“ telefone, viršuje – chatgpt.com. Pokalbis trumpomis eilutėmis. Dešinėje padidinta: 1 – laukelyje įrašytas trumpas prašymas, 2 – apvalus mygtukas su rodykle.'
    tip: 'Skelbimas per ilgas? Parašykite: „Sutrumpink skelbimą iki trijų sakinių.“'
  - title: Paprašykite pavadinimo
    kind: do
    only: [windows, mac, chromebook]
    text: |
      Skelbimui reikia ir trumpo pavadinimo. Laukelyje (1) parašykite: „Sugalvok trumpą skelbimo pavadinimą.“ Paspauskite rodyklę (2).
    image:
      src: media/shared/chatgpt/lang-reply-computer.svg
      alt: '„ChatGPT“ puslapis, adreso eilutėje – chatgpt.com. Pokalbis trumpomis eilutėmis. 1 – laukelyje įrašytas trumpas prašymas, 2 – apvalus mygtukas su rodykle.'
    tip: 'Skelbimas per ilgas? Parašykite: „Sutrumpink skelbimą iki trijų sakinių.“'
  - title: Dabar – jūsų daiktas
    kind: do
    only: [android, iphone]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      Parašykite, kas tai, kokios būklės, kokie trūkumai ir kokia kaina. Adreso ir telefono numerio nereikia.
    there: Ten įklijuokite prašymą, po juo parašykite apie daiktą ir paspauskite rodyklę.
    prompt: 'Padėk parašyti trumpą, aiškų skelbimą apie daiktą, kurį parduodu. Rašyk tik tai, ką pasakiau, nieko nepridėk. Daiktas, būklė, trūkumai ir kaina:'
    image:
      src: media/shared/chatgpt/fix-own-phone.svg
      alt: '„ChatGPT“ telefone, viršuje – chatgpt.com. Dešinėje laukelis padidintas: viršuje pilkos prašymo eilutės, po jomis apibrėžtas jūsų parašytas tekstas.'
    tip: Po atsakymu paspauskite du lapelius ir įklijuokite skelbimą skelbimų svetainėje. Ten jį perskaitykite. Ko daiktas neturi – išbraukite.
  - title: Dabar – jūsų daiktas
    kind: do
    only: [windows, mac, chromebook]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      Parašykite, kas tai, kokios būklės, kokie trūkumai ir kokia kaina. Adreso ir telefono numerio nereikia.
    there: Ten įklijuokite prašymą, po juo parašykite apie daiktą ir paspauskite Enter.
    prompt: 'Padėk parašyti trumpą, aiškų skelbimą apie daiktą, kurį parduodu. Rašyk tik tai, ką pasakiau, nieko nepridėk. Daiktas, būklė, trūkumai ir kaina:'
    image:
      src: media/shared/chatgpt/fix-own-computer.svg
      alt: '„ChatGPT“ puslapis, adreso eilutėje – chatgpt.com. Teksto laukelyje viršuje pilkos prašymo eilutės, po jomis apibrėžtas jūsų parašytas tekstas.'
    tip: Po atsakymu paspauskite du lapelius ir įklijuokite skelbimą skelbimų svetainėje. Ten jį perskaitykite. Ko daiktas neturi – išbraukite.
---
Skelbime palikite tik tiesą – pirkėjas vis tiek pamatys daiktą. Pirkėjas siunčia nuorodą „pinigams gauti“? Tai apgaulė, kaip rodo pamoka [Parduodate internetu? „Nuoroda pinigams gauti“ – apgaulė](lesson:162-selling-scam).
