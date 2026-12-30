---
# Įrenginio pamoka: įsidiegti programą į kompiuterį iš saugios vietos – kompiuterio programų parduotuvės. Ne mokinio tekstas.
# Kodėl ši pamoka: 34 pamokos (programėlė telefone) dvynė kompiuteriui. Paieškoje pirmos eilutės dažnai būna reklama,
#   o ji kartais veda į netikrą svetainę su netikra programa. Parduotuvė – lengviausias kelias ir be naujos paskyros.
#   Kaimynės: 34 (programėlė telefone), 53 (atsisiųstas failas), 176 (pašalinti programą).
# Faktai (skaityta 2026-12-27):
# - „Windows“: „Microsoft Store“ – „Get trusted apps and games from Microsoft Store on Windows“
#   (https://support.microsoft.com/help/4027119); lietuviškame puslapyje – „Mano biblioteka“, atsisiuntimo ženklas ir
#   „Įdiegti“ (https://support.microsoft.com/lt-lt/account-billing/microsofti-allalaaditavate-failide-otsimine-microsoft-store-ist-ja-nende-installimine-9ee788eb-280a-7d3e-fa8e-0418c71af495).
#   Pagrindinio mygtuko žodžio programos puslapyje lietuviškai neradome, todėl tekstas sako „mėlyną mygtuką“.
# - „Mac“: „Enter one or more words in the search field at the top-left corner of the App Store window“; „click the button
#   that shows the price of the app or Get“ (https://support.apple.com/guide/app-store/fir9b2ea074e). „Mac“ meniu angliški.
#   Kad po „Get“ atsiranda „Install“, puslapis nerašo – unverified.
# - „Chromebook“: „„Play“ parduotuvė“ ir „Įdiegti“ – kaip 34 pamokoje (docs/ui-labels.md).
# - Reklama paieškoje: „Google“ mokamą rezultatą žymi „Remiama“ (docs/ui-labels.md). Nusikaltėliai perka paieškos reklamas,
#   kurios apsimeta tikra programa ir rodomos virš tikros svetainės; patariama praleisti reklamas ir eiti į oficialią
#   svetainę (BleepingComputer, 2022-12-28,
#   https://www.bleepingcomputer.com/news/security/hackers-abuse-google-ads-to-spread-malware-in-legit-software/).
# - Skambinantis „banko darbuotojas“, liepiantis diegti programą – ta pati vienos eilutės taisyklė kaip 34 pamokoje.
# Paveikslėliai – piešiniai be žodžių, bendri visoms kalboms (media/shared/install-program/).
id: 237-install-program
status: published
order: 506
group: device
reviewed: 2026-12-27
unverified: "„Microsoft Store“ mėlynojo mygtuko žodžio lietuviškai ir „Mac“ mygtuko „Install“ po „Get“ tikrame ekrane niekas nematė"
title: Saugiai įsidiekite programą į kompiuterį
summary: Reikia naujos programos? Saugiausia ją imti iš kompiuterio programų parduotuvės, kur matyti, kas ją sukūrė.
minutes: 4
recipe: how-to
level: everyday
teaches: [install-program]
skills: {install-program: Įsidiegti programą į kompiuterį iš parduotuvės}
platforms: [windows, mac, chromebook]
short:
  - Programas imkite iš kompiuterio programų parduotuvės. „Windows“ kompiuteryje tai „Microsoft Store“, „Mac“ – „App Store“, „Chromebook“ – „Play“ parduotuvė.
  - Paieškos laukelyje parašykite programos pavadinimą.
  - Po pavadinimu patikrinkite, ar programą sukūrė tikrasis kūrėjas, o ne kas nors panašiu vardu.
  - Spustelėkite diegimo mygtuką ir palaukite.
  - Paieškos eilutės su žyme **Remiama** – reklama. Kartais ji veda į netikrą svetainę.
