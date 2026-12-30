---
# Pokalbių pamoka: „WhatsApp“ kompiuteryje – susieti telefoną su kompiuterio naršykle ir rašyti klaviatūra. Ne mokinio tekstas.
# Kodėl ši pamoka: ilgą žinutę, darbo reikalą ar nuotrauką iš kompiuterio patogiau siųsti iš kompiuterio, o daug žmonių
# nežino, kad „WhatsApp“ veikia ir naršyklėje. Kartu – apsauga nuo susiejimo kodo apgaulės. 44 pamoka (QR kodas) – šalia.
# Faktai (skaityta 2026-12-27):
# - Kompiuteryje atidaryti web.whatsapp.com (arba „WhatsApp“ programą kompiuteriui) – rodomas QR kodas. „Android“ –
#   ⋮ › „Linked devices“ › „Link a device“; „iPhone“ – „Settings“ › „Linked Devices“ › „Link a Device“; telefonas gali
#   paprašyti biometrijos ar atrakinimo kodo; nukreipti kamerą į kodą („WhatsApp“ pagalba „How to link a device“,
#   paieškos santrauka; faq.whatsapp.com iš čia nepasiekiama).
# - „WhatsApp“ svetainė lietuviškai: „Susiekite „Android“ planšetę su savo telefonu per meniu „Nustatymai“ >
#   „Susieti įrenginiai“ (https://www.whatsapp.com/download, lt) – iš ten žodis „Susieti įrenginiai“.
# - „iPhone“ nustatymai nuo 2026 m. pamažu keliasi į profilio nuotrauką apačioje dešinėje
#   (https://www.macrumors.com/2026/03/18/whatsapp-gets-new-profile-tab/), todėl tekstas sako „nuotrauką arba krumpliaratį“, kaip 166 pamoka.
# - Susieti įrenginiai veikia ir be telefono; telefono nenaudojant ilgiau nei 14 dienų, jie atjungiami. Atsijungti:
#   telefone „Linked devices“ › įrenginys › „Log out“ („WhatsApp“ pagalba „About linked devices“, paieškos santrauka).
# - Apgaulė: sukčius atsiunčia savo kompiuterio QR kodą ar susiejimo kodą („pažiūrėk nuotrauką“), auka jį nuskaito
#   „WhatsApp“ susiejimu – sukčiaus kompiuteris gauna visus pokalbius (ESET, Gen „GhostPairing“ pranešimai, 2025 m. pab.).
# Paveikslėliai – piešiniai be žodžių (media/shared/waweb/): kompiuteris su kodu; „Android“ meniu ir susiejimo ekranas;
# „iPhone“ nustatymai ir susiejimo ekranas; telefono kamera prieš kompiuterio kodą; kompiuteris su pokalbiais.
id: 258-whatsapp-computer
status: published
order: 527
group: talk
reviewed: 2026-12-27
unverified: "Eiga paimta iš „WhatsApp“ pagalbos anglų kalba; „Susieti įrenginiai“ – iš „WhatsApp“ svetainės lietuviškai, o „Susieti įrenginį“ ir „Atsijungti“ tikrame telefone niekas nematė"
title: '„WhatsApp“ kompiuteryje: rašykite tikra klaviatūra'
summary: Ilgą žinutę patogiau rašyti kompiuteriu. Susiekite „WhatsApp“ su kompiuterio naršykle – užtruksite minutę.
minutes: 3
recipe: how-to
level: everyday
teaches: [whatsapp-computer]
uses: [scan-qr]
skills: {whatsapp-computer: Naudotis „WhatsApp“ kompiuteryje}
platforms: [android, iphone]
short:
  - Kompiuteryje paspauskite **Atidaryti web.whatsapp.com** – pamatysite kvadratinį kodą.
  - Telefone, „WhatsApp“ programėlėje, paspauskite **Susieti įrenginiai**, tada **Susieti įrenginį**. „Android“ telefone juos rasite po trimis taškais viršuje, „iPhone“ – nustatymuose.
  - Telefonu nuskaitykite kodą kompiuterio ekrane. Pokalbiai pasirodys kompiuteryje.
  - Nuskaitykite tik savo kompiuterio kodą, niekada ne tą, kurį kas nors atsiuntė.
