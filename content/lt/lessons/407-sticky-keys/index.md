---
# Kompiuterio pamoka („Windows“): penkis kartus paspaudus Shift iššoko langas, arba klaviatūra neberašo, kol
#   klavišo ilgai nepalaikote – išjungti klavišų fiksavimą ir filtravimo klavišus. Ne mokinio tekstas.
# Kodėl ši pamoka: šios pritaikymo neįgaliesiems funkcijos įsijungia netyčia, ir atrodo, kad klaviatūra sugedo.
# Faktai (skaityta 2026-12-28, „Microsoft“ pagalba lietuviškai):
# - Spartieji pritaikymo neįgaliesiems klavišai: „Penkis kartus paspauskite klavišą Shift“ – įjungia arba išjungia
#   klavišų fiksavimą; „Aštuonias sekundes laikykite nuspaudę dešinįjį klavišą „Shift““ – filtravimo klavišus.
# - „Pradžia“ › „Parametrai“ › „Pritaikymas neįgaliesiems“ › „Klaviatūra“: klavišų fiksavimo ir filtravimo klavišų
#   jungikliai; „Windows“ logotipo klavišas + U atidaro pritaikymo neįgaliesiems parametrus.
# - Lango, kuris klausia, ar įjungti klavišų fiksavimą, mygtukų žodžiai lietuviškai nepatikrinti (žr. unverified).
# Paveikslėliai – piešiniai be žodžių (media/shared/stickykeys/).
id: 407-sticky-keys
status: published
unverified: "lango mygtukų ir jungiklių pavadinimai nupiešti ir parašyti pagal „Microsoft“ pagalbą, tikrame ekrane nepatikrinti"
order: 676
group: device
reviewed: 2026-12-28
title: Paspaudus Shift, iššoko langas ar klaviatūra neberašo? Išjunkite klavišų fiksavimą
summary: Penki Shift paspaudimai iš eilės ar ilgai palaikytas Shift įjungia klaviatūros funkciją, ir atrodo, kad klaviatūra sugedo. Funkciją išjungsite per minutę.
minutes: 3
recipe: how-to
level: everyday
teaches: [sticky-keys]
uses: [type-text]
skills: {sticky-keys: Išjungti netyčia įjungtą klavišų fiksavimą ir filtravimo klavišus}
platforms: [windows]
short:
  - Klaviatūra nesugedo – netyčia įsijungė pritaikymo neįgaliesiems funkcija.
  - Iššoko langas su klausimu, ar ją įjungti? Spustelėkite „Ne“.
  - Jau įjungta? Spustelėkite „Pradžia“ › „Parametrai“ › „Pritaikymas neįgaliesiems“ › „Klaviatūra“. Išjunkite klavišų fiksavimą ir filtravimo klavišus.
steps:
  - title: Kaip tai atrodo
    kind: read
    text: Penkis kartus iš eilės paspaudus Shift, iššoka langas. Arba klaviatūra neberašo raidžių, kol klavišo ilgai nepalaikote. Tai funkcijos tiems, kam sunku vienu metu nuspausti kelis klavišus arba kurių rankos dreba. Jei jums jų nereikia, išjunkite jas.
    image:
      src: media/shared/stickykeys/shift-window.svg
      alt: 'Nešiojamasis kompiuteris, ekrano viduryje – langas su dviem mygtukais. Šalia kompiuterio – klavišas Shift su rodykle į viršų ir penki brūkšneliai.'
  - title: Iššoko langas
    kind: do
    away: true
    text: Lange klausiama, ar įjungti klavišų fiksavimą? Spustelėkite „Ne“ (1) – funkcija neįsijungs, ir galėsite rašyti toliau.
    image:
      src: media/shared/stickykeys/window-no.svg
      alt: 'Nešiojamasis kompiuteris su langu ekrano viduryje. 1 – apibrėžtas antrasis lango mygtukas.'
  - title: Išjunkite parametruose
    kind: do
    away: true
    text: Spustelėkite „Pradžia“ › „Parametrai“ › **Pritaikymas neįgaliesiems** (1) › „Klaviatūra“. Išjunkite jungiklius **Klavišų fiksavimas** ir **Filtravimo klavišai** (2).
    image:
      src: media/shared/stickykeys/settings.svg
      alt: 'Nešiojamasis kompiuteris su parametrų langu. 1 – kairėje apibrėžta eilutė su žmogaus ženklu. 2 – dešinėje apibrėžtos dvi eilutės su įjungtais jungikliais.'
      marked: [Pritaikymas neįgaliesiems, Klavišų fiksavimas, Filtravimo klavišai]
    tip: Greitesnis kelias – laikydami nuspaustą „Windows“ klavišą, paspauskite U.
---
Visos raidės DIDŽIOSIOS? Tai kitas klavišas – [Caps Lock](lesson:184-caps-lock).