steps:
  - title: Kur ją imti?
    kind: read
    text: |
      Draugas rekomendavo programą. Paieškoje parašėte jos pavadinimą ir žodį „atsisiųsti“.
    compare:
      - text: 'Pirma eilutė su žyme **Remiama**'
        why: Tai reklama. Kartais ji veda į netikrą svetainę, kuri įdiegia ką kita.
        good: false
      - text: Svetainė panašiu pavadinimu, pilna atsisiuntimo mygtukų
        why: Panašus pavadinimas dar nereiškia, kad svetainė priklauso gamintojui.
        good: false
      - text: Kompiuterio programų parduotuvė
        why: Tinka. Parduotuvė programas tikrina, o po pavadinimu matysite kūrėją.
        good: true
  - title: Atidarykite parduotuvę
    kind: do
    only: [windows]
    away: true
    text: Apačioje spustelėkite parduotuvės ženklą – krepšelį su spalvotais langeliais (1). Viršuje esančiame paieškos laukelyje (2) parašykite programos pavadinimą ir paspauskite Enter.
    image:
      src: media/shared/install-program/store-windows.svg
      alt: 'Ekranas. 1 – apatinėje juostoje apibrėžtas krepšelio ženklas. 2 – atsidariusio lango viršuje apibrėžtas paieškos laukelis.'
    tip: Krepšelio nėra? Spustelėkite „Windows“ ženklą, parašykite „Store“ ir atidarykite „Microsoft Store“.
  - title: Patikrinkite kūrėją ir įdiekite
    kind: do
    only: [windows]
    away: true
    text: Sąraše spustelėkite programą. Po pavadinimu patikrinkite, ar ją sukūrė tikrasis kūrėjas (1), o ne kas nors panašiu vardu. Tada spustelėkite mėlyną mygtuką (2) ir palaukite.
    image:
      src: media/shared/install-program/get-windows.svg
      alt: 'Programos puslapis parduotuvėje. 1 – po pavadinimu apibrėžtas mėlynas kūrėjo vardas. 2 – apibrėžtas platus mėlynas mygtukas.'
    tip: Nieko diegti nereikia? Užteks pažiūrėti, kur parašytas kūrėjas. Įdiegtą programą vėliau rasite spustelėję „Windows“ ženklą.
  - title: Atidarykite parduotuvę
    kind: do
    only: [mac]
    away: true
    text: Apačioje spustelėkite programą **„App Store“** – mėlyną ženklą su balta raide A (1). Viršuje kairėje esančiame paieškos laukelyje (2) parašykite programos pavadinimą ir paspauskite Enter.
    image:
      src: media/shared/install-program/store-mac.svg
      alt: 'Ekranas. 1 – apatinėje programų juostoje apibrėžtas mėlynas ženklas su raide A. 2 – atsidariusio lango viršuje kairėje apibrėžtas paieškos laukelis.'
      marked: [„App Store“]
    tip: Ženklo apačioje nėra? Viršuje kairėje spustelėkite obuolį, tada „App Store“.
  - title: Patikrinkite kūrėją ir įdiekite
    kind: do
    only: [mac]
    away: true
    text: Sąraše spustelėkite programą. Po pavadinimu patikrinkite, ar ją sukūrė tikrasis kūrėjas (1), o ne kas nors panašiu vardu. Spustelėkite **Get** (2), tada **Install**.
    image:
      src: media/shared/install-program/get-mac.svg
      alt: 'Programos puslapis parduotuvėje. 1 – po pavadinimu apibrėžtas pilkas kūrėjo vardas. 2 – apibrėžtas mažas apvalus mygtukas.'
      marked: [Get]
      unmarked: {Install: later}
    tip: Kompiuteris prašo slaptažodžio? Įrašykite „Apple“ paskyros slaptažodį. Nieko diegti nereikia? Užteks pažiūrėti, kur parašytas kūrėjas.
  - title: Atidarykite parduotuvę
    kind: do
    only: [chromebook]
    away: true
    text: Apačioje spustelėkite programą **„Play“ parduotuvė** – spalvotą trikampį (1). Viršuje esančiame paieškos laukelyje (2) parašykite programos pavadinimą ir paspauskite Enter.
    image:
      src: media/shared/install-program/store-chromebook.svg
      alt: 'Ekranas. 1 – apatinėje juostoje apibrėžtas spalvotas trikampis. 2 – atsidariusio lango viršuje apibrėžtas paieškos laukelis.'
      marked: [„Play“ parduotuvė]
    tip: Trikampio apačioje nėra? Apačioje kairėje spustelėkite apskritimą – atsidarys visų programų sąrašas.
  - title: Patikrinkite kūrėją ir įdiekite
    kind: do
    only: [chromebook]
    away: true
    text: Sąraše spustelėkite programą. Po pavadinimu patikrinkite, ar ją sukūrė tikrasis kūrėjas (1), o ne kas nors panašiu vardu. Spustelėkite **Įdiegti** (2) ir palaukite.
    image:
      src: media/shared/install-program/get-chromebook.svg
      alt: 'Programos puslapis parduotuvėje. 1 – po pavadinimu apibrėžtas žalias kūrėjo vardas. 2 – apibrėžtas platus žalias mygtukas.'
      marked: [Įdiegti]
    tip: Parduotuvė prašo prisijungti? Tinka ta pati „Google“ paskyra, kurią naudojate prisijungdami prie kompiuterio. Nieko diegti nereikia? Užteks pažiūrėti, kas kūrėjas.
---
Programos parduotuvėje nėra? Atsisiųskite ją tik iš gamintojo svetainės: adresą įrašykite patys arba paieškoje praleiskite eilutes su žyme **Remiama**. Atsisiųstą failą rasite, kaip rodo pamoka [„Raskite atsisiųstą failą“](lesson:53-find-download).

Nepažįstamas žmogus telefonu liepia įsidiegti programą? Padėkite ragelį. Kodėl taip elgtis, paaiškinta pamokoje [„Skambina ir liepia įsidiegti programą? Padėkite ragelį“](lesson:197-remote-access-scam). Nebereikalingą programą pašalinsite, kaip rodo pamoka [„Pašalinkite nereikalingą programą iš kompiuterio“](lesson:176-remove-program).
