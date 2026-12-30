---
# Pamoka: išsiųstos žinutės taisymas „WhatsApp“ programėlėje. Ne mokinio tekstas.
# Kodėl ši pamoka: išsiuntėte ne tą laiką, ne tą sumą ar „rytoj“ vietoj „poryt“. Trinti ir rašyti iš naujo nebūtina:
#   15 minučių žinutę galima pataisyti. Šalia – 161 (ištrinti žinutę), 263 (persiųsti žinutę).
# Faktai (skaityta 2026-12-27):
# - „WhatsApp“ tinklaraštis (https://blog.whatsapp.com/now-you-can-edit-your-whatsapp-messages): „long-press on a sent
#   message and choose ‘Edit’ from the menu“, iki penkiolikos minučių po išsiuntimo; prie pataisytos žinutės rodomas
#   užrašas „edited“, taisymų istorija nerodoma.
# - „Android“: palaikius žinutę, viršuje dešinėje – trys taškai, meniu – „Edit“, patvirtinama varnele (Tom's Guide,
#   2023-06-06). „iPhone“: palaikius žinutę, iššokusiame meniu – „Edit“, tada varnelė (MacRumors, 2023-05-23).
# - „Messenger“ žinutę taip pat leidžia taisyti 15 minučių (mezha.ua, 2023-12-12).
# - Lietuviškų „WhatsApp“ žodžių („Redaguoti“, užrašas „Redaguota“) tikrame telefone nematėme – žr. unverified.
# Paveikslėliai – piešiniai be žodžių (media/shared/editmsg/).
id: 286-edit-message
status: published
unverified: "„WhatsApp“ žodžiai „Redaguoti“ ir „Redaguota“ lietuviškai tikrame telefone nematyti; eiga paimta iš „WhatsApp“ tinklaraščio ir straipsnių anglų kalba"
order: 555
group: talk
reviewed: 2026-12-27
title: Suklydote žinutėje? Pataisykite ją per 15 minučių
summary: Parašėte ne tą laiką ar sumą? „WhatsApp“ išsiųstą žinutę leidžia pataisyti per 15 minučių – trinti ir rašyti iš naujo nereikia.
minutes: 2
recipe: how-to
level: everyday
teaches: [edit-message]
skills: {edit-message: Pataisyti išsiųstą žinutę}
platforms: [android, iphone]
short:
  - „WhatsApp“ pokalbyje palaikykite pirštą ant savo žinutės.
  - „Android“ telefone viršuje paspauskite tris taškus, tada **Redaguoti**. „iPhone“ telefone iš karto paspauskite **Redaguoti**.
  - Pataisykite tekstą ir paspauskite varnelę.
  - Taisyti galima 15 minučių nuo išsiuntimo. Prie žinutės atsiras užrašas „Redaguota“.
steps:
  - title: Palaikykite pirštą ant žinutės
    kind: do
    only: [android]
    away: true
    text: Atidarykite „WhatsApp“ pokalbį ir palaikykite pirštą ant savo žinutės (1). Viršuje dešinėje paspauskite tris taškus (2), tada **Redaguoti** (3).
    image:
      src: media/shared/editmsg/hold-android.svg
      alt: 'Du telefonai. 1 – kairėje apibrėžta pažymėta jūsų žinutė, 2 – viršutinės juostos dešinėje apibrėžti trys taškai. 3 – dešinėje, atsidariusiame meniu, apibrėžta trečia eilutė.'
      marked: [Redaguoti]
    tip: Meniu nėra eilutės **Redaguoti**? Vadinasi, nuo išsiuntimo praėjo daugiau nei 15 minučių.
  - title: Palaikykite pirštą ant žinutės
    kind: do
    only: [iphone]
    away: true
    text: Atidarykite „WhatsApp“ pokalbį ir palaikykite pirštą ant savo žinutės (1). Atsidariusiame meniu paspauskite **Redaguoti** (2).
    image:
      src: media/shared/editmsg/hold-iphone.svg
      alt: 'Du telefonai. 1 – kairėje apibrėžta jūsų žinutė. 2 – dešinėje, po iškelta žinute atsidariusiame meniu, apibrėžta penkta eilutė su pieštuku.'
      marked: [Redaguoti]
    tip: Meniu nėra eilutės **Redaguoti**? Vadinasi, nuo išsiuntimo praėjo daugiau nei 15 minučių.
  - title: Pataisykite ir patvirtinkite
    kind: do
    away: true
    text: Apačioje esančiame laukelyje pataisykite tekstą (1) ir paspauskite varnelę (2). Šalia laiko atsiras užrašas „Redaguota“ (3).
    image:
      src: media/shared/editmsg/fix.svg
      alt: 'Du telefonai. 1 – kairėje apačioje apibrėžtas laukelis su tekstu, 2 – apvalus mygtukas su varnele. 3 – dešinėje, pataisytos žinutės apačioje, šalia laiko apibrėžtas mažas užrašas.'
    tip: Gavėjas matys tik naują tekstą. Jei senąjį jis jau perskaitė, apie pataisymą parašykite ir atskirai.
  - title: Praėjo daugiau nei 15 minučių?
    kind: read
    text: Taisyti nebegalima. Parašykite naują žinutę ir aiškiai pasakykite, kas pasikeitė.
    compare:
      - text: „18 valandą.“
        why: Neaišku, kas tai – naujas laikas ar kas nors kita.
        good: false
      - text: '„Pataisau: susitinkame ne 17, o 18 valandą.“'
        why: Tinka. Iš karto aišku, kas pasikeitė.
        good: true
    tip: „Messenger“ žinutę taip pat leidžia pataisyti per 15 minučių.
---
Taisyti galima tik savo žinutes. Suklydote dėl sumos, adreso ar laiko? Pataisę dar trumpai parašykite, kas pasikeitė: žmogus galėjo jau perskaityti pirmąjį tekstą. Žinutę galima ir ištrinti. Kaip tai padaryti, rodo [161 pamoka](lesson:161-delete-message).
