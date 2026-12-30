---
# Įrenginio pamoka: kompiuteris ir televizorius sujungiami HDMI laidu, televizorius rodo tą patį, ką kompiuteris. Ne mokinio
#   tekstas.
# Kodėl ši pamoka: filmą, nuotraukas ar vaizdo skambutį patogiau žiūrėti dideliame ekrane, o laidas veikia be „Wi-Fi“ ir
#   be išmaniojo televizoriaus. Kaimynės: 212 (telefono nuotraukos televizoriuje be laido), 137 (garsas kompiuteryje).
# Faktai (skaityta 2026-12-27):
# - „Windows“: „Norėdami pakeisti, kas rodoma jūsų ekrane, paspauskite klavišą Windows + P.“ Pasirinkimai: „Tik kompiuterio
#   ekranas“, „Dubliuoti“ („Matykite tą patį visuose ekranuose“), „Išplėsti“, „Tik antras ekranas“
#   (https://support.microsoft.com/lt-LT/Windows/Hardware/Display-Graphics/how-to-use-multiple-monitors-in-windows).
# - „Mac“: obuoliuko meniu › „System Settings“ › „Displays“ šoninėje juostoje › spustelėti ekrano pavadinimą › iššokantis
#   meniu „Use as“ (https://support.apple.com/guide/mac-help/mchlb5f905a1, macOS 27). „Mac“ meniu angliški, kaip kitose
#   „Mac“ pamokose. Meniu eilučių tikslūs žodžiai „Apple“ puslapyje neparašyti: rašome „eilutė, prasidedanti „Mirror“.
# - „Chromebook“: prijungti HDMI ar USB-C laidu (jei reikia, su adapteriu). „Apačioje dešinėje pasirinkite laiką ir tada
#   „Nustatymai“. Skiltyje „Įrenginys“ pasirinkite Ekranai. Pasirinkite Bendrinti įtaisytojo ekrano vaizdą“ – eilutė matyti
#   tik prijungus ekraną (https://support.google.com/chromebook/answer/1060909?hl=lt).
# - Televizoriaus šaltinio mygtukas pultelyje dažnai pažymėtas SOURCE arba INPUT, todėl tekstas jį aprašo pagal ženklą.
# - Garso išvestis: tas pats garso langas kaip 137 ir 238 pamokose (media/shared/sound/sound-output.svg, čia su televizoriumi).
# Paveikslėliai – piešiniai be žodžių, bendri visoms kalboms (media/shared/hdmi/).
id: 242-computer-on-tv
status: published
order: 511
group: device
reviewed: 2026-12-27
unverified: "Tikrame įrenginyje niekas nematė: kaip „Mac“ meniu „Use as“ vadinasi veidrodinio vaizdo eilutė ir ar „Windows“ langelis „Dubliuoti“ stovi antras"
title: Parodykite kompiuterio vaizdą televizoriuje
summary: Filmą, nuotraukas ar vaizdo skambutį norite matyti dideliame ekrane? Užteks HDMI laido tarp kompiuterio ir televizoriaus.
minutes: 4
recipe: how-to
level: everyday
teaches: [computer-on-tv]
uses: [computer-sound]
skills: {computer-on-tv: Parodyti kompiuterio vaizdą televizoriuje per laidą}
platforms: [windows, mac, chromebook]
short:
  - Vieną HDMI laido galą įkiškite į kompiuterį, kitą – į televizorių.
  - Televizoriaus pultelyje paspauskite šaltinio mygtuką (SOURCE arba INPUT) ir pasirinkite HDMI.
  - „Windows“ kompiuteryje, laikydami nuspaustą „Windows“ klavišą, paspauskite P ir pasirinkite „Dubliuoti“.
  - Tą patį vaizdą „Mac“ kompiuteryje įjungsite nustatymų skiltyje „Displays“, „Chromebook“ – skiltyje „Ekranai“.
  - Garsas sklinda iš kompiuterio? Garso lange pasirinkite televizorių.
