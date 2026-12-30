---
# Kompiuterio pamoka: rasti failą ar programą paieška. Ne mokinio tekstas.
# Kodėl ši pamoka: pradedantieji naršo aplankus po vieną; paieška randa failą ar programą iš vieno vardo žodžio.
# 23 pamoka (rašyti laukelyje) jau atidaro „Užrašinę“ paieška – ši pamoka tai apibendrina. 53 pamoka (atsisiuntimai)
# ir 122 pamoka (aplankai) – greta.
# Faktai (skaityta 2026-12-26):
# - „Windows“: paspaudus „Windows“ klavišą ir rašant, ieškoma programų, failų ir nustatymų („Microsoft“ „Search
#   for anything, anywhere“).
# - „Mac“: „Command“ ir tarpas atidaro „Spotlight“ paiešką (Apple „Search with Spotlight on Mac“).
# - „Chromebook“: paieškos klavišas kairėje (kur kitur „Caps Lock“) atidaro paleidimo priemonę su paieška
#   (Google „Use your Chromebook launcher“).
# - Ekrano žodžių nenaudojame – tik klavišai ir ženklai.
# Paveikslėliai – piešiniai be žodžių, bendri visoms kalboms (media/shared/search/).
id: 138-search-computer
status: published
order: 378
group: device
reviewed: 2026-12-26
title: Raskite failą ar programą per paiešką
summary: Nerandate failo ar programos? Užtenka vieno žodžio iš pavadinimo – kompiuteris suras pats.
minutes: 3
recipe: how-to
level: everyday
teaches: [search-computer]
skills: {search-computer: Rasti failą ar programą per paiešką}
uses: [type-text]
platforms: [windows, mac, chromebook]
short:
  - „Windows“ kompiuteryje paspauskite „Windows“ klavišą ir rašykite.
  - „Mac“ kompiuteryje, laikydami nuspaustą Cmd, paspauskite tarpą ir rašykite.
  - „Chromebook“ kompiuteryje paspauskite paieškos klavišą kairėje, kur kitur būna Caps Lock, ir rašykite.
  - Užtenka vieno žodžio iš pavadinimo. Atsidarys tai, ką pasirinksite sąraše.
steps:
  - title: Kur dingo sąskaita?
    kind: read
    text: |
      Vakar išsaugojote sąskaitą už elektrą, o šiandien nerandate.
    compare:
      - text: Atidaryti visus aplankus po vieną
        why: Ilgai, o failas gali būti ten, kur nežiūrėjote.
        good: false
      - text: Įrašyti žodį „sąskaita“ į paiešką
        why: Tinka. Kompiuteris parodys visus failus su tuo žodžiu.
        good: true
  - title: Ieškokite
    kind: do
    only: [windows]
    away: true
    text: Paspauskite „Windows“ klavišą ir iškart rašykite žodį iš pavadinimo (1). Sąraše spustelėkite tai, ko ieškote (2).
    image:
      src: media/shared/search/search-windows.svg
      alt: 'Atidarytas pradžios meniu. 1 – viršuje apibrėžtas paieškos laukelis su žodžiu. 2 – po juo apibrėžta pirmoji rasta eilutė.'
    tip: Klavišo nerandate? Spustelėkite didinamąjį stiklą ar laukelį „Ieškoti“ apačioje, šalia pradžios mygtuko. Taip atidarysite ir programą – pavyzdžiui, įrašę „Užrašinė“ (angliškame „Windows“ – „Notepad“).
  - title: Ieškokite
    kind: do
    only: [mac]
    away: true
    text: Laikydami nuspaustą Cmd, paspauskite tarpą. Ekrano viduryje atsiras paieška – rašykite žodį iš pavadinimo (1). Sąraše spustelėkite tai, ko ieškote (2).
    image:
      src: media/shared/search/search-mac.svg
      alt: 'Ekrano viduryje paieškos langas. 1 – apibrėžtas paieškos laukelis su žodžiu. 2 – po juo apibrėžta pirmoji rasta eilutė.'
    tip: Arba spustelėkite didinamąjį stiklą viršutinėje juostoje, dešinėje. Taip atidarysite ir programą – pavyzdžiui, įrašę „Notes“.
  - title: Ieškokite
    kind: do
    only: [chromebook]
    away: true
    text: Paspauskite paieškos klavišą kairėje, kur kitur būna Caps Lock. Rašykite žodį iš pavadinimo (1). Sąraše spustelėkite tai, ko ieškote (2).
    image:
      src: media/shared/search/search-chromebook.svg
      alt: 'Ekrano apačioje kairėje atidarytas langas. 1 – viršuje apibrėžtas paieškos laukelis su žodžiu. 2 – po juo apibrėžta pirmoji rasta eilutė.'
    tip: Arba spustelėkite apskritimą apačioje kairėje. Taip atidarysite ir programą – pavyzdžiui, įrašę „Failai“.
  - title: Dabar patys
    kind: do
    away: true
    text: Atidarykite skaičiuotuvą per paiešką. Įrašykite „skaičiuotuvas“ (1) ir sąraše spustelėkite jį (2).
    image:
      src: media/shared/search/search-calculator.svg
      alt: 'Paieškos langas. 1 – apibrėžtas laukelis su žodžiu. 2 – apibrėžta pirmoji eilutė su skaičiuotuvo ženklu.'
    tip: Paieška nieko neranda? Jei kompiuteris angliškas (o „Mac“ – visada), įrašykite „Calculator“.
---
Paieška nieko neranda? Pabandykite kitą žodį – pavyzdžiui, ne „sąskaita“, o įmonės pavadinimą. Atsisiųsti failai dažniausiai būna aplanke „Atsisiuntimai“ – kaip jį rasti, rodo 53 pamoka.
