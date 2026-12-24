---
id: 04-scams
status: published
order: 4
group: safe
reviewed: 2026-12-24
title: 'Sukčiai: kaip juos atpažinti'
summary: Žinutė „iš banko“, skambutis dėl SMS kodo ir „vaikas“ iš naujo numerio. Kaip atpažinti sukčius ir ką daryti.
minutes: 5
recipe: stay-safe
level: start
teaches: [spot-scam]
# Facts checked (not learner text), all read 2026-12-24 (Lithuania):
# - Hang up and call the institution yourself on its official number; 112 for fraud: Lietuvos bankas, campaign
#   „Padėk ragelį“ (2025-12-15), https://www.lb.lt/lt/naujienos/pradedama-kampanija-padek-rageli-raginama-nesuteikti-sukciams-progos
# - Legitimate companies never ask for PIN codes, passwords, bank login data or security codes by email, message,
#   social network or phone (step 2); a call can show a spoofed number that looks like the bank's own (step 2 tip):
#   the European supervisors' factsheet „Internetinės finansinės apgaulės ir sukčiavimas dirbtinio intelekto
#   pasaulyje“ (EBA, EIOPA, ESMA, 2025), published at https://www.lb.lt/lt/kaip-galiu-apsisaugoti
# - Already lost money or data: report it to the police on epolicija.lt:
#   https://policija.lrv.lt/lt/naujienos/pranesk-apie-sukciavima/ (updated 2026-04-23); 112: the page above.
# - Fake messages, calls and websites: NKSC, phone 1843, forms „Pranešti apie žinutę / skambutį“ and „Pranešti
#   apie svetainę“: https://www.nksc.lt/pranesti.html
# - Phone app words (read 2026-12-19, again 2026-12-22 on iOS 26.7.1): iPhone keypad „Įtraukti numerį“ › „Sukurti
#   naują adresatą“ (iOS 27 CallsDialer ADD_NUMBER, ADD_TO_NEW, via applelocalization.com); Android (AOSP Dialer,
#   Google Phone) „Kurti naują kontaktą“ (search_shortcut_create_new_contact, values-lt). Samsung's own Phone app
#   not checked.
# - 2026-12-24, rewritten (See, Do, Your own, Test): 8 steps (read, spot, spot, do, spot, spot, spot, read; a Try it
#   on step 4) → 4: read, read, read, do. The three examples are words in the page: a message with its three signs
#   marked, a call, a message from a "child". Offers that are too good are lesson 30, requests to confirm lesson 29.
#   Steps 1 to 3 are read, not spot: a spot step needs a picture (rule kind), and a picture and an example cannot
#   share a step (rule example).
# Every message, sender and address is made up (….example). The drawing of step 4 has no words
# (public/media/shared/safety/).
short:
  - Skubina, prašo duomenų ar kodo, siunčia nuorodą? Tai sukčių ženklai.
  - Skambina „iš banko“ ir klausia kodo? Padėkite ragelį. Tikras bankas kodų neklausia.
  - „Vaikas“ rašo iš naujo numerio ir prašo pinigų? Paskambinkite jam senuoju numeriu.
  - Banko numerį paimkite nuo kortelės ir išsisaugokite telefone.
  - Jau paspaudėte ar sumokėjote? Iškart skambinkite savo bankui.
explain:
  image: media/shared/explain/stranger-at-door.svg
  alt: Žmogus stovi savo atvirame tarpduryje ir laiko raktą. Lauke nepažįstamasis su kepure atnešė siuntinį ir tiesia ranką į raktą. Tarp jų – raudonas kryžiukas.
  lines:
    - Sukčius – tai nepažįstamasis prie jūsų durų su siuntiniu, kurio neužsisakėte.
    - 'Jis skuba ir pirmiausia nori kokios nors smulkmenos: mokėjimo, kortelės numerio, kodo.'
    - Kepurė ir siuntinys nieko neįrodo. Jų gali gauti bet kas.
    - Rakto neduokite. Uždarykite duris ir paskambinkite įmonei numeriu, kurį susiradote patys.
# Facts of one country: a fork rewrites these places (docs/LESSONS.md#country-facts).
country:
  step 4 tip: 'where to report a scam in Lithuania: the police (112, epolicija.lt) and the cyber security centre (1843)'
steps:
  - title: Pažiūrėkite į šią žinutę
    kind: read
    text: |
      Sukčių žinutę išduoda trys dalykai: skubina, prašo duomenų, siunčia nuorodą. Tokios nuorodos nespauskite.
    example:
      got:
        from: Bankas
        text: 'Jūsų kortelė užblokuota. **Per 1 valandą** **patvirtinkite duomenis**: **bankas-lt.example**'
    tip: Abejojate? Banko programėlę ar svetainę atsidarykite patys, ne per nuorodą.
  - title: Skambina „iš banko“
    kind: read
    text: |
      Padėkite ragelį. Tikras bankas kodų neklausia.
    example:
      call:
        - them: Laba diena, banko saugumo skyrius. Iš jūsų sąskaitos bando nuskaityti 900 eurų. Pasakykite kodą iš SMS, ir mes tai sustabdysime.
        - me: Ačiū. Bankui paskambinsiu numeriu nuo kortelės.
    tip: 'Ekrane gali rodyti net tikrą banko numerį: sukčiai moka jį suklastoti. Vis tiek padėkite ragelį ir paskambinkite patys.'
  - title: „Tėti, pamečiau telefoną“
    kind: read
    text: |
      Naujas numeris, skubinimas, pinigai. Prieš ką nors darydami, paskambinkite vaikui senuoju numeriu.
    example:
      got:
        from: Nežinomas numeris
        text: Tėti, pamečiau telefoną, rašau iš **naujo numerio**. **Skubiai** pervesk **250 €**, rytoj grąžinsiu.
    tip: Dažniausiai vaikas atsilieps ir nieko apie tai nežinos.
  - title: Išsisaugokite tikrą banko numerį
    kind: do
    away: true
    text: |
      Apverskite banko kortelę. Programėlėje „Telefonas“ įveskite numerį, paspauskite naujo kontakto mygtuką (1) ir išsaugokite kaip „Mano bankas“.

      Jau paspaudėte ar sumokėjote? Skambinkite šiuo numeriu iškart.
    image:
      src: media/shared/safety/save-number.svg
      alt: Kortelės kita pusė, joje apibrėžtas banko telefono numeris. Rodyklė rodo į telefoną, kuriame šis numeris įvestas. Po numeriu apibrėžtas naujo kontakto mygtukas (žmogus su pliusu), pažymėtas 1.
    tip: |
      „Android“ telefone šis mygtukas vadinasi **Kurti naują kontaktą**, „iPhone“ – **Įtraukti numerį**, tada **Sukurti naują adresatą**.

      Lietuvoje apie sukčius praneškite policijai: 112 arba [epolicija.lt](https://www.epolicija.lt). Apie netikrą žinutę ar svetainę galima pranešti Nacionaliniam kibernetinio saugumo centrui telefonu 1843.
---
Apgauti galima bet ką. Ši pamoka parodo tris dažnus sukčių būdus ir ką tada daryti.
