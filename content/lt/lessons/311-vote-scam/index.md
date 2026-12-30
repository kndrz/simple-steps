---
# Saugumo pamoka: draugo vardu ateina prašymas balsuoti konkurse, o puslapis perima „WhatsApp“. Ne mokinio tekstas.
# Kodėl ši pamoka: sukčiai perima vieno žmogaus „WhatsApp“ ir jo vardu rašo draugams: „Gal gali balsuoti už mano
# dukrą?“ Balsavimo puslapis prašo kodo, QR kodo ar „patvirtinimo“ – iš tikrųjų taip su aukos paskyra susiejamas
# sukčiaus įrenginys. Jie skaito pokalbius, rašo aukos vardu ir prašo pinigų (Malwarebytes, 2026-08 „WhatsApp account
# takeover scam asks you to vote for my friend“; Kaspersky ir Bitdefender perspėjimai Europoje). Patarimai iš ten:
# patikrinti kitu būdu, „Linked devices“ atjungti nepažįstamus įrenginius, įjungti patvirtinimą dviem veiksmais.
# Žodžiai: „Susieti įrenginiai“ – iš „WhatsApp“ svetainės lietuviškai (kaip 258 pamokoje); „Atsijungti“ niekas
# nematė tikrame telefone. Žinutė ir adresas sugalvoti (Ana, balsuok-uz-ema.example). Šalia: 258 („WhatsApp“
# kompiuteryje, susiejimo kodo apgaulė), 259 (PIN), 75 (skambina „artimasis“).
# Paveikslėliai: 75 pamokos piešinys (media/shared/safety/call-relative.svg) ir du nauji (media/shared/votescam/),
# kurių pirmasis telefonas – iš 258 pamokos piešinių.
id: 311-vote-scam
status: published
order: 580
group: safe
reviewed: 2026-12-27
unverified: "„Susieti įrenginiai“ – iš „WhatsApp“ svetainės lietuviškai, o „Atsijungti“ tikrame telefone niekas nematė"
title: Prašoma balsuoti konkurse? Taip vagiamos „WhatsApp“ paskyros
summary: Draugo vardu prašoma balsuoti už vaiką, o puslapyje – kodo? Taip sukčiai perima „WhatsApp“. Balsuojant kodų niekada nereikia.
minutes: 3
recipe: stay-safe
level: everyday
teaches: [vote-scam]
uses: [spot-scam]
skills: {vote-scam: 'Atpažinti prašymą balsuoti, kuriuo perimama paskyra'}
platforms: [android, iphone]
short:
  - Draugas prašo balsuoti, o puslapyje prašoma kodo ar susieti įrenginį? Tai apgaulė.
  - Balsuojant nereikia nei kodų, nei QR kodų, nei prisijungimo.
  - Paskambinkite draugui ir paklauskite, ar jis tikrai rašė.
  - Jau įrašėte kodą? „WhatsApp“ skiltyje **Susieti įrenginiai** atjunkite nepažįstamus įrenginius.
steps:
  - title: Draugės prašymas
    kind: read
    text: |
      Sukčiai perima vieno žmogaus „WhatsApp“ ir jo vardu rašo draugams. Žinutė ateina iš pažįstamo numerio, todėl ja patikima.
    example:
      got:
        from: Ana
        text: 'Labas! Mano dukra dalyvauja šokių konkurse 🙏 **Gal gali už ją balsuoti?** Užtruks minutę: **balsuok-uz-ema.example**'
  - title: Ką daryti?
    kind: read
    text: |
      Atsidaro balsavimo puslapis. Kad balsas būtų įskaitytas, prašoma įrašyti kodą „WhatsApp“ programėlėje.
    compare:
      - text: Įrašyti kodą – juk prašo draugė
        why: Šis kodas susieja sukčių įrenginį su jūsų „WhatsApp“. Jie skaitys pokalbius ir rašys jūsų vardu.
        good: false
      - text: Uždaryti puslapį ir paskambinti draugei
        why: Tinka. Balsuojant kodų niekada nereikia.
        good: true
  - title: Paskambinkite draugei
    kind: do
    away: true
    text: Atidarykite kontaktus ir raskite draugę (1). Paskambinkite jai įprastu skambučiu (2) ir paklauskite, ar ji tikrai rašė.
    image:
      src: media/shared/safety/call-relative.svg
      alt: 'Du telefonai. 1 – kontaktų sąraše apibrėžta eilutė su širdele. 2 – kitame ekrane apibrėžtas žalias mygtukas su rageliu.'
    tip: Neatsakykite į tą žinutę – atsakys sukčiai. Draugė nieko nerašė? Pasakykite jai, kad jos „WhatsApp“ paskyra perimta.
  - title: Patikrinkite susietus įrenginius
    kind: do
    only: [android]
    away: true
    text: Atidarykite „WhatsApp“. Viršuje dešinėje paspauskite tris taškus (1), tada **Susieti įrenginiai** (2). Matote įrenginį, kurio nepažįstate? Paspauskite jį (3), tada **Atsijungti** (4).
    image:
      src: media/shared/votescam/logout-android.svg
      alt: 'Du telefonai. 1 – pokalbių sąrašo viršuje dešinėje apibrėžti trys taškai. 2 – ketvirta meniu eilutė. Dešinėje – įrenginių sąrašas, 3 – pirmas įrenginys. 4 – raudonas mygtukas apačioje.'
      marked: [Susieti įrenginiai, Atsijungti]
  - title: Patikrinkite susietus įrenginius
    kind: do
    only: [iphone]
    away: true
    text: Atidarykite „WhatsApp“. Apačioje dešinėje paspauskite savo nuotrauką arba krumpliaratį, tada **Susieti įrenginiai** (1). Matote įrenginį, kurio nepažįstate? Paspauskite jį (2), tada **Atsijungti** (3).
    image:
      src: media/shared/votescam/logout-iphone.svg
      alt: 'Du telefonai. Kairėje – nustatymai, 1 – apibrėžta eilutė su kompiuterio ženklu. Dešinėje – įrenginių sąrašas, 2 – apibrėžtas pirmas įrenginys. 3 – apačioje apibrėžtas raudonas mygtukas.'
      marked: [Susieti įrenginiai, Atsijungti]
---
Tikram balsavimui nereikia nei kodo iš žinutės, nei QR kodo, nei susieti įrenginio. Jei puslapyje to prašoma, uždarykite jį.

PIN kodas apsaugo paskyrą, net jei kas nors sužino kodą iš SMS žinutės. Kaip jį įjungti, rodo pamoka [„Užrakinkite „WhatsApp“ PIN kodu, kad jo niekas neperimtų“](lesson:259-whatsapp-pin). Paskyra jau perimta? Perspėkite draugus kitu būdu – paskambinkite ar parašykite SMS žinutę.
