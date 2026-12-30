---
# Saugumo pamoka: įjungti telefono apsaugą nuo vagystės („Android“ – užraktas nustačius vagystę, „iPhone“ –
# pavogto įrenginio apsauga). Ne mokinio tekstas.
# Kodėl ši pamoka: vagis gali išplėšti atrakintą telefoną iš rankų arba nužiūrėti kodą, o tada pasiekti banką ir
# el. paštą; abu telefonai turi nemokamą apsaugą, bet ją reikia įjungti iš anksto. 41 ir 49 pamokos – kaimynės.
# Faktai (skaityta 2026-12-27):
# - „Android“ („Google“ pagalba lietuviškai, https://support.google.com/android/answer/15146908?hl=lt): Nustatymai ›
#   „Google“ › „Visos paslaugos“ › skiltis „Asmens ir įrenginio saugumas“ › „Apsauga nuo vagystės“; jungikliai
#   „Užraktas nustačius vagystę“ (pagal judesį atpažįsta, kad telefoną išplėšė, ir užrakina ekraną) ir „Įrenginio
#   užraktas neprisijungus“ (užrakina, kai telefonas ilgiau atjungtas nuo interneto); „Jei nustatymas „Užraktas
#   nustačius vagystę“ yra neveiksnus, įrenginyje ši funkcija nepalaikoma“. Veikia „Android 10“ ir naujesnėse.
#   Nuotolinis užraktas – android.com/lock (reikia įjungti iš anksto, telefono numerio, SIM ir interneto).
#   Kelią per profilio nuotrauką nustatymų viršuje rodo 209 pamoka („Google“ kontaktų pagalba).
# - „iPhone“ („Apple“ vadovas lietuviškai, https://support.apple.com/lt-lt/guide/iphone/iph17105538b/ios, ir
#   https://support.apple.com/120340): Nustatymai › „„Face ID“ ir prieigos kodas“ (arba „„Touch ID“ ir prieigos
#   kodas“), įvesti kodą, slinkti žemyn, „Pavogto įrenginio apsauga“, įjungti. Toli nuo žinomų vietų išsaugotiems
#   slaptažodžiams reikia veido ar piršto, o „Apple“ paskyros slaptažodžiui keisti – dar ir valandos saugumo
#   delsos. Reikia „iOS 17.3“ ar naujesnės, dviejų veiksnių autentifikavimo ir „Lokatoriaus“.
#   Pavadinimas „Pavogto įrenginio apsauga“ – iOS 26.7.1 eilutė (applelocalization.com, PrivacyAndSecuritySettings.bundle).
# Paveikslėliai – piešiniai be žodžių, bendri visoms kalboms (media/shared/theft/).
id: 282-theft-protection
status: published
unverified: "„Android“ eiga ir jungiklių pavadinimai paimti iš „Google“ pagalbos, „iPhone“ – iš „Apple“ vadovo; tikrame ekrane niekas nematė"
order: 551
group: safe
reviewed: 2026-12-27
title: Įjunkite telefono apsaugą nuo vagystės
summary: Vagis gali išplėšti telefoną iš rankų ar nužiūrėti jūsų kodą. Įjunkite apsaugą iš anksto – telefonas pats užsirakins.
minutes: 3
recipe: how-to
level: everyday
teaches: [theft-protection]
uses: [screen-lock]
skills: {theft-protection: Įjungti telefono apsaugą nuo vagystės}
platforms: [android, iphone]
short:
  - '„Android“ telefone atidarykite programėlę **Nustatymai**, paspauskite eilutę „Google“, tada **Visos paslaugos** ir **Apsauga nuo vagystės**.'
  - Įjunkite jungiklius **Užraktas nustačius vagystę** ir **Įrenginio užraktas neprisijungus**.
  - '„iPhone“ telefone atidarykite programėlę **Nustatymai**, paspauskite **„Face ID“ ir prieigos kodas**, įrašykite kodą ir įjunkite jungiklį **Pavogto įrenginio apsauga**.'
  - Apsaugą įjunkite dabar – po vagystės bus per vėlu.
