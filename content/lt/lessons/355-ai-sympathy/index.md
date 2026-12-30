---
# Pamoka: užuojautos žinutė su DI pagalba (DI kuria). Ne mokinio tekstas.
# Kodėl ši pamoka: užuojautą parašyti sunkiausia, ir daug kas nerašo nieko, nes bijo parašyti ne taip. 07 pamoka
#   užuojautą tik paminėja; čia – kaip jos neparašyti tuščiai: trumpai, su prisiminimu ir konkrečia pagalba.
# Faktai: „Cruse Bereavement Support“ patarimai („What to say when someone dies“, https://www.cruse.org.uk/):
#   trumpai ir nuoširdžiai, paminėti mirusįjį, pasidalyti prisiminimu, pasiūlyti konkrečią pagalbą; vengti „žinau, ką
#   jauti“ ir „laikas gydo“. DI gali prisigalvoti smulkmenų (13 pamoka), todėl tekstas ragina siųsti tik tai, kas tikra.
#   Patikrinta 2026-12-28, „What to say when someone is grieving“ (https://www.cruse.org.uk/understanding-grief/how-to-help-someone-with-grief/what-to-say-when-someone-is-grieving/):
#   „If you knew them you could share your memories“, „It's better to make specific suggestions about how you might help“;
#   tarp vengtinų frazių – „I know how you feel“ ir „Time is a great healer“. Žodžių „trumpai ir nuoširdžiai“ puslapyje nėra.
#   Šių prašymų „ChatGPT“ niekas nesiuntė – atsakymas gali būti kitoks.
# Paveikslėliai: „ChatGPT“ piešiniai, bendri su kitomis pamokomis (media/shared/chatgpt/), su 280 pamokos alt tekstais.
#   Šalia: 07 (žinutė artimiesiems), 280 (tostas).
id: 355-ai-sympathy
status: published
unverified: "šių prašymų „ChatGPT“ niekas nesiuntė: tikrame ekrane nematyta, kokią užuojautą DI parašo"
order: 624
group: talk
reviewed: 2026-12-28
title: Nerandate žodžių užuojautai? Juodraštį padės parašyti DI
summary: Dažnai nerašome nieko, nes bijome parašyti ne taip. DI parašys trumpą juodraštį, o jūs pridėsite savo prisiminimą.
minutes: 4
recipe: how-to
level: confident
ai-stage: create
teaches: [ai-sympathy]
uses: [copy-paste, ask-ai]
skills: {ai-sympathy: Parašyti užuojautos žinutę padedant DI}
platforms: [android, iphone, windows, mac, chromebook]
replaces: [412-ai-condolence]
short:
  - Žemiau paspauskite **Atidaryti chatgpt.com**. Paskyros dažniausiai nereikia.
  - 'Parašykite: „Padėk parašyti trumpą užuojautos žinutę.“'
  - Pridėkite, kam rašote, kas mirė, ir vieną savo prisiminimą.
  - Išbraukite tai, kas netiesa, ir tai, ko nesakytumėte savais žodžiais.
