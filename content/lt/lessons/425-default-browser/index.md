---
# Pamoka: padaryti „Chrome“ numatytąja naršykle „Windows“ kompiuteryje. Ne mokinio tekstas.
# Kodėl ši pamoka: nuorodos iš laiškų ir programų atsidaro kita naršykle (dažniausiai „Edge“), be žymių ir išsaugotų
#   slaptažodžių, ir žmonės mano, kad jie dingo. Užtenka vieno nustatymo „Windows“ parametruose. Šalia – 321 (failas
#   atsidaro ne ta programa), 96 (žymės), 153 (išsaugoti slaptažodžiai), 211 (kaip atidaryti parametrus).
# Faktai (skaityta 2026-12-28):
# - „Chrome“ pagalba „Make Chrome your default browser“ (https://support.google.com/chrome/answer/95417, kompiuteriui):
#   „Windows 11“ – Pradžia, Parametrai, Programėlės, Numatytosios programėlės; skiltyje „Set defaults for applications“
#   ieškoti „Chrome“, pasirinkti „Google Chrome“; viršuje, šalia „Make Google Chrome your default browser“ – „Set
#   default“.
# - „Microsoft“ pagalba lietuviškai (https://support.microsoft.com/lt-LT/Windows/apps/change-default-apps-in-windows,
#   atnaujinta 2026-10-04, tinka „Windows 11“ ir „10“): „Programėlės > Numatytosios programėlės“ (kitur – „Programos >
#   Numatytosios programos“), „Nustatyti numatytuosius programų parametrus“, šalia „Padaryti „Microsoft Edge“
#   numatytąja naršykle“ – mygtukas „Nustatyti numatytąją“.
# - Parametrų atidarymas („Windows“ ženklas, krumpliaratis „Parametrai“) – kaip 211 pamokoje.
# - „Windows“ parametrų tikrame ekrane niekas nematė, todėl pamoka žymima unverified.
# Paveikslėliai: nauji bežodžiai piešiniai media/shared/defaultbrowser/. Šalies faktų nėra.
id: 425-default-browser
status: published
unverified: "„Windows“ parametrų žodžiai paimti iš „Microsoft“ pagalbos; tikrame ekrane jų niekas nematė"
order: 694
group: internet
reviewed: 2026-12-28
title: Nuorodos atsidaro ne ta naršykle? Padarykite „Chrome“ numatytąja
summary: Paspaudus nuorodą laiške, atsidaro kita naršyklė – be jūsų žymių ir slaptažodžių? „Windows“ parametruose „Chrome“ padarysite numatytąja per minutę.
minutes: 3
recipe: how-to
level: confident
teaches: [default-browser]
skills: {default-browser: Pasirinkti numatytąją naršyklę}
platforms: [windows]
short:
  - Apačioje spustelėkite „Windows“ ženklą, tada **Parametrai**.
  - Kairėje pasirinkite **Programėlės**, tada **Numatytosios programėlės**.
  - Paieškoje įrašykite „Chrome“, spustelėkite „Google Chrome“, tada **Nustatyti numatytąją**.
  - Dabar nuorodos iš laiškų ir programų atsidarys „Chrome“ naršyklėje.
steps:
  - title: Kodėl taip nutinka
    kind: read
    text: |
      Laiške paspaudžiate nuorodą, o atsidaro kita naršyklė – be jūsų žymių ir išsaugotų slaptažodžių. Jie niekur nedingo: „Windows“ tiesiog atidaro nuorodas kita naršykle. Ką darote?
    compare:
      - text: Kaskart nukopijuoju nuorodą į „Chrome“
        why: Veiks, bet vargsite kiekvieną kartą.
        good: false
      - text: Padarau „Chrome“ numatytąja naršykle
        why: Tinka. Tai padaroma vieną kartą.
        good: true
  - title: Atidarykite numatytąsias programėles
    kind: do
    away: true
    text: Apačioje spustelėkite „Windows“ ženklą, tada krumpliaratį **Parametrai**. Kairėje spustelėkite **Programėlės** (1), dešinėje – **Numatytosios programėlės** (2).
    image:
      src: media/shared/defaultbrowser/settings.svg
      alt: 'Parametrų langas. 1 – kairiajame meniu apibrėžta eilutė su keturių kvadratėlių ženklu. 2 – dešinėje, sąraše, apibrėžta eilutė su varnele.'
      marked: [Programėlės, Numatytosios programėlės]
      unmarked: {Parametrai: earlier}
    tip: Eilutės vadinasi „Programos“ ir „Numatytosios programos“? Tai tas pats – spustelėkite jas.
  - title: Pasirinkite „Chrome“
    kind: do
    away: true
    text: Paieškos laukelyje įrašykite „Chrome“ ir spustelėkite **Google Chrome** (1). Viršuje, šalia pasiūlymo padaryti „Google Chrome“ numatytąja naršykle, spustelėkite **Nustatyti numatytąją** (2).
    image:
      src: media/shared/defaultbrowser/chrome.svg
      alt: 'Du langai. Kairėje paieškos laukelis su įrašytu žodžiu ir 1 – apibrėžta eilutė su apskrita piktograma. Dešinėje, viršuje, 2 – apibrėžtas mygtukas.'
      marked: [Google Chrome, Nustatyti numatytąją]
    tip: Paieška nieko nerado? Slinkite programėlių sąrašą žemyn iki eilutės „Google Chrome“.
  - title: Patikrinkite
    kind: read
    text: |
      Paspauskite nuorodą laiške – atsidarys „Chrome“. Kitos naršyklės ištrinti nereikia.
---
Failas atsidaro ne ta programa? Padės pamoka [„Failas atsidaro ne ta programa? Pasirinkite tinkamą“](lesson:321-open-with).

Svarbias svetaines išsaugokite „Chrome“ žymėse. Kaip tai padaryti, rodo pamoka [„Išsaugokite svetainę, kad greitai ją rastumėte“](lesson:96-bookmark).