steps:
  - title: Sujunkite laidu
    kind: do
    away: none
    text: Vieną HDMI laido galą įkiškite į kompiuterio lizdą (1), kitą – į televizoriaus lizdą (2). Prie lizdų parašyta HDMI. Kištukas įlenda tik viena puse – jėga nekiškite.
    image:
      src: media/shared/hdmi/hdmi-connect.svg
      alt: 'Nešiojamasis kompiuteris ir televizorius, sujungti laidu. 1 – apibrėžtas kištukas kompiuterio šone. 2 – apibrėžtas kištukas televizoriaus gale.'
    tip: Kompiuteryje yra tik maži ovalūs lizdai (USB-C)? Reikės adapterio iš USB-C į HDMI. Parduotuvėje pasakykite kompiuterio modelį.
  - title: Televizoriuje pasirinkite HDMI
    kind: do
    away: none
    text: Įjunkite televizorių. Pultelyje paspauskite šaltinio mygtuką (1) – dažniausiai su užrašu SOURCE arba INPUT. Sąraše pasirinkite HDMI (2) su tuo numeriu, kuris parašytas prie lizdo.
    image:
      src: media/shared/hdmi/hdmi-source.svg
      alt: 'Televizoriaus pultelis ir televizorius. 1 – pultelio viršuje apibrėžtas mygtukas su rodykle į stačiakampį. 2 – televizoriaus ekrane, sąraše, apibrėžta antra eilutė su lizdo ženklu.'
    tip: Televizorius jau rodo kompiuterio vaizdą? Šį žingsnį praleiskite – kai kurie televizoriai persijungia patys.
  - title: Pasirinkite, ką rodyti
    kind: do
    only: [windows]
    away: true
    text: Laikydami nuspaustą „Windows“ klavišą, paspauskite P. Atsiradusiame lange pasirinkite **Dubliuoti** (1) – televizorius rodys tą patį, ką kompiuterio ekranas.
    image:
      src: media/shared/hdmi/hdmi-windows.svg
      alt: 'Ekranas. Apačioje dešinėje – langas su keturiais langeliais. 1 – apibrėžtas antrasis langelis su dviem vienodais ekranais.'
      marked: [Dubliuoti]
    tip: Televizorius rodo tik darbalaukio foną, be langų? Vadinasi, pasirinkta „Išplėsti“ – pasirinkite „Dubliuoti“.
  - title: Pasirinkite, ką rodyti
    kind: do
    only: [mac]
    away: true
    text: Spustelėkite obuolį viršuje kairėje ir atidarykite nustatymus (**System Settings**). Kairėje spustelėkite ekranų skiltį (**Displays**) (1), tada televizorių (2). Meniu „Naudoti kaip“ (**Use as**) (3) pasirinkite eilutę, kuri prasideda žodžiu „Mirror“.
    image:
      src: media/shared/hdmi/hdmi-mac.svg
      alt: 'Nustatymų langas. 1 – kairėje apibrėžta eilutė su ekrano ženklu. 2 – viršuje apibrėžtas langelis su televizoriumi. 3 – po juo apibrėžtas iššokantis meniu.'
      marked: [Displays, Use as]
      unmarked: {System Settings: earlier}
    tip: Televizorius rodo tik darbalaukio foną, be langų? Vadinasi, jis veikia kaip antras ekranas – pasirinkite „Mirror“.
  - title: Pasirinkite, ką rodyti
    kind: do
    only: [chromebook]
    away: true
    text: Apačioje dešinėje spustelėkite laiką, tada „Nustatymai“. Skiltyje „Įrenginys“ spustelėkite **Ekranai** (1). Pažymėkite langelį **Bendrinti įtaisytojo ekrano vaizdą** (2) – televizorius rodys tą patį, ką kompiuteris.
    image:
      src: media/shared/hdmi/hdmi-chromebook.svg
      alt: 'Nustatymų langas. 1 – apibrėžta eilutė su ekranų pavadinimu. 2 – priekiniame lange, po kompiuterio ir televizoriaus langeliais, apibrėžta eilutė su varnele.'
      marked: [Ekranai, Bendrinti įtaisytojo ekrano vaizdą]
    tip: Tokios eilutės nėra? Ji atsiranda tik tada, kai televizorius prijungtas. Patikrinkite, ar laidas įkištas iki galo.
  - title: Įjunkite garsą televizoriuje
    kind: do
    away: true
    text: Paleiskite vaizdo įrašą. Garsas sklinda iš kompiuterio, o ne iš televizoriaus? Atidarykite garso langą, spustelėkite rodyklę šalia slankiklio (1) ir pasirinkite televizorių (2).
    image:
      src: media/shared/hdmi/sound-tv.svg
      alt: 'Garso langas. 1 – dešinėje nuo slankiklio apibrėžta rodyklė. 2 – sąraše apibrėžta eilutė su televizoriaus ženklu.'
    tip: „Mac“ kompiuteryje rodyklės nėra? Spustelėkite patį garso langelį. Televizorius vis tiek tylus? Pagarsinkite jį pulteliu.
---
Televizoriuje visi matys viską, kas rodoma kompiuterio ekrane, net iššokančius pranešimus. Baigę tiesiog ištraukite laidą. Įprastus kanalus vėl įjungsite tuo pačiu pultelio šaltinio mygtuku.

Norite parodyti telefono nuotraukas be laido? Tam skirta pamoka [„Telefono nuotraukos televizoriuje“](lesson:212-photos-on-tv). Kaip atidaryti garso langą, rodo pamoka [„Sureguliuokite garsą kompiuteryje“](lesson:137-computer-sound).
