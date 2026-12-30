---
# Kompiuterio pamoka: spustelėjus ekrano kampe dingsta visi langai („Windows“ darbalaukio kampas) arba, nuvedus pelę į
#   kampą, atsidaro užrašas ar kas kita („Mac“ aktyvieji kampai, „Hot Corners“). Grąžinti langus ir išjungti kampą.
#   Ne mokinio tekstas.
# Kodėl ši pamoka: kampą lengva paliesti netyčia, ir atrodo, kad darbas dingo arba kažkas atsidaro savaime.
#   Kaimynės: 426 (dingo apatinė juosta), 106 (du langai greta).
# Faktai (skaityta 2026-12-28):
# - „Microsoft“ pagalba „Užduočių juostos tinkinimas“ (https://support.microsoft.com/help/12385, lietuviškai):
#   skiltis „Užduočių juostos veikimas“; žymės langelis „Pasirinkite tolimiausią užduočių juostos kampą, kad būtų
#   rodomas darbalaukis“; „Tiesiog pasirinkite šią sritį, kad patektumėte į darbalaukį.“ Angliškai: ši sritis
#   sumažina visus langus, o pasirinkus ją dar kartą langai grįžta. Sparčiųjų klavišų sąrašas (lietuviškai):
#   „Windows klavišas + D: Rodyti ir slėpti darbalaukį.“
# - „Apple“ „Mac“ naudotojo vadovas mchlp3000 (angliškai, macOS lietuviškai neišverstas): „System Settings“ ›
#   „Desktop & Dock“ › „Hot Corners“; kiekvieno kampo meniu – veiksmas; „Done“. Iš pradžių apatinis dešinysis kampas
#   atidaro „Quick Note“. Kaip kampą išjungti, „Apple“ nerašo; „MacRumors“ (turn off quick notes) ir kiti: meniu
#   pasirinkti brūkšnį „-“.
# Paveikslėliai – piešiniai be žodžių (media/shared/corners/).
id: 440-screen-corners
status: published
unverified: "„Windows“ langelio pavadinimas paimtas iš „Microsoft“ pagalbos; „Mac“ brūkšnys kampo meniu – ne iš „Apple“ pagalbos; ekranai nupiešti pagal pagalbą"
order: 709
group: device
reviewed: 2026-12-28
title: Spustelėjus kampe dingo langai? Grąžinkite juos
summary: Spustelėjote ekrano kampe, ir visi langai dingo? O gal nuvedus pelės žymeklį į kampą kas nors atsidaro? Tai kampo veiksmas. Langus grąžinsite vienu spustelėjimu, o nereikalingą kampą išjungsite.
minutes: 3
recipe: how-to
level: everyday
teaches: [screen-corners]
uses: [mouse-touchpad]
skills: {screen-corners: Sutvarkyti ekrano kampų veiksmus}
platforms: [windows, mac]
short:
  - Langai nedingo, tik pasislėpė. „Windows“ kompiuteryje spustelėkite tą patį kampą dar kartą – jie grįš.
  - Kad taip nebenutiktų, užduočių juostos parametruose atidarykite skiltį „Užduočių juostos veikimas“ ir nuimkite varnelę nuo paskutinės eilutės.
  - „Mac“ kompiuteryje atidarykite nustatymus „System Settings“ › „Desktop & Dock“ › „Hot Corners“. Nereikalingo kampo meniu pasirinkite brūkšnį „–“.
steps:
  - title: Kaip tai atrodo
    kind: read
    text: „Windows“ kompiuteryje spustelėjus pačiame apatiniame dešiniajame ekrano kampe, visi langai pasislepia ir lieka tuščias darbalaukis. „Mac“ kompiuteryje, nuvedus pelės žymeklį į kampą, gali atsidaryti užrašų lapelis ar kas kita. Tai kampų veiksmai – jie nieko neištrina.
    image:
      src: media/shared/corners/seen.svg
      alt: 'Du nešiojamieji kompiuteriai. Kairėje – tuščias darbalaukis, pelės žymeklis pačiame juostos dešiniajame gale. Dešinėje – geltonas užrašų lapelis apatiniame dešiniajame kampe, ten pat ir žymeklis.'
  - title: Grąžinkite langus
    kind: do
    away: true
    only: [windows]
    text: Spustelėkite pačiame užduočių juostos dešiniajame gale, už laikrodžio (1). Visi langai grįš ten, kur buvo.
    image:
      src: media/shared/corners/windows-corner.svg
      alt: 'Nešiojamasis kompiuteris su tuščiu darbalaukiu. 1 – apibrėžtas pats apatinės juostos dešinysis galas, ten ir pelės žymeklis.'
    tip: Tą patį padarysite klavišais – laikydami nuspaustą „Windows“ klavišą, paspauskite D. Paspaudus vieną kartą, langai pasislepia, antrą – grįžta.
  - title: Išjunkite kampą
    kind: do
    away: true
    only: [windows]
    text: Užduočių juostos parametruose atidarykite skiltį **Užduočių juostos veikimas** (1). Nuimkite varnelę nuo paskutinės eilutės – **Pasirinkite tolimiausią užduočių juostos kampą, kad būtų rodomas darbalaukis** (2).
    image:
      src: media/shared/corners/windows-settings.svg
      alt: 'Parametrų langas. 1 – dešinėje apibrėžta išskleista skiltis. 2 – jos apačioje apibrėžta paskutinė eilutė su pažymėtu langeliu.'
      marked: [Užduočių juostos veikimas, 'Pasirinkite tolimiausią užduočių juostos kampą, kad būtų rodomas darbalaukis']
    tip: Kaip atidaryti parametrus? Dešiniuoju pelės mygtuku spustelėkite užduočių juostą ir pasirinkite „Užduočių juostos parametrai“.
  - title: Atidarykite kampų nustatymus
    kind: do
    away: true
    only: [mac]
    text: Atidarykite nustatymus („System Settings“) › „Desktop & Dock“. Puslapio apačioje spustelėkite **Hot Corners** (1).
    image:
      src: media/shared/corners/mac-dock.svg
      alt: 'Nustatymų langas. 1 – dešinėje, po jungiklių sąrašu, apibrėžtas mygtukas.'
      marked: [Hot Corners]
  - title: Išjunkite kampą
    kind: do
    away: true
    only: [mac]
    text: Pamatysite keturis meniu – po vieną kiekvienam ekrano kampui. To kampo, kuriame kas nors atsidaro, meniu pasirinkite brūkšnį „–“ (1). Tada spustelėkite **Done** (2).
    image:
      src: media/shared/corners/mac-corners.svg
      alt: 'Langas su mažu ekrano paveikslėliu viduryje ir keturiais meniu aplink jį. 1 – apibrėžtas apatinis dešinysis meniu su brūkšniu. 2 – apibrėžtas mėlynas mygtukas apačioje dešinėje.'
      marked: [Done]
    tip: Naujame „Mac“ kompiuteryje apatinis dešinysis kampas iš pat pradžių atidaro užrašų lapelį. Kampą norite palikti? Jo meniu pasirinkite kitą veiksmą.
---
Dingo apatinė juosta su programomis? [Štai kaip ją grąžinti](lesson:426-taskbar-gone).
