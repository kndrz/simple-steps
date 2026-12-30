---
# Kompiuterio pamoka: kiek liko nešiojamojo kompiuterio akumuliatoriaus, procentais („Windows“, „Mac“, „Chromebook“).
#   439 pamokos (telefonas) dvynė. Ne mokinio tekstas.
# Kodėl ši pamoka: mažas akumuliatoriaus ženklas užduočių juostoje rodo tik apytiksliai; žmonės išeina su kompiuteriu
#   ir jis išsijungia pačiu netinkamiausiu metu. Kaimynės: 439 (telefonas), 198 (pataupyti kompiuterio akumuliatorių).
# Faktai (skaityta 2026-12-28):
# - „Windows“: užvedus pelę ant akumuliatoriaus ženklo užduočių juostoje, rodoma liekana procentais; spustelėjus
#   ženklą, atsidaro sparčiųjų parametrų skydelis, jo apačioje kairėje – akumuliatoriaus ženklas ir procentai. Bendros
#   žinios, ne cituojama pagalba; skydelio vardo pamoka nemini.
# - „Mac“ („macOS“ vadovas mchlp1115): „System Settings“ › „Menu Bar“ (gali tekti paslinkti žemyn) › pasirinkti
#   „Battery“, spustelėti „Battery Options“, įjungti „Show Percentage“. Senesnėse „macOS“ tie patys nustatymai –
#   skiltyje „Control Center“ (osxdaily, „macOS Tahoe“). „Done“ – lango mygtukas. „macOS“ lietuviškai neišversta.
# - „Chromebook“: spustelėjus laiką dešinėje apačioje, atsidaro sparčiųjų nustatymų skydelis su akumuliatoriaus
#   procentais. „Chromebook“ pagalba 14428622 aprašo akumuliatoriaus ženklą apačioje dešinėje; skydelio išdėstymas
#   nepatvirtintas.
# - 20 procentų – įprasta riba: „Windows“ akumuliatoriaus tausojimas iš anksto įsijungia ties 20 %. Tai patarimas.
# Paveikslėliai – piešiniai be žodžių (media/shared/laptoppct/); skaičiai 76 % ir 15 % – vienodi visomis kalbomis.
#   Įjungiamas jungiklis nupieštas išjungtas. Įkroviklio prijungimas – darbas rankomis, piešinys be ekrano.
id: 475-battery-percent-computer
status: published
unverified: "„Windows“ ir „Chromebook“ skydeliai nupiešti iš atminties, ne pagal pagalbos paveikslėlius"
order: 744
group: device
reviewed: 2026-12-28
title: Kiek liko kompiuterio akumuliatoriaus? Pažiūrėkite procentus
summary: Akumuliatoriaus ženklas mažas – iš jo sunku pasakyti, ar užteks iki vakaro. Kompiuteris parodys tikslų skaičių procentais.
minutes: 2
recipe: how-to
level: everyday
teaches: [battery-percent-computer]
uses: [mouse-touchpad]
skills: {battery-percent-computer: Pažiūrėti kompiuterio akumuliatoriaus įkrovą procentais}
platforms: [windows, mac, chromebook]
short:
  - „Windows“ kompiuteryje užveskite pelės žymeklį ant akumuliatoriaus ženklo dešinėje apačioje. Pasirodys skaičius procentais.
  - „Mac“ kompiuteryje atidarykite nustatymus „System Settings“ › „Menu Bar“ › „Battery“ › „Battery Options“ ir įjunkite jungiklį „Show Percentage“.
  - „Chromebook“ kompiuteryje spustelėkite laikrodį dešinėje apačioje. Skydelyje matysite procentus.
  - Liko mažiau nei 20 procentų? Prijunkite įkroviklį.
