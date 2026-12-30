---
# Kompiuterio pamoka: pašalinti nereikalingą programą. Ne mokinio tekstas. 33 pamoka (vieta telefone) ir
# 105 pamoka (ištrintas failas) – kaimynės.
# Kodėl ši pamoka: bandomosios ir nebenaudojamos programos užima vietą, o ištrynus jų piktogramą programa lieka.
# Faktai (visi puslapiai skaityti 2026-12-26):
# - „Windows“ (https://support.microsoft.com/lt-lt/windows/uninstall-or-remove-apps-and-programs-in-windows-4b55f974-2cc6-2d2b-d092-5905080eaf98,
#   „Windows 10“ ir „Windows 11“, be datos): „Pradžia“ › „Parametrai“ › „Programėlės“ › „Įdiegtos programėlės“; prie
#   programos „Daugiau“ › „Pašalinti“. Kitas kelias: „Pradžia“ › „Visos programos“, dešiniuoju pelės mygtuku programa ›
#   „Pašalinti“. Dalies programų iš parametrų pašalinti negalima, kai kurios yra „Windows“ dalis. „Daugiau“ ekrane –
#   trys taškai. Antro „Pašalinti“ (patvirtinimo) ir pačios programos lango šis kelias nemini, todėl unverified.
# - „Mac“ (https://support.apple.com/en-us/102610, 2026-06-08; lietuviškai https://support.apple.com/lt-lt/102610,
#   2023-11-29): programą pirma uždaryti; „Finder“ šoninėje juostoje „Applications“; pasirinkti programą, tada
#   „File“ › „Move to Trash“; gali prašyti „Mac“ administratoriaus vardo ir slaptažodžio (dažniausiai tie patys kaip
#   prisijungiant); vieta atsilaisvina ištuštinus šiukšlinę; „Mail“, „Music“ ir kitų „macOS“ programų ištrinti
#   negalima; ištrynus programą, prenumerata neatšaukiama. Programa su savo „Uninstaller“ – geriausia šalinti juo.
#   Uždaryti – „Command-Q“ (https://support.apple.com/en-us/102650).
#   Šiukšlinė: doke šiukšlinė › „Empty“ lango viršuje dešinėje › „Empty Trash“; ištuštinus nieko nebegrąžinsi
#   (https://support.apple.com/guide/mac-help/delete-files-and-folders-on-mac-mchlp1093/mac).
# - „Chromebook“ (https://support.google.com/chromebook/answer/2589434?hl=lt): ekrano kampe paleidimo priemonė, dešiniuoju
#   klavišu programa, „Pašalinti“ arba „Pašalinti iš „Chrome““, tada „Pašalinti“. Apskritimo ženklas – kaip 53 pamokoje.
# - Piktograma nėra programa: „Mac“ doke „Only the alias is removed; the actual item remains on your Mac“
#   (https://support.apple.com/guide/mac-help/open-apps-from-the-dock-mh35859/mac). „Windows“ nuorodai darbalaukyje
#   atidaromo „Microsoft“ puslapio nerasta – tai bendrai žinomas elgesys.
# - Prenumerata: be „Apple“, tą patį sako ir „Google Play“ (https://support.google.com/googleplay/answer/7018481).
# macOS neturi lietuviškos sąsajos, todėl jos žodžiai – angliški, skliaustuose (docs/style/lt.md).
# Paveikslėliai – piešiniai be žodžių, bendri visoms kalboms (media/shared/programs/): kelias iki programų sąrašo ir
# šalinimas kiekviename kompiuteryje, „Mac“ šiukšlinės ištuštinimas, 1 klausimui – piktograma su rodykle ir šiukšlinė.
id: 176-remove-program
status: published
order: 416
group: device
reviewed: 2026-12-26
unverified: "„Windows“ ir „Chromebook“ mygtukų žodžiai – iš „Microsoft“ ir „Google“ pagalbos lietuviškai, tikrame ekrane jų niekas nematė; antro „Windows“ mygtuko „Pašalinti“ pagalba nemini"
title: Pašalinkite nereikalingą programą iš kompiuterio
summary: Kompiuteryje pilna programų, kurių neatidarote? Ištrinti piktogramos neužtenka. Parodysime, kaip pašalinti pačią programą.
minutes: 4
recipe: how-to
level: everyday
teaches: [remove-program]
skills: {remove-program: Pašalinti programą iš kompiuterio}
platforms: [windows, mac, chromebook]
short:
  - Ištrynus piktogramą, programa lieka. Ją reikia pašalinti.
  - „Windows“ kompiuteryje atidarykite nustatymus **Parametrai**, tada **Programėlės** ir **Įdiegtos programėlės**. Prie programos spustelėkite tris taškus ir **Pašalinti**.
  - „Mac“ kompiuteryje programų aplanke (**Applications**) pasirinkite programą ir perkelkite ją į šiukšlinę (**Move to Trash**).
  - „Chromebook“ kompiuteryje programų sąraše spustelėkite programą dešiniuoju pelės mygtuku ir pasirinkite **Pašalinti**.
  - Nepažįstamas programas palikite.
