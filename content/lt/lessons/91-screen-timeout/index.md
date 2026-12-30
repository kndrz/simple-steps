---
# Įrenginio pamoka: pailginti laiką, po kurio užgęsta ekranas (ir „iPhone“ užsirakina). Ne mokinio tekstas.
# Kodėl ši pamoka: ekranas užgęsta, kol žmogus dar skaito receptą ar laišką, ir jis vis liečia ekraną ar
# atrakina telefoną iš naujo. Nustatymas vienas, telefono užraktas lieka.
# Faktai (2026-12-26):
# - „Pixel“: „Nustatymai“ › „Ekranas ir palietimas“ › „Ekrano skirtasis laikas“; parinktis „Žiūrėjimas į ekraną“ –
#   „neleidžiama išsijungti ekranui, kol į jį žiūrite“ (https://support.google.com/pixelphone/answer/2818748?hl=lt;
#   tas pats puslapis kitur meniu vadina „Ekranas ir palietimo funkcija“, todėl žingsnis jo nevardija).
# - „Samsung“: lietuviško pagalbos puslapio apie ekrano laiką nėra (ieškota 2026-12-26), eilutės vardo niekas
#   neperskaitė. Todėl žingsnis moko nustatymų paieškos: „skirtasis“ randa „Ekrano skirtasis laikas“, o patarimas
#   siunčia į „Ekranas“ (AOSP `display_settings`).
# - „iPhone“: „Nustatymai“ › „Ekranas ir šviesumas“ (Preferences.app · Display & Brightness) › „Automatinis
#   užrakinimas“ (DisplayAndBrightnessSettings.framework · AUTOLOCK); paskutinė parinktis „Niekada“ (NEVER);
#   AUTOLOCK_LPM_FOOTER: „Veikiant energijos taupymo režimui, automatinis užrakinimas apribojimas iki 30 sekundžių.“
#   (applelocalization.com, iOS 26.7.1).
# Paveikslėliai – piešiniai be žodžių, bendri visoms kalboms (media/shared/screen/): „Android“ nustatymai su
# apibrėžta paieška ir rezultatų eilutė su laikmačio ženklu; laikų sąrašas (0:15 … 30:00) su pažymėtu 5:00; „iPhone“ nustatymai su
# saulės ženklo eilute ir ekrano puslapis su eilute po šviesumo slankikliu; laikų sąrašas su varnele prie 5;
# 2 klausimui – tas pats ekrano puslapis su pilka eilute ir 30, o akumuliatorius geltonas.
id: 91-screen-timeout
status: published
order: 323
group: device
reviewed: 2026-12-26
unverified: "„Android“ eilutės vardas – iš „Pixel“ pagalbos; „Samsung“ telefone jo niekas nepatikrino"
title: Palikite ekraną įjungtą, kol skaitote
summary: Ekranas užgęsta, kol dar skaitote receptą ar laišką? Nustatymuose pailginkite laiką – tai užtruks minutę.
minutes: 2
recipe: how-to
level: start
teaches: [screen-timeout]
skills: {screen-timeout: Pailginti ekrano degimo laiką}
platforms: [android, iphone]
short:
  - „Android“ telefone atidarykite programėlę **Nustatymai**, paieškoje parašykite „skirtasis“ ir paspauskite „Ekrano skirtasis laikas“.
  - „iPhone“ telefone atidarykite programėlę **Nustatymai**, paspauskite **Ekranas ir šviesumas**, tada **Automatinis užrakinimas**.
  - Pasirinkite 5 minutes – spėsite perskaityti, o telefonas vis tiek užsirakins pats.
  - Kol įjungtas energijos taupymo režimas, „iPhone“ telefono ekranas užgęsta po 30 sekundžių.
