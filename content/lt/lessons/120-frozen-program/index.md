---
# Kompiuterio pamoka: užstrigusią programą uždaryti, neišjungiant kompiuterio. Ne mokinio tekstas.
# Kodėl ši pamoka: 56 pamokos (telefono perkrovimas) dvynė kompiuteriui; langas nebereaguoja ir neužsidaro –
# dažna baimė, o išjungus kompiuterį mygtuku dingsta ir kitų programų neišsaugotas darbas.
# Faktai (skaityta 2026-12-26, vidutinis tikrumas):
# - „Windows“: Ctrl + Shift + Esc atidaro užduočių tvarkytuvą; dešiniuoju pelės klavišu ant programos › „End task“ (tinka ir Windows 10, ir 11) (Microsoft „Keyboard shortcuts
#   in Windows“, support.microsoft.com/help/12445).
# - „Mac“: Option + Command + Esc atidaro „Force Quit“ langą; programa › Force Quit (Apple HT201236 ir „If an app
#   freezes or quits unexpectedly on Mac“).
# - „Chromebook“: paieškos klavišas + Esc atidaro užduočių tvarkyklę; programa › „End process“ (Google answer/183101).
# - Užstrigusios programos neišsaugotas darbas dingsta; kitos programos lieka.
# - „Windows“ ir „Chromebook“ mygtukų lietuviškų žodžių niekas nematė – jie aprašomi.
# Paveikslėliai – piešiniai be žodžių, bendri visoms kalboms (media/shared/frozen/).
id: 120-frozen-program
status: published
order: 360
group: device
reviewed: 2026-12-26
unverified: "„Windows“ ir „Chromebook“ užduočių tvarkytuvo mygtukai aprašyti iš angliškos pagalbos; lietuviškų žodžių tikrame ekrane niekas nematė"
title: Programa užstrigo? Uždarykite ją
summary: Langas nebereaguoja ir neužsidaro? Uždarykite tik tą programą – kompiuterio išjungti nereikia.
minutes: 3
recipe: how-to
level: everyday
teaches: [force-quit]
skills: {force-quit: Uždaryti užstrigusią programą}
platforms: [windows, mac, chromebook]
short:
  - Pirma palaukite minutę – kartais programa tik užsigalvoja.
  - „Windows“ kompiuteryje, laikydami nuspaustus Ctrl ir Shift, paspauskite Esc.
  - „Mac“ kompiuteryje, laikydami nuspaustus Option ir Command, paspauskite Esc.
  - „Chromebook“ kompiuteryje, laikydami nuspaustą paieškos klavišą, paspauskite Esc.
  - Pasirinkite užstrigusią programą ir ją uždarykite. Kitos programos liks atidarytos.
steps:
  - title: Langas nebereaguoja
    kind: read
    text: |
      Rašote laišką, ir staiga programa sustingo – nei rašo, nei užsidaro.
    compare:
      - text: Išjungti kompiuterį mygtuku
        why: Dings ir kitų atidarytų programų neišsaugotas darbas.
        good: false
      - text: Spaudinėti visur iš eilės
        why: Užstrigusi programa tų paspaudimų nemato.
        good: false
      - text: Uždaryti tik tą programą
        why: Tinka. Kitos programos lieka, kaip buvo.
        good: true
  - title: Atidarykite programų sąrašą
    kind: do
    only: [windows]
    away: true
    text: Laikydami nuspaustus Ctrl ir Shift, paspauskite Esc (1) – atsidarys užduočių tvarkytuvas. Kai programa užstrigs, dešiniuoju pelės mygtuku paspausite ją sąraše (2) ir pasirinksite užduoties baigimą (3). Dabar nieko nebaikite – tik uždarykite užduočių tvarkytuvą.
    image:
      src: media/shared/frozen/frozen-windows.svg
      alt: 'Klaviatūra ir programų sąrašas. 1 – apibrėžti trys klavišai: viršuje kairėje, apačioje kairėje ir virš jo. 2 – sąraše apibrėžta pažymėta eilutė. 3 – šalia esančiame meniu apibrėžta trečioji eilutė.'
    tip: Užstrigusi programa laiško neišsaugojo? Jos neišsaugotas darbas dings, kitų programų – ne.
  - title: Atidarykite programų sąrašą
    kind: do
    only: [mac]
    away: true
    text: Laikydami nuspaustus Option ir Command, paspauskite Esc (1). Kai programa užstrigs, ją pasirinksite sąraše (2) ir paspausite **Force Quit** (3). Dabar nieko nebaikite – tik uždarykite šį sąrašą.
    image:
      src: media/shared/frozen/frozen-mac.svg
      alt: 'Klaviatūra ir programų sąrašo langas. 1 – apibrėžti trys klavišai: viršuje kairėje ir du apačioje kairėje. 2 – sąraše apibrėžta pažymėta eilutė. 3 – apačioje dešinėje apibrėžtas mygtukas.'
      marked: [Force Quit]
    tip: Užstrigusi programa sąraše dažnai pažymėta užrašu, kad neatsako.
  - title: Atidarykite programų sąrašą
    kind: do
    only: [chromebook]
    away: true
    text: Laikydami nuspaustą paieškos klavišą, paspauskite Esc (1) – atsidarys užduočių tvarkyklė. Kai programa užstrigs, ją pasirinksite sąraše (2) ir paspausite proceso baigimo mygtuką (3). Dabar nieko nebaikite – tik uždarykite užduočių tvarkyklę.
    image:
      src: media/shared/frozen/frozen-chromebook.svg
      alt: 'Klaviatūra ir programų sąrašo langas. 1 – apibrėžti du klavišai: viršuje kairėje ir paieškos klavišas kairėje. 2 – sąraše apibrėžta pažymėta eilutė. 3 – apačioje dešinėje apibrėžtas mygtukas.'
    tip: Paieškos klavišas – ten, kur kitose klaviatūrose didžiųjų raidžių klavišas.
---
Programa stringa vis dažniau? Išsaugokite darbą ir paleiskite kompiuterį iš naujo. Telefonas užstrigo? Ką daryti, rodo 56 pamoka.