steps:
  - title: Piktograma – dar ne programa
    kind: read
    text: Nereikalingos programos užima vietą kompiuteryje. Pašalinti jas galite patys. Už programą mokate kas mėnesį? Prenumeratą atšaukite atskirai.
    compare:
      - text: Ištrinti piktogramą
        why: Dings tik paveikslėlis, kuriuo programą atidarote. Pati programa liks.
        good: false
      - text: Įsidiegti „valymo“ programą
        why: Nereikia. Ji pati užims vietos.
        good: false
      - text: Pašalinti programą
        why: Tinka. Kompiuteris tai moka pats, nieko diegti nereikia.
        good: true
  - title: Atidarykite nustatymus
    kind: do
    only: [windows]
    away: true
    text: Ekrano apačioje spustelėkite „Windows“ ženklą (1). Atsidariusiame lange spustelėkite krumpliaratį **Parametrai** (2).
    image:
      src: media/shared/programs/settings-windows.svg
      alt: 'Kompiuterio ekranas. 1 – apačioje apibrėžtas ženklas iš keturių mėlynų kvadratėlių. 2 – atsidariusiame lange apibrėžtas krumpliaratis.'
      marked: [Parametrai]
    tip: Krumpliaračio nematote? Tame pačiame lange įrašykite „Parametrai“ ir paspauskite Enter.
  - title: Atidarykite programų sąrašą
    kind: do
    only: [windows]
    away: true
    text: Lango kairėje spustelėkite **Programėlės** (1), tada dešinėje – **Įdiegtos programėlės** (2). Atsidarys visų programų sąrašas.
    image:
      src: media/shared/programs/list-windows.svg
      alt: 'Nustatymų langas. 1 – kairėje apibrėžta eilutė su keturiais kvadratėliais. 2 – dešinėje apibrėžta viršutinė eilutė su sąrašo ženklu.'
      marked: [Programėlės, Įdiegtos programėlės]
    tip: Eilutės „Įdiegtos programėlės“ nėra? Spustelėkite „Windows“ ženklą ir sąraše raskite programą. Spustelėkite ją dešiniuoju pelės mygtuku ir pasirinkite **Pašalinti**. Atsidarė sąrašas? Spustelėkite programą, tada **Pašalinti** ir dar kartą **Pašalinti**.
  - title: Pašalinkite programą
    kind: do
    only: [windows]
    sensitive: true
    away: true
    text: Raskite programą, kurios nereikia, o nepažįstamas palikite. Jos eilutėje spustelėkite tris taškus (1), **Pašalinti** (2) ir dar kartą **Pašalinti** (3). Kompiuteris klausia, ar leisti atlikti pakeitimus? Spustelėkite **Taip**. Jei atsidarys programos langas, vykdykite jo nurodymus.
    image:
      src: media/shared/programs/remove-windows.svg
      alt: 'Programų sąrašas. 1 – vienos eilutės gale apibrėžti trys taškai. 2 – atsidariusiame meniu apibrėžta eilutė. 3 – mažame lange apibrėžtas mėlynas mygtukas.'
      marked: [Pašalinti]
      unmarked: {Taip: later}
    tip: Prašoma slaptažodžio ar PIN kodo? Įrašykite tą, kuriuo prisijungiate prie kompiuterio. Pašalinti neleidžiama? Tai gali būti pačios „Windows“ programa, palikite ją.
  - title: Atidarykite programų aplanką
    kind: do
    only: [mac]
    away: true
    text: Programa, kurios nereikia, atidaryta? Pirma ją uždarykite. Apatinėje juostoje spustelėkite dviejų spalvų veidą (1). Atsidariusio lango kairėje spustelėkite programų aplanką (**Applications**) (2).
    image:
      src: media/shared/programs/list-mac.svg
      alt: 'Kompiuterio ekranas. 1 – apatinės juostos kairėje apibrėžtas dviejų spalvų veidas. 2 – atsidariusio lango kairėje apibrėžta eilutė su keturiais kvadratėliais.'
      marked: [Applications]
    tip: Kad programa tikrai užsidarytų, spustelėkite jos langą. Laikydami nuspaustą Cmd, paspauskite Q.
  - title: Perkelkite programą į šiukšlinę
    kind: do
    only: [mac]
    away: true
    sensitive: true
    text: Spustelėkite programą, kurios nereikia (1). Nepažįstamas palikite. Ekrano viršuje spustelėkite failo meniu (**File**) (2), tada – perkėlimo į šiukšlinę eilutę (**Move to Trash**) (3). Prašoma slaptažodžio? Įrašykite tą, kuriuo prisijungiate prie kompiuterio.
    image:
      src: media/shared/programs/remove-mac.svg
      alt: 'Programų aplankas. 1 – apibrėžta viena programa. 2 – ekrano viršuje apibrėžtas antras meniu žodis. 3 – atsidariusiame meniu apibrėžta eilutė su šiukšline.'
      marked: [File, Move to Trash]
    tip: Šalia programos yra kita, su žodžiu „Uninstall“? Du kartus spustelėkite ją – ji viską pašalins pati.
  - title: Ištuštinkite šiukšlinę
    kind: do
    only: [mac]
    away: true
    text: Vieta atsilaisvins tik dabar. Apatinės juostos gale spustelėkite šiukšlinę (1). Ar joje nėra nieko reikalingo? Ištuštinę nieko nebegrąžinsite. Spustelėkite ištuštinimo mygtuką (**Empty**) (2) ir patvirtinkite (**Empty Trash**) (3).
    image:
      src: media/shared/programs/empty-mac.svg
      alt: 'Šiukšlinės langas. 1 – apatinės juostos gale apibrėžta šiukšlinė. 2 – lango viršuje dešinėje apibrėžtas mygtukas. 3 – mažame lange apibrėžtas raudonas mygtukas.'
      marked: [Empty, Empty Trash]
    tip: Yra kas nors reikalingo? Pirma tai grąžinkite, kaip parodyta 105 pamokoje.
  - title: Atidarykite programų sąrašą
    kind: do
    only: [chromebook]
    away: true
    text: Apačioje kairėje spustelėkite apskritimą (1). Atsidarys visų programų sąrašas. Raskite programą, kurios nereikia.
    image:
      src: media/shared/programs/list-chromebook.svg
      alt: 'Kompiuterio ekranas. 1 – apačioje kairėje apibrėžtas apskritimas. Virš jo – atsidaręs programų sąrašas.'
    tip: Programų daug? Pavadinimą įrašykite į paieškos laukelį sąrašo viršuje.
  - title: Pašalinkite programą
    kind: do
    only: [chromebook]
    away: true
    text: Dešiniuoju pelės mygtuku spustelėkite programą, kurios nereikia (1). Nepažįstamas palikite. Pasirinkite **Pašalinti** (2) arba **Pašalinti iš „Chrome“**, tada dar kartą **Pašalinti** (3). Programa dings iš sąrašo.
    image:
      src: media/shared/programs/remove-chromebook.svg
      alt: 'Programų sąrašas. 1 – apibrėžta viena programa. 2 – atsidariusiame meniu apibrėžta eilutė. 3 – mažame lange apibrėžtas mėlynas mygtukas.'
      marked: [Pašalinti, Pašalinti iš „Chrome“]
    tip: Neturite pelės? Jutiklinį pultą paspauskite dviem pirštais.
---
Nežinote, kam programa skirta? Palikite ją ir pirma paklauskite žmogaus, kuris išmano kompiuterius.