steps:
  - title: Kiek laiko pasirinkti?
    kind: read
    text: |
      Ekranas užgęsta, kai telefono kurį laiką neliečiate. Tą laiką galite pailginti.
    compare:
      - text: 30 sekundžių
        why: Per trumpai – ekranas užges, kol skaitote.
        good: false
      - text: 5 minutės
        why: Tinka. Spėsite perskaityti, o paliktas telefonas užsirakins pats.
        good: true
      - text: Niekada (tik „iPhone“)
        why: Akumuliatorius greit išsikraus, o paliktu telefonu galės naudotis bet kas.
        good: false
  - title: Raskite ekrano užgesimo laiką
    kind: do
    only: [android]
    away: true
    text: Atidarykite programėlę **Nustatymai** ir paspauskite didinamąjį stiklą (1). Parašykite „skirtasis“ ir paspauskite eilutę „Ekrano skirtasis laikas“ (2).
    image:
      src: media/shared/screen/timeout-find-android.svg
      alt: 'Du „Android“ telefonai. 1 – nustatymų viršuje apibrėžtas paieškos laukelis su didinamuoju stiklu. 2 – paieškos rezultatuose apibrėžta pirmoji eilutė su laikmačio ženklu.'
      marked: [didinamąjį stiklą]
      unmarked: {Nustatymai: earlier}
    tip: Paieška nieko nerado? Atidarykite skiltį „Ekranas“ ir ieškokite eilutės su laiku. Telefono kalba – anglų? Parašykite „timeout“.
  - title: Pasirinkite 5 minutes
    kind: do
    only: [android]
    away: true
    text: Pasirinkite 5 minutes (1). Nuo šiol ekranas degs 5 minutes po paskutinio palietimo.
    image:
      src: media/shared/screen/timeout-pick-android.svg
      alt: 'Telefonas su laikų sąrašu: 0:15, 0:30, 1:00, 2:00, 5:00, 10:00, 30:00; šalia – padidinta sąrašo dalis. 1 – apibrėžta eilutė 5:00 su pažymėtu apskritimu.'
    tip: „Pixel“ telefone yra ir parinktis „Žiūrėjimas į ekraną“ – kol žiūrite, ekranas neužgęsta.
  - title: Atidarykite automatinį užrakinimą
    kind: do
    only: [iphone]
    away: true
    text: Atidarykite programėlę **Nustatymai** ir paspauskite **Ekranas ir šviesumas** (1). Žemiau paspauskite **Automatinis užrakinimas** (2).
    image:
      src: media/shared/screen/autolock-open-iphone.svg
      alt: 'Du „iPhone“ ekranai. 1 – nustatymų sąraše apibrėžta eilutė su saulės ženklu. 2 – kitame ekrane po šviesumo slankikliu apibrėžta eilutė.'
      marked: [Ekranas ir šviesumas, Automatinis užrakinimas]
      unmarked: {Nustatymai: earlier}
    tip: Eilutės nematote? Paslinkite žemyn – ji po šviesumo slankikliu.
  - title: Pasirinkite 5 minutes
    kind: do
    only: [iphone]
    away: true
    text: Pasirinkite 5 minutes (1) – šalia atsiras varnelė. Nuo šiol ekranas degs 5 minutes po paskutinio palietimo.
    image:
      src: media/shared/screen/autolock-pick-iphone.svg
      alt: '„iPhone“ ekranas su laikų sąrašu: 30, 1, 2, 3, 4, 5 ir paskutinė eilutė be skaičiaus. 1 – apibrėžta eilutė su skaičiumi 5 ir mėlyna varnele.'
    tip: Ekranas vis tiek užgęsta po 30 sekundžių? Įjungtas energijos taupymo režimas – kol jis veikia, ilgesnio laiko nustatyti negalima.
---
Skaitote ilgai? Retkarčiais palieskite ekraną – laikas bus skaičiuojamas iš naujo. Baigę telefoną užrakinkite šoniniu mygtuku. Užrakintas telefonas saugus tik tada, kai atrakinti reikia PIN kodo (49 pamoka).
