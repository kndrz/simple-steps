---
# Kompiuterio pamoka: padidinti pelės žymiklį. Ne mokinio tekstas.
# Kodėl ši pamoka: dideliame ekrane mažas žymiklis pasimeta, ypač su akiniais; vienas nustatymas jį padidina.
# Faktai (skaityta 2026-12-26):
# - „Windows“: „Windows“ klavišas + U atidaro „Parametrai“ › „Pritaikymas neįgaliesiems“; ten eilutė apie pelės
#   žymiklį ir slankiklis „Dydis“ (Microsoft „Make your mouse, keyboard, and other input devices easier to use“,
#   support.microsoft.com/help/17180; lietuviški žodžiai – support.microsoft.com/lt-LT/accessibility/windows/
#   understand-and-explore-windows-settings). Tikslūs „Windows“ eilučių pavadinimai nepatikrinti, todėl tekstas
#   jų nevartoja.
# - „Mac“: „System Settings“ › „Accessibility“ › „Display“ › slankiklis „Pointer size“; greitai pajudinus pelę,
#   žymiklis trumpam padidėja („Apple“ „Mac User Guide“, support.apple.com/guide/mac-help/mchlp2920). „macOS“
#   lietuviškai neišversta, todėl jos žodžiai – angliški, paryškinti skliaustuose (docs/style/lt.md).
# - „Chromebook“: „Nustatymai“ › „Pritaikomumas“ › „Žymeklis ir jutiklinė dalis“ › didelis pelės
#   žymeklis su dydžio slankikliu (Google „Chromebook“ pagalba, support.google.com/chromebook/answer/177893?hl=lt, skaityta 2026-12-26).
#   Tikslūs žodžiai nepatikrinti, todėl tekstas juos aprašo.
# Paveikslėliai – piešiniai be žodžių, bendri visoms kalboms (media/shared/pointer/).
id: 107-bigger-pointer
status: published
order: 347
group: device
reviewed: 2026-12-26
unverified: "„Windows“ ir „Mac“ nustatymų eilučių niekas nepatikrino tikrame kompiuteryje"
title: Padidinkite pelės žymeklį kompiuteryje
summary: Mažas žymeklis pasimeta ekrane? Vienas nustatymas jį padidins.
minutes: 2
recipe: how-to
level: start
teaches: [bigger-pointer]
skills: {bigger-pointer: Padidinti pelės žymeklį}
platforms: [windows, mac, chromebook]
short:
  - „Windows“ kompiuteryje, laikydami nuspaustą „Windows“ klavišą, paspauskite U, tada pasirinkite eilutę apie pelės žymeklį.
  - „Mac“ kompiuteryje atidarykite nustatymus (**System Settings**), tada pritaikymą (**Accessibility**) ir ekraną (**Display**).
  - „Chromebook“ kompiuterio nustatymuose atidarykite skiltį **Pritaikomumas**, tada **Žymeklis ir jutiklinė dalis**, ir įjunkite didelį žymeklį.
  - Patempkite žymeklio dydžio slankiklį į dešinę.
  - Žymeklis padidės iš karto, nieko išsaugoti nereikia.
steps:
  - title: Kaip nepamesti žymeklio?
    kind: read
    text: |
      Ekrane sunku rasti mažą pelės žymeklį.
    compare:
      - text: Kaskart ieškoti jo akimis
        why: Ilgai, ir akys pavargsta.
        good: false
      - text: Padidinti visą ekraną
        why: Netilps puslapiai ir langai.
        good: false
      - text: Padidinti tik žymeklį
        why: Tinka. Jį matysite iš karto, o visa kita liks kaip buvo.
        good: true
  - title: Padidinkite žymeklį
    kind: do
    only: [windows]
    away: true
    text: Laikydami nuspaustą „Windows“ klavišą, paspauskite U. Pasirinkite eilutę apie pelės žymeklį (1). Patempkite dydžio slankiklį į dešinę (2).
    image:
      src: media/shared/pointer/pointer-windows.svg
      alt: 'Du nustatymų langai. 1 – kairiajame apibrėžta viena eilutė. 2 – dešiniajame apibrėžtas slankiklis, šalia – mažas ir didelis žymeklis.'
    tip: Ten pat galite pasirinkti ir ryškesnę žymeklio spalvą.
  - title: Padidinkite žymeklį
    kind: do
    only: [mac]
    away: true
    text: Atidarykite nustatymus (**System Settings**), tada pritaikymą (**Accessibility**). Dešinėje pasirinkite ekraną (**Display**) (1). Patempkite žymeklio dydžio slankiklį (**Pointer size**) į dešinę (2).
    image:
      src: media/shared/pointer/pointer-mac.svg
      alt: 'Du nustatymų langai. 1 – kairiajame apibrėžta viena eilutė. 2 – dešiniajame apibrėžtas slankiklis, šalia – mažas ir didelis žymeklis.'
      marked: [Display, Pointer size]
      unmarked: {System Settings: earlier, Accessibility: earlier}
    tip: Nustatymus rasite paspaudę obuolį ekrano viršuje kairėje.
  - title: Padidinkite žymeklį
    kind: do
    only: [chromebook]
    away: true
    text: Apačioje dešinėje paspauskite laikrodį, tada krumpliaratį. Atidarykite skiltį **Pritaikomumas**, tada **Žymeklis ir jutiklinė dalis** (1). Įjunkite didelį žymeklį ir patempkite dydžio slankiklį į dešinę (2).
    image:
      src: media/shared/pointer/pointer-chromebook.svg
      alt: 'Du nustatymų langai. 1 – kairiajame apibrėžta viena eilutė. 2 – dešiniajame apibrėžtas jungiklis ir slankiklis, šalia – mažas ir didelis žymeklis.'
      marked: [Žymeklis ir jutiklinė dalis]
      unmarked: {Pritaikomumas: earlier}
---
Pametėte žymeklį „Mac“ kompiuteryje? Greitai pajudinkite pelę – jis trumpam padidės.
