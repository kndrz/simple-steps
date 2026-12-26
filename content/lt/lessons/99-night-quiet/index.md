---
# Įrenginio pamoka: netrukdymo režimas naktį pagal tvarkaraštį, artimieji praleidžiami. Ne mokinio tekstas.
# 50 pamoka (begarsis režimas) – rankinė kaimynė.
# Faktai (2026-12-26):
# - „Android“ (https://support.google.com/android/answer/9069335?hl=lt): „Garsas“ › „Netrukdymo režimas“ ›
#   „Įjungti automatiškai“ › „Pridėti taisyklę“ › „Laikas“; „Žmonės“ – „užblokuokite arba leiskite skambučius“;
#   „Leisti pakartotinius skambintojus“ (tas pats žmogus du kartus per 15 minučių). „Android 15“ ir naujesniuose –
#   „Režimai“; „Samsung“ – „Netrukdyti“, „Pridėti tvarkaraštį“ (nematyta). Todėl tekstas moko nustatymų paieškos
#   („netrukd“ randa abu žodžius), o tikslių meniu kelių nesako.
# - „iPhone“ (https://support.apple.com/lt-lt/guide/iphone/iphd6288a67f/26/ios/26): „Nustatymai“ › „Susitelkimas“ ›
#   „Netrukdyti“; „Žmonės“ – kuriems leisti siųsti pranešimus. Tvarkaraščio žodžių lietuviškai neperskaitėme
#   (angliškai „Set a Schedule“ › „Add Schedule“ › „Time“), todėl tekstas sako „pliusą prie tvarkaraščių“.
# Paveikslėliai – piešiniai be žodžių, bendri visoms kalboms (media/shared/dnd/).
id: 99-night-quiet
status: published
order: 334
group: device
reviewed: 2026-12-26
unverified: "„Samsung“ ir „iPhone“ tvarkaraščio mygtukų žodžių lietuviškai niekas nematė tikrame telefone"
title: Kad telefonas naktį tylėtų pats
summary: Naktinės žinutės žadina, bet bijote praleisti skambutį iš artimųjų? Telefonas tylės pats, o jų skambučiai praeis.
minutes: 4
recipe: how-to
level: everyday
teaches: [night-quiet]
uses: [silent-mode]
skills: {night-quiet: Nustatyti netrukdymo režimą naktį}
platforms: [android, iphone]
short:
  - „Android“ telefone „Nustatymuose“ ieškokite „netrukd“ ir atidarykite netrukdymo režimą.
  - „iPhone“ telefone atidarykite „Nustatymai“ › „Susitelkimas“ › „Netrukdyti“.
  - Pridėkite laiką, pavyzdžiui, nuo 22:00 iki 7:00.
  - Skiltyje „Žmonės“ leiskite skambinti artimiesiems.
steps:
  - title: Kam to reikia
    kind: read
    text: Netrukdymo režimas naktį nutildo žinutes ir skambučius. Žmonės, kuriuos pasirinksite, vis tiek prisiskambins.
    example:
      call:
        - them: Kodėl neatsiliepei? Skambinau vakar vėlai.
        - me: Telefonas naktį tyli, bet tavo skambutis praeina. Gal skambinai kitu numeriu?
  - title: Atidarykite netrukdymo režimą
    kind: do
    only: [android]
    away: true
    text: Atidarykite „Nustatymai“. Viršuje paieškoje parašykite „netrukd“ (1). Paspauskite eilutę su mėnulio ženklu (2).
    image:
      src: media/shared/dnd/dnd-open-android.svg
      alt: 'Du „Android“ telefonai. 1 – viršuje apibrėžtas paieškos laukelis. 2 – kitame ekrane apibrėžta pirmoji eilutė su mėnulio ženklu.'
    tip: „Google Pixel“ telefone eilutė vadinasi „Netrukdymo režimas“, „Samsung“ – „Netrukdyti“.
  - title: Nustatykite laiką
    kind: do
    only: [android]
    away: true
    text: Raskite tvarkaraštį – „Įjungti automatiškai“ arba „Tvarkaraštis“ – ir paspauskite pliusą (1). Nustatykite pradžią ir pabaigą, pavyzdžiui, 22:00–7:00, ir dienas (2).
    image:
      src: media/shared/dnd/dnd-time-android.svg
      alt: 'Du „Android“ telefonai. 1 – apibrėžta eilutė su pliusu. 2 – apibrėžtas laikas 22:00 ir 7:00 su mėnuliu ir pažymėtomis dienomis.'
    tip: Tvarkaraštis įsijungs tik tada, kai jo jungiklis įjungtas.
  - title: Leiskite skambinti artimiesiems
    kind: do
    only: [android]
    away: true
    text: Grįžkite į netrukdymo režimą ir paspauskite „Žmonės“ (1). Skambučiuose pasirinkite žvaigždute pažymėtus kontaktus. Įjunkite „Leisti pakartotinius skambintojus“ (2).
    image:
      src: media/shared/dnd/dnd-people-android.svg
      alt: 'Du „Android“ telefonai. 1 – apibrėžta eilutė su žmogaus ženklu. 2 – kitame ekrane, po kontaktais su žvaigždutėmis, apibrėžtas įjungtas jungiklis.'
    tip: Kas paskambins du kartus per 15 minučių, prisiskambins, net jei nėra sąraše.
  - title: Atidarykite „Netrukdyti“
    kind: do
    only: [iphone]
    away: true
    text: Atidarykite „Nustatymai“ ir paspauskite „Susitelkimas“ (1), tada „Netrukdyti“ (2).
    image:
      src: media/shared/dnd/dnd-open-iphone.svg
      alt: 'Du „iPhone“ telefonai. 1 – apibrėžta nustatymų eilutė su mėnulio ženklu. 2 – kitame ekrane apibrėžta pirmoji eilutė su mėnuliu.'
    tip: Nustatymuose nerandate? Viršuje paieškoje parašykite „Susitelkimas“.
  - title: Pasirinkite žmones ir laiką
    kind: do
    only: [iphone]
    away: true
    text: Paspauskite „Žmonės“ (1) ir pridėkite artimuosius, kurių skambučiai turi praeiti (2). Grįžkite, žemiau paspauskite pliusą prie tvarkaraščių ir nustatykite laiką, pavyzdžiui, 22:00–7:00.
    image:
      src: media/shared/dnd/dnd-people-iphone.svg
      alt: 'Du „iPhone“ telefonai. 1 – apibrėžta eilutė su žmogaus ženklu. 2 – apibrėžtas kontaktų sąrašas.'
    tip: Kas paskambins du kartus per 3 minutes, prisiskambins, net jei nėra sąraše.
---
Netrukdymo režimas netrukdo žadintuvui – jis suskambės kaip įprasta.
