---
# Naršyklės pamoka: atidaryti naują skirtuką, pereiti į kitą ir uždaryti jį kompiuteryje. Ne mokinio tekstas.
# Kodėl ši pamoka: pradedantieji naują puslapį atidaro vietoj seno ir jį praranda, arba atidaro naują langą ir
# jo neranda. 103 pamoka (grąžinti uždarytą skirtuką) ir 180 (langai) – greta.
# Faktai (skaityta 2026-12-26):
# - „Chrome“: naujas skirtukas – pliusas šalia paskutinio skirtuko arba Ctrl ir T („Mac“ – ⌘ ir T), uždaryti –
#   kryželis skirtuke arba Ctrl ir W (https://support.google.com/chrome/answer/157179). „Edge“ ir „Chromebook“
#   „Chrome“ – tas pats.
# - „Safari“: pliuso mygtukas įrankių juostoje dešinėje, Command ir T; kryželis atsiranda užvedus rodyklę ant
#   skirtuko, Command ir W (https://support.apple.com/guide/safari/sfri11576).
# - Mokinys bando čia pat: 2 žingsnyje atidaro naują skirtuką ir grįžta į pamoką, 3 – jį uždaro (away: true).
# Paveikslėliai – piešiniai be žodžių (media/shared/browser/tabs-new.svg; reopen-close.svg – iš 103 pamokos).
id: 182-browser-tabs
status: published
order: 455
group: internet
reviewed: 2026-12-26
title: Atidarykite kelis puslapius skirtukuose
summary: Norite pažiūrėti kitą puslapį, bet neprarasti šio? Atidarykite naują skirtuką – šis puslapis liks greta.
minutes: 2
recipe: how-to
level: start
teaches: [browser-tabs]
skills: {browser-tabs: Naudotis naršyklės skirtukais}
platforms: [windows, mac, chromebook]
short:
  - Pliusas lango viršuje, šalia skirtukų, atidaro naują skirtuką.
  - Spustelėkite skirtuką, ir matysite jo puslapį.
  - Kryželis ant skirtuko uždaro tik jį.
  - Greičiau – laikydami nuspaustą Ctrl („Mac“ – Cmd), paspauskite T, ir atsiras naujas skirtukas. Vietoj T paspaudę W, skirtuką uždarysite.
steps:
  - title: Kaip pažiūrėti kitą puslapį?
    kind: read
    text: |
      Skirtukas – tai užrašas lango viršuje su puslapio pavadinimu. Kiekvienas skirtukas – atskiras puslapis.

      Norite pažiūrėti orus, bet neprarasti šios pamokos.
    compare:
      - text: Parašyti orų svetainės adresą šiame skirtuke
        why: Pamoka dings, ir reikės ją vėl susirasti.
        good: false
      - text: Atidaryti naują skirtuką
        why: Tinka. Orai atsidarys greta, o pamoka liks savo skirtuke.
        good: true
      - text: Uždaryti naršyklę ir atidaryti iš naujo
        why: Pamoka užsidarys, o orų taip ir nerasite.
        good: false
  - title: Atidarykite naują skirtuką ir grįžkite
    kind: do
    away: true
    text: Spustelėkite pliusą (1) – atsiras naujas skirtukas. Viršuje parašykite „orai“ ir paspauskite Enter. Tada spustelėkite šios pamokos skirtuką (2) – grįšite čia.
    image:
      src: media/shared/browser/tabs-new.svg
      alt: 'Naršyklės langas su dviem skirtukais. 1 – dešinėje nuo antrojo, naujo skirtuko apibrėžtas pliusas. 2 – apibrėžtas pirmasis skirtukas, su laipteliais.'
    tip: Naršyklėje „Safari“ pliusas yra viršuje dešinėje. Greičiau – laikydami nuspaustą Ctrl („Mac“ – Cmd), paspauskite T.
  - title: Uždarykite skirtuką
    kind: do
    away: true
    text: Spustelėkite orų skirtuką, tada kryželį ant jo (1). Skirtukas užsidarys, o pamoka liks.
    image:
      src: media/shared/browser/reopen-close.svg
      alt: 'Naršyklės langas su dviem skirtukais. 1 – antrojo skirtuko, su gaubliu, dešinėje apibrėžtas kryželis.'
    tip: Kryželio nematote? Užveskite pelės žymeklį ant skirtuko – kryželis atsiras („Safari“ – skirtuko kairėje). Greičiau – laikydami nuspaustą Ctrl („Mac“ – Cmd), paspauskite W.
---
Uždarėte ne tą skirtuką? [Grąžinkite jį](lesson:103-reopen-tab).