open: {url: https://web.whatsapp.com, name: WhatsApp}
steps:
  - title: Atidarykite „WhatsApp“ kompiuteryje
    kind: do
    sensitive: true
    open: {url: https://web.whatsapp.com, name: WhatsApp}
    text: Kompiuteryje paspauskite **Atidaryti web.whatsapp.com**. Naujame skirtuke „WhatsApp“ parodys kodą (1).
    image:
      src: media/shared/waweb/code.svg
      alt: 'Nešiojamasis kompiuteris su „WhatsApp“ puslapiu. Kairėje – trys eilutės. 1 – dešinėje apibrėžtas kvadratinis kodas.'
    tip: Šią pamoką skaitote telefone? Kompiuterio naršyklėje įrašykite **web.whatsapp.com**. Kompiuteryje turite „WhatsApp“ programą? Galite atidaryti ją – kodą rodo ir ji.
  - title: Telefone susiekite įrenginį
    kind: do
    only: [android]
    away: true
    text: Telefone atidarykite „WhatsApp“. Viršuje dešinėje paspauskite tris taškus (1), tada **Susieti įrenginiai** (2). Paspauskite žalią mygtuką **Susieti įrenginį** (3).
    image:
      src: media/shared/waweb/link-android.svg
      alt: 'Du telefonai. 1 – pokalbių sąrašo viršuje dešinėje apibrėžti trys taškai. 2 – meniu apibrėžta ketvirta eilutė. Dešinėje – ekranas su kompiuterio ženklu, 3 – apibrėžtas žalias mygtukas.'
      marked: [Susieti įrenginiai, Susieti įrenginį]
  - title: Telefone susiekite įrenginį
    kind: do
    only: [iphone]
    away: true
    text: Telefone atidarykite „WhatsApp“. Apačioje dešinėje paspauskite savo nuotrauką arba krumpliaratį. Tada paspauskite **Susieti įrenginiai** (1) ir žalią mygtuką **Susieti įrenginį** (2).
    image:
      src: media/shared/waweb/link-iphone.svg
      alt: 'Du telefonai. Kairėje – nustatymai, 1 – apibrėžta eilutė su kompiuterio ženklu. Dešinėje – ekranas su kompiuterio ženklu, 2 – apibrėžtas žalias mygtukas.'
      marked: [Susieti įrenginiai, Susieti įrenginį]
  - title: Nuskaitykite kodą
    kind: do
    sensitive: true
    away: true
    text: Jei telefonas paprašys, atrakinkite jį. Nukreipkite kamerą į kodą kompiuterio ekrane (1) – netrukus ten pasirodys jūsų pokalbiai.
    image:
      src: media/shared/waweb/scan.svg
      alt: 'Telefonas, kurio kamera rodo kvadratinį kodą, šalia – nešiojamasis kompiuteris. 1 – kompiuterio ekrane apibrėžtas kvadratinis kodas.'
    warning: Kodo, kurį kas nors atsiuntė ar parodė, nenuskaitykite – tas žmogus gautų visus jūsų pokalbius.
    tip: Kamera kodo nenuskaito? Laikykite telefoną toliau, kad visas kodas tilptų ekrane.
  - title: Rašykite
    kind: do
    away: true
    text: Kompiuterio ekrano kairėje paspauskite pokalbį (1). Apačioje esančiame laukelyje (2) rašykite klaviatūra ir paspauskite Enter. Žinutė išeis taip pat, kaip iš telefono.
    image:
      src: media/shared/waweb/chat.svg
      alt: 'Nešiojamasis kompiuteris su „WhatsApp“ pokalbiais. 1 – kairėje apibrėžtas pirmas pokalbis. 2 – apačioje apibrėžtas laukelis žinutei.'
    tip: Kitą kartą kodo nebereikės – šis kompiuteris jus atsimins, kol neatsijungsite.
---
Rašėte svetimu kompiuteriu? Baigę atsijunkite: telefone atidarykite skiltį **Susieti įrenginiai**, paspauskite to kompiuterio pavadinimą, tada **Atsijungti**. Ten matysite visus susietus įrenginius – nepažįstamą atjunkite tuoj pat.
