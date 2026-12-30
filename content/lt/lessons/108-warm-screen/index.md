---
# Įrenginio pamoka: vakare automatiškai pašiltinti ekrano spalvas. Ne mokinio tekstas.
# Kodėl ši pamoka: ryškus melsvas ekranas vakare vargina akis; telefonai ir kompiuteriai patys pašiltina spalvas
# nustatytu laiku. Tai – patogumas, ne gydymas: tekstas nežada miego ar sveikatos naudos.
# Faktai (skaityta 2026-12-26):
# - „Android“: sparčiųjų nustatymų plytelė „Nakties šviesa“ (Google „Pixel“ pagalba, support.google.com/
#   pixelphone/answer/7169926); palaikius plytelę atsidaro jos nustatymai su tvarkaraščiu. „Samsung“ – „Akių
#   komforto apsauga“, plytelė su akies ženklu (tip'as).
# - „iPhone“: „Nustatymai“ › „Ekranas ir šviesumas“ › „Night Shift“ › „Suplanuota“; laikas iš karto – nuo saulėlydžio
#   iki saulėtekio, savas – „Pritaikytas grafikas“ („Apple“ lt „iPhone“ vadovas, iph60ba71065; docs/ui-labels.md).
#   „Night Shift“ lietuviškai neverčiamas.
# - „Windows“: „Parametrai“ („Windows“ + I) › „Sistema“ › „Ekranas“ › naktinis apšvietimas su tvarkaraščiu
#   (Microsoft „Set your display for night time in Windows“). Tikslūs lietuviški žodžiai nepatikrinti, todėl
#   tekstas jų nevartoja.
# - „Mac“: „System Settings“ › „Displays“ › mygtukas „Night Shift…“ › išskleidžiamasis meniu „Schedule“ › „Custom“
#   („Apple“ „Mac User Guide“, mchl97bc676d). Jungiklis „Turn on until…“ įjungia iš karto, be tvarkaraščio.
# - „Chromebook“: laikrodis › krumpliaratis › „Įrenginys“ › „Ekranai“ › jungiklis „Nakties šviesa“, po juo – tvarkaraščio
#   pasirinkimai (savas laikas, nuo saulėlydžio iki saulėtekio, niekada) (Google „Chromebook“ pagalba,
#   support.google.com/chromebook/answer/9145848). Žodžiai nepatikrinti – tekstas aprašo.
# Paveikslėliai – piešiniai be žodžių, bendri visoms kalboms (media/shared/warm/).
id: 108-warm-screen
status: published
order: 348
group: device
reviewed: 2026-12-26
unverified: "Nakties ekrano nustatymų vietos kiekviename įrenginyje niekas nepatikrino tikrame įrenginyje"
title: Vakare įjunkite šiltesnes ekrano spalvas
summary: Vakare ekranas akina? Nustatykite šiltesnes spalvas – jos įsijungs pačios pasirinktu laiku.
minutes: 3
recipe: how-to
level: everyday
teaches: [warm-screen]
skills: {warm-screen: Įjungti šiltesnes ekrano spalvas vakare}
platforms: [android, iphone, windows, mac, chromebook]
short:
  - Telefone ar kompiuteryje yra nakties šviesos režimas – vakare ekranas tampa gelsvesnis.
  - Įjunkite jį ir nustatykite laiką, pavyzdžiui, nuo 22:00 iki 7:00.
  - Paskui jis įsijungs ir išsijungs pats.
  - Spalvos tik pašiltėja – viskas veikia kaip anksčiau.
