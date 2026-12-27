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
title: Padidinkite pelės žymiklį kompiuteryje
summary: Mažas žymiklis pasimeta ekrane? Vienas nustatymas jį padidins.
minutes: 2
recipe: how-to
level: start
teaches: [bigger-pointer]
skills: {bigger-pointer: Padidinti pelės žymiklį}
platforms: [windows, mac, chromebook]
short:
  - „Windows“ kompiuteryje kartu paspauskite „Windows“ klavišą ir U, tada pasirinkite eilutę apie pelės žymiklį.
  - „Mac“ kompiuteryje atidarykite nustatymus (**System Settings**), tada pritaikymą (**Accessibility**) › ekraną (**Display**).
  - „Chromebook“ kompiuteryje nustatymuose atidarykite **Pritaikomumas** › **Žymeklis ir jutiklinė dalis** ir įjunkite didelį žymiklį.
  - Patempkite žymiklio dydžio slankiklį į dešinę.
  - Žymiklis padidės iš karto, nieko išsaugoti nereikia.
steps:
  - title: Kaip nepamesti žymiklio?
    kind: read
    text: |
      Ekrane sunku rasti mažą pelės žymiklį.
    compare:
      - text: Kaskart ieškoti jo akimis
        why: Ilgai, ir akys pavargsta.
        good: false
      - text: Padidinti visą ekraną
        why: Netilps puslapiai ir langai.
        good: false
      - text: Padidinti tik žymiklį
        why: Tinka. Jį matysite iš karto, o visa kita liks kaip buvo.
        good: true
  - title: Padidinkite žymiklį
    kind: do
    only: [windows]
    away: true
    text: Kartu paspauskite „Windows“ klavišą ir U. Pasirinkite eilutę apie pelės žymiklį (1). Patempkite dydžio slankiklį į dešinę (2).
    image:
      src: media/shared/pointer/pointer-windows.svg
      alt: 'Du nustatymų langai. 1 – kairiajame apibrėžta viena eilutė. 2 – dešiniajame apibrėžtas slankiklis, šalia – mažas ir didelis žymiklis.'
    tip: Ten pat galite pasirinkti ir ryškesnę žymiklio spalvą.
  - title: Padidinkite žymiklį
    kind: do
    only: [mac]
    away: true
    text: Atidarykite nustatymus (**System Settings**), tada pritaikymą (**Accessibility**). Dešinėje pasirinkite ekraną (**Display**) (1). Žymiklio dydžio slankiklį (**Pointer size**) patempkite į dešinę (2).
    image:
      src: media/shared/pointer/pointer-mac.svg
      alt: 'Du nustatymų langai. 1 – kairiajame apibrėžta viena eilutė. 2 – dešiniajame apibrėžtas slankiklis, šalia – mažas ir didelis žymiklis.'
      marked: [Display, Pointer size]
      unmarked: {System Settings: earlier, Accessibility: earlier}
    tip: Nustatymus rasite paspaudę obuoliuką ekrano viršuje kairėje.
  - title: Padidinkite žymiklį
    kind: do
    only: [chromebook]
    away: true
    text: Apačioje dešinėje paspauskite laikrodį, tada krumpliaratį. Atidarykite skiltį **Pritaikomumas**, tada **Žymeklis ir jutiklinė dalis** (1). Įjunkite didelį žymiklį ir patempkite dydžio slankiklį į dešinę (2).
    image:
      src: media/shared/pointer/pointer-chromebook.svg
      alt: 'Du nustatymų langai. 1 – kairiajame apibrėžta viena eilutė. 2 – dešiniajame apibrėžtas jungiklis ir slankiklis, šalia – mažas ir didelis žymiklis.'
      marked: [Žymeklis ir jutiklinė dalis]
      unmarked: {Pritaikomumas: earlier}
---
Pametėte žymiklį „Mac“ kompiuteryje? Greitai pajudinkite pelę pirmyn ir atgal – jis trumpam padidės.
