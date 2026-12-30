---
# Saugumo pamoka: telefonas įspėja, kad su jumis keliauja svetimas sekimo įrenginys. Ne mokinio tekstas.
# Kodėl ši pamoka: mažą sekimo įrenginį galima įmesti į svetimą krepšį ar automobilį ir taip sekti žmogų. Telefonas
#   tokį įrenginį pastebi ir įspėja, bet pirmą kartą pamačius įspėjimą neaišku, ką daryti.
# Faktai (skaityta 2026-12-28):
# - „Android“ („Google“ pagalba 13658562, lietuviškai): „Įrenginyje palieskite sekimo įrenginio pranešimą, kad
#   atidarytumėte žemėlapį“; „Palieskite Leisti garsą, kad sekimo įrenginys skleistų garsą“; „Kiti veiksmai“ –
#   tolesni žingsniai, tarp jų „Išjunkite sekimo įrenginį“; „Nustatymai“ › „Sauga ir kritinė padėtis“ › „Įspėjimai
#   apie nepageidaujamą sekimo įrenginį“ (jungiklis „Leisti įspėjimus“, mygtukas „Nuskaityti dabar“ – apie dešimt
#   sekundžių); įspėjimą galima gauti, „jei pasiskolinate daiktą arba keliaujate su asmeniu, kuris turi sekimo
#   įrenginį“; „Eikite į saugią viešą vietą“, „kreipkitės į teisėsaugos įstaigą ar patikimą kontaktą“; veikia
#   „Android“ 6 ir naujesnėse versijose.
# - „iPhone“ („Apple“ asmeninio saugumo vadovas „Detect unwanted trackers“, 2026-12): „Tap the notification“; „Tap
#   continue and then tap Play Sound, or, if available, tap Find Nearby“; „Check your belongings, such as a jacket
#   pocket, bag, or vehicle“; „Go to Settings > Notifications > scroll down to Tracking Notifications, then turn on
#   Allow Notifications“; reikia „Bluetooth“, vietos nustatymo ir išjungto lėktuvo režimo; prieš išjungiant daiktą
#   pagalvoti apie savo saugumą; „If you feel your safety is at risk, contact your local law enforcement.“
# - „iPhone“ įspėjimo ir jo mygtukų lietuviškų žodžių neradome, todėl tekstas rodo ženklus.
# Paveikslėliai – piešiniai be žodžių (media/shared/tracker/).
id: 356-unknown-tracker
status: published
unverified: "„iPhone“ įspėjimo, jo mygtukų ir sekimo pranešimų nustatymo lietuviškai niekas nematė; „Android“ ekranai nupiešti pagal „Google“ pagalbą"
order: 625
group: safe
reviewed: 2026-12-28
title: Telefonas įspėja apie sekimo įrenginį? Raskite jį
summary: Mažą sekimo įrenginį galima įmesti į krepšį ar automobilį ir taip sekti žmogų. Telefonas tai pastebi – štai ką daryti.
minutes: 3
recipe: how-to
level: everyday
teaches: [unknown-tracker]
uses: [app-notifications]
skills: {unknown-tracker: Rasti svetimą sekimo įrenginį}
platforms: [android, iphone]
short:
  - Telefonas įspėja, kad su jumis keliauja svetimas sekimo įrenginys? Paspauskite įspėjimą.
  - Paleiskite garsą ir apžiūrėkite kišenes, krepšį ir automobilį.
  - Pasiskolinote automobilį ar krepšį? Gal įrenginys savininko – paklauskite jo.
  - Jaučiatės nesaugiai? Eikite ten, kur daug žmonių, ir skambinkite 112.
# Facts of one country: a fork rewrites these places (docs/LESSONS.md#country-facts).
country:
  short 4: 'the number to call the police in Lithuania (112)'
  step 1 warning: 'the number to call the police in Lithuania (112)'
