---
# Ne mokinio tekstas. Facts checked:
# - „Edge“ (2 žingsnio tip): dėlionės detalė toje pačioje vietoje, meniu eilutė „Pašalinti iš „Microsoft Edge““ –
#   unverified: tikrame „Edge“ 2026-12-24 nematyta (kaip ir ankstesnėje pamokos versijoje).
# - Plėtinių sąrašas ir šalinimas, „Google“ pagalba lietuviškai (perskaityta vėl 2026-12-24):
#   https://support.google.com/chrome_webstore/answer/2664769?hl=lt – plėtinių mygtukas „atrodo kaip dėlionės
#   gabalėlis“, plėtinio meniu **Pašalinti iš „Chrome“**, patvirtinimas **Pašalinti**; kitas kelias – viršuje
#   dešinėje „Daugiau“, **Plėtiniai**, **Tvarkyti plėtinius** (2 žingsnio tip).
# - Tie patys žodžiai pačioje naršyklėje: „Chrome“ 160 („Chrome for Testing“) lietuviškų eilučių failas
#   (locales/lt.pak, perskaitytas 2026-12-24): „Plėtiniai“, „Daugiau veiksmų“ (trys taškai), „Pašalinti iš
#   „Chrome““, „Pašalinti „$1“?“ su mygtuku „Pašalinti“, „Tvarkyti plėtinius“. Tikro ekrano nuotraukos nėra:
#   meniu – naršyklės dalis, ne puslapis, todėl paveikslėliai – piešiniai.
# - 2026-12-24, perrašyta („See, Do, Your own, Test“): 9 žingsniai → 3. Išmesta: parduotuvės lankymas,
#   atsiliepimai, leidimai, prisegimas, „Edge“, įspėjimas apie aukas, „Try it“. 1 žingsnio plėtinių
#   pavadinimai, išskyrus „Google“ vertėją, išgalvoti.
# Paveikslėliai – bežodžiai bendros naršyklės piešiniai (public/media/shared/browser/). Šalies faktų nėra.
id: 20-browser-extensions
status: published
unverified: "„Edge“ meniu eilutė (Pašalinti iš „Microsoft Edge“) paimta iš „Microsoft“ pagalbos puslapio (skaityta 2026-12-22), ne iš tikro „Edge“ ekrano; „Chrome“ žodžiai perskaityti „Chrome“ eilučių failuose ir „Google“ pagalbos puslapyje"
order: 20
group: internet
reviewed: 2026-12-24
title: 'Lenda reklamos? Pašalinkite plėtinį'
summary: Reklamos atsiranda visur? Dažnai kaltas plėtinys. Atidarykite plėtinių sąrašą ir pašalinkite tuos, kurių nepažįstate.
minutes: 3
recipe: stay-safe
level: confident
teaches: [browser-extension]
platforms: [windows, mac, chromebook]
short:
  - Plėtinys – maža papildoma programa kompiuterio naršyklėje. Nepažįstamas plėtinys dažnai ir rodo reklamas.
  - Naršyklės „Chrome“ viršuje, dešinėje, spauskite dėlionės detalę – atsidarys plėtinių sąrašas.
  - 'Šalia plėtinio, kurio nepažįstate, spauskite tris taškus, **Pašalinti iš „Chrome“**, tada **Pašalinti**.'
explain:
  image: media/shared/explain/toolbox.svg
  alt: Ant grindų stovi mėlyna įrankių dėžė su plaktuku ir atsuktuvu. Iš vienos pusės stovi žmogus. Iš kitos kitas žmogus tiesia dar vieną įrankį – geltoną veržliaraktį.
  lines:
    - Naršyklė – jūsų įrankių dėžė. Plėtinys – įrankis, kurį kažkas į ją įdėjo.
    - Įrankius, kuriuos naudojate, pažįstate patys.
    - Nepažįstamas įrankis dėžėje? Išimkite jį.
    - Prireiks – vėl įsidėsite iš naršyklės parduotuvės.
steps:
  - title: Kas čia įdiegta?
    kind: read
    text: |
      Toks sąrašas būna naršyklėje. Ko neprisimenate įsidiegę, tą galite pašalinti.

      Blogą plėtinį išduoda tai, kad jis atsirado, kai svetainė vertė ką nors įsidiegti. Arba jam atsiradus pasikeitė paieškos puslapis ir visur lenda reklamos.
    compare:
      - text: „Google“ vertėjas
        why: Įsidiegėte patys ir naudojate.
        good: true
      - text: Slaptažodžių tvarkyklė
        why: Įsidiegėte patys.
        good: true
      - text: Greita paieška Pro
        why: Neprisimenate, iš kur jis. Toks plėtinys dažnai ir rodo reklamas.
        good: false
  - title: Atidarykite savo plėtinių sąrašą
    kind: do
    away: browser
    text: Naršyklės „Chrome“ viršuje, dešinėje, spauskite dėlionės detalę. Atsidarys jūsų plėtinių sąrašas.
    image:
      src: media/shared/browser/extension.svg
      alt: Naršyklės langas. Puslapyje – didelė dėlionės detalė. Rodyklė nuo jos veda į mygtuką su dėlionės detale viršuje dešinėje, jis apibrėžtas.
    tip: Dėlionės detalės nėra? Viršuje dešinėje spauskite tris taškus, tada **Plėtiniai** ir **Tvarkyti plėtinius**. Ten po plėtiniu, kurio nepažįstate, spauskite **Pašalinti**, tada dar kartą **Pašalinti**. Naudojatės „Edge“? Ten dėlionės detalė yra toje pačioje vietoje, tik meniu eilutė vadinasi **Pašalinti iš „Microsoft Edge“**.
  - title: Pašalinkite, ko nepažįstate
    kind: do
    away: browser
    text: Šalia plėtinio, kurio nepažįstate, spauskite tris taškus (1), **Pašalinti iš „Chrome“** (2), tada **Pašalinti**.
    image:
      src: media/shared/browser/extension-remove.svg
      alt: Plėtinių sąrašas. Trys taškai šalia pirmojo plėtinio apibrėžti ir pažymėti skaičiumi 1. Atsidariusiame meniu eilutė su šiukšliadėže apibrėžta ir pažymėta skaičiumi 2.
      marked: [Pašalinti iš „Chrome“]
      unmarked: {Pašalinti: later}
    tip: 'Kol nepažįstamas plėtinys buvo įdiegtas, buvote prisijungę prie banko ar el. pašto? Pakeiskite tą slaptažodį: [pamoka apie slaptažodžius](lesson:03-passwords). Nepažįstamų plėtinių nėra? Reklamas gali rodyti ir [svetainių pranešimai](lesson:88-site-notifications). Suklydote? Pašalintą plėtinį vėl įsidiegsite iš „Chrome“ internetinės parduotuvės.'
---
Plėtinys – maža papildoma programa naršyklei. Nepažįstamą plėtinį pašalinsite per minutę, ir reklamų sumažės.

Reikės kompiuterio su naršykle „Chrome“.
