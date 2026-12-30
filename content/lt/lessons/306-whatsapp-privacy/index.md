---
# Pamoka: „WhatsApp“ privatumas – nuotrauką, paskutinio apsilankymo laiką ir prisistatymą rodyti tik kontaktams. Ne
#   mokinio tekstas.
# Kodėl ši pamoka: iš pradžių jūsų nuotrauką ir laiką gali matyti bet kas, žinantis numerį, net sukčius. Vienas
#   nustatymas palieka tai tik žmonėms, kurių numeriai įrašyti jūsų telefone. Šalia – 191 (žinutės užrakintame
#   ekrane), 292.
# Faktai (skaityta 2026-12-27):
# - „Android“: viršuje dešinėje trys taškai › „Settings“ › „Privacy“; „Last seen“, „Profile photo“, „About“;
#   pasirinkimai „Everyone“, „My contacts“, „My contacts except...“, „Nobody“ (Android Central, 2022-07-22).
# - „iPhone“: apačioje dešinėje krumpliaratis („Settings“) › „Privacy“ › „Last seen and online“, „Profile photo“,
#   „About“ (Kaspersky privatumo vadovas, 2025-06-02).
# - Kas neparodo savo paskutinio apsilankymo laiko, nemato ir kitų (GSMArena, 2022-06-17).
# - Lietuviškų „WhatsApp“ žodžių („Nustatymai“, „Privatumas“, „Mano kontaktai“) tikrame telefone nematėme – žr.
#   unverified.
# Paveikslėliai – piešiniai be žodžių (media/shared/waprivacy/).
id: 306-whatsapp-privacy
status: published
unverified: "„WhatsApp“ žodžiai „Nustatymai“, „Privatumas“ ir „Mano kontaktai“ lietuviškai tikrame telefone nematyti; eiga paimta iš straipsnių anglų kalba"
order: 575
group: safe
reviewed: 2026-12-27
title: Rodykite savo nuotrauką tik pažįstamiems
summary: Kas žino jūsų numerį, gali matyti jūsų „WhatsApp“ nuotrauką ir kada buvote prisijungę. Leiskite tai matyti tik savo kontaktams.
minutes: 3
recipe: how-to
level: everyday
teaches: [wa-privacy]
skills: {wa-privacy: Paslėpti savo nuotrauką nuo nepažįstamųjų}
platforms: [android, iphone]
short:
  - „Android“ telefone viršuje paspauskite tris taškus, tada **Nustatymai**. „iPhone“ telefone apačioje dešinėje paspauskite krumpliaratį.
  - Paspauskite **Privatumas**.
  - Eilutėse apie paskutinį prisijungimą, nuotrauką ir prisistatymą pasirinkite **Mano kontaktai**.
  - Nepažįstamieji vietoj jūsų nuotraukos matys pilką siluetą.
steps:
  - title: Ką mato nepažįstamasis
    kind: read
    text: Kas žino jūsų numerį, gali matyti jūsų nuotrauką (1), kada buvote prisijungę (2) ir prisistatymą (3). Net nepažįstamas žmogus.
    image:
      src: media/shared/waprivacy/stranger.svg
      alt: 'Jūsų „WhatsApp“ profilis telefone. 1 – apibrėžta didelė apvali nuotrauka, 2 – po vardu apibrėžta pilka eilutė apie paskutinį prisijungimą, 3 – apibrėžta kortelė su prisistatymu.'
  - title: Atidarykite nustatymus
    kind: do
    only: [android]
    away: true
    text: Pokalbių sąraše viršuje dešinėje paspauskite tris taškus (1), tada **Nustatymai** (2).
    image:
      src: media/shared/waprivacy/open-android.svg
      alt: 'Du telefonai. 1 – kairėje, pokalbių sąrašo viršuje dešinėje, apibrėžti trys taškai. 2 – dešinėje, atsidariusiame meniu, apibrėžta paskutinė eilutė.'
      marked: [Nustatymai]
  - title: Atidarykite nustatymus
    kind: do
    only: [iphone]
    away: true
    text: Apačioje dešinėje paspauskite krumpliaratį – **Nustatymai** (1).
    image:
      src: media/shared/waprivacy/open-iphone.svg
      alt: 'Pokalbių sąrašas telefone. 1 – apatinės juostos dešinėje apibrėžtas krumpliaratis.'
      marked: [Nustatymai]
  - title: Atidarykite privatumą
    kind: do
    away: true
    text: Paspauskite **Privatumas** (1), tada pirmą eilutę – apie paskutinį prisijungimą (2).
    image:
      src: media/shared/waprivacy/privacy.svg
      alt: 'Du telefonai. 1 – kairėje, nustatymų sąraše, apibrėžta eilutė su spynos ženklu. 2 – dešinėje apibrėžta pirmoji privatumo eilutė.'
      marked: [Privatumas]
  - title: Pasirinkite „Mano kontaktai“
    kind: do
    away: true
    text: Pasirinkite **Mano kontaktai** (1). Grįžkite rodykle viršuje kairėje ir tą patį pasirinkite eilutėse apie nuotrauką ir prisistatymą (2).
    image:
      src: media/shared/waprivacy/choose.svg
      alt: 'Du telefonai. 1 – kairėje, pasirinkimų sąraše, apibrėžtas antrasis apskritimas. 2 – dešinėje, privatumo sąraše, apibrėžtos antra ir trečia eilutės.'
      marked: [Mano kontaktai]
    tip: Paslėpę, kada buvote prisijungę, nematysite, kada buvo prisijungę kiti, – taip veikia „WhatsApp“.
---
„Mano kontaktai“ – tai žmonės, kurių numeriai įrašyti jūsų telefone. Norite nuotrauką paslėpti nuo vieno iš jų? Pasirinkite „Mano kontaktai, išskyrus…“ ir pažymėkite tą žmogų. Kaip paslėpti žinutes užrakintame ekrane, rodo [191 pamoka](lesson:191-lock-screen-previews).