steps:
  - title: Ką daro ši apsauga
    kind: read
    text: Apsauga padeda, jei telefoną išplėšia iš rankų ar nužiūri jūsų kodą. Telefonas užsirakina arba be jūsų veido neleidžia keisti slaptažodžių.
    image:
      src: media/shared/theft/idea.svg
      alt: 'Kairėje – telefonas, kurį ranka traukia į šoną, aplink judesio linijos. Rodyklė veda į tą patį telefoną su didele spyna ekrane.'
  - title: Raskite apsaugą
    kind: do
    only: [android]
    away: true
    text: Atidarykite programėlę **Nustatymai**. Paspauskite **Google** (1), viršuje – **Visos paslaugos** (2), tada **Apsauga nuo vagystės** (3).
    image:
      src: media/shared/theft/android-open.svg
      alt: 'Du telefonai. 1 – nustatymų sąraše apibrėžta eilutė su spalvota raide G. 2 – antrame telefone viršuje apibrėžtas antrasis skirtukas, 3 – po juo apibrėžta eilutė su skydo ženklu.'
      marked: [Google, Visos paslaugos, Apsauga nuo vagystės]
      unmarked: {Nustatymai: earlier}
    tip: Nėra eilutės „Google“? Nustatymų viršuje paspauskite savo profilio nuotrauką.
  - title: Įjunkite abu jungiklius
    kind: do
    only: [android]
    away: true
    text: Įjunkite jungiklius **Užraktas nustačius vagystę** (1) ir **Įrenginio užraktas neprisijungus** (2).
    image:
      src: media/shared/theft/android-switches.svg
      alt: 'Telefonas su skydo ženklu viršuje. Po juo dvi eilutės su jungikliais, abu dar išjungti: 1 – pirmos eilutės jungiklis, 2 – antros eilutės jungiklis.'
      marked: [Užraktas nustačius vagystę, Įrenginio užraktas neprisijungus]
    tip: Jungiklis pilkas ir neįsijungia? Jūsų telefonas šios apsaugos neturi.
  - title: Raskite apsaugą
    kind: do
    only: [iphone]
    away: true
    sensitive: false
    text: Atidarykite programėlę **Nustatymai** ir paspauskite **„Face ID“ ir prieigos kodas** (1). Įrašykite kodą, slinkite žemyn ir paspauskite **Pavogto įrenginio apsauga** (2).
    image:
      src: media/shared/theft/iphone-open.svg
      alt: 'Du telefonai. 1 – nustatymų sąraše apibrėžta eilutė su žaliu veido ženklu. 2 – antrame telefone, sąrašo apačioje, apibrėžta eilutė po pilka antrašte.'
      marked: [„Face ID“ ir prieigos kodas, Pavogto įrenginio apsauga]
      unmarked: {Nustatymai: earlier}
    tip: Telefonas turi pagrindinį mygtuką? Ieškokite eilutės **„Touch ID“ ir prieigos kodas**. Eilutės „Pavogto įrenginio apsauga“ nėra? Pirma nustatykite „Face ID“ ar „Touch ID“.
  - title: Įjunkite apsaugą
    kind: do
    only: [iphone]
    away: true
    sensitive: false
    text: Įjunkite jungiklį (1). Nuo šiol, kai telefonas bus toli nuo namų ir darbo, išsaugotų slaptažodžių be jūsų veido ar piršto niekas neatidarys.
    image:
      src: media/shared/theft/iphone-switch.svg
      alt: 'Telefonas su skydo ženklu viršuje. 1 – po juo apibrėžtas jungiklis, dar išjungtas. Žemiau – dvi pasirinkimų eilutės.'
---
Apsauga neveikia be ekrano užrakto. Jo dar neturite? [Užrakinkite telefoną PIN kodu](lesson:49-screen-lock). „iPhone“ telefonui reikia ir atrakinimo veidu ar pirštu – kaip jį įjungti, rodo pamoka [„Atrakinkite telefoną pirštu ar veidu“](lesson:87-finger-face).

Telefoną vis tiek pavogė? Kitu įrenginiu jį galite rasti ir užrakinti, kaip rodo pamoka [„Pasiruoškite rasti pamestą telefoną“](lesson:41-find-phone).