steps:
  - title: Užteks ar ne?
    kind: read
    text: Išeinate su kompiuteriu, o akumuliatoriaus ženklas mažas ir neaiškus. Ar užteks dviem valandoms?
    compare:
      - text: Spėti iš ženklo
        why: Ženklas rodo tik apytiksliai. Kompiuteris gali išsijungti pačiu netinkamiausiu metu.
        good: false
      - text: Pažiūrėti skaičių procentais
        why: Tinka. Iškart matysite, kiek liko.
        good: true
  - title: Užveskite pelės žymeklį ant akumuliatoriaus
    kind: do
    away: none
    only: [windows]
    text: Dešinėje ekrano apačioje, šalia laikrodžio, raskite akumuliatoriaus ženklą (1). Užveskite ant jo pelės žymeklį ir palaukite – pasirodys skaičius, pavyzdžiui, 76 %.
    image:
      src: media/shared/laptoppct/windows.svg
      alt: 'Nešiojamasis kompiuteris. 1 – užduočių juostos dešinėje apibrėžtas akumuliatoriaus ženklas, virš jo – langelis su skaičiumi 76 %.'
  - title: Arba spustelėkite ženklą
    kind: do
    away: none
    only: [windows]
    text: Spustelėkite akumuliatoriaus ženklą (1). Atsidarys skydelis – skaičius bus jo apačioje (2). Skydelį uždarysite spustelėję bet kur kitur.
    image:
      src: media/shared/laptoppct/windows-panel.svg
      alt: 'Nešiojamasis kompiuteris su skydeliu dešinėje. 1 – užduočių juostoje apibrėžtas akumuliatoriaus ženklas. 2 – skydelio apačioje apibrėžtas akumuliatoriaus ženklas ir skaičius 76 %.'
  - title: Atidarykite meniu juostos nustatymus
    kind: do
    away: true
    only: [mac]
    text: Atidarykite nustatymus („System Settings“). Kairėje spustelėkite **Menu Bar** (1). Dešinėje pasirinkite **Battery** (2) ir spustelėkite **Battery Options** (3).
    image:
      src: media/shared/laptoppct/mac-open.svg
      alt: 'Nustatymų langas. 1 – kairėje apibrėžta pažymėta mėlyna eilutė. 2 – dešinėje apibrėžta ketvirta eilutė su akumuliatoriaus ženklu. 3 – apibrėžtas mygtukas po sąrašu.'
      marked: [Menu Bar, Battery, Battery Options]
    tip: Kairėje nematote eilutės „Menu Bar“? Paslinkite sąrašą žemyn. Senesniame „Mac“ kompiuteryje ieškokite skiltyje „Control Center“.
  - title: Įjunkite procentus
    kind: do
    away: true
    only: [mac]
    text: Įjunkite jungiklį **Show Percentage** (1) ir spustelėkite **Done** (2). Skaičius atsiras ekrano viršuje, šalia akumuliatoriaus ženklo.
    image:
      src: media/shared/laptoppct/mac-switch.svg
      alt: 'Akumuliatoriaus parinkčių langas. 1 – apibrėžta pirma eilutė su išjungtu jungikliu. 2 – apačioje dešinėje apibrėžtas mėlynas mygtukas.'
      marked: [Show Percentage, Done]
  - title: Spustelėkite laikrodį
    kind: do
    away: none
    only: [chromebook]
    text: Dešinėje ekrano apačioje spustelėkite laikrodį (1). Atsidarys skydelis – jame matysite akumuliatoriaus ženklą ir procentus (2).
    image:
      src: media/shared/laptoppct/chromebook.svg
      alt: '„Chromebook“ su skydeliu dešinėje. 1 – apačioje dešinėje apibrėžtas laikrodis su ženklais. 2 – skydelio apačioje apibrėžtas akumuliatoriaus ženklas ir skaičius 76 %.'
  - title: Mažai liko? Prijunkite įkroviklį
    kind: do
    away: none
    text: Liko mažiau nei 20 procentų? Prijunkite įkroviklį (1) – dirbti galite toliau, kompiuteris tuo metu krausis.
    image:
      src: media/shared/laptoppct/plug.svg
      alt: 'Nešiojamasis kompiuteris, ekrane – beveik tuščias raudonas akumuliatorius ir skaičius 15 %. 1 – apibrėžta vieta šone, kur įkištas įkroviklio laidas.'
---
Telefono akumuliatorių irgi galite [matyti procentais](lesson:439-battery-percent). Akumuliatorius senka per greitai? [Pataupykite jį](lesson:198-laptop-battery-saver).
