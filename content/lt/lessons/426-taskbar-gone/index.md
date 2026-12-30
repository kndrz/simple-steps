---
# Kompiuterio pamoka: dingo apatinė juosta su programomis („Windows“ užduočių juosta, „Mac“ „Dock“, „Chromebook“
#   lentyna) – parodyti ją ir išjungti automatinį slėpimą. Ne mokinio tekstas.
# Kodėl ši pamoka: įsijungus automatiniam slėpimui juosta pasirodo tik tada, kai pelė nuvedama į pačią ekrano apačią.
#   Atrodo, kad dingo Pradžios mygtukas ir visos programos. Kaimynės: 183 (prisegti programą), 53 (tas pats patarimas).
# Faktai (skaityta 2026-12-28):
# - „Microsoft“ pagalba „Užduočių juostos tinkinimas“ (https://support.microsoft.com/help/12385, lietuviškai):
#   dešiniuoju pelės mygtuku spustelėti užduočių juostą › „Užduočių juostos parametrai“; skiltis „Užduočių juostos
#   veikimas“; žymės langelis „Automatiškai slėpti užduočių juostą“; „Norėdami pamatyti paslėptą užduočių juostą,
#   perkelkite pelės žymiklį virš ekrano apačios arba palieskite jį.“
# - „Apple“ „Mac“ naudotojo vadovas mchlp1119 (angliškai, macOS lietuviškai neišverstas): „System Settings“ ›
#   „Desktop & Dock“ › „Automatically hide and show the Dock“; paslėptą juostą parodo pelė prie ekrano krašto.
#   „Mac“ sparčiųjų klavišų sąrašas (https://support.apple.com/102650): „Option-Command-D: Show or hide the Dock“.
# - „Chromebook“ pagalba 3113576 (lietuviškai): dešiniuoju pelės mygtuku spustelėti lentyną › „Visada rodyti lentyną“
#   (priešingai – „Automatiškai slėpti lentyną“); „Lentynos pozicija“ › „Kairė“, „Apačia“, „Dešinė“.
# Paveikslėliai – piešiniai be žodžių (media/shared/taskbar/).
id: 426-taskbar-gone
status: published
unverified: "„Chromebook“ meniu eilučių tvarka nepatikrinta; ekranai nupiešti pagal pagalbą"
order: 695
group: device
reviewed: 2026-12-28
title: Dingo apatinė juosta su programomis? Grąžinkite ją
summary: Ekrano apačioje nebeliko juostos su programų piktogramomis? Ji niekur nedingo – tik slepiasi. Nuveskite pelės žymeklį į ekrano apačią – juosta pasirodys. Nustatymuose paliksite ją matomą visada.
minutes: 3
recipe: how-to
level: everyday
teaches: [taskbar-back]
uses: [mouse-touchpad]
skills: {taskbar-back: Grąžinti dingusią apatinę ekrano juostą}
platforms: [windows, mac, chromebook]
short:
  - Juosta nedingo – ji tik slepiasi. Nuveskite pelės žymeklį į pačią ekrano apačią – juosta pasirodys.
  - „Windows“ kompiuteryje dešiniuoju pelės mygtuku spustelėkite juostą ir pasirinkite „Užduočių juostos parametrai“. Ten nuimkite varnelę nuo langelio „Automatiškai slėpti užduočių juostą“.
  - „Mac“ kompiuteryje, laikydami nuspaustus Option ir Cmd, paspauskite D.
  - „Chromebook“ kompiuteryje dešiniuoju pelės mygtuku spustelėkite juostą ir pasirinkite „Visada rodyti lentyną“.
steps:
  - title: Kaip tai atrodo
    kind: read
    text: Ekrano apačioje nebėra juostos su programų piktogramomis. Ji nedingo – įsijungė automatinis slėpimas. Tada juosta pasirodo tik nuvedus pelės žymeklį į pačią ekrano apačią, o patraukus jį aukštyn vėl pasislepia.
    image:
      src: media/shared/taskbar/gone.svg
      alt: 'Nešiojamasis kompiuteris su atidarytu langu. Ekrano apačioje juostos nėra – tik paveikslėlis fone.'
  - title: Atidarykite juostos parametrus
    kind: do
    away: true
    only: [windows]
    text: Nuveskite pelės žymeklį į pačią ekrano apačią – juosta pasirodys (1). Spustelėkite ją dešiniuoju pelės mygtuku ir pasirinkite **Užduočių juostos parametrai** (2).
    image:
      src: media/shared/taskbar/windows-menu.svg
      alt: 'Nešiojamasis kompiuteris. 1 – apibrėžta ekrano apačioje pasirodžiusi juosta. 2 – virš jos esančiame meniu apibrėžta antroji eilutė su krumpliaračio ženklu.'
      marked: [Užduočių juostos parametrai]
    tip: Neturite pelės? Jutiklinį pultą spustelėkite dviem pirštais.
  - title: Palikite juostą matomą
    kind: do
    away: true
    only: [windows]
    text: Spustelėkite **Užduočių juostos veikimas** (1) ir nuimkite varnelę nuo langelio **Automatiškai slėpti užduočių juostą** (2). Juosta liks matoma visada.
    image:
      src: media/shared/taskbar/windows-settings.svg
      alt: 'Parametrų langas. 1 – dešinėje apibrėžta išskleista skiltis. 2 – po ja apibrėžta pirmoji eilutė su pažymėtu langeliu.'
      marked: [Užduočių juostos veikimas, Automatiškai slėpti užduočių juostą]
  - title: Grąžinkite juostą klavišais
    kind: do
    away: true
    only: [mac]
    text: Laikydami nuspaustus Option (1) ir Cmd (2), paspauskite D (3). Juosta liks matoma visada. Option pažymėtas ženklu ⌥, Cmd – ženklu ⌘.
    image:
      src: media/shared/taskbar/mac-keys.svg
      alt: 'Klaviatūra. 1 – apatinėje eilėje apibrėžtas klavišas su ženklu ⌥. 2 – šalia jo apibrėžtas klavišas su ženklu ⌘. 3 – dviem eilėmis aukščiau apibrėžtas klavišas D.'
    tip: Tas pats derinys juostą vėl paslepia. Galima ir kitaip – atidarykite nustatymus „System Settings“ › „Desktop & Dock“ ir išjunkite jungiklį „Automatically hide and show the Dock“.
  - title: Grąžinkite lentyną
    kind: do
    away: true
    only: [chromebook]
    text: „Chromebook“ kompiuteryje ši juosta vadinasi lentyna. Nuveskite pelės žymeklį į pačią ekrano apačią – lentyna pasirodys (1). Spustelėkite ją dešiniuoju pelės mygtuku ir pasirinkite **Visada rodyti lentyną** (2).
    image:
      src: media/shared/taskbar/chromebook-menu.svg
      alt: 'Nešiojamasis kompiuteris. 1 – apibrėžta ekrano apačioje pasirodžiusi tamsi juosta su apskritomis piktogramomis. 2 – virš jos esančiame meniu apibrėžta pirmoji eilutė.'
      marked: [Visada rodyti lentyną]
    tip: Lentyna atsidūrė ekrano šone? Spustelėkite ją dešiniuoju pelės mygtuku ir pasirinkite „Lentynos pozicija“ › „Apačia“.
---
Norite, kad jūsų programos visada būtų juostoje? [Prisekite jas](lesson:183-pin-program).