steps:
  - title: Kas tas sekimo įrenginys?
    kind: read
    text: Tai mažas daiktas, kurį žmonės prikabina prie raktų ar lagamino, kad juos rastų. Bet jį galima įmesti ir į svetimą krepšį. Telefonas pastebi, kad svetimas įrenginys keliauja su jumis, ir įspėja. Ką darote?
    compare:
      - text: Paleidžiu garsą ir apžiūriu daiktus
        why: Tinka. Garsas padės rasti įrenginį, jei jis dar šalia.
        good: true
      - text: Nekreipiu dėmesio – gal telefonas klysta
        why: Ne. Įspėjimas ateina, kai svetimas įrenginys kurį laiką keliauja kartu su jumis.
        good: false
      - text: Paklausiu draugo, kurio automobilį pasiskolinau
        why: Tinka. Gal įrenginys jo – tada viskas gerai.
        good: true
    warning: Jaučiatės nesaugiai? Eikite ten, kur daug žmonių, ir skambinkite policijai – 112.
  - title: Atidarykite įspėjimą
    kind: do
    away: true
    only: [android]
    text: 'Įspėjimas atrodo kaip pranešimas su sekimo įrenginio ženklu. Paspauskite jį (1). Atsidarys žemėlapis: jame matysite, kur įrenginys keliavo kartu su jumis.'
    image:
      src: media/shared/tracker/alert-android.svg
      alt: 'Telefono užrakinimo ekranas su laikrodžiu. 1 – apibrėžtas pranešimas su geltonu apskritu sekimo įrenginio ženklu.'
  - title: Paleiskite garsą
    kind: do
    away: true
    only: [android]
    text: 'Apačioje paspauskite **Leisti garsą** (1) ir klausykitės – įrenginys skleis garsą. Radę jį, paspauskite **Kiti veiksmai** (2): ten parodyta, kaip jį išjungti.'
    image:
      src: media/shared/tracker/map-android.svg
      alt: 'Telefone – žemėlapis su mėlyna taškine linija: kelias, kuriuo įrenginys keliavo. Apačioje du mygtukai: 1 – apibrėžtas mygtukas su garsiakalbio ženklu, 2 – apibrėžtas mygtukas su trimis taškais.'
      marked: [Leisti garsą, Kiti veiksmai]
    tip: 'Bijote žmogaus, kuris jus seka? Prieš išjungdami įrenginį pasitarkite su policija: tas žmogus gali pastebėti, kad įrenginys išjungtas.'
  - title: Atidarykite įspėjimą
    kind: do
    away: true
    only: [iphone]
    text: Įspėjimas atrodo kaip pranešimas su sekimo įrenginio ženklu. Paspauskite jį (1) ir tęskite.
    image:
      src: media/shared/tracker/alert-iphone.svg
      alt: 'Telefono užrakinimo ekranas su laikrodžiu. 1 – apibrėžtas pranešimas su geltonu apskritu sekimo įrenginio ženklu.'
  - title: Paleiskite garsą
    kind: do
    away: true
    only: [iphone]
    text: Paspauskite mėlyną mygtuką su garsiakalbio ženklu (1) ir klausykitės – įrenginys skleis garsą.
    image:
      src: media/shared/tracker/sound-iphone.svg
      alt: 'Telefone – žemėlapis su mėlyna taškine linija. Apačioje – eilutė su sekimo įrenginio ženklu ir du mygtukai. 1 – apibrėžtas mėlynas mygtukas su garsiakalbio ženklu.'
    tip: 'Telefonas siūlo ieškoti netoliese? Paspauskite tą mygtuką: rodyklė ekrane nuves iki įrenginio. Bijote žmogaus, kuris jus seka? Prieš išjungdami įrenginį pasitarkite su policija.'
  - title: Apžiūrėkite daiktus
    kind: do
    away: none
    text: 'Įrenginys mažas – kaip didelė moneta. Apžiūrėkite striukės kišenes, krepšį ir automobilį. Paieškokite ir ten, kur kasdien nežiūrite: krepšio kišenėlėse (1), po sėdyne.'
    image:
      src: media/shared/tracker/found.svg
      alt: 'Kairėje – pirkinių krepšys, iš jo kišenėlės kyšo apvalus sekimo įrenginys, aplink jį garso bangos. 1 – apibrėžta kišenėlė su įrenginiu. Dešinėje – telefonas su žemėlapiu ir mėlyna taškine linija.'
  - title: Patikrinkite, ar įspėjimai įjungti
    kind: do
    away: true
    only: [android]
    text: Atidarykite programėlę **Nustatymai**, paspauskite **Sauga ir kritinė padėtis**, tada **Įspėjimai apie nepageidaujamą sekimo įrenginį**. Jungiklis **Leisti įspėjimus** (1) turi būti įjungtas. Norite patikrinti dabar? Paspauskite **Nuskaityti dabar** (2).
    image:
      src: media/shared/tracker/settings-android.svg
      alt: 'Telefone – nustatymų puslapis su pavadinimu dviem eilutėmis. 1 – apibrėžtas įjungtas mėlynas jungiklis. 2 – žemiau apibrėžtas mėlynas mygtukas.'
      marked: [Leisti įspėjimus, Nuskaityti dabar]
      unmarked: {Nustatymai: earlier, Sauga ir kritinė padėtis: earlier, Įspėjimai apie nepageidaujamą sekimo įrenginį: earlier}
    tip: Patikrinimas trunka apie dešimt sekundžių. Meniu nerandate? Nustatymų paieškoje įrašykite „sekimo“.
  - title: Patikrinkite, ar įspėjimai įjungti
    kind: do
    away: true
    only: [iphone]
    text: Atidarykite programėlę **Nustatymai** ir paspauskite **Pranešimai**. Slinkite žemyn ir paspauskite sekimo pranešimų eilutę (1). Įjunkite jungiklį **Leisti pranešimus** (2).
    image:
      src: media/shared/tracker/settings-iphone.svg
      alt: 'Du telefonai. Pirmame – pranešimų nustatymai su programėlių sąrašu, 1 – apačioje apibrėžta atskira eilutė. Antrame 2 – apibrėžtas įjungtas žalias jungiklis viršuje.'
      marked: [Leisti pranešimus]
      unmarked: {Nustatymai: earlier, Pranešimai: earlier}
    tip: Įspėjimai ateina tik tada, kai įjungti „Bluetooth“ ir vietos nustatymas, o lėktuvo režimas išjungtas.
---
Sekimo įrenginiai patys savaime nepavojingi – jie padeda rasti pamestus raktus ar lagaminą. Pavojinga, kai jais seka žmogų be jo žinios. Kaip pasiruošti rasti savo telefoną, rodo pamoka [„Pasiruoškite rasti pamestą telefoną“](lesson:41-find-phone).
