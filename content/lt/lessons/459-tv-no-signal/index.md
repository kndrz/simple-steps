---
# Pamoka: televizorius rodo, kad nėra signalo – patikrinti, ar įjungtas priedėlis, pulteliu pasirinkti tinkamą šaltinį
#   (HDMI lizdą), iš naujo įkišti HDMI laidą. Ne mokinio tekstas.
# Kodėl ši pamoka: kažkas paspaudė ne tą pultelio mygtuką ar išjungė priedėlį, ir televizorius „nebeveikia“. Žmonės skambina
#   tiekėjui ar kviečia meistrą. Šalia – 242 (kompiuterio vaizdas televizoriuje per HDMI), 73 (laidos internetu).
# Faktai (skaityta 2026-12-28):
# - „LG“ (https://www.lg.com/us/support/help-library/lg-tv-no-signal-CT10000030-20153218939810, 2026-07-17): „If the set-top
#   box is turned off, the 'No Signal' message appears on the TV screen“; „Press the External Input button on the TV remote
#   to change the external input mode“; išjungti televizorių ir išorinį įrenginį, ištraukti HDMI laidą televizoriaus gale ir
#   vėl įkišti.
# - „LG“ LT (https://www.lg.com/lt/parama/produktas-pagalba/CT20172005-20153415085649, 2025-10-22): žodis „priedėlis“;
#   „Išjunkite televizoriaus ir priedėlio maitinimą, atjunkite televizoriaus gale esantį HDMI kabelį ir vėl prijunkite.“
# - „Samsung“ UK (https://www.samsung.com/uk/support/tv-audio-video/my-tv-does-not-detect-a-device-connected-via-hdmi/,
#   2022-05-26): įrenginys turi būti įjungtas; jei jis HDMI 1 lizde, šaltinis irgi turi būti HDMI 1 („Connected Device“ ›
#   „Source list“); laidus ištraukti bent 10 sekundžių ir vėl įkišti – pirma į išorinį įrenginį, tada į televizorių;
#   pabandyti kitą lizdą ir laidą.
# - Šaltinio mygtukas pultelyje dažnai pažymėtas SOURCE arba INPUT, kaip 242 pamokoje. Lietuviško televizoriaus užrašo niekas
#   nematė, todėl pamoka sako „rašo, kad nėra signalo“.
# Paveikslėliai: nauji bežodžiai media/shared/tvsource/; šaltinių sąrašas – 242 pamokos media/shared/hdmi/hdmi-source.svg.
id: 459-tv-no-signal
status: published
unverified: "lietuviško televizoriaus užrašo apie signalą niekas nematė; pultelio mygtukai ir šaltinių sąrašas kiekviename televizoriuje kitokie"
order: 728
group: device
reviewed: 2026-12-28
title: Televizorius rodo, kad nėra signalo? Pulteliu pasirinkite tinkamą šaltinį
summary: Televizorius įsijungė, bet rodo tik užrašą, kad nėra signalo? Dažniausiai jis žiūri ne į tą lizdą arba priedėlis išjungtas. Tai sutvarkysite pulteliu.
minutes: 2
recipe: how-to
level: everyday
teaches: [tv-source]
skills: {tv-source: Pulteliu pasirinkti televizoriaus šaltinį}
short:
  - Patikrinkite, ar priedėlis įjungtas – ar dega jo lemputė.
  - Pultelyje paspauskite šaltinio mygtuką, dažnai su užrašu SOURCE arba INPUT.
  - Pasirinkite lizdą, prie kurio prijungtas priedėlis, pavyzdžiui, HDMI 1.
  - Vis tiek nėra vaizdo? Ištraukite HDMI laidą, palaukite 10 sekundžių ir įkiškite atgal.
steps:
  - title: Kas tai?
    kind: read
    text: |
      Televizorius įjungtas, bet ekrane tik užrašas, kad nėra signalo (1). Iš to lizdo, į kurį jis dabar žiūri, vaizdas neateina: priedėlis išjungtas arba pasirinktas ne tas lizdas.
    image:
      src: media/shared/tvsource/nosignal.svg
      alt: 'Televizorius tamsiu ekranu. 1 – viduryje apibrėžtas nedidelis langas su teksto eilute. Po televizoriumi – priedėlis.'
  - title: Ką darote?
    kind: read
    text: |
      Vakar televizorius veikė, o šiandien rodo, kad nėra signalo. Ką darote?
    compare:
      - text: Iškart skambinu televizijos tiekėjui
        why: Ne iš karto. Dažnai užtenka pultelio – pabandykite patys.
        good: false
      - text: Patikrinu priedėlį ir pulteliu pasirenku šaltinį
        why: Tinka. Dažniausiai to ir užtenka.
        good: true
  - title: Patikrinkite priedėlį
    kind: do
    away: none
    text: Pažiūrėkite į priedėlį ar kitą prie televizoriaus prijungtą įrenginį. Jo lemputė (1) turi degti. Nedega? Įjunkite jį.
    image:
      src: media/shared/tvsource/box.svg
      alt: 'Priedėlis – plokščia dėžutė po televizoriumi. 1 – priekyje apibrėžta žalia lemputė.'
    tip: Priedėlis – dėžutė, per kurią televizorius gauna kanalus. Jis dažnai turi savo pultelį.
  - title: Pasirinkite šaltinį
    kind: do
    away: none
    text: Pultelyje paspauskite šaltinio mygtuką (1) – dažnai su užrašu SOURCE arba INPUT. Sąraše pasirinkite lizdą, prie kurio prijungtas priedėlis (2), pavyzdžiui, HDMI 1.
    image:
      src: media/shared/hdmi/hdmi-source.svg
      alt: 'Televizoriaus pultelis ir televizorius. 1 – pultelio viršuje apibrėžtas mygtukas su rodykle į stačiakampį. 2 – televizoriaus ekrane, sąraše, apibrėžta antra eilutė su lizdo ženklu.'
    tip: Kuris lizdas? Jo pavadinimas parašytas galinėje televizoriaus pusėje, prie laido. Pultelyje tokio mygtuko nėra? Paspauskite mygtuką su nameliu ir ieškokite prijungtų įrenginių.
  - title: Iš naujo įkiškite laidą
    kind: do
    away: none
    text: Vis tiek nėra vaizdo? Ištraukite HDMI laidą iš televizoriaus (1) ir iš priedėlio (2). Palaukite 10 sekundžių ir įkiškite jį atgal iki galo.
    image:
      src: media/shared/tvsource/cable.svg
      alt: 'Televizoriaus galinė pusė ir priedėlis, sujungti laidu. 1 – apibrėžtas kištukas, ištrauktas iš televizoriaus. 2 – apibrėžtas kištukas, ištrauktas iš priedėlio. Šalia laikrodis.'
    tip: Nepadėjo? Paskambinkite televizijos tiekėjui.
---
Kaip per HDMI laidą parodyti kompiuterio vaizdą televizoriuje, rodo pamoka [„Parodykite kompiuterio vaizdą televizoriuje“](lesson:242-computer-on-tv).
