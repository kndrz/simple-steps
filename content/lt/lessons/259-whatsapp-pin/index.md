---
# Saugumo pamoka: „WhatsApp“ PIN (patvirtinimas dviem veiksmais) prieš „atsiųsk man kodą“ paskyros perėmimą. Ne mokinio tekstas.
# Kodėl ši pamoka: Lietuvoje dažna apgaulė – žinutė iš pažįstamo (jau perimtos) paskyros „netyčia nusiunčiau tau kodą,
# persiųsk“. Gavęs kodą, sukčius perima „WhatsApp“ ir prašo pinigų iš visų kontaktų. PIN neleidžia perimti net gavus
# kodą. 196 pamoka (meilės apgaulė) ir 04 (sukčiai) – šalia; 258 (susieti įrenginiai) – kitas kelias į tą pačią paskyrą.
# Faktai (skaityta 2026-12-27):
# - Apgaulė: sukčius įrašo aukos numerį savo telefone, „WhatsApp“ aukai atsiunčia 6 skaitmenų registracijos kodą,
#   sukčius jo paprašo, dažnai iš draugo paskyros; gavęs perima paskyrą ir gali nustatyti savo PIN
#   (https://reidasofficial.lt, 2025-02-23; „WhatsApp“ pagalba: registracijos kodo ir PIN niekam nesakyti).
# - Įjungti: „Android“ – ⋮ › „Settings“ › „Account“ › „Two-step verification“ › „Turn on“; „iPhone“ – „Settings“ ›
#   „Account“ › „Two-step verification“ › „Turn on“; 6 skaitmenų PIN du kartus, el. paštas – galima praleisti, bet per jį
#   PIN atkuriamas; „WhatsApp“ kartais paprašo PIN, kad jo nepamirštumėte (Malwarebytes, 2025-09; „WhatsApp“ pagalba,
#   paieškos santrauka; faq.whatsapp.com iš čia nepasiekiama).
# - Pamiršus PIN be el. pašto, prisijungti be jo leidžiama tik po 7 dienų („WhatsApp“ pagalba, paieškos santrauka).
# - „WhatsApp“ saugumo puslapis lietuviškai: „Įgalinkite patvirtinimą dviem veiksmais“, „Nustatykite slaptą PIN kodą ir
#   niekam jo neatskleiskite“ (https://www.whatsapp.com/security, lt) – iš ten žodis „Patvirtinimas dviem veiksmais“.
# - „iPhone“ nustatymai nuo 2026 m. pamažu keliasi į profilio nuotrauką apačioje dešinėje (kaip 166 pamokoje).
# Paveikslėliai – piešiniai be žodžių (media/shared/wapin/): „Android“ meniu ir nustatymai; „iPhone“ skirtukas ir
# nustatymai; paskyros sąrašas ir įjungimo ekranas; PIN langeliai ir el. pašto laukelis.
id: 259-whatsapp-pin
status: published
order: 528
group: safe
reviewed: 2026-12-27
unverified: "Eiga paimta iš „WhatsApp“ pagalbos anglų kalba; „Patvirtinimas dviem veiksmais“ – iš „WhatsApp“ svetainės lietuviškai, o „Paskyra“ ir „Įjungti“ tikrame telefone niekas nematė"
title: Užrakinkite „WhatsApp“ PIN kodu, kad jo niekas neperimtų
summary: „Netyčia nusiunčiau tau kodą, persiųsk“ – taip sukčiai perima „WhatsApp“. Įjungus PIN, jie to padaryti negalės.
minutes: 3
recipe: how-to
level: everyday
teaches: [whatsapp-pin]
skills: {whatsapp-pin: Apsaugoti „WhatsApp“ PIN kodu}
platforms: [android, iphone]
short:
  - Niekam nesiųskite kodo, kurį atsiuntė „WhatsApp“, net draugui. Gavęs kodą, sukčius perims jūsų paskyrą.
  - Įjunkite PIN. „WhatsApp“ nustatymuose paspauskite **Paskyra**, **Patvirtinimas dviem veiksmais** ir **Įjungti**.
  - Sugalvokite 6 skaitmenų PIN ir įrašykite savo el. pašto adresą – per jį PIN atkursite.
  - „Android“ telefone nustatymai – po trimis taškais viršuje, „iPhone“ telefone – apačioje dešinėje.
