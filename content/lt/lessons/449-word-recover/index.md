---
# Pamoka: „Word“ užsidarė ar kompiuteris išsijungė, o dokumentas neišsaugotas – atidaryti „Word“ vėl ir išsaugoti
#   jo automatiškai išsaugotą kopiją („Windows“). Ne mokinio tekstas.
# Kodėl ši pamoka: pusė valandos rašyto prašymo dingsta, nes „Word“ užstrigo ar išsijungė kompiuteris, ir žmogus rašo
#   viską iš naujo, nors „Word“ kopiją išsaugojo pats. Šalia – 120 (užstrigusi programa), 151 (nemokami „Google“
#   dokumentai išsaugo patys), 447 (klaidos ekranas).
# Faktai (skaityta 2026-12-28):
# - „Microsoft“ pagalba „Recover your Word files and documents“ (5851ef9c, atnaujinta 2026-09-25) ir jos lietuviškas
#   variantas „Atkurkite „Word“ failus ir dokumentus“ (atnaujinta 2026-10-11): po netikėto užsidarymo „Document
#   Recovery“ (lietuviškai „Dokumento atkūrimo sritis“) atsidaro pats, kai programa atidaroma vėl; sąraše po failo
#   pavadinimu matyti data ir laikas, kad būtų galima pasirinkti naujausią. „Microsoft 365“ prenumeratoriams
#   saugiausia laikyti failus „OneDrive“ ir naudoti automatinį įrašymą.
# - Kelias „Failas“ › „Informacija“ › „Tvarkyti dokumentą“ › „Atkurti neįrašytus dokumentus“ – iš angliškų
#   „Microsoft“ aprašų (File › Info › Manage Document › Recover Unsaved Documents); lietuviškų žodžių pagalboje nėra.
# Paveikslėliai: nauji piešiniai media/shared/wordrec/ (klaviatūroje – tik apibrėžti klavišai, be raidžių).
id: 449-word-recover
status: published
unverified: "„Word“ žodžių „Įrašyti“, „Neįrašyti“, „Failas“, „Informacija“, „Tvarkyti dokumentą“ ir „Atkurti neįrašytus dokumentus“ lietuviškai tikrame ekrane niekas nematė"
order: 718
group: device
reviewed: 2026-12-28
title: „Word“ užsidarė, o dokumento neišsaugojote? Atidarykite „Word“ vėl
summary: „Word“ staiga užsidarė ar kompiuteris išsijungė, o dokumentas neišsaugotas? „Word“ kas kelias minutes pats išsaugo kopiją. Atidarykite jį vėl ir kopiją išsaugokite.
minutes: 2
recipe: how-to
level: everyday
teaches: [word-recover]
skills: {word-recover: Atgauti neišsaugotą „Word“ dokumentą}
platforms: [windows]
short:
  - „Word“ staiga užsidarė? Atidarykite jį vėl – jis kas kelias minutes pats išsaugo kopiją.
  - Kairėje pasirodys išsaugotų kopijų sąrašas. Spustelėkite naujausią.
  - Laikydami nuspaustą Ctrl, paspauskite S ir išsaugokite dokumentą.
  - Kad tai nepasikartotų, išsaugokite dokumentą vos pradėję rašyti.
steps:
  - title: Ką darote?
    kind: read
    text: |
      Rašėte prašymą, ir „Word“ staiga užsidarė. Dokumento dar nebuvote išsaugoję. Ką darote?
    compare:
      - text: Rašau viską iš naujo
        why: Dar ne. „Word“ kas kelias minutes pats išsaugo kopiją – pirmiausia jos paieškokite.
        good: false
      - text: Atidarau „Word“ vėl
        why: Tinka. Jis pats parodys išsaugotas kopijas.
        good: true
  - title: Atidarykite „Word“ vėl
    kind: do
    away: true
    text: Atidarykite „Word“. Kairėje pasirodys išsaugotų kopijų sąrašas (1). Spustelėkite naujausią – laikas parašytas po pavadinimu (2).
    image:
      src: media/shared/wordrec/pane.svg
      alt: '„Word“ langas. 1 – kairėje apibrėžtas siauras sąrašas su dviem failais. 2 – apibrėžtas viršutinio failo laikas.'
  - title: Išsaugokite dokumentą
    kind: do
    away: true
    text: Laikydami nuspaustą **Ctrl** (1), paspauskite **S** (2). Pasirinkite vietą, parašykite pavadinimą ir spustelėkite **Įrašyti**.
    image:
      src: media/shared/wordrec/keys-ctrl-s.svg
      alt: 'Klaviatūra. 1 – apatinės eilės kairėje apibrėžtas klavišas Ctrl. 2 – raidžių eilėje apibrėžta raidė S.'
      marked: [Ctrl, S]
      unmarked: {Įrašyti: later}
    tip: Kad tai nepasikartotų, išsaugokite dokumentą vos pradėję rašyti. Paskui kartais išsaugokite jį vėl tais pačiais klavišais.
  - title: Spustelėjote „Neįrašyti“?
    kind: do
    away: true
    text: Uždarėte dokumentą patys ir spustelėjote **Neįrašyti**? Kopija gali būti išlikusi. Spustelėkite **Failas**, **Informacija**, **Tvarkyti dokumentą** (1), tada **Atkurti neįrašytus dokumentus** (2).
    image:
      src: media/shared/wordrec/unsaved.svg
      alt: '„Word“ langas su mėlynu stulpeliu kairėje. 1 – dešinėje apibrėžtas trečias didelis kvadratinis mygtukas. 2 – šalia jo atsidariusiame meniu apibrėžta eilutė.'
      marked: [Tvarkyti dokumentą, Atkurti neįrašytus dokumentus]
      unmarked: {Neįrašyti: earlier, Failas: earlier, Informacija: earlier}
---
„Word“ užstrigo ir nebereaguoja? Kaip jį uždaryti, rodo pamoka [„Programa užstrigo? Uždarykite ją“](lesson:120-frozen-program).

„Word“ neturite? Nemokami „Google“ dokumentai tekstą išsaugo patys – padės pamoka [„Parašykite laišką kompiuteriu ir išsaugokite“](lesson:151-write-letter).