open: https://chatgpt.com
steps:
  - title: Kuri žinutė paguos labiau?
    kind: read
    text: Ilgos kalbos nereikia. Užtenka kelių paprastų sakinių ir vieno tikro prisiminimo. Štai dvi mūsų sugalvotos žinutės kolegei, kuriai mirė tėtis.
    compare:
      - text: Labai užjaučiu dėl tėčio. Prisimenu, kaip jis atvežė mums savo medaus – skanesnio niekada nevalgiau. Šią savaitę tavo darbus perimsiu aš.
        why: Paprasta, su tikru prisiminimu ir aiškiu pasiūlymu padėti.
        good: true
      - text: Laikas užgydys žaizdas. Žinau, ką jauti. Būk stipri.
        why: Tokiais žodžiais skubama paguosti, bet gedinčiam žmogui jie dažnai skamba tuščiai.
        good: false
  - title: Išbandykite mūsų pavyzdį
    kind: do
    only: [android, iphone]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      „ChatGPT“ parašys užuojautą mūsų sugalvotai kolegei. Pažiūrėkite, ką parašys.
    there: Ten palaikykite pirštą ant laukelio ir paspauskite **Įklijuoti**. Tada paspauskite rodyklę.
    prompt: 'Padėk parašyti trumpą užuojautos žinutę kolegei. Mirė jos tėtis. Jis buvo bitininkas ir kartą atvežė visam skyriui savo medaus. Rašyk paprastai, 3–4 sakiniais, be „laikas gydo“ ir be „žinau, ką jauti“. Parašyk, kad šią savaitę perimsiu jos darbus.'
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
      „ChatGPT“ parašys užuojautą mūsų sugalvotai kolegei. Pažiūrėkite, ką parašys.
    there: Spustelėkite laukelį. Laikydami nuspaustą Ctrl („Mac“ – Cmd), paspauskite V, tada Enter.
    prompt: 'Padėk parašyti trumpą užuojautos žinutę kolegei. Mirė jos tėtis. Jis buvo bitininkas ir kartą atvežė visam skyriui savo medaus. Rašyk paprastai, 3–4 sakiniais, be „laikas gydo“ ir be „žinau, ką jauti“. Parašyk, kad šią savaitę perimsiu jos darbus.'
    image:
      src: media/shared/chatgpt/type.svg
      alt: '„ChatGPT“ puslapis, adreso eilutėje – chatgpt.com. Padidėjusiame teksto laukelyje – kelios teksto eilutės, laukelis apibrėžtas.'
    tip: Nieko neatsirado? Pirmiausia paspauskite **1. Kopijuoti**, tada vėl spustelėkite laukelį ir įklijuokite. Prašoma prisijungti? Užteks nemokamos paskyros.
  - title: Paprašykite rašyti paprasčiau
    kind: do
    only: [android, iphone]
    text: |
      Laukelyje (1) parašykite: „Trumpiau ir paprasčiau, be iškilmingų žodžių.“ Paspauskite rodyklę (2).
    image:
      src: media/shared/chatgpt/lang-reply-phone.svg
      alt: '„ChatGPT“ telefone, viršuje – chatgpt.com. Pokalbis trumpomis eilutėmis. Dešinėje padidinta: 1 – laukelyje įrašytas trumpas prašymas, 2 – apvalus mygtukas su rodykle.'
    tip: 'DI įrašė smulkmenų, kurių nebuvo? Parašykite: „Išbrauk tai, ko neminėjau.“'
  - title: Paprašykite rašyti paprasčiau
    kind: do
    only: [windows, mac, chromebook]
    text: |
      Laukelyje (1) parašykite: „Trumpiau ir paprasčiau, be iškilmingų žodžių.“ Paspauskite Enter arba rodyklę (2).
    image:
      src: media/shared/chatgpt/lang-reply-computer.svg
      alt: '„ChatGPT“ puslapis, adreso eilutėje – chatgpt.com. Pokalbis trumpomis eilutėmis. 1 – laukelyje įrašytas trumpas prašymas, 2 – apvalus mygtukas su rodykle.'
    tip: 'DI įrašė smulkmenų, kurių nebuvo? Parašykite: „Išbrauk tai, ko neminėjau.“'
  - title: Dabar – jūsų žinutė
    kind: do
    only: [android, iphone]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      Parašykite, kam rašote, kas mirė, ir vieną savo prisiminimą. Pavardžių ir adresų nereikia.
    there: Ten įklijuokite prašymą, po juo parašykite apie žmogų ir paspauskite rodyklę.
    prompt: 'Padėk parašyti trumpą užuojautos žinutę. Rašyk paprastai, 3–4 sakiniais, be „laikas gydo“ ir be „žinau, ką jauti“. Kam rašau, kas mirė ir ką prisimenu:'
    image:
      src: media/shared/chatgpt/fix-own-phone.svg
      alt: '„ChatGPT“ telefone, viršuje – chatgpt.com. Dešinėje laukelis padidintas: viršuje pilkos prašymo eilutės, po jomis apibrėžtas jūsų parašytas tekstas.'
    tip: Po atsakymu paspauskite du lapelius ir įklijuokite žinutę į pokalbį su tuo žmogumi. Perskaitykite ją garsiai. Ko nesakytumėte savais žodžiais, išbraukite arba pakeiskite.
  - title: Dabar – jūsų žinutė
    kind: do
    only: [windows, mac, chromebook]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      Parašykite, kam rašote, kas mirė, ir vieną savo prisiminimą. Pavardžių ir adresų nereikia.
    there: Ten įklijuokite prašymą, po juo parašykite apie žmogų ir paspauskite Enter.
    prompt: 'Padėk parašyti trumpą užuojautos žinutę. Rašyk paprastai, 3–4 sakiniais, be „laikas gydo“ ir be „žinau, ką jauti“. Kam rašau, kas mirė ir ką prisimenu:'
    image:
      src: media/shared/chatgpt/fix-own-computer.svg
      alt: '„ChatGPT“ puslapis, adreso eilutėje – chatgpt.com. Teksto laukelyje viršuje pilkos prašymo eilutės, po jomis apibrėžtas jūsų parašytas tekstas.'
    tip: Po atsakymu paspauskite du lapelius ir įklijuokite žinutę į pokalbį su tuo žmogumi. Perskaitykite ją garsiai. Ko nesakytumėte savais žodžiais, išbraukite arba pakeiskite.
---
Trumpa žinutė geriau už tylą. Artimam žmogui galite ir paskambinti – užteks pasakyti, kad jums labai gaila ir kad esate šalia.

DI nežino, koks buvo tas žmogus, ir kartais prisigalvoja smulkmenų. Siųskite tik tai, kas tikra. Kodėl DI prisigalvoja, paaiškinta pamokoje [„Kiek galima tikėti DI“](lesson:13-what-is-ai).

Lygiai taip DI padės parašyti sveikinimą ar padėką.