steps:
  - title: Kaip perimama paskyra
    kind: read
    text: Sukčius savo telefone įrašo jūsų numerį – jums ateina žinutė su 6 skaitmenų „WhatsApp“ kodu. Tada parašo, dažnai iš jau perimtos draugo paskyros, ir to kodo paprašo. Gavęs kodą, jis perima jūsų „WhatsApp“ ir jūsų vardu iš draugų prašo pinigų.
    example:
      got:
        from: Rasa
        text: Labas! Netyčia nusiunčiau tau kodą žinute. Gal gali persiųsti? Labai skubu.
    warning: Kodo niekam nesiųskite – net draugui, net jei labai skuba.
  - title: Atidarykite paskyros nustatymus
    kind: do
    only: [android]
    away: true
    text: Atidarykite „WhatsApp“. Viršuje dešinėje paspauskite tris taškus (1), tada **Nustatymai** (2) ir **Paskyra** (3).
    image:
      src: media/shared/wapin/settings-android.svg
      alt: 'Du telefonai. 1 – pokalbių sąrašo viršuje dešinėje apibrėžti trys taškai. 2 – meniu apibrėžta paskutinė eilutė. 3 – nustatymuose apibrėžta eilutė su rakto ženklu.'
      marked: [Nustatymai, Paskyra]
  - title: Atidarykite paskyros nustatymus
    kind: do
    only: [iphone]
    away: true
    text: Atidarykite „WhatsApp“. Apačioje dešinėje paspauskite savo nuotrauką arba krumpliaratį (1), tada **Paskyra** (2).
    image:
      src: media/shared/wapin/settings-iphone.svg
      alt: 'Du telefonai. 1 – apatinėje juostoje dešinėje apibrėžta apvali nuotrauka. 2 – nustatymuose apibrėžta eilutė su mėlynu rakto ženklu.'
      marked: [Paskyra]
  - title: Įjunkite apsaugą
    kind: do
    away: true
    text: Paspauskite **Patvirtinimas dviem veiksmais** (1), tada žalią mygtuką **Įjungti** (2).
    image:
      src: media/shared/wapin/turn-on.svg
      alt: 'Du telefonai. 1 – paskyros sąraše apibrėžta eilutė su trijų taškų langeliu. 2 – kitame ekrane apačioje apibrėžtas žalias mygtukas.'
      marked: [Patvirtinimas dviem veiksmais, Įjungti]
  - title: Sugalvokite PIN
    kind: do
    away: true
    sensitive: true
    text: Sugalvokite 6 skaitmenų PIN ir įrašykite jį du kartus (1). Tada įrašykite savo el. pašto adresą (2) – per jį PIN atkursite, jei pamiršite. Kiekviename lange paspauskite žalią mygtuką – apsauga bus įjungta.
    image:
      src: media/shared/wapin/pin.svg
      alt: 'Du telefonai. 1 – apibrėžti šeši langeliai PIN kodui. 2 – kitame ekrane apibrėžtas laukelis el. pašto adresui, po juo – žalias mygtukas.'
    tip: Nesirinkite gimimo datos ar 123456 – tokius PIN sukčiai bando pirmiausia. „WhatsApp“ kartais paprašys PIN, kad jo nepamirštumėte. Tai normalu.
---
Kodą jau išsiuntėte? Atidarykite „WhatsApp“ ir prisijunkite savo numeriu iš naujo – gausite naują kodą, o sukčius bus atjungtas. Paskambinkite artimiesiems ir įspėkite, kad nesiųstų pinigų, jei kas nors jų paprašys iš jūsų numerio. Programėlėje prašoma PIN, kurio nenustatėte? Jį nustatė sukčius – po 7 dienų „WhatsApp“ leis prisijungti be jo.