steps:
  - title: Kas vakare patogiau akims?
    kind: read
    text: |
      Vakare skaitote telefone, o ekranas akina.
    compare:
      - text: Šviesumą sumažinti iki galo
        why: Raidės taps sunkiai įskaitomos.
        good: false
      - text: Kas vakarą perjunginėti ranka
        why: Lengva pamiršti.
        good: false
      - text: Įjungti šiltas spalvas nustatytu laiku
        why: Tinka. Vakare spalvos pačios pašiltės, o ryte vėl bus įprastos.
        good: true
  - title: Įjunkite nakties šviesą
    kind: do
    only: [android]
    away: true
    text: Du kartus braukite žemyn nuo ekrano viršaus. Paspauskite plytelę su mėnuliu (1). Palaikykite ant jos pirštą ir nustatykite laiką (2).
    image:
      src: media/shared/warm/warm-android.svg
      alt: 'Du telefonai. 1 – tarp plytelių apibrėžta plytelė su mėnuliu. 2 – kitame ekrane apibrėžtas jungiklis ir laikas nuo 22:00 iki 7:00.'
    tip: „Samsung“ telefone braukite žemyn nuo viršutinio dešiniojo kampo, o plytelė pažymėta akies ženklu. Nerandate? Paslinkite plyteles į kairę.
  - title: Įjunkite nakties šviesą
    kind: do
    only: [iphone]
    away: true
    text: Atidarykite programėlę **Nustatymai**, tada skiltį **Ekranas ir šviesumas**. Pasirinkite **Night Shift** (1). Įjunkite jungiklį **Suplanuota** ir nustatykite laiką (2).
    image:
      src: media/shared/warm/warm-iphone.svg
      alt: 'Du telefonai. 1 – sąraše apibrėžta eilutė su mėnuliu. 2 – kitame ekrane apibrėžtas jungiklis ir laikas nuo 22:00 iki 7:00.'
      marked: [Night Shift, Suplanuota]
      unmarked: {Nustatymai: earlier, Ekranas ir šviesumas: earlier}
    tip: Norite patys pasirinkti laiką, o ne nuo saulėlydžio iki saulėtekio? Pasirinkite pritaikytą tvarkaraštį.
  - title: Įjunkite nakties šviesą
    kind: do
    only: [windows]
    away: true
    text: Laikydami nuspaustą „Windows“ klavišą, paspauskite I. Atidarykite skiltį apie sistemą, tada apie ekraną. Pasirinkite eilutę su mėnuliu (1). Įjunkite tvarkaraštį ir nustatykite laiką (2).
    image:
      src: media/shared/warm/warm-computer.svg
      alt: 'Nustatymų langas. 1 – apibrėžta eilutė su mėnuliu. 2 – apibrėžtas jungiklis ir laikas nuo 22:00 iki 7:00.'
  - title: Įjunkite nakties šviesą
    kind: do
    only: [mac]
    away: true
    text: Atidarykite nustatymus (**System Settings**), tada ekranus (**Displays**). Apačioje paspauskite **Night Shift** (1). Tvarkaraštyje (**Schedule**) pasirinkite savo laiką (**Custom**) ir jį nustatykite (2).
    image:
      src: media/shared/warm/warm-mac.svg
      alt: 'Nustatymų langas. 1 – apačioje apibrėžtas mygtukas su mėnuliu. 2 – atsidariusiame lange apibrėžtas išskleidžiamasis meniu ir laikas nuo 22:00 iki 7:00.'
      marked: [Night Shift, Schedule]
      unmarked: {System Settings: earlier, Displays: earlier, Custom: later}
  - title: Įjunkite nakties šviesą
    kind: do
    only: [chromebook]
    away: true
    text: Apačioje dešinėje paspauskite laikrodį, tada krumpliaratį. Atidarykite skiltį apie įrenginį, tada apie ekranus. Įjunkite nakties šviesą (1). Tvarkaraštyje pasirinkite savo laiką ir jį nustatykite (2).
    image:
      src: media/shared/warm/warm-chromebook.svg
      alt: 'Nustatymų langas. 1 – apibrėžtas jungiklis eilutėje su mėnuliu. 2 – apibrėžtas pasirinkimų sąrašas ir laikas nuo 22:00 iki 7:00.'
---
Per geltona? Tame pačiame lange slankikliu pasirinkite, kiek šiltos bus spalvos.
